import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginatedTaskAddressFeatureListSchema, TaskAddressFeatureSchema } from '../components'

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

export const taskAddressFeaturesHandler = new Hono()
  .get(
    '/task_address_features/',
    describeRoute({
      operationId: 'task_address_features_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskAddressFeatureListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskAddressFeatureListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_address_features'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          assignee: Type.Optional(Type.String()),
          category: Type.Optional(
            Type.Union([
              Type.Literal('assignment'),
              Type.Literal('pick_up'),
              Type.Literal('drop_off'),
              Type.Literal('warehouse'),
            ]),
          ),
          complete_after__date: Type.Optional(Type.String({ format: 'date' })),
          complete_after__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          complete_after__gt: Type.Optional(Type.String()),
          complete_after__gt_or_isnull: Type.Optional(Type.String()),
          complete_after__gte: Type.Optional(Type.String()),
          complete_after__gte_or_isnull: Type.Optional(Type.String()),
          complete_after__lt: Type.Optional(Type.String()),
          complete_after__lt_or_isnull: Type.Optional(Type.String()),
          complete_after__lte: Type.Optional(Type.String()),
          complete_after__lte_or_isnull: Type.Optional(Type.String()),
          complete_before__date: Type.Optional(Type.String({ format: 'date' })),
          complete_before__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          complete_before__gt: Type.Optional(Type.String()),
          complete_before__gt_or_isnull: Type.Optional(Type.String()),
          complete_before__gte: Type.Optional(Type.String()),
          complete_before__gte_or_isnull: Type.Optional(Type.String()),
          complete_before__lt: Type.Optional(Type.String()),
          complete_before__lt_or_isnull: Type.Optional(Type.String()),
          complete_before__lte: Type.Optional(Type.String()),
          complete_before__lte_or_isnull: Type.Optional(Type.String()),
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
          owner: Type.Optional(Type.String()),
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
          position__date: Type.Optional(Type.String({ format: 'date' })),
          position__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          position__gt: Type.Optional(Type.String()),
          position__gt_or_isnull: Type.Optional(Type.String()),
          position__gte: Type.Optional(Type.String()),
          position__gte_or_isnull: Type.Optional(Type.String()),
          position__lt: Type.Optional(Type.String()),
          position__lt_or_isnull: Type.Optional(Type.String()),
          position__lte: Type.Optional(Type.String()),
          position__lte_or_isnull: Type.Optional(Type.String()),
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
  .get(
    '/task_address_features/:id/',
    describeRoute({
      operationId: 'task_address_features_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskAddressFeatureSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskAddressFeatureSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_address_features'],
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
