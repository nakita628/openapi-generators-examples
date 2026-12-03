import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/allowed_networks/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(
          Type.Object(
            {},
            { description: 'New value of the allowed networks', examples: ['enforce'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        allowed_networks: Type.Optional(
          Type.Object({
            add: Type.Optional(
              Type.Array(Type.Any(), {
                description: 'List of networks to add to existing allowed networks for that server',
                examples: [['192.168.2.0/24', '192.168.0.0/16']],
              }),
            ),
            delete: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'List of networks to remove from existing allowed networks for that server',
                examples: [['162.168.1.0/24']],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({ settingId: Type.String({ examples: ['global_policy_mode'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({ settingId: Type.String({ examples: ['global_policy_mode'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(
          Type.String({ description: 'New value of the setting', examples: ['enforce'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
