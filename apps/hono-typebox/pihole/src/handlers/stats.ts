import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const statsHandler = new Hono()
  .get('/stats/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/upstreams', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/upstreams', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/top_domains',
    tbValidator(
      'query',
      Type.Object({
        blocked: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        count: Type.Optional(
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
  .get('/stats/database/top_domains', (c) => { throw new Error('Not implemented') })
  .get('/stats/top_clients', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/top_clients', (c) => { throw new Error('Not implemented') })
  .get('/stats/query_types', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/query_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/recent_blocked',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
