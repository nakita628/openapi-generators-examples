import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssigneeProximityEnumSchema,
  LocationTypeEnumSchema,
  NestedContactSchema,
  OrderSerializerV2Schema,
  PaginatedOrderSerializerV2ListSchema,
  PatchedOrderSerializerV2Schema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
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

export const ordersHandler = new Hono()
  .get(
    '/orders/',
    describeRoute({
      operationId: 'orders_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedOrderSerializerV2ListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          created_at__date: Type.Optional(Type.String({ format: 'date' })),
          created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          created_at__gt: Type.Optional(Type.String()),
          created_at__gt_or_isnull: Type.Optional(Type.String()),
          created_at__gte: Type.Optional(Type.String()),
          created_at__gte_or_isnull: Type.Optional(Type.String()),
          created_at__lt: Type.Optional(Type.String()),
          created_at__lt_or_isnull: Type.Optional(Type.String()),
          created_at__lte: Type.Optional(Type.String()),
          created_at__lte_or_isnull: Type.Optional(Type.String()),
          cursor: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          external_id: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          reference: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          updated_at__date: Type.Optional(Type.String({ format: 'date' })),
          updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          updated_at__gt: Type.Optional(Type.String()),
          updated_at__gt_or_isnull: Type.Optional(Type.String()),
          updated_at__gte: Type.Optional(Type.String()),
          updated_at__gte_or_isnull: Type.Optional(Type.String()),
          updated_at__lt: Type.Optional(Type.String()),
          updated_at__lt_or_isnull: Type.Optional(Type.String()),
          updated_at__lte: Type.Optional(Type.String()),
          updated_at__lte_or_isnull: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/',
    describeRoute({
      operationId: 'orders_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('json', toStandardSchemaV1(OrderSerializerV2Schema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          auto_assign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          client: Type.Optional(Type.String({ format: 'uri' })),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          created_by: Type.String({ format: 'uri', readOnly: true }),
          description: Type.Optional(Type.String()),
          documents: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          orderer: Type.Optional(NestedContactSchema),
          reference: Type.Optional(Type.String({ maxLength: 100 })),
          tasks: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
          tasks_data: Type.Optional(
            Type.Array(
              Type.Object({
                account: Type.String({ format: 'uri' }),
                actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                address: Type.Optional(
                  Type.Object({
                    apartment_number: Type.Optional(
                      Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
                    ),
                    city: Type.Optional(Type.String({ maxLength: 100 })),
                    country: Type.Optional(Type.String({ maxLength: 100 })),
                    country_code: Type.Optional(Type.String({ maxLength: 2 })),
                    formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
                    geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
                    geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
                    google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
                    house_number: Type.Optional(Type.String({ maxLength: 100 })),
                    location: Type.Optional(
                      Type.Union([
                        Type.Object({
                          coordinates: Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            { minItems: 2, maxItems: 2 },
                          ),
                          type: LocationTypeEnumSchema,
                        }),
                        Type.Null(),
                      ]),
                    ),
                    point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
                    postal_code: Type.Optional(Type.String({ maxLength: 100 })),
                    raw_address: Type.Optional(Type.String({ maxLength: 250 })),
                    state: Type.Optional(Type.String({ maxLength: 100 })),
                    street: Type.Optional(Type.String({ maxLength: 200 })),
                  }),
                ),
                assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                assignee_proximity: AssigneeProximityEnumSchema,
                auto_assign: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                barcodes: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
                cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
                category: Type.Optional(TaskCategoryEnumSchema),
                complete_after: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                complete_before: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                completed_at: Type.String({ format: 'date-time', readOnly: true }),
                contact: Type.Optional(NestedContactSchema),
                contact_address: Type.Optional(
                  Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
                ),
                contact_address_external_id: Type.Optional(
                  Type.Union([Type.String({ writeOnly: true }), Type.Null()]),
                ),
                counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                created_at: Type.String({ format: 'date-time', readOnly: true }),
                description: Type.Optional(Type.String()),
                documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                external_id: Type.Optional(
                  Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
                ),
                forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
                issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
                metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
                order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                orderer: Type.Optional(
                  Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
                ),
                orderer_name: Type.String({ readOnly: true }),
                position: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 253402300799,
                        () => 'must be <= 253402300799',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                priority: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= -2147483648,
                        () => 'must be >= -2147483648',
                      ),
                      (value) => Number(value) <= 2147483647,
                      () => 'must be <= 2147483647',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                reference: Type.Optional(Type.String({ maxLength: 100 })),
                route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                scheduled_time: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                signatures: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                size: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= -2147483648,
                            () => 'must be >= -2147483648',
                          ),
                          (value) => Number(value) <= 2147483647,
                          () => 'must be <= 2147483647',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Type.Null(),
                  ]),
                ),
                state: TaskStateEnumSchema,
                trackers: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
                updated_at: Type.String({ format: 'date-time', readOnly: true }),
                url: Type.String({ format: 'uri', readOnly: true }),
              }),
              { writeOnly: true },
            ),
          ),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          url: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(OrderSerializerV2Schema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          auto_assign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          client: Type.Optional(Type.String({ format: 'uri' })),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          created_by: Type.String({ format: 'uri', readOnly: true }),
          description: Type.Optional(Type.String()),
          documents: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          orderer: Type.Optional(NestedContactSchema),
          reference: Type.Optional(Type.String({ maxLength: 100 })),
          tasks: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
          tasks_data: Type.Optional(
            Type.Array(
              Type.Object({
                account: Type.String({ format: 'uri' }),
                actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                address: Type.Optional(
                  Type.Object({
                    apartment_number: Type.Optional(
                      Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
                    ),
                    city: Type.Optional(Type.String({ maxLength: 100 })),
                    country: Type.Optional(Type.String({ maxLength: 100 })),
                    country_code: Type.Optional(Type.String({ maxLength: 2 })),
                    formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
                    geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
                    geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
                    google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
                    house_number: Type.Optional(Type.String({ maxLength: 100 })),
                    location: Type.Optional(
                      Type.Union([
                        Type.Object({
                          coordinates: Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            { minItems: 2, maxItems: 2 },
                          ),
                          type: LocationTypeEnumSchema,
                        }),
                        Type.Null(),
                      ]),
                    ),
                    point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
                    postal_code: Type.Optional(Type.String({ maxLength: 100 })),
                    raw_address: Type.Optional(Type.String({ maxLength: 250 })),
                    state: Type.Optional(Type.String({ maxLength: 100 })),
                    street: Type.Optional(Type.String({ maxLength: 200 })),
                  }),
                ),
                assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                assignee_proximity: AssigneeProximityEnumSchema,
                auto_assign: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                barcodes: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
                cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
                category: Type.Optional(TaskCategoryEnumSchema),
                complete_after: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                complete_before: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                completed_at: Type.String({ format: 'date-time', readOnly: true }),
                contact: Type.Optional(NestedContactSchema),
                contact_address: Type.Optional(
                  Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
                ),
                contact_address_external_id: Type.Optional(
                  Type.Union([Type.String({ writeOnly: true }), Type.Null()]),
                ),
                counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                created_at: Type.String({ format: 'date-time', readOnly: true }),
                description: Type.Optional(Type.String()),
                documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                external_id: Type.Optional(
                  Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
                ),
                forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
                issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
                metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
                order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                orderer: Type.Optional(
                  Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
                ),
                orderer_name: Type.String({ readOnly: true }),
                position: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 253402300799,
                        () => 'must be <= 253402300799',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                priority: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= -2147483648,
                        () => 'must be >= -2147483648',
                      ),
                      (value) => Number(value) <= 2147483647,
                      () => 'must be <= 2147483647',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                reference: Type.Optional(Type.String({ maxLength: 100 })),
                route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                scheduled_time: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                signatures: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                size: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= -2147483648,
                            () => 'must be >= -2147483648',
                          ),
                          (value) => Number(value) <= 2147483647,
                          () => 'must be <= 2147483647',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Type.Null(),
                  ]),
                ),
                state: TaskStateEnumSchema,
                trackers: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
                updated_at: Type.String({ format: 'date-time', readOnly: true }),
                url: Type.String({ format: 'uri', readOnly: true }),
              }),
              { writeOnly: true },
            ),
          ),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          url: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedOrderSerializerV2Schema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String({ format: 'uri' })),
          auto_assign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          client: Type.Optional(Type.String({ format: 'uri' })),
          created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          created_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
          description: Type.Optional(Type.String()),
          documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }), { readOnly: true })),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          orderer: Type.Optional(NestedContactSchema),
          reference: Type.Optional(Type.String({ maxLength: 100 })),
          tasks: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
          tasks_data: Type.Optional(
            Type.Array(
              Type.Object({
                account: Type.String({ format: 'uri' }),
                actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                address: Type.Optional(
                  Type.Object({
                    apartment_number: Type.Optional(
                      Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
                    ),
                    city: Type.Optional(Type.String({ maxLength: 100 })),
                    country: Type.Optional(Type.String({ maxLength: 100 })),
                    country_code: Type.Optional(Type.String({ maxLength: 2 })),
                    formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
                    geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
                    geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
                    google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
                    house_number: Type.Optional(Type.String({ maxLength: 100 })),
                    location: Type.Optional(
                      Type.Union([
                        Type.Object({
                          coordinates: Type.Array(
                            Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            { minItems: 2, maxItems: 2 },
                          ),
                          type: LocationTypeEnumSchema,
                        }),
                        Type.Null(),
                      ]),
                    ),
                    point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
                    postal_code: Type.Optional(Type.String({ maxLength: 100 })),
                    raw_address: Type.Optional(Type.String({ maxLength: 250 })),
                    state: Type.Optional(Type.String({ maxLength: 100 })),
                    street: Type.Optional(Type.String({ maxLength: 200 })),
                  }),
                ),
                assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                assignee_proximity: AssigneeProximityEnumSchema,
                auto_assign: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                barcodes: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
                cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
                category: Type.Optional(TaskCategoryEnumSchema),
                complete_after: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                complete_before: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                completed_at: Type.String({ format: 'date-time', readOnly: true }),
                contact: Type.Optional(NestedContactSchema),
                contact_address: Type.Optional(
                  Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
                ),
                contact_address_external_id: Type.Optional(
                  Type.Union([Type.String({ writeOnly: true }), Type.Null()]),
                ),
                counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                created_at: Type.String({ format: 'date-time', readOnly: true }),
                description: Type.Optional(Type.String()),
                documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                external_id: Type.Optional(
                  Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
                ),
                forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
                id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
                issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
                metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
                order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                orderer: Type.Optional(
                  Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
                ),
                orderer_name: Type.String({ readOnly: true }),
                position: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 253402300799,
                        () => 'must be <= 253402300799',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                priority: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= -2147483648,
                        () => 'must be >= -2147483648',
                      ),
                      (value) => Number(value) <= 2147483647,
                      () => 'must be <= 2147483647',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                reference: Type.Optional(Type.String({ maxLength: 100 })),
                route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                scheduled_time: Type.Optional(
                  Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                ),
                signatures: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                size: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= -2147483648,
                            () => 'must be >= -2147483648',
                          ),
                          (value) => Number(value) <= 2147483647,
                          () => 'must be <= 2147483647',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Type.Null(),
                  ]),
                ),
                state: TaskStateEnumSchema,
                trackers: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
                updated_at: Type.String({ format: 'date-time', readOnly: true }),
                url: Type.String({ format: 'uri', readOnly: true }),
              }),
              { writeOnly: true },
            ),
          ),
          updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
