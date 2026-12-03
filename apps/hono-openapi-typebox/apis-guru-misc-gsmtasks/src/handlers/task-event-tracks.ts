import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginatedTaskEventTrackListSchema, TaskEventTrackSchema } from '../components'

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

export const taskEventTracksHandler = new Hono()
  .get(
    '/task_event_tracks/',
    describeRoute({
      operationId: 'task_event_tracks_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskEventTrackListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskEventTrackListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_event_tracks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assignee: Type.Optional(Type.String({ format: 'uuid' })),
          assignee__in: Type.Optional(Type.String()),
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
          event: Type.Optional(
            Type.Union([
              Type.Literal('create'),
              Type.Literal('assign'),
              Type.Literal('unassign'),
              Type.Literal('reject'),
              Type.Literal('accept'),
              Type.Literal('unaccept'),
              Type.Literal('transit'),
              Type.Literal('activate'),
              Type.Literal('complete'),
              Type.Literal('fail'),
              Type.Literal('cancel'),
              Type.Literal('assignee_near'),
              Type.Literal('assignee_away'),
              Type.Literal('updated'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
          from_state: Type.Optional(
            Type.Union([
              Type.Literal('unassigned'),
              Type.Literal('assigned'),
              Type.Literal('accepted'),
              Type.Literal('transit'),
              Type.Literal('active'),
              Type.Literal('completed'),
              Type.Literal('failed'),
              Type.Literal('cancelled'),
              Type.Literal('away'),
              Type.Literal('near'),
            ]),
          ),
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
          task: Type.Optional(Type.String({ format: 'uuid' })),
          task__in: Type.Optional(Type.String()),
          to_state: Type.Optional(
            Type.Union([
              Type.Literal('unassigned'),
              Type.Literal('assigned'),
              Type.Literal('accepted'),
              Type.Literal('transit'),
              Type.Literal('active'),
              Type.Literal('completed'),
              Type.Literal('failed'),
              Type.Literal('cancelled'),
              Type.Literal('away'),
              Type.Literal('near'),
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
          user: Type.Optional(Type.String({ format: 'uuid' })),
          user__in: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_event_tracks/:id/',
    describeRoute({
      operationId: 'task_event_tracks_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskEventTrackSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskEventTrackSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_event_tracks'],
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
