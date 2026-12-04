import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QuotaUsageSchema, TransferQuotaUsageSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas/users/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/users/:username/scan',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/usage',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'mode?': type("'add' | 'reset'").describe(
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        ),
      }),
    ),
    sValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'mode?': type("'add' | 'reset'").describe(
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        ),
      }),
    ),
    sValidator('json', TransferQuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotas/folders/scans', (c) => { throw new Error('Not implemented') })
  .post('/quotas/folders/:name/scan', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/quotas/folders/:name/usage',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'mode?': type("'add' | 'reset'").describe(
          'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
        ),
      }),
    ),
    sValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
