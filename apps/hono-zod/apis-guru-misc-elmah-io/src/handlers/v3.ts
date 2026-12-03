import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateDeploymentSchema,
  CreateHeartbeatSchema,
  CreateLogSchema,
  CreateMessageSchema,
  SearchSchema,
} from '../components'

export const v3Handler = new Hono()
  .get('/v3/deployments', (c) => { throw new Error('Not implemented') })
  .post('/v3/deployments', sValidator('json', CreateDeploymentSchema), (c) => { throw new Error('Not implemented') })
  .get('/v3/deployments/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v3/deployments/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/heartbeats/:logId/:id',
    sValidator('param', z.object({ id: z.string(), logId: z.string() })),
    sValidator('json', CreateHeartbeatSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/logs', (c) => { throw new Error('Not implemented') })
  .post('/v3/logs', sValidator('json', CreateLogSchema), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id/_diagnose', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:id/_disable', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:id/_enable', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/messages/:logId',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
        query: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        includeHeaders: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator('json', CreateMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_bulk',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator('json', z.array(CreateMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_fix',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/messages/:logId/:id',
    sValidator('param', z.object({ id: z.string(), logId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId/:id',
    sValidator('param', z.object({ id: z.string(), logId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_fix',
    sValidator('param', z.object({ id: z.string(), logId: z.string() })),
    sValidator(
      'query',
      z.object({ markAllAsFixed: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_hide',
    sValidator('param', z.object({ id: z.string(), logId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourcemaps/:logId',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator(
      'form',
      z.object({
        MinifiedJavaScript: z
          .file()
          .meta({
            description:
              'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
          }),
        Path: z
          .url()
          .max(2048)
          .meta({
            description:
              'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
          }),
        SourceMap: z
          .file()
          .meta({
            description:
              'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/uptimechecks', (c) => { throw new Error('Not implemented') })
