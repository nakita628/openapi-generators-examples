import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WorkerTrackSchema } from '../components'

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

export const workerTracksHandler = new Hono().get(
  '/worker_tracks/',
  describeRoute({
    operationId: 'worker_tracks_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(Type.Array(WorkerTrackSchema))),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(Type.Array(WorkerTrackSchema))),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['worker_tracks'],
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
        end_time__date: Type.Optional(Type.String({ format: 'date' })),
        end_time__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        end_time__gt: Type.Optional(Type.String()),
        end_time__gt_or_isnull: Type.Optional(Type.String()),
        end_time__gte: Type.Optional(Type.String()),
        end_time__gte_or_isnull: Type.Optional(Type.String()),
        end_time__lt: Type.Optional(Type.String()),
        end_time__lt_or_isnull: Type.Optional(Type.String()),
        end_time__lte: Type.Optional(Type.String()),
        end_time__lte_or_isnull: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        start_time__date: Type.Optional(Type.String({ format: 'date' })),
        start_time__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        start_time__gt: Type.Optional(Type.String()),
        start_time__gt_or_isnull: Type.Optional(Type.String()),
        start_time__gte: Type.Optional(Type.String()),
        start_time__gte_or_isnull: Type.Optional(Type.String()),
        start_time__lt: Type.Optional(Type.String()),
        start_time__lt_or_isnull: Type.Optional(Type.String()),
        start_time__lte: Type.Optional(Type.String()),
        start_time__lte_or_isnull: Type.Optional(Type.String()),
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
