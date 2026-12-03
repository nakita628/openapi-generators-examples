import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const systemHandler = new Hono()
  .get('/system', (c) => { throw new Error('Not implemented') })
  .get('/system/error_codes', (c) => { throw new Error('Not implemented') })
  .get('/system/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/feeds',
    sValidator(
      'query',
      z.object({ flush: z.stringbool().exactOptional(), sync: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed',
    sValidator('param', z.object({ feed: z.string() })),
    sValidator('query', z.object({ enabled: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/system/feeds/:feed', sValidator('param', z.object({ feed: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/system/feeds/:feed/:group',
    sValidator('param', z.object({ feed: z.string(), group: z.string() })),
    sValidator('query', z.object({ enabled: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed/:group',
    sValidator('param', z.object({ feed: z.string(), group: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/policy_spec', (c) => { throw new Error('Not implemented') })
  .get('/system/services', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/services/:servicename',
    sValidator('param', z.object({ servicename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    sValidator('param', z.object({ servicename: z.string(), hostid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/services/:servicename/:hostid',
    sValidator('param', z.object({ servicename: z.string(), hostid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    sValidator('param', z.object({ webhook_type: z.string() })),
    sValidator(
      'query',
      z.object({
        notification_type: z
          .enum(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval'])
          .default('tag_update')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
