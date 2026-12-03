import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const agentWorkersHandler = new Hono()
  .post(
    '/agent_workers/create_agent_token',
    tbValidator(
      'json',
      Type.Object({
        worker_group: Type.String(),
        tags: Type.Array(Type.String()),
        exp: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/blacklist_token',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The agent token to blacklist' }),
        expires_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Optional expiration date for the blacklist entry',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/remove_blacklist_token',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The agent token to remove from blacklist' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_workers/list_blacklisted_tokens',
    tbValidator(
      'query',
      Type.Object({
        include_expired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agent_workers/get_min_version', (c) => { throw new Error('Not implemented') })
