import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RemoteFileUrlSchema,
  LocalFilePathSchema,
  CardIdSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardUpdatableSchema,
  CardOrderEditableSchema,
  MailpieceErrorResponse,
  CardDeletedResponse,
  CardOrderErrorResponse,
} from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      operationId: 'cards_list',
      summary: 'List',
      description:
        'Returns a list of your cards. The cards are returned sorted by creation date, with the most recently created addresses appearing first.',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Returns a list of card objects',
          content: { $ref: '#/components/mediaTypes/all_cards' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards',
    describeRoute({
      operationId: 'card_create',
      summary: 'Create',
      description: 'Creates a new card given information',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Card created successfully',
          content: { $ref: '#/components/mediaTypes/card' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CardEditableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            description: Schema.optionalKey(CardDescriptionSchema),
            size: Schema.Literals(['3.375x2.125', '2.125x3.375'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('2.125x3.375')))
              .annotate({ description: 'The size of the card' }),
          }).fields,
          ...Schema.Struct({
            front: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
              description: 'A PDF template for the front of the card',
            }),
            back: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema])
              .pipe(
                Schema.withDecodingDefaultType(
                  Effect.succeed(
                    'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
                  ),
                ),
              )
              .annotate({ description: 'A PDF template for the back of the card' }),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id',
    describeRoute({
      operationId: 'card_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing card. You need only supply the unique customer identifier that was returned upon card creation.',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Returns a card object',
          content: { $ref: '#/components/mediaTypes/card' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id',
    describeRoute({
      operationId: 'card_update',
      summary: 'Update',
      description:
        'Update the details of an existing card. You need only supply the unique identifier that was returned upon card creation.',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Returns a card object',
          content: { $ref: '#/components/mediaTypes/card' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CardUpdatableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(CardDescriptionSchema),
          auto_reorder: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Allows for auto reordering' }),
          ),
          reorder_quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(10000), Schema.isLessThanOrEqualTo(10000000))
              .annotate({
                description:
                  'The quantity of items to be reordered (only required when auto_reorder is true).',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:card_id',
    describeRoute({
      operationId: 'card_delete',
      summary: 'Delete',
      description:
        'Delete an existing card. You need only supply the unique identifier that was returned upon card creation.',
      tags: ['Cards'],
      responses: { '200': CardDeletedResponse, default: MailpieceErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id/orders',
    describeRoute({
      operationId: 'card_orders_retrieve',
      summary: 'Retrieve',
      description: 'Retrieves the card orders associated with the given card id.',
      tags: ['Card Orders'],
      responses: {
        '200': {
          description: 'Returns the card orders associated with the given card id',
          content: { $ref: '#/components/mediaTypes/all_card_orders' },
        },
        default: CardOrderErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id/orders',
    describeRoute({
      operationId: 'card_order_create',
      summary: 'Create',
      description: 'Creates a new card order given information',
      tags: ['Card Orders'],
      responses: {
        '200': {
          description: 'Card order created successfully',
          content: { $ref: '#/components/mediaTypes/card_order' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CardOrderEditableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10000),
              Schema.isLessThanOrEqualTo(10000000),
            )
            .annotate({ description: 'The quantity of cards in the order (minimum 10,000).' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
