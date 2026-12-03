import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationCountResponse,
  NotificationThreadResponse,
  NotificationThreadListResponse,
  ErrorResponse,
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

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      operationId: 'notifyGetList',
      responses: { '200': NotificationThreadListResponse },
      summary: "List users's notification threads",
      tags: ['notification'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'status-types': Type.Optional(Type.Array(Type.String())),
          'subject-type': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('issue'),
                Type.Literal('pull'),
                Type.Literal('commit'),
                Type.Literal('repository'),
              ]),
            ),
          ),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          before: Type.Optional(Type.String({ format: 'date-time' })),
          page: Type.Optional(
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
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications',
    describeRoute({
      operationId: 'notifyReadList',
      responses: { '205': NotificationThreadListResponse },
      summary: 'Mark notification threads as read, pinned or unread',
      tags: ['notification'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_read_at: Type.Optional(Type.String({ format: 'date-time' })),
          all: Type.Optional(Type.String()),
          'status-types': Type.Optional(Type.Array(Type.String())),
          'to-status': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/new',
    describeRoute({
      operationId: 'notifyNewAvailable',
      responses: { '200': NotificationCountResponse },
      summary: 'Check if unread notifications exist',
      tags: ['notification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/threads/:id',
    describeRoute({
      operationId: 'notifyGetThread',
      responses: { '200': NotificationThreadResponse, default: ErrorResponse },
      summary: 'Get notification thread by ID',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/threads/:id',
    describeRoute({
      operationId: 'notifyReadThread',
      responses: { '205': NotificationThreadResponse, default: ErrorResponse },
      summary: 'Mark notification thread as read by ID',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'to-status': Type.Optional(Type.String({ default: 'read' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
