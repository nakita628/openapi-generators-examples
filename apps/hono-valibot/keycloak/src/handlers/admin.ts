import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/realms', sValidator('json', v.file()), (c) => { throw new Error('Not implemented') })
  .get('/admin/realms/:realm', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/realms/:realm',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/realms/:realm', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/admin-events',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          authClient: v.string(),
          authIpAddress: v.string(),
          authRealm: v.string(),
          authUser: v.string(),
          dateFrom: v.string(),
          dateTo: v.string(),
          direction: v.string(),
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
    '/admin/realms/:realm/admin-events',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/authenticator-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/client-authenticator-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/config',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config-description/:providerId',
    sValidator('param', v.object({ realm: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/copy',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-action-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/per-client-config-description',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/register-required-action',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', RequiredActionConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/unregistered-required-actions',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-description-converter',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'include-global-policies': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientPoliciesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'include-global-profiles': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientProfilesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-registration-policy/providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-session-stats',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), 'client-scope-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-types',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-types',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientTypesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        clientId: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        q: v.optional(v.string()),
        search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        viewableOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients-initial-access/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        permission: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        policyId: v.optional(v.string()),
        resource: v.optional(v.string()),
        resourceType: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        permission: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        policyId: v.optional(v.string()),
        resource: v.optional(v.string()),
        resourceType: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    sValidator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    sValidator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'resource-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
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
          name: v.string(),
          scopeId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    sValidator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ audience: v.string(), scope: v.string(), userId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('query', v.partial(v.object({ scope: v.string(), userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), roleContainerId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), roleContainerId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), providerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/nodes',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/nodes/:node',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), node: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-session-count',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-sessions',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), protocol: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/push-revocation',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/registration-access-token',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        targetClientUuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/service-account-user',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/session-count',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/test-nodes-available',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/user-sessions',
    sValidator('param', v.object({ realm: v.string(), 'client-uuid': v.string() })),
    sValidator(
      'query',
      v.object({
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          parent: v.string(),
          providerId: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/components',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/components/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/components/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id/sub-component-types',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/credential-registrators',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-default-client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-groups',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-optional-client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        client: v.optional(v.string()),
        dateFrom: v.optional(v.string()),
        dateTo: v.optional(v.string()),
        direction: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        ipAddress: v.optional(v.string()),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/events',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events/config',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/events/config',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/group-by-path/:path',
    sValidator('param', v.object({ realm: v.string(), path: v.pipe(v.string(), v.regex(/.*/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        populateHierarchy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/count',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        search: v.optional(v.string()),
        top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/members',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator(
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
    '/admin/realms/:realm/groups/:group-id/role-mappings',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), 'group-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/import-config',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          capability: v.string(),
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
          realmOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mapper-types',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/reload-keys',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/providers/:provider_id',
    sValidator('param', v.object({ realm: v.string(), provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/upload-certificate',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/realms/:realm/keys', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/localization',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', v.object({ realm: v.string(), locale: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          useRealmDefaultLocaleFallback: v.pipe(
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
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', v.object({ realm: v.string(), locale: v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', v.object({ realm: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', v.object({ realm: v.string(), key: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', v.object({ realm: v.string(), key: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', v.object({ realm: v.string(), key: v.string(), locale: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/logout-all',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        identityProvider: v.optional(v.string()),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/count',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          exact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          identityProvider: v.string(),
          q: v.string(),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    sValidator('param', v.object({ realm: v.string(), 'member-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        populateHierarchy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        path: v.pipe(v.string(), v.regex(/.*/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator(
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
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        userId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        userId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    sValidator('json', OrganizationIdentityProviderLinkRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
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
          status: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id/resend',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        membershipType: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/count',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator('form', v.partial(v.object({ id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    sValidator('param', v.object({ realm: v.string(), 'org-id': v.string() })),
    sValidator('query', v.partial(v.object({ client_id: v.string() }))),
    sValidator(
      'form',
      v.partial(v.object({ email: v.string(), firstName: v.string(), lastName: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    sValidator('json', MembershipTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partial-export',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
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
    '/admin/realms/:realm/partialImport',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/push-revocation',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator(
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
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    sValidator(
      'param',
      v.object({ realm: v.string(), clientUuid: v.string(), 'role-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/realm',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'role-name': v.string(), targetClientUuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/realm',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/groups',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/users',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/sessions/:session',
    sValidator('param', v.object({ realm: v.string(), session: v.string() })),
    sValidator(
      'query',
      v.object({
        isOffline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/testSMTPConnection',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    sValidator('form', v.partial(v.object({ config: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          briefRepresentation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          createdAfter: v.string(),
          createdBefore: v.string(),
          email: v.string(),
          emailVerified: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exact: v.pipe(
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
          firstName: v.string(),
          idpAlias: v.string(),
          idpUserId: v.string(),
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
          q: v.string(),
          search: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/count',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          createdAfter: v.string(),
          createdBefore: v.string(),
          email: v.string(),
          emailVerified: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          firstName: v.string(),
          idpAlias: v.string(),
          idpUserId: v.string(),
          lastName: v.string(),
          q: v.string(),
          search: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/profile',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', UPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile/metadata',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          userProfileMetadata: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/consents',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/consents/:client',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/credentials',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    sValidator(
      'param',
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        credentialId: v.string(),
        newPreviousCredentialId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/disable-credential-types',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator(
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
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/federated-identity',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }),
    ),
    sValidator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups/count',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/impersonation',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/logout',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), clientUuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password-email',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('query', v.partial(v.object({ client_id: v.string(), redirect_uri: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator(
      'query',
      v.object({
        briefRepresentation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/send-verify-email',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/sessions',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/unmanagedAttributes',
    sValidator('param', v.object({ realm: v.string(), 'user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.object({
        exact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/migrate',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('query', v.partial(v.object({ from: v.string(), to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/scheduled/:resource-id',
    sValidator('param', v.object({ realm: v.string(), 'resource-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeId: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    sValidator(
      'param',
      v.object({ realm: v.string(), id: v.string(), resourceId: v.string(), type: v.object({}) }),
    ),
    sValidator('query', v.partial(v.object({ notBefore: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId',
    sValidator(
      'param',
      v.object({ realm: v.string(), id: v.string(), resourceId: v.string(), type: v.object({}) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
