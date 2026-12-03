import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BuckslipDescriptionSchema,
  BuckslipIdSchema,
  BuckslipEditableSchema,
  BuckslipUpdatableSchema,
  BuckslipOrderEditableSchema,
  BuckslipErrorResponse,
  BuckslipDeletedResponse,
  BuckslipOrderErrorResponse,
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
    validator('json', toStandardSchemaV1(BuckslipEditableSchema)),
    validator('form', toStandardSchemaV1(BuckslipEditableSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ buckslip_id: BuckslipIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ buckslip_id: BuckslipIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ buckslip_id: BuckslipIdSchema }))),
    validator('json', toStandardSchemaV1(BuckslipUpdatableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(BuckslipDescriptionSchema),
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
                  (value) => Number(value) >= 5000,
                  () => 'must be >= 5000',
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
    validator('param', toStandardSchemaV1(Type.Object({ buckslip_id: BuckslipIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ buckslip_id: BuckslipIdSchema }))),
    validator('json', toStandardSchemaV1(BuckslipOrderEditableSchema)),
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
                (value) => Number(value) >= 5000,
                () => 'must be >= 5000',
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
