import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  Schema2Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    sValidator('param', type({ matomoId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    sValidator('query', type({ 'keycloakToken?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    sValidator('param', type({ configurationProviderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator('param', type({ configurationProviderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator('param', type({ configurationProviderId: 'string' })),
    sValidator('json', type(WannabeEnvVarSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', type({ ownerId: 'string' })),
    sValidator('json', WannabeNetworkGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    sValidator('json', WannabeExternalPeerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    sValidator('param', type({ ownerId: 'string', networkGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
