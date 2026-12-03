import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  CertificateRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientRepresentationSchema,
  ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ClientScopeRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CredentialRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeyStoreConfigSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  PartialImportRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  RoleRepresentationSchema,
  SynchronizationResultSchema,
  TestLdapConnectionRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../components'

export const realmHandler = new Hono()
  .get(
    '/:realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(RealmRepresentationSchema) } },
          description: 'success',
        },
      },
      summary:
        'Get the top-level representation of the realm   It will not include nested information like User and Client representations.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Update the top-level information of the realm   Any user, roles or client information in the representation  will be ignored.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the realm',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/admin-events',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(AdminEventRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary:
        'Get admin events   Returns all admin events, or filters events based on URL query parameters listed here',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          authClient: v.string(),
          authIpAddress: v.string(),
          authRealm: v.string(),
          authUser: v.string(),
          dateFrom: v.string(),
          dateTo: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          operationTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          resourcePath: v.string(),
          resourceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/admin-events',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete all admin events',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Clear any user login failures for all users   This can release temporary disabled users',
      tags: ['Attack Detection'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/attack-detection/brute-force/users/:userId',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary: 'Get status of a username in brute force detection',
      tags: ['Attack Detection'],
    }),
    validator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users/:userId',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Clear any user login failures for the user   This can release temporary disabled user',
      tags: ['Attack Detection'],
    }),
    validator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/authenticator-providers',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary: 'Get authenticator providers   Returns a list of authenticator providers.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/client-authenticator-providers',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary:
        'Get client authenticator providers   Returns a list of client authenticator providers.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config-description/:providerId',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(AuthenticatorConfigInfoRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Get authenticator provider’s configuration description',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(AuthenticatorConfigRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Get authenticator configuration',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/config/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update authenticator configuration',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/config/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete authenticator configuration',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add new authentication execution',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/executions/:executionId',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Get Single Execution',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/executions/:executionId',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete execution',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/config',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update execution with new configuration',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    validator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/lower-priority',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Lower execution’s priority',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/raise-priority',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Raise execution’s priority',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(v.array(AuthenticationFlowRepresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      summary: 'Get authentication flows   Returns a list of authentication flows.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new authentication flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/copy',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        "Copy existing authentication flow under a new name   The new name is given as 'newName' attribute of the passed JSON object",
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:flowAlias/executions',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Get authentication executions for a flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:flowAlias/executions',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update authentication executions of a flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/execution',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add new authentication execution to a flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/flow',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add new flow with new execution to existing flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(AuthenticationFlowRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Get authentication flow for id',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update an authentication flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/flows/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete an authentication flow',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-action-providers',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary: 'Get form action providers   Returns a list of form action providers.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-providers',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary: 'Get form providers   Returns a list of form providers.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/per-client-config-description',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary: 'Get configuration descriptions for all clients',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/register-required-action',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Register a new required actions',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(v.array(RequiredActionProviderRepresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      summary: 'Get required actions   Returns a list of required actions.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions/:alias',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(RequiredActionProviderRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Get required action for alias',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/required-actions/:alias',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update required action',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/required-actions/:alias',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete required action',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/lower-priority',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Lower required action’s priority',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/raise-priority',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Raise required action’s priority',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/unregistered-required-actions',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary:
        'Get unregistered required actions   Returns a list of unregistered required actions.',
      tags: ['Authentication Management'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-keys-cache',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Clear cache of external public keys (Public keys of clients or Identity providers)',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-realm-cache',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Clear realm cache',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-user-cache',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Clear user cache',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-description-converter',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ClientRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Base path for importing clients under this realm.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-registration-policy/providers',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ComponentTypeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Base path for retrieve providers with the configProperties properly filled',
      tags: ['Client Registration Policy'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary:
        'Get client scopes belonging to the realm   Returns a list of client scopes belonging to the realm',
      tags: ['Client Scopes'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new client scope   Client Scope’s name must be unique!',
      tags: ['Client Scopes'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ProtocolMapperRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get mapper by id',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the mapper',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the mapper',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ClientScopeRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get representation of the client scope',
      tags: ['Client Scopes'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the client scope',
      tags: ['Client Scopes'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the client scope',
      tags: ['Client Scopes'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/add-models',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create multiple mappers',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get mappers',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a mapper',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/protocol/:protocol',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get mappers by name for a specific protocol',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), protocol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get all scope mappings for the client',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add client-level roles to the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove client-level roles from the client’s scope.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles associated with the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add a set of realm-level roles to the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove a set of realm-level roles from the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles that are available to attach to this client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-session-stats',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary: 'Get client session stats   Returns a JSON map.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ClientRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary:
        'Get clients belonging to the realm   Returns a list of clients belonging to the realm',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          clientId: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          viewableOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new client   Client’s client_id must be unique!',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients-initial-access',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(v.array(ClientInitialAccessPresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      tags: ['Client Initial Access'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients-initial-access',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ClientInitialAccessPresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Create a new initial access token.',
      tags: ['Client Initial Access'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients-initial-access/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      tags: ['Client Initial Access'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ProtocolMapperRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get mapper by id',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the mapper',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the mapper',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ClientRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get representation of the client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/certificates/:attr',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get key info',
      tags: ['Client Attribute Certificate'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/download',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/octet-stream': { schema: resolver(v.string()) } },
          description: 'success',
        },
      },
      summary: 'Get a keystore file for the client, containing private key and public certificate',
      tags: ['Client Attribute Certificate'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    validator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Generate a new certificate with new key pair',
      tags: ['Client Attribute Certificate'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate-and-download',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/octet-stream': { schema: resolver(v.string()) } },
          description: 'success',
        },
      },
      summary:
        'Generate a new keypair and certificate, and get the private key file   Generates a keypair and certificate and serves the private key in a specified keystore format.',
      tags: ['Client Attribute Certificate'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    validator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Upload certificate and eventually private key',
      tags: ['Client Attribute Certificate'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload-certificate',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(CertificateRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Upload only certificate, not private key',
      tags: ['Client Attribute Certificate'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/client-secret',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(CredentialRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get the client secret',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/client-secret',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(CredentialRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Generate a new secret for the client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/default-client-scopes',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get default client scopes.',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Clients'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Clients'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/generate-example-access-token',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(AccessTokenSchema) } },
          description: 'success',
        },
      },
      summary: 'Create JSON with payload of example access token',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ scope: v.string(), userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/protocol-mappers',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(
                v.array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema),
              ),
            },
          },
          description: 'success',
        },
      },
      summary:
        'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      v.object({ realm: v.string(), id: v.string(), roleContainerId: v.string() }),
    ),
    validator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get roles, which this client doesn’t have scope for and can’t have them in the accessToken issued for him.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      v.object({ realm: v.string(), id: v.string(), roleContainerId: v.string() }),
    ),
    validator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/installation/providers/:providerId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Clients'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/nodes',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Register a cluster node with the client   Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle  by sending registration request to Keycloak',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/nodes/:node',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Unregister a cluster node from the client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), node: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-session-count',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary:
        'Get application offline session count   Returns a number of offline user sessions associated with this client   {      "count": number  }',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-sessions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary:
        'Get offline sessions for client   Returns a list of offline user sessions associated with this client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/optional-client-scopes',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get optional client scopes.',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Clients'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Clients'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/add-models',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create multiple mappers',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/models',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get mappers',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/models',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a mapper',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/protocol/:protocol',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ProtocolMapperRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get mappers by name for a specific protocol',
      tags: ['Protocol Mappers'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), protocol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/push-revocation',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(GlobalRequestResultSchema) } },
          description: 'success',
        },
      },
      summary:
        'Push the client’s revocation policy to its admin URL   If the client has an admin URL, push revocation policy to it.',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/registration-access-token',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ClientRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Generate a new registration access token for the client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get all roles for the realm or client',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new role for the realm or client',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(RoleRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get a role by name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update a role by name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete a role by name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get composites of the role',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles/:role-name/composites',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add a composite to the role',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name/composites',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove roles from the role’s composite',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'An app-level roles for the specified app for the role’s composite',
      tags: ['Roles'],
    }),
    validator(
      'param',
      v.object({ realm: v.string(), id: v.string(), 'role-name': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles of the role’s composite',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/groups',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Return List of Groups that have the specified role name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/users',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Return List of Users that have the specified role name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get all scope mappings for the client',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add client-level roles to the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove client-level roles from the client’s scope.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles associated with the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add a set of realm-level roles to the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove a set of realm-level roles from the client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles that are available to attach to this client’s scope',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
      tags: ['Scope Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/service-account-user',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(UserRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get a user dedicated to the service account',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/session-count',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary:
        'Get application session count   Returns a number of user sessions associated with this client   {      "count": number  }',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/test-nodes-available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(GlobalRequestResultSchema) } },
          description: 'success',
        },
      },
      summary:
        "Test if registered cluster nodes are available   Tests availability by sending 'ping' request to all cluster nodes.",
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/user-sessions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary:
        'Get user sessions for client   Returns a list of user sessions associated with this client',
      tags: ['Clients'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ComponentRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      tags: ['Component'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(v.object({ name: v.string(), parent: v.string(), type: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/components',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Component'] }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(ComponentRepresentationSchema) } },
          description: 'success',
        },
      },
      tags: ['Component'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/components/:id',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Component'] }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/components/:id',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Component'] }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id/sub-component-types',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ComponentTypeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary:
        'List of subcomponent types that are available to configure for a particular parent component.',
      tags: ['Component'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/credential-registrators',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'success',
        },
      },
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-default-client-scopes',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get realm default client scopes.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-default-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-default-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-groups',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get group hierarchy.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-groups/:groupId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-groups/:groupId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-optional-client-scopes',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(ClientScopeRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get realm optional client scopes.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/events',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(EventRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get events   Returns all events, or filters them based on URL query parameters listed here',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          client: v.string(),
          dateFrom: v.string(),
          dateTo: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ipAddress: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          user: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/events',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete all events',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/events/config',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(RealmEventsConfigRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Get the events provider configuration   Returns JSON object with events provider configuration',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/events/config',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the events provider   Change the events provider and/or its configuration',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/group-by-path/:path',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(GroupRepresentationSchema) } },
          description: 'success',
        },
      },
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string(), path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get group hierarchy.',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'create or add a top level realm groupSet or create child.',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/count',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary: 'Returns the groups counts.',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          top: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(GroupRepresentationSchema) } },
          description: 'success',
        },
      },
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update group, ignores subgroups.',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Groups'] }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/children',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Set or create child.',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/members',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get users   Returns a list of users, filtered according to query parameters',
      tags: ['Groups'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get role mappings',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get client-level role mappings for the user, and the app',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add client-level roles to the user role mapping',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete client-level roles from user role mapping',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get available client-level roles that can be mapped to the user',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get effective client-level role mappings   This recurses any composite roles',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level role mappings',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add realm-level role mappings to the user',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete realm-level role mappings',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles that can be mapped',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/import-config',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary: 'Import identity provider from uploaded JSON file',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(IdentityProviderRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get identity providers',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(IdentityProviderRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Get the identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/export',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Export public broker configuration for identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mapper-types',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Get mapper types for identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(v.array(IdentityProviderMapperRepresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      summary: 'Get mappers for identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances/:alias/mappers',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add a mapper to identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string() })),
    validator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(IdentityProviderMapperRepresentationSchema) },
          },
          description: 'success',
        },
      },
      summary: 'Get mapper by id for the identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update a mapper for the identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    validator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete a mapper for the identity provider',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/providers/:provider_id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Get identity providers',
      tags: ['Identity Providers'],
    }),
    validator('param', v.object({ realm: v.string(), provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/keys',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(KeysMetadataRepresentationSchema) } },
          description: 'success',
        },
      },
      tags: ['Key'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/logout-all',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Removes all user sessions.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/partial-export',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(RealmRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Partial export of existing realm into a JSON file.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          exportClients: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exportGroupsAndRoles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/partialImport',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Partial import from a JSON file to an existing realm.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', PartialImportRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/push-revocation',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Push the realm’s revocation policy to any client that has an admin url associated with it.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get all roles for the realm or client',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new role for the realm or client',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(RoleRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get a specific role’s representation',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the role',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the role',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get role’s children   Returns a set of role’s children provided the role is a composite.',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles-by-id/:role-id/composites',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Make the role a composite role by associating some child roles',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id/composites',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove a set of roles from the role’s composite',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get client-level roles for the client that are in the role’s composite',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles that are in the role’s composite',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      tags: ['Roles (by ID)'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(RoleRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get a role by name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update a role by name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete a role by name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get composites of the role',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles/:role-name/composites',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add a composite to the role',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name/composites',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove roles from the role’s composite',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'An app-level roles for the specified app for the role’s composite',
      tags: ['Roles'],
    }),
    validator(
      'param',
      v.object({ realm: v.string(), 'role-name': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles of the role’s composite',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/groups',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Return List of Groups that have the specified role name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name/management/permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/users',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Return List of Users that have the specified role name',
      tags: ['Roles'],
    }),
    validator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/sessions/:session',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove a specific user session.',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string(), session: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testLDAPConnection',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Test LDAP connection',
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', TestLdapConnectionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testSMTPConnection',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Realms Admin'] }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/user-storage/:id/name',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary:
        'Need this for admin console to display simple name of provider when displaying user detail   KEYCLOAK-4328',
      tags: ['User Storage Provider'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/remove-imported-users',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove imported users',
      tags: ['User Storage Provider'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/sync',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(SynchronizationResultSchema) } },
          description: 'success',
        },
      },
      summary:
        'Trigger sync of users   Action can be "triggerFullSync" or "triggerChangedUsersSync"',
      tags: ['User Storage Provider'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ action: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/unlink-users',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Unlink imported users from a storage provider',
      tags: ['User Storage Provider'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:parentId/mappers/:id/sync',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(SynchronizationResultSchema) } },
          description: 'success',
        },
      },
      summary:
        'Trigger sync of mapper data related to ldap mapper (roles, groups, …​)   direction is "fedToKeycloak" or "keycloakToFed"',
      tags: ['User Storage Provider'],
    }),
    validator('param', v.object({ realm: v.string(), parentId: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ direction: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(UserRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get users   Returns a list of users, filtered according to query parameters',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          email: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          firstName: v.string(),
          lastName: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Create a new user   Username must be unique.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users-management-permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users-management-permissions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(ManagementPermissionReferenceSchema) },
          },
          description: 'success',
        },
      },
      tags: ['Realms Admin'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/count',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'success',
        },
      },
      summary: 'Returns the number of users that match the given criteria.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          email: v.string(),
          firstName: v.string(),
          lastName: v.string(),
          search: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(UserRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get representation of the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/configured-user-storage-credential-types',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'success',
        },
      },
      summary:
        'Return credential types, which are provided by the user storage where user is stored.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/consents',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
          description: 'success',
        },
      },
      summary: 'Get consents granted by the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/consents/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Revoke consent and offline tokens for particular client from user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/credentials',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(CredentialRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/credentials/:credentialId',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove a credential for a user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), credentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Move a credential to a position behind another credential',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        realm: v.string(),
        id: v.string(),
        credentialId: v.string(),
        newPreviousCredentialId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveToFirst',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Move a credential to a first position in the credentials list of the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), credentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/credentials/:credentialId/userLabel',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Update a credential label for a user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), credentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/disable-credential-types',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Disable all credentials for a user of a specific type',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/execute-actions-email',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Send a update account email to the user   An email contains a link the user can click to perform a set of required actions.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          client_id: v.string(),
          lifespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          redirect_uri: v.string(),
        }),
      ),
    ),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/federated-identity',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(v.array(FederatedIdentityRepresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      summary: 'Get social logins associated with the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/federated-identity/:provider',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add a social login provider to the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), provider: v.string() })),
    validator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/federated-identity/:provider',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Remove a social login provider from user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(GroupRepresentationSchema)) } },
          description: 'success',
        },
      },
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups/count',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/groups/:groupId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Users'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/groups/:groupId',
    describeRoute({ responses: { '2XX': { description: 'success' } }, tags: ['Users'] }),
    validator('param', v.object({ realm: v.string(), id: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/impersonation',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'success',
        },
      },
      summary: 'Impersonate the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/logout',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Remove all user sessions associated with the user   Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/offline-sessions/:clientId',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get offline sessions associated with the user and client',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/reset-password',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Set up a new password for the user.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(MappingsRepresentationSchema) } },
          description: 'success',
        },
      },
      summary: 'Get role mappings',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get client-level role mappings for the user, and the app',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add client-level roles to the user role mapping',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/clients/:client',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete client-level roles from user role mapping',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get available client-level roles that can be mapped to the user',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get effective client-level role mappings   This recurses any composite roles',
      tags: ['Client Role Mappings'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level role mappings',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Add realm-level role mappings to the user',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/realm',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Delete realm-level role mappings',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/available',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary: 'Get realm-level roles that can be mapped',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/composite',
    describeRoute({
      responses: {
        '2XX': {
          content: { 'application/json': { schema: resolver(v.array(RoleRepresentationSchema)) } },
          description: 'success',
        },
      },
      summary:
        'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
      tags: ['Role Mapper'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/send-verify-email',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary:
        'Send an email-verification email to the user   An email contains a link the user can click to verify their email address.',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    validator('query', v.partial(v.object({ client_id: v.string(), redirect_uri: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/sessions',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(v.array(UserSessionRepresentationSchema)) },
          },
          description: 'success',
        },
      },
      summary: 'Get sessions associated with the user',
      tags: ['Users'],
    }),
    validator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
