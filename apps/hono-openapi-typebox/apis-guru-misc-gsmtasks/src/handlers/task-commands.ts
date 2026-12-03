import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionEnumSchema,
  LocationTypeEnumSchema,
  PaginatedTaskCommandListSchema,
  TaskCommandSchema,
  TaskCommandStateEnumSchema,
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

export const taskCommandsHandler = new Hono()
  .get(
    '/task_commands/',
    describeRoute({
      operationId: 'task_commands_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskCommandListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskCommandListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accepted_at__date: Type.Optional(Type.String({ format: 'date' })),
          accepted_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          accepted_at__gt: Type.Optional(Type.String()),
          accepted_at__gt_or_isnull: Type.Optional(Type.String()),
          accepted_at__gte: Type.Optional(Type.String()),
          accepted_at__gte_or_isnull: Type.Optional(Type.String()),
          accepted_at__lt: Type.Optional(Type.String()),
          accepted_at__lt_or_isnull: Type.Optional(Type.String()),
          accepted_at__lte: Type.Optional(Type.String()),
          accepted_at__lte_or_isnull: Type.Optional(Type.String()),
          action: Type.Optional(
            Type.Union([
              Type.Literal('update'),
              Type.Literal('reassign'),
              Type.Literal('assign'),
              Type.Literal('accept'),
              Type.Literal('unaccept'),
              Type.Literal('reject'),
              Type.Literal('unassign'),
              Type.Literal('transit'),
              Type.Literal('activate'),
              Type.Literal('complete'),
              Type.Literal('fail'),
              Type.Literal('cancel'),
              Type.Literal('assignee_near'),
              Type.Literal('assignee_away'),
            ]),
          ),
          assignee: Type.Optional(Type.String()),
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
          rejected_at__date: Type.Optional(Type.String({ format: 'date' })),
          rejected_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          rejected_at__gt: Type.Optional(Type.String()),
          rejected_at__gt_or_isnull: Type.Optional(Type.String()),
          rejected_at__gte: Type.Optional(Type.String()),
          rejected_at__gte_or_isnull: Type.Optional(Type.String()),
          rejected_at__lt: Type.Optional(Type.String()),
          rejected_at__lt_or_isnull: Type.Optional(Type.String()),
          rejected_at__lte: Type.Optional(Type.String()),
          rejected_at__lte_or_isnull: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('accepted'),
              Type.Literal('rejected'),
            ]),
          ),
          task: Type.Optional(Type.String()),
          task__account: Type.Optional(Type.String()),
          time: Type.Optional(Type.String()),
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
    '/task_commands/',
    describeRoute({
      operationId: 'task_commands_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskCommandSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskCommandSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaskCommandSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          accepted_at: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          account: Type.String({ format: 'uri', readOnly: true }),
          action: ActionEnumSchema,
          assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          error_message: Type.Optional(Type.String()),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.String({ format: 'uuid', readOnly: true }),
          location: Type.Optional(
            Type.Union([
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
              Type.Null(),
            ]),
          ),
          notes: Type.Optional(Type.String({ description: 'Task command notes' })),
          rejected_at: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          state: Type.Optional(TaskCommandStateEnumSchema),
          task: Type.String({ format: 'uri' }),
          task_data: Type.Optional(
            Type.Object({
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
              metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
              position: Type.Optional(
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
              ),
              scheduled_time: Type.Optional(Type.String({ format: 'date-time' })),
            }),
          ),
          time: Type.String({ format: 'date-time' }),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          url: Type.String({ format: 'uri', readOnly: true }),
          user: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_commands/:id/',
    describeRoute({
      operationId: 'task_commands_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskCommandSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskCommandSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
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
    '/task_commands/:id/',
    describeRoute({
      operationId: 'task_commands_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskCommandSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskCommandSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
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
    validator('json', toStandardSchemaV1(TaskCommandSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          accepted_at: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          account: Type.String({ format: 'uri', readOnly: true }),
          action: ActionEnumSchema,
          assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          error_message: Type.Optional(Type.String()),
          external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
          id: Type.String({ format: 'uuid', readOnly: true }),
          location: Type.Optional(
            Type.Union([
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
              Type.Null(),
            ]),
          ),
          notes: Type.Optional(Type.String({ description: 'Task command notes' })),
          rejected_at: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          state: Type.Optional(TaskCommandStateEnumSchema),
          task: Type.String({ format: 'uri' }),
          task_data: Type.Optional(
            Type.Object({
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
              metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
              position: Type.Optional(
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
              ),
              scheduled_time: Type.Optional(Type.String({ format: 'date-time' })),
            }),
          ),
          time: Type.String({ format: 'date-time' }),
          updated_at: Type.String({ format: 'date-time', readOnly: true }),
          url: Type.String({ format: 'uri', readOnly: true }),
          user: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
