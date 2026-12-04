import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QuotaUsageSchema, TransferQuotaUsageSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas/users/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/users/:username/scan',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/usage',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TransferQuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotas/folders/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/folders/:name/scan',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/folders/:name/usage',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
