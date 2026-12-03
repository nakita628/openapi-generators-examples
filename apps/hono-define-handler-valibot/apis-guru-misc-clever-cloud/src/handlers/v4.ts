import { Hono } from 'hono'
import {
  getV4AddonProvidersAddonMatomoAddonsMatomoIdHandler,
  getV4AddonProvidersAddonMatomoTokenValidateHandler,
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdHandler,
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler,
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler,
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler,
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler,
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersHandler,
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler,
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler,
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler,
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamHandler,
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamHandler,
} from '../routes'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    getV4AddonProvidersAddonMatomoAddonsMatomoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    getV4AddonProvidersAddonMatomoTokenValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
