import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const systemHandler = new Hono()
  .get('/system', (c) => { throw new Error('Not implemented') })
  .get('/system/error_codes', (c) => { throw new Error('Not implemented') })
  .get('/system/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/feeds',
    tbValidator(
      'query',
      Type.Object({
        flush: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sync: Type.Optional(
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
  .put(
    '/system/feeds/:feed',
    tbValidator('param', Type.Object({ feed: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        enabled: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed',
    tbValidator('param', Type.Object({ feed: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed/:group',
    tbValidator('param', Type.Object({ feed: Type.String(), group: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        enabled: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed/:group',
    tbValidator('param', Type.Object({ feed: Type.String(), group: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/policy_spec', (c) => { throw new Error('Not implemented') })
  .get('/system/services', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/services/:servicename',
    tbValidator('param', Type.Object({ servicename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    tbValidator('param', Type.Object({ servicename: Type.String(), hostid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/services/:servicename/:hostid',
    tbValidator('param', Type.Object({ servicename: Type.String(), hostid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    tbValidator('param', Type.Object({ webhook_type: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notification_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('tag_update'),
              Type.Literal('analysis_update'),
              Type.Literal('vuln_update'),
              Type.Literal('policy_eval'),
            ],
            { default: 'tag_update' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
