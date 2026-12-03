import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CardIdSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardUpdatableSchema,
  CardOrderEditableSchema,
  MailpieceErrorResponse,
  CardDeletedResponse,
  CardOrderErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          include: Type.Optional(Type.Array(Type.String())),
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
    validator('json', toStandardSchemaV1(CardEditableSchema)),
    validator('form', toStandardSchemaV1(CardEditableSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ card_id: CardIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ card_id: CardIdSchema }))),
    validator('json', toStandardSchemaV1(CardUpdatableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(CardDescriptionSchema),
          auto_reorder: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          reorder_quantity: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 10000,
                  () => 'must be >= 10000',
                ),
                (value) => Number(value) <= 10000000,
                () => 'must be <= 10000000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
    validator('param', toStandardSchemaV1(Type.Object({ card_id: CardIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ card_id: CardIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ card_id: CardIdSchema }))),
    validator('json', toStandardSchemaV1(CardOrderEditableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          quantity: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10000,
                () => 'must be >= 10000',
              ),
              (value) => Number(value) <= 10000000,
              () => 'must be <= 10000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
