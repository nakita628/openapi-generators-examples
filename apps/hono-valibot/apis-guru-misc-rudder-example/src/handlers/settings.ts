import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/allowed_networks/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          value: v.pipe(
            v.object({}),
            v.description('New value of the allowed networks'),
            v.metadata({ examples: ['enforce'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          allowed_networks: v.partial(
            v.object({
              add: v.pipe(
                v.array(v.any()),
                v.description(
                  'List of networks to add to existing allowed networks for that server',
                ),
                v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
              ),
              delete: v.pipe(
                v.array(v.any()),
                v.description(
                  'List of networks to remove from existing allowed networks for that server',
                ),
                v.metadata({ examples: [['162.168.1.0/24']] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/:settingId',
    sValidator(
      'param',
      v.object({ settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/:settingId',
    sValidator(
      'param',
      v.object({ settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          value: v.pipe(
            v.string(),
            v.description('New value of the setting'),
            v.metadata({ examples: ['enforce'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
