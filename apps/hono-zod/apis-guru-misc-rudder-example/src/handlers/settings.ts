import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/allowed_networks/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        value: z
          .object({})
          .meta({ description: 'New value of the allowed networks', examples: ['enforce'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        allowed_networks: z
          .object({
            add: z
              .array(z.any())
              .meta({
                description: 'List of networks to add to existing allowed networks for that server',
                examples: [['192.168.2.0/24', '192.168.0.0/16']],
              })
              .exactOptional(),
            delete: z
              .array(z.any())
              .meta({
                description:
                  'List of networks to remove from existing allowed networks for that server',
                examples: [['162.168.1.0/24']],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/:settingId',
    sValidator(
      'param',
      z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/:settingId',
    sValidator(
      'param',
      z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        value: z
          .string()
          .meta({ description: 'New value of the setting', examples: ['enforce'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
