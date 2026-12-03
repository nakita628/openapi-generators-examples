import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  Schema2Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    sValidator('param', v.object({ matomoId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    sValidator('query', v.partial(v.object({ keycloakToken: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    sValidator('param', v.object({ configurationProviderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator('param', v.object({ configurationProviderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator('param', v.object({ configurationProviderId: v.string() })),
    sValidator('json', v.array(WannabeEnvVarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', v.object({ ownerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', v.object({ ownerId: v.string() })),
    sValidator('json', WannabeNetworkGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    sValidator('json', WannabeExternalPeerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    sValidator(
      'param',
      v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    sValidator('param', v.object({ ownerId: v.string(), networkGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
