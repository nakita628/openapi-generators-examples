import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginatedTaskEventSerializerV2ListSchema,
  TaskEventSerializerV2Schema,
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

export const taskEventsHandler = new Hono()
  .get(
    '/task_events/',
    describeRoute({
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
      operationId: 'task_events_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskEventSerializerV2ListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskEventSerializerV2ListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          event__in: Type.Optional(Type.String()),
          field: Type.Optional(
            Type.Union([
              Type.Literal(''),
              Type.Literal('state'),
              Type.Literal('assignee_proximity'),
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
          from_state__in: Type.Optional(Type.String()),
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
          task: Type.Optional(Type.String()),
          task__account: Type.Optional(Type.String()),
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
          to_state__in: Type.Optional(Type.String()),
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
  .get(
    '/task_events/:id/',
    describeRoute({
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
      operationId: 'task_events_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskEventSerializerV2Schema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(TaskEventSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_events'],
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
