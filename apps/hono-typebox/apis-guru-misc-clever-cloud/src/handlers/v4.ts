import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  Schema2Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    tbValidator('param', Type.Object({ matomoId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    tbValidator('query', Type.Object({ keycloakToken: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    tbValidator('param', Type.Object({ configurationProviderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    tbValidator('param', Type.Object({ configurationProviderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    tbValidator('param', Type.Object({ configurationProviderId: Type.String() })),
    tbValidator('json', Type.Array(WannabeEnvVarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    tbValidator('json', WannabeNetworkGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    tbValidator('json', WannabeExternalPeerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    tbValidator(
      'param',
      Type.Object({ ownerId: Type.String(), networkGroupId: Type.String(), peerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    tbValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({
        ownerId: Type.String(),
        networkGroupId: Type.String(),
        memberId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({
        ownerId: Type.String(),
        networkGroupId: Type.String(),
        memberId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    tbValidator(
      'param',
      Type.Object({ ownerId: Type.String(), networkGroupId: Type.String(), peerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    tbValidator(
      'param',
      Type.Object({ ownerId: Type.String(), networkGroupId: Type.String(), peerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    tbValidator(
      'param',
      Type.Object({ ownerId: Type.String(), networkGroupId: Type.String(), peerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    tbValidator(
      'param',
      Type.Object({ ownerId: Type.String(), networkGroupId: Type.String(), peerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    tbValidator('param', Type.Object({ ownerId: Type.String(), networkGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
