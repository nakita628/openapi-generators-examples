import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications',
    tbValidator(
      'query',
      Type.Object({
        last_read_at: Type.Optional(Type.String({ format: 'date-time' })),
        all: Type.Optional(Type.String()),
        'status-types': Type.Optional(Type.Array(Type.String())),
        'to-status': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notifications/new', (c) => { throw new Error('Not implemented') })
  .get(
    '/notifications/threads/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/threads/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'to-status': Type.Optional(Type.String({ default: 'read' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
