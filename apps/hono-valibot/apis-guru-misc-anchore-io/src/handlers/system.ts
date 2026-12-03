import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const systemHandler = new Hono()
  .get('/system', (c) => { throw new Error('Not implemented') })
  .get('/system/error_codes', (c) => { throw new Error('Not implemented') })
  .get('/system/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/feeds',
    sValidator(
      'query',
      v.partial(
        v.object({
          flush: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sync: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed',
    sValidator('param', v.object({ feed: v.string() })),
    sValidator(
      'query',
      v.object({
        enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/system/feeds/:feed', sValidator('param', v.object({ feed: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/system/feeds/:feed/:group',
    sValidator('param', v.object({ feed: v.string(), group: v.string() })),
    sValidator(
      'query',
      v.object({
        enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed/:group',
    sValidator('param', v.object({ feed: v.string(), group: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/policy_spec', (c) => { throw new Error('Not implemented') })
  .get('/system/services', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/services/:servicename',
    sValidator('param', v.object({ servicename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    sValidator('param', v.object({ servicename: v.string(), hostid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/services/:servicename/:hostid',
    sValidator('param', v.object({ servicename: v.string(), hostid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    sValidator('param', v.object({ webhook_type: v.string() })),
    sValidator(
      'query',
      v.object({
        notification_type: v.optional(
          v.picklist(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval']),
          'tag_update',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
