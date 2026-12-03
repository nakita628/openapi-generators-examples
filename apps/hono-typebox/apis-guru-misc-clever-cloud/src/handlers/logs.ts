import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const logsHandler = new Hono()
  .get('/logs/drains', (c) => { throw new Error('Not implemented') })
  .put(
    '/logs/drains/:drainId',
    tbValidator('param', Type.Object({ drainId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-chunked/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        download: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-socket/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        filter: Type.Optional(Type.String()),
        deployment_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        filter: Type.Optional(Type.String()),
        deployment_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/:appId/drains',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains/:idOrUrl',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/:appId/sse', tbValidator('param', Type.Object({ appId: Type.String() })), (c) => { throw new Error('Not implemented') })
