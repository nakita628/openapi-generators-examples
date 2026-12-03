import { Elysia, t } from 'elysia'
import {
  AddonConfigProviderViewSchema,
  EnvVarSchema,
  NetworkGroupSchema,
  PeerSchema,
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  WireGuardConfigurationSchema,
  Schema1Schema,
  Schema2Schema,
} from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({
    AddonConfigProviderView: AddonConfigProviderViewSchema,
    EnvVar: EnvVarSchema,
    NetworkGroup: NetworkGroupSchema,
    Peer: PeerSchema,
    WannabeEnvVar: WannabeEnvVarSchema,
    WannabeExternalPeer: WannabeExternalPeerSchema,
    WannabeNetworkGroup: WannabeNetworkGroupSchema,
    WireGuardConfiguration: WireGuardConfigurationSchema,
    Schema1: Schema1Schema,
    Schema2: Schema2Schema,
  })
  .get('/v4/addon-providers/addon-matomo/addons/:matomoId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.getMatomoParams,
    response: { default: t.Void() },
    detail: { tags: ['all', 'addons'], summary: 'Get Matomo addon', operationId: 'getMatomo' },
  })
  .get('/v4/addon-providers/addon-matomo/token/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.getMatomoKTokenValidationQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      summary: 'Validate a keycloak token',
      operationId: 'getMatomoKTokenValidation',
    },
  })
  .get('/v4/addon-providers/config-provider/addons/:configurationProviderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.getConfigProviderParams,
    response: { 200: 'AddonConfigProviderView', 401: t.Void() },
    detail: {
      tags: ['all', 'addons'],
      summary: 'Get Addon provider configuration',
      operationId: 'getConfigProvider',
      security: [{}],
    },
  })
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getConfigProviderEnvParams,
      response: { 200: V4Model.getConfigProviderEnvResponse200, 401: t.Void() },
      detail: {
        tags: ['all', 'addons'],
        summary: "Get provider's addon environment",
        operationId: 'getConfigProviderEnv',
        security: [{}],
      },
    },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V4Model.updateConfigProviderEnvParams,
      body: V4Model.updateConfigProviderEnvBody,
      response: { 200: V4Model.updateConfigProviderEnvResponse200, 401: t.Void() },
      detail: {
        tags: ['all', 'addons'],
        summary: "Update provider's addon environment",
        operationId: 'updateConfigProviderEnv',
        security: [{}],
      },
    },
  )
  .get('/v4/networkgroups/organisations/:ownerId/networkgroups', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.listNetworkGroupsParams,
    response: { 200: V4Model.listNetworkGroupsResponse200, 401: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'List Network Groups',
      description: 'Lists Network Groups from an owner.',
      operationId: 'listNetworkGroups',
      security: [{}],
    },
  })
  .post('/v4/networkgroups/organisations/:ownerId/networkgroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.createNetworkGroupParams,
    body: 'WannabeNetworkGroup',
    response: { 201: 'NetworkGroup', 400: t.Void(), 401: t.Void(), 409: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Create Network Group',
      description: 'Creates a Network Group.',
      operationId: 'createNetworkGroup',
      security: [{}],
    },
  })
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getNetworkGroupParams,
      response: { 200: 'NetworkGroup', 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get Network Group',
        description: 'Gets details of a Network Group.',
        operationId: 'getNetworkGroup',
        security: [{}],
      },
    },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.deleteNetworkGroupParams,
      response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Delete Network Group',
        description: 'Deletes a Network Group.',
        operationId: 'deleteNetworkGroup',
        security: [{}],
      },
    },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V4Model.createNetworkGroupExternalPeerParams,
      body: 'WannabeExternalPeer',
      response: { 200: 'Peer', 400: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Add external peer',
        description: 'Adds an external peer to a Network Group.',
        operationId: 'createNetworkGroupExternalPeer',
        security: [{}],
      },
    },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.deleteNetworkGroupExternalPeerParams,
      response: { 204: t.Void(), 401: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Remove external peer',
        description: 'Removes an external peer from a Network Group.',
        operationId: 'deleteNetworkGroupExternalPeer',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.listNetworkGroupMembersParams,
      response: { 200: V4Model.listNetworkGroupMembersResponse200, 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'List members',
        description: 'Lists members in a Network Group.',
        operationId: 'listNetworkGroupMembers',
        security: [{}],
      },
    },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V4Model.createNetworkGroupMemberParams,
      body: 'Schema2',
      response: { 202: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Add member',
        description: 'Adds a member to a Network Group.',
        operationId: 'createNetworkGroupMember',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getNetworkGroupMemberParams,
      response: { 200: 'Schema1', 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get member',
        description: 'Gets details of a Network Group member.',
        operationId: 'getNetworkGroupMember',
        security: [{}],
      },
    },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.deleteNetworkGroupMemberParams,
      response: { 204: t.Void(), 401: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Remove member',
        description: 'Removes a member from a Network Group.',
        operationId: 'deleteNetworkGroupMember',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.listNetworkGroupPeersParams,
      response: { 200: V4Model.listNetworkGroupPeersResponse200, 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'List peers',
        description: 'Lists peers in a Network Group.',
        operationId: 'listNetworkGroupPeers',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getNetworkGroupPeerParams,
      response: { 200: 'Peer', 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get peer',
        description: 'Gets details of a Network Group peer.',
        operationId: 'getNetworkGroupPeer',
        security: [{}],
      },
    },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.deleteNetworkGroupPeerParams,
      response: { 204: t.Void(), 401: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Remove peer',
        description: 'Removes a peer from a Network Group.',
        operationId: 'deleteNetworkGroupPeer',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getNetworkGroupWireGuardConfigurationParams,
      response: { 200: 'WireGuardConfiguration', 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get WireGuard® configuration',
        description:
          'Gets the current WireGuard® tunnel configuration file for a Network Group peer.',
        operationId: 'getNetworkGroupWireGuardConfiguration',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getNetworkGroupWireGuardConfigurationStreamParams,
      response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Get WireGuard® configuration',
        description:
          'Gets the current WireGuard® tunnel configuration file for a Network Group peer as a Server Sent Event.',
        operationId: 'getNetworkGroupWireGuardConfigurationStream',
        security: [{}],
      },
    },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getNetworkGroupStreamParams,
      response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['all', 'organisations', 'networkgroups'],
        summary: 'Network Group SSE',
        description: 'Retrieves the current Network Group details as a Server Sent Event.',
        operationId: 'getNetworkGroupStream',
        security: [{}],
      },
    },
  )
