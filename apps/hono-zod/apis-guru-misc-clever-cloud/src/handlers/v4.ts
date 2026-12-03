import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  Schema2Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    sValidator('param', z.object({ matomoId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    sValidator('query', z.object({ keycloakToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    sValidator('param', z.object({ configurationProviderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator('param', z.object({ configurationProviderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator('param', z.object({ configurationProviderId: z.string() })),
    sValidator('json', z.array(WannabeEnvVarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', z.object({ ownerId: z.string() })),
    sValidator('json', WannabeNetworkGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    sValidator('json', WannabeExternalPeerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    sValidator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    sValidator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
