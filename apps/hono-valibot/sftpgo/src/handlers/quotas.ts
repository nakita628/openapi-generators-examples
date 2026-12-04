import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QuotaUsageSchema, TransferQuotaUsageSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas/users/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/users/:username/scan',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/usage',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          mode: v.pipe(
            v.picklist(['add', 'reset']),
            v.description(
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            ),
            v.metadata({ examples: ['reset'] }),
          ),
        }),
      ),
    ),
    sValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          mode: v.pipe(
            v.picklist(['add', 'reset']),
            v.description(
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            ),
            v.metadata({ examples: ['reset'] }),
          ),
        }),
      ),
    ),
    sValidator('json', TransferQuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotas/folders/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/folders/:name/scan',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/folders/:name/usage',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          mode: v.pipe(
            v.picklist(['add', 'reset']),
            v.description(
              'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
            ),
            v.metadata({ examples: ['reset'] }),
          ),
        }),
      ),
    ),
    sValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
