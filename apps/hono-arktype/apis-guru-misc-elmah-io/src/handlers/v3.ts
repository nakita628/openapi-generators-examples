import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/v3/deployments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v3/deployments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/heartbeats/:logId/:id',
    sValidator('param', type({ id: 'string', logId: 'string' })),
    sValidator('json', CreateHeartbeatSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/logs', (c) => { throw new Error('Not implemented') })
  .post('/v3/logs', sValidator('json', CreateLogSchema), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v3/logs/:id/_diagnose', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:id/_disable', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v3/logs/:id/_enable', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/messages/:logId',
    sValidator('param', type({ logId: 'string' })),
    sValidator(
      'query',
      type({
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'query?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'includeHeaders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId',
    sValidator('param', type({ logId: 'string' })),
    sValidator('json', CreateMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId',
    sValidator('param', type({ logId: 'string' })),
    sValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_bulk',
    sValidator('param', type({ logId: 'string' })),
    sValidator('json', type(CreateMessageSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_fix',
    sValidator('param', type({ logId: 'string' })),
    sValidator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/messages/:logId/:id',
    sValidator('param', type({ id: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId/:id',
    sValidator('param', type({ id: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_fix',
    sValidator('param', type({ id: 'string', logId: 'string' })),
    sValidator(
      'query',
      type({
        'markAllAsFixed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_hide',
    sValidator('param', type({ id: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourcemaps/:logId',
    sValidator('param', type({ logId: 'string' })),
    sValidator(
      'form',
      type({
        MinifiedJavaScript: type('File').describe(
          'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
        ),
        Path: type('string.url')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
          ),
        SourceMap: type('File').describe(
          'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/uptimechecks', (c) => { throw new Error('Not implemented') })
