import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { QuotaUsageSchema, TransferQuotaUsageSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas/users/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/users/:username/scan',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/usage',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([Type.Literal('add'), Type.Literal('reset')], {
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          }),
        ),
      }),
    ),
    tbValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([Type.Literal('add'), Type.Literal('reset')], {
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          }),
        ),
      }),
    ),
    tbValidator('json', TransferQuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotas/folders/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/folders/:name/scan',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/folders/:name/usage',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([Type.Literal('add'), Type.Literal('reset')], {
            description:
              'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          }),
        ),
      }),
    ),
    tbValidator('json', QuotaUsageSchema),
    (c) => { throw new Error('Not implemented') },
  )
