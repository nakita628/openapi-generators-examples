import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddonConfigProviderViewSchema,
  EnvVarSchema,
  Function1RequestContextFutureRouteResultSchema,
  NetworkGroupSchema,
  PeerSchema,
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  WireGuardConfigurationSchema,
  Schema1Schema,
  Schema2Schema,
  AcceptedResponse,
  BadRequestResponse,
  MemberNotFoundResponse,
  NetworkGroupNotFoundResponse,
  PeerNotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    describeRoute({
      operationId: 'getMatomo',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(Function1RequestContextFutureRouteResultSchema) } },
          description: 'default response',
        },
      },
      summary: 'Get Matomo addon',
      tags: ['all', 'addons'],
    }),
    validator('param', z.object({ matomoId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    describeRoute({
      operationId: 'getMatomoKTokenValidation',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(Function1RequestContextFutureRouteResultSchema) } },
          description: 'default response',
        },
      },
      summary: 'Validate a keycloak token',
      tags: ['all'],
    }),
    validator('query', z.object({ keycloakToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    describeRoute({
      operationId: 'getConfigProvider',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddonConfigProviderViewSchema) } },
          description: 'requested config provider object',
        },
        '401': UnauthorizedResponse,
      },
      security: [{}],
      summary: 'Get Addon provider configuration',
      tags: ['all', 'addons'],
    }),
    validator('param', z.object({ configurationProviderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    describeRoute({
      operationId: 'getConfigProviderEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EnvVarSchema)) } },
          description: 'config provider environment variables',
        },
        '401': UnauthorizedResponse,
      },
      security: [{}],
      summary: "Get provider's addon environment",
      tags: ['all', 'addons'],
    }),
    validator('param', z.object({ configurationProviderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    describeRoute({
      operationId: 'updateConfigProviderEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EnvVarSchema)) } },
          description: 'updated config providers environment variables',
        },
        '401': UnauthorizedResponse,
      },
      security: [{}],
      summary: "Update provider's addon environment",
      tags: ['all', 'addons'],
    }),
    validator('param', z.object({ configurationProviderId: z.string() })),
    validator('json', z.array(WannabeEnvVarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    describeRoute({
      description: 'Lists Network Groups from an owner.',
      operationId: 'listNetworkGroups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NetworkGroupSchema)) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      security: [{}],
      summary: 'List Network Groups',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    describeRoute({
      description: 'Creates a Network Group.',
      operationId: 'createNetworkGroup',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NetworkGroupSchema) } },
          description: 'Success',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '409': {
          content: {
            'text/plain; charset=UTF-8': {
              examples: {
                NetworkGroupLabelAlreadyTaken: {
                  $ref: '#/components/examples/NetworkGroupLabelAlreadyTaken',
                },
              },
              schema: resolver(z.string()),
            },
          },
          description: 'Conflict',
        },
      },
      security: [{}],
      summary: 'Create Network Group',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string() })),
    validator('json', WannabeNetworkGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    describeRoute({
      description: 'Gets details of a Network Group.',
      operationId: 'getNetworkGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkGroupSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'Get Network Group',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    describeRoute({
      description: 'Deletes a Network Group.',
      operationId: 'deleteNetworkGroup',
      responses: {
        '204': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'Delete Network Group',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    describeRoute({
      description: 'Adds an external peer to a Network Group.',
      operationId: 'createNetworkGroupExternalPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'text/plain; charset=UTF-8': { schema: resolver(z.string()) } },
          description: 'Bad Request',
        },
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'Add external peer',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    validator('json', WannabeExternalPeerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    describeRoute({
      description: 'Removes an external peer from a Network Group.',
      operationId: 'deleteNetworkGroupExternalPeer',
      responses: { '204': { description: 'Success' }, '401': UnauthorizedResponse },
      security: [{}],
      summary: 'Remove external peer',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    describeRoute({
      description: 'Lists members in a Network Group.',
      operationId: 'listNetworkGroupMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(Schema1Schema)) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'List members',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    describeRoute({
      description: 'Adds a member to a Network Group.',
      operationId: 'createNetworkGroupMember',
      responses: {
        '202': AcceptedResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'Add member',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    validator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    describeRoute({
      description: 'Gets details of a Network Group member.',
      operationId: 'getNetworkGroupMember',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(Schema1Schema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': MemberNotFoundResponse,
      },
      security: [{}],
      summary: 'Get member',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    describeRoute({
      description: 'Removes a member from a Network Group.',
      operationId: 'deleteNetworkGroupMember',
      responses: { '204': { description: 'Success' }, '401': UnauthorizedResponse },
      security: [{}],
      summary: 'Remove member',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    describeRoute({
      description: 'Lists peers in a Network Group.',
      operationId: 'listNetworkGroupPeers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PeerSchema)) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'List peers',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    describeRoute({
      description: 'Gets details of a Network Group peer.',
      operationId: 'getNetworkGroupPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': PeerNotFoundResponse,
      },
      security: [{}],
      summary: 'Get peer',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    describeRoute({
      description: 'Removes a peer from a Network Group.',
      operationId: 'deleteNetworkGroupPeer',
      responses: { '204': { description: 'Success' }, '401': UnauthorizedResponse },
      security: [{}],
      summary: 'Remove peer',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    describeRoute({
      description:
        'Gets the current WireGuard® tunnel configuration file for a Network Group peer.',
      operationId: 'getNetworkGroupWireGuardConfiguration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireGuardConfigurationSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': PeerNotFoundResponse,
      },
      security: [{}],
      summary: 'Get WireGuard® configuration',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    describeRoute({
      description:
        'Gets the current WireGuard® tunnel configuration file for a Network Group peer as a Server Sent Event.',
      operationId: 'getNetworkGroupWireGuardConfigurationStream',
      responses: {
        '200': {
          content: { 'text/event-stream': { schema: resolver(WireGuardConfigurationSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': PeerNotFoundResponse,
      },
      security: [{}],
      summary: 'Get WireGuard® configuration',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator(
      'param',
      z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    describeRoute({
      description: 'Retrieves the current Network Group details as a Server Sent Event.',
      operationId: 'getNetworkGroupStream',
      responses: {
        '200': {
          content: { 'text/event-stream': { schema: resolver(NetworkGroupSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': NetworkGroupNotFoundResponse,
      },
      security: [{}],
      summary: 'Network Group SSE',
      tags: ['all', 'organisations', 'networkgroups'],
    }),
    validator('param', z.object({ ownerId: z.string(), networkGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
