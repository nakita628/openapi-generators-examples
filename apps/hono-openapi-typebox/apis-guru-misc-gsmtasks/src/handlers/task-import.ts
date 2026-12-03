import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginatedTasksBackgroundImportListSchema,
  TasksBackgroundImportSchema,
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

export const taskImportHandler = new Hono()
  .get(
    '/task_import/',
    describeRoute({
      operationId: 'task_import_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTasksBackgroundImportListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTasksBackgroundImportListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_import'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          completed_at__date: Type.Optional(Type.String({ format: 'date' })),
          completed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          completed_at__gt: Type.Optional(Type.String()),
          completed_at__gt_or_isnull: Type.Optional(Type.String()),
          completed_at__gte: Type.Optional(Type.String()),
          completed_at__gte_or_isnull: Type.Optional(Type.String()),
          completed_at__lt: Type.Optional(Type.String()),
          completed_at__lt_or_isnull: Type.Optional(Type.String()),
          completed_at__lte: Type.Optional(Type.String()),
          completed_at__lte_or_isnull: Type.Optional(Type.String()),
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
          failed_at__date: Type.Optional(Type.String({ format: 'date' })),
          failed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          failed_at__gt: Type.Optional(Type.String()),
          failed_at__gt_or_isnull: Type.Optional(Type.String()),
          failed_at__gte: Type.Optional(Type.String()),
          failed_at__gte_or_isnull: Type.Optional(Type.String()),
          failed_at__lt: Type.Optional(Type.String()),
          failed_at__lt_or_isnull: Type.Optional(Type.String()),
          failed_at__lte: Type.Optional(Type.String()),
          failed_at__lte_or_isnull: Type.Optional(Type.String()),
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
          started_at__date: Type.Optional(Type.String({ format: 'date' })),
          started_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          started_at__gt: Type.Optional(Type.String()),
          started_at__gt_or_isnull: Type.Optional(Type.String()),
          started_at__gte: Type.Optional(Type.String()),
          started_at__gte_or_isnull: Type.Optional(Type.String()),
          started_at__lt: Type.Optional(Type.String()),
          started_at__lt_or_isnull: Type.Optional(Type.String()),
          started_at__lte: Type.Optional(Type.String()),
          started_at__lte_or_isnull: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('started'),
              Type.Literal('completed'),
              Type.Literal('failed'),
            ]),
          ),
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
    '/task_import/',
    describeRoute({
      operationId: 'task_import_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TasksBackgroundImportSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TasksBackgroundImportSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_import'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TasksBackgroundImportSchema)),
    validator('form', toStandardSchemaV1(TasksBackgroundImportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_import/:id/',
    describeRoute({
      operationId: 'task_import_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TasksBackgroundImportSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TasksBackgroundImportSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_import'],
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
