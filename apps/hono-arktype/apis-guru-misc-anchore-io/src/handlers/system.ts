import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const systemHandler = new Hono()
  .get('/system', (c) => { throw new Error('Not implemented') })
  .get('/system/error_codes', (c) => { throw new Error('Not implemented') })
  .get('/system/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/feeds',
    sValidator(
      'query',
      type({
        'flush?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/feeds/:feed',
    sValidator('param', type({ feed: 'string' })),
    sValidator(
      'query',
      type({
        enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/system/feeds/:feed', sValidator('param', type({ feed: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/system/feeds/:feed/:group',
    sValidator('param', type({ feed: 'string', group: 'string' })),
    sValidator(
      'query',
      type({
        enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/feeds/:feed/:group',
    sValidator('param', type({ feed: 'string', group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/policy_spec', (c) => { throw new Error('Not implemented') })
  .get('/system/services', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/services/:servicename',
    sValidator('param', type({ servicename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/services/:servicename/:hostid',
    sValidator('param', type({ servicename: 'string', hostid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/services/:servicename/:hostid',
    sValidator('param', type({ servicename: 'string', hostid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    sValidator('param', type({ webhook_type: 'string' })),
    sValidator(
      'query',
      type({
        'notification_type?': "'tag_update' | 'analysis_update' | 'vuln_update' | 'policy_eval'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
