import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LocationTypeEnumSchema,
  PaginatedTimeLocationFeatureListSchema,
  PatchedTimeLocationFeatureSchema,
  TimeLocationFeatureSchema,
  TimeLocationStateEnumSchema,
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

export const timeLocationFeaturesHandler = new Hono()
  .get(
    '/time_location_features/',
    describeRoute({
      operationId: 'time_location_features_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTimeLocationFeatureListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTimeLocationFeatureListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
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
          state: Type.Optional(
            Type.Union([Type.Literal('unknown'), Type.Literal('stopped'), Type.Literal('moving')]),
          ),
          time__date: Type.Optional(Type.String({ format: 'date' })),
          time__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          time__gt: Type.Optional(Type.String()),
          time__gt_or_isnull: Type.Optional(Type.String()),
          time__gte: Type.Optional(Type.String()),
          time__gte_or_isnull: Type.Optional(Type.String()),
          time__lt: Type.Optional(Type.String()),
          time__lt_or_isnull: Type.Optional(Type.String()),
          time__lte: Type.Optional(Type.String()),
          time__lte_or_isnull: Type.Optional(Type.String()),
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
          user: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/time_location_features/',
    describeRoute({
      operationId: 'time_location_features_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TimeLocationFeatureSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            accuracy: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            altitude: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            battery_level: Type.Optional(
              Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
            ),
            created_at: Type.String({ format: 'date-time', readOnly: true }),
            heading: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            id: Type.String({ format: 'uuid', readOnly: true }),
            location: Type.Object({
              coordinates: Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
            model: Type.String({ readOnly: true }),
            source: Type.String({ readOnly: true }),
            speed: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            state: Type.Optional(TimeLocationStateEnumSchema),
            time: Type.String({ format: 'date-time' }),
            updated_at: Type.String({ format: 'date-time', readOnly: true }),
            user: Type.String({ format: 'uri', readOnly: true }),
          },
          {
            description:
              'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TimeLocationFeatureSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            accuracy: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            altitude: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            battery_level: Type.Optional(
              Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
            ),
            created_at: Type.String({ format: 'date-time', readOnly: true }),
            heading: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            id: Type.String({ format: 'uuid', readOnly: true }),
            location: Type.Object({
              coordinates: Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
            model: Type.String({ readOnly: true }),
            source: Type.String({ readOnly: true }),
            speed: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            state: Type.Optional(TimeLocationStateEnumSchema),
            time: Type.String({ format: 'date-time' }),
            updated_at: Type.String({ format: 'date-time', readOnly: true }),
            user: Type.String({ format: 'uri', readOnly: true }),
          },
          {
            description:
              'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TimeLocationFeatureSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedTimeLocationFeatureSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            accuracy: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            altitude: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            battery_level: Type.Optional(
              Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
            ),
            created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
            heading: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
            location: Type.Optional(
              Type.Object({
                coordinates: Type.Array(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
            ),
            model: Type.Optional(Type.String({ readOnly: true })),
            source: Type.Optional(Type.String({ readOnly: true })),
            speed: Type.Optional(
              Type.Union([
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
                Type.Null(),
              ]),
            ),
            state: Type.Optional(TimeLocationStateEnumSchema),
            time: Type.Optional(Type.String({ format: 'date-time' })),
            updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
            user: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
          },
          {
            description:
              'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
