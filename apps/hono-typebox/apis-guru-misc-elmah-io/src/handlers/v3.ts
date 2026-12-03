import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateDeploymentSchema,
  CreateHeartbeatSchema,
  CreateLogSchema,
  CreateMessageSchema,
  SearchSchema,
} from '../components'

export const v3Handler = new Hono()
  .get('/v3/deployments', (c) => { throw new Error('Not implemented') })
  .post('/v3/deployments', tbValidator('json', CreateDeploymentSchema), (c) => { throw new Error('Not implemented') })
  .get('/v3/deployments/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v3/deployments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/heartbeats/:logId/:id',
    tbValidator('param', Type.Object({ id: Type.String(), logId: Type.String() })),
    tbValidator('json', CreateHeartbeatSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/logs', (c) => { throw new Error('Not implemented') })
  .post('/v3/logs', tbValidator('json', CreateLogSchema), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/logs/:id/_diagnose',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:id/_disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v3/logs/:id/_enable', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/messages/:logId',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        includeHeaders: Type.Optional(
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
  .post(
    '/v3/messages/:logId',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator('json', CreateMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_bulk',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator('json', Type.Array(CreateMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_fix',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/messages/:logId/:id',
    tbValidator('param', Type.Object({ id: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId/:id',
    tbValidator('param', Type.Object({ id: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_fix',
    tbValidator('param', Type.Object({ id: Type.String(), logId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        markAllAsFixed: Type.Optional(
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
  .post(
    '/v3/messages/:logId/:id/_hide',
    tbValidator('param', Type.Object({ id: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourcemaps/:logId',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        MinifiedJavaScript: Type.String({
          description:
            'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
        }),
        Path: Type.String({
          format: 'uri',
          maxLength: 2048,
          description:
            'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
        }),
        SourceMap: Type.String({
          description:
            'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/uptimechecks', (c) => { throw new Error('Not implemented') })
