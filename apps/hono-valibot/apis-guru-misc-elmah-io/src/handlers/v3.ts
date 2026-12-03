import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/v3/deployments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v3/deployments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/heartbeats/:logId/:id',
    sValidator('param', v.object({ id: v.string(), logId: v.string() })),
    sValidator('json', CreateHeartbeatSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/logs', (c) => { throw new Error('Not implemented') })
  .post('/v3/logs', sValidator('json', CreateLogSchema), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id/_diagnose', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:id/_disable', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:id/_enable', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/messages/:logId',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
        query: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        includeHeaders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator('json', CreateMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_bulk',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator('json', v.array(CreateMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_fix',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/messages/:logId/:id',
    sValidator('param', v.object({ id: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId/:id',
    sValidator('param', v.object({ id: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_fix',
    sValidator('param', v.object({ id: v.string(), logId: v.string() })),
    sValidator(
      'query',
      v.object({
        markAllAsFixed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_hide',
    sValidator('param', v.object({ id: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourcemaps/:logId',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator(
      'form',
      v.object({
        MinifiedJavaScript: v.pipe(
          v.file(),
          v.description(
            'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
          ),
        ),
        Path: v.pipe(
          v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
          v.description(
            'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
          ),
        ),
        SourceMap: v.pipe(
          v.file(),
          v.description(
            'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/uptimechecks', (c) => { throw new Error('Not implemented') })
