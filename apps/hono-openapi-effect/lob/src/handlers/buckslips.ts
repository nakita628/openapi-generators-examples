import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RemoteFileUrlSchema,
  BuckslipDescriptionSchema,
  BuckslipIdSchema,
  LocalFilePathSchema,
  BuckslipEditableSchema,
  BuckslipUpdatableSchema,
  BuckslipOrderEditableSchema,
  BuckslipErrorResponse,
  BuckslipDeletedResponse,
  BuckslipOrderErrorResponse,
} from '../components'

export const buckslipsHandler = new Hono()
  .get(
    '/buckslips',
    describeRoute({
      operationId: 'buckslips_list',
      summary: 'List',
      description:
        'Returns a list of your buckslips. The buckslips are returned sorted by creation date, with the most recently created buckslips appearing first.',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Returns a list of buckslip objects',
          content: { $ref: '#/components/mediaTypes/all_buckslips' },
        },
        default: BuckslipErrorResponse,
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
    '/buckslips',
    describeRoute({
      operationId: 'buckslip_create',
      summary: 'Create',
      description: 'Creates a new buckslip given information',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Buckslip created successfully',
          content: { $ref: '#/components/mediaTypes/buckslip' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BuckslipEditableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            description: Schema.optionalKey(BuckslipDescriptionSchema),
            size: Schema.Literal('8.75x3.75')
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('8.75x3.75')))
              .annotate({ description: 'The size of the buckslip' }),
          }).fields,
          ...Schema.Struct({
            front: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
              description: 'A PDF template for the front of the buckslip',
            }),
            back: Schema.optionalKey(
              Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
                description: 'A PDF template for the back of the buckslip',
              }),
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckslips/:buckslip_id',
    describeRoute({
      operationId: 'buckslip_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing buckslip. You need only supply the unique customer identifier that was returned upon buckslip creation.',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Returns a buckslip object',
          content: { $ref: '#/components/mediaTypes/buckslip' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckslips/:buckslip_id',
    describeRoute({
      operationId: 'buckslip_delete',
      summary: 'Delete',
      description:
        'Delete an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      tags: ['Buckslips'],
      responses: { '200': BuckslipDeletedResponse, default: BuckslipErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckslips/:buckslip_id',
    describeRoute({
      operationId: 'buckslip_update',
      summary: 'Update',
      description:
        'Update the details of an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Returns a buckslip object',
          content: { $ref: '#/components/mediaTypes/buckslip' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(BuckslipUpdatableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(BuckslipDescriptionSchema),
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
              .check(Schema.isGreaterThanOrEqualTo(5000), Schema.isLessThanOrEqualTo(10000000))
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
  .get(
    '/buckslips/:buckslip_id/orders',
    describeRoute({
      operationId: 'buckslip_orders_retrieve',
      summary: 'Retrieve',
      description: 'Retrieves the buckslip orders associated with the given buckslip id.',
      tags: ['Buckslip Orders'],
      responses: {
        '200': {
          description: 'Returns the buckslip orders associated with the given buckslip id',
          content: { $ref: '#/components/mediaTypes/all_buckslip_orders' },
        },
        default: BuckslipOrderErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema }))),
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
    '/buckslips/:buckslip_id/orders',
    describeRoute({
      operationId: 'buckslip_order_create',
      summary: 'Create',
      description: 'Creates a new buckslip order given information',
      tags: ['Buckslip Orders'],
      responses: {
        '200': {
          description: 'Buckslip order created successfully',
          content: { $ref: '#/components/mediaTypes/buckslip_order' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(BuckslipOrderEditableSchema)),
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
              Schema.isGreaterThanOrEqualTo(5000),
              Schema.isLessThanOrEqualTo(10000000),
            )
            .annotate({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
