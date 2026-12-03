import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientPoliciesRepresentationSchema,
  ClientProfilesRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ClientTypesRepresentationSchema,
  ComponentRepresentationSchema,
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeyStoreConfigSchema,
  ManagementPermissionReferenceSchema,
  MembershipTypeSchema,
  OrganizationIdentityProviderLinkRepresentationSchema,
  OrganizationRepresentationSchema,
  PolicyEvaluationRequestSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionConfigRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  ScopeRepresentationSchema,
  UPConfigSchema,
  UserRepresentationSchema,
  WorkflowRepresentationSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/realms',
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/realms', sValidator('json', z.file()), (c) => { throw new Error('Not implemented') })
  .get('/admin/realms/:realm', sValidator('param', z.object({ realm: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/realms/:realm',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/realms/:realm', sValidator('param', z.object({ realm: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/admin-events',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        authClient: z.string().exactOptional(),
        authIpAddress: z.string().exactOptional(),
        authRealm: z.string().exactOptional(),
        authUser: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        operationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        resourcePath: z.string().exactOptional(),
        resourceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/admin-events',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', z.object({ realm: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', z.object({ realm: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/authenticator-providers',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/client-authenticator-providers',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/config',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config-description/:providerId',
    sValidator('param', z.object({ realm: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator('param', z.object({ realm: z.string(), executionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator('param', z.object({ realm: z.string(), executionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    sValidator('param', z.object({ realm: z.string(), executionId: z.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    sValidator('param', z.object({ realm: z.string(), executionId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    sValidator('param', z.object({ realm: z.string(), executionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    sValidator('param', z.object({ realm: z.string(), executionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/copy',
    sValidator('param', z.object({ realm: z.string(), flowAlias: z.string() })),
    sValidator('json', z.record(z.string(), z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', z.object({ realm: z.string(), flowAlias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', z.object({ realm: z.string(), flowAlias: z.string() })),
    sValidator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    sValidator('param', z.object({ realm: z.string(), flowAlias: z.string() })),
    sValidator('json', z.record(z.string(), z.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    sValidator('param', z.object({ realm: z.string(), flowAlias: z.string() })),
    sValidator('json', z.record(z.string(), z.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-action-providers',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-providers',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/per-client-config-description',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/register-required-action',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', z.record(z.string(), z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    sValidator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    sValidator('json', RequiredActionConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/unregistered-required-actions',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-description-converter',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('query', z.object({ 'include-global-policies': z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientPoliciesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('query', z.object({ 'include-global-profiles': z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientProfilesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-registration-policy/providers',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', z.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    ),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), protocol: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-session-stats',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', z.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    ),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), protocol: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    sValidator('param', z.object({ realm: z.string(), 'client-scope-id': z.string() })),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-types',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-types',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientTypesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        clientId: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        search: z.stringbool().default(false).exactOptional(),
        viewableOnly: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients-initial-access/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        permission: z.stringbool().exactOptional(),
        policyId: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        resourceType: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({ fields: z.string().exactOptional(), name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        permission: z.stringbool().exactOptional(),
        policyId: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        resourceType: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({ fields: z.string().exactOptional(), name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'resource-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _id: z.string().exactOptional(),
        deep: z.stringbool().exactOptional(),
        exactName: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        matchingUri: z.stringbool().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        scopeId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    ),
    sValidator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    ),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    ),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        audience: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        audience: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        audience: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({ scope: z.string().exactOptional(), userId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('query', z.object({ scope: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), roleContainerId: z.string() }),
    ),
    sValidator('query', z.object({ scope: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), roleContainerId: z.string() }),
    ),
    sValidator('query', z.object({ scope: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), providerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/nodes',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', z.record(z.string(), z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/nodes/:node',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), node: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-session-count',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-sessions',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', z.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), protocol: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/push-revocation',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/registration-access-token',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        targetClientUuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/service-account-user',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/session-count',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/test-nodes-available',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/user-sessions',
    sValidator('param', z.object({ realm: z.string(), 'client-uuid': z.string() })),
    sValidator(
      'query',
      z.object({
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/components',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/components/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/components/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id/sub-component-types',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    sValidator('query', z.object({ type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/credential-registrators',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-default-client-scopes',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', z.object({ realm: z.string(), clientScopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', z.object({ realm: z.string(), clientScopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-groups',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator('param', z.object({ realm: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator('param', z.object({ realm: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-optional-client-scopes',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', z.object({ realm: z.string(), clientScopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', z.object({ realm: z.string(), clientScopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        client: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ipAddress: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/events',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events/config',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/events/config',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/group-by-path/:path',
    sValidator('param', z.object({ realm: z.string(), path: z.string().regex(/.*/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        exact: z.stringbool().default(false).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        populateHierarchy: z.stringbool().default(true).exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/count',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        top: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(false).exactOptional(),
        exact: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/members',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/available',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    sValidator('param', z.object({ realm: z.string(), 'group-id': z.string() })),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/import-config',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', z.record(z.string(), z.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().exactOptional(),
        capability: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        realmOnly: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    sValidator('query', z.object({ format: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mapper-types',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', z.object({ realm: z.string(), alias: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', z.object({ realm: z.string(), alias: z.string(), id: z.string() })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', z.object({ realm: z.string(), alias: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/reload-keys',
    sValidator('param', z.object({ realm: z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/providers/:provider_id',
    sValidator('param', z.object({ realm: z.string(), provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/upload-certificate',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/realms/:realm/keys', sValidator('param', z.object({ realm: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/localization',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', z.object({ realm: z.string(), locale: z.string() })),
    sValidator(
      'query',
      z.object({ useRealmDefaultLocaleFallback: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', z.object({ realm: z.string(), locale: z.string() })),
    sValidator('json', z.record(z.string(), z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', z.object({ realm: z.string(), locale: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', z.object({ realm: z.string(), key: z.string(), locale: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', z.object({ realm: z.string(), key: z.string(), locale: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', z.object({ realm: z.string(), key: z.string(), locale: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/logout-all',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        exact: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        identityProvider: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/count',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        exact: z.stringbool().exactOptional(),
        identityProvider: z.string().exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    sValidator('param', z.object({ realm: z.string(), 'member-id': z.string() })),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        exact: z.stringbool().default(false).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        populateHierarchy: z.stringbool().default(false).exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), path: z.string().regex(/.*/) }),
    ),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        subGroupsCount: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({ subGroupsCount: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        exact: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        userId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        userId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
      }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
      }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() })),
    sValidator('json', OrganizationIdentityProviderLinkRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        exact: z.stringbool().default(false).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id/resend',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        exact: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        membershipType: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/count',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator('form', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    sValidator('param', z.object({ realm: z.string(), 'org-id': z.string() })),
    sValidator('query', z.object({ client_id: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    ),
    sValidator('json', MembershipTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partial-export',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        exportClients: z.stringbool().exactOptional(),
        exportGroupsAndRoles: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partialImport',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', z.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/push-revocation',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    sValidator(
      'query',
      z.object({
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    sValidator(
      'param',
      z.object({ realm: z.string(), clientUuid: z.string(), 'role-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/realm',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'role-id': z.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'role-name': z.string(), targetClientUuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/realm',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/groups',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/users',
    sValidator('param', z.object({ realm: z.string(), 'role-name': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/sessions/:session',
    sValidator('param', z.object({ realm: z.string(), session: z.string() })),
    sValidator('query', z.object({ isOffline: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/testSMTPConnection',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', z.record(z.string(), z.string())),
    sValidator('form', z.object({ config: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.stringbool().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        exact: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        firstName: z.string().exactOptional(),
        idpAlias: z.string().exactOptional(),
        idpUserId: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/count',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.stringbool().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        exact: z.stringbool().exactOptional(),
        firstName: z.string().exactOptional(),
        idpAlias: z.string().exactOptional(),
        idpUserId: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/profile',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', UPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile/metadata',
    sValidator('param', z.object({ realm: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('query', z.object({ userProfileMetadata: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/consents',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/consents/:client',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string(), client: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/credentials',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    sValidator(
      'param',
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        credentialId: z.string(),
        newPreviousCredentialId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/disable-credential-types',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator(
      'query',
      z.object({
        client_id: z.string().exactOptional(),
        lifespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/federated-identity',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), provider: z.string() }),
    ),
    sValidator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), provider: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator(
      'query',
      z.object({
        briefRepresentation: z.stringbool().default(true).exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups/count',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), groupId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), groupId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/impersonation',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/logout',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), clientUuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password-email',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator(
      'query',
      z.object({ client_id: z.string().exactOptional(), redirect_uri: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    ),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }),
    ),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator('json', z.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/available',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator(
      'query',
      z.object({ briefRepresentation: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/send-verify-email',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    sValidator(
      'query',
      z.object({
        client_id: z.string().exactOptional(),
        lifespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/sessions',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/unmanagedAttributes',
    sValidator('param', z.object({ realm: z.string(), 'user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({
        exact: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/migrate',
    sValidator('param', z.object({ realm: z.string() })),
    sValidator(
      'query',
      z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/scheduled/:resource-id',
    sValidator('param', z.object({ realm: z.string(), 'resource-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    sValidator('query', z.object({ includeId: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    sValidator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', z.object({ realm: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    sValidator(
      'param',
      z.object({ realm: z.string(), id: z.string(), resourceId: z.string(), type: z.object({}) }),
    ),
    sValidator('query', z.object({ notBefore: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId',
    sValidator(
      'param',
      z.object({ realm: z.string(), id: z.string(), resourceId: z.string(), type: z.object({}) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
