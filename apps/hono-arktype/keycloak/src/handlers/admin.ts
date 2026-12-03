import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/realms', sValidator('json', type('File')), (c) => { throw new Error('Not implemented') })
  .get('/admin/realms/:realm', sValidator('param', type({ realm: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/realms/:realm',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/realms/:realm', sValidator('param', type({ realm: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/admin-events',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'authClient?': 'string',
        'authIpAddress?': 'string',
        'authRealm?': 'string',
        'authUser?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
        'direction?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'operationTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'resourcePath?': 'string',
        'resourceTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/admin-events',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', type({ realm: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', type({ realm: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/authenticator-providers',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/client-authenticator-providers',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/config',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config-description/:providerId',
    sValidator('param', type({ realm: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator('param', type({ realm: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator('param', type({ realm: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    sValidator('param', type({ realm: 'string', executionId: 'string' })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    sValidator('param', type({ realm: 'string', executionId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    sValidator('param', type({ realm: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    sValidator('param', type({ realm: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/copy',
    sValidator('param', type({ realm: 'string', flowAlias: 'string' })),
    sValidator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', type({ realm: 'string', flowAlias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', type({ realm: 'string', flowAlias: 'string' })),
    sValidator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    sValidator('param', type({ realm: 'string', flowAlias: 'string' })),
    sValidator('json', type({ '[string]': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    sValidator('param', type({ realm: 'string', flowAlias: 'string' })),
    sValidator('json', type({ '[string]': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-action-providers',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-providers',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/per-client-config-description',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/register-required-action',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    sValidator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    sValidator('json', RequiredActionConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/unregistered-required-actions',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-description-converter',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'include-global-policies?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientPoliciesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'include-global-profiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientProfilesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-registration-policy/providers',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', type(ProtocolMapperRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', protocol: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-session-stats',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', type(ProtocolMapperRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', protocol: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string', client: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    sValidator('param', type({ realm: 'string', 'client-scope-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-types',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-types',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientTypesRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'clientId?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'q?': 'string',
        'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'viewableOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients-initial-access/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', ResourceServerRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'policyId?': 'string',
        'resource?': 'string',
        'resourceType?': 'string',
        'scope?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'fields?': 'string', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'policyId?': 'string',
        'resource?': 'string',
        'resourceType?': 'string',
        'scope?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', PolicyEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'fields?': 'string', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    sValidator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    sValidator('json', ResourceRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', 'resource-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        '_id?': 'string',
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'scopeId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })),
    sValidator('json', ScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', attr: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'audience?': 'string', 'scope?': 'string', 'userId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'audience?': 'string', 'scope?': 'string', 'userId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'audience?': 'string', 'scope?': 'string', 'userId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'scope?': 'string', 'userId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('query', type({ 'scope?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', roleContainerId: 'string' }),
    ),
    sValidator('query', type({ 'scope?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', roleContainerId: 'string' }),
    ),
    sValidator('query', type({ 'scope?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/nodes',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/nodes/:node',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', node: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-session-count',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-sessions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', type(ProtocolMapperRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', id: 'string' })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', protocol: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/push-revocation',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/registration-access-token',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        targetClientUuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', client: 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', client: 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string', client: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/service-account-user',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/session-count',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/test-nodes-available',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/user-sessions',
    sValidator('param', type({ realm: 'string', 'client-uuid': 'string' })),
    sValidator(
      'query',
      type({
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({ 'name?': 'string', 'parent?': 'string', 'providerId?': 'string', 'type?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/components',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/components/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/components/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id/sub-component-types',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    sValidator('query', type({ 'type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/credential-registrators',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-default-client-scopes',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', type({ realm: 'string', clientScopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', type({ realm: 'string', clientScopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-groups',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator('param', type({ realm: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator('param', type({ realm: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-optional-client-scopes',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', type({ realm: 'string', clientScopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', type({ realm: 'string', clientScopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'client?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
        'direction?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'ipAddress?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'user?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/realms/:realm/events', sValidator('param', type({ realm: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/events/config',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/events/config',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/group-by-path/:path',
    sValidator('param', type({ realm: 'string', path: type('string').and(/.*/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'populateHierarchy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/count',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'top?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/members',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator('param', type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator('param', type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator('param', type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator('param', type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator('param', type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/available',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    sValidator('param', type({ realm: 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/import-config',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', type({ '[string]': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'capability?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'realmOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    sValidator('query', type({ 'format?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mapper-types',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', type({ realm: 'string', alias: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', type({ realm: 'string', alias: 'string', id: 'string' })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', type({ realm: 'string', alias: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/reload-keys',
    sValidator('param', type({ realm: 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/providers/:provider_id',
    sValidator('param', type({ realm: 'string', provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/upload-certificate',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/realms/:realm/keys', sValidator('param', type({ realm: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/realms/:realm/localization',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', type({ realm: 'string', locale: 'string' })),
    sValidator(
      'query',
      type({
        'useRealmDefaultLocaleFallback?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', type({ realm: 'string', locale: 'string' })),
    sValidator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale',
    sValidator('param', type({ realm: 'string', locale: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', type({ realm: 'string', key: 'string', locale: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', type({ realm: 'string', key: 'string', locale: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator('param', type({ realm: 'string', key: 'string', locale: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/logout-all',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'identityProvider?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'q?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/count',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identityProvider?': 'string',
        'q?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    sValidator('param', type({ realm: 'string', 'member-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator('json', OrganizationRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'populateHierarchy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', path: type('string').and(/.*/) }),
    ),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', userId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', userId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
    ),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
    ),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
    ),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', alias: 'string' })),
    sValidator('json', OrganizationIdentityProviderLinkRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', alias: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', alias: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator(
      'query',
      type({
        'email?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'firstName?': 'string',
        'lastName?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id/resend',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'membershipType?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/count',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator('form', type({ 'id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    sValidator('param', type({ realm: 'string', 'org-id': 'string' })),
    sValidator('query', type({ 'client_id?': 'string' })),
    sValidator('form', type({ 'email?': 'string', 'firstName?': 'string', 'lastName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })),
    sValidator('json', MembershipTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    sValidator('param', type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partial-export',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'exportClients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exportGroupsAndRoles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partialImport',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', type('File')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/push-revocation',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    sValidator(
      'query',
      type({
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    sValidator('param', type({ realm: 'string', clientUuid: 'string', 'role-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/realm',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', type({ realm: 'string', 'role-id': 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      type({ realm: 'string', 'role-name': 'string', targetClientUuid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/realm',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/groups',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/users',
    sValidator('param', type({ realm: 'string', 'role-name': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/sessions/:session',
    sValidator('param', type({ realm: 'string', session: 'string' })),
    sValidator(
      'query',
      type({
        'isOffline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/testSMTPConnection',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', type({ '[string]': 'string' })),
    sValidator('form', type({ 'config?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        'email?': 'string',
        'emailVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'firstName?': 'string',
        'idpAlias?': 'string',
        'idpUserId?': 'string',
        'lastName?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'q?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/count',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        'email?': 'string',
        'emailVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'firstName?': 'string',
        'idpAlias?': 'string',
        'idpUserId?': 'string',
        'lastName?': 'string',
        'q?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/profile',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', UPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile/metadata',
    sValidator('param', type({ realm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator(
      'query',
      type({
        'userProfileMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/consents',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/consents/:client',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/credentials',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', credentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    sValidator(
      'param',
      type({
        realm: 'string',
        'user-id': 'string',
        credentialId: 'string',
        newPreviousCredentialId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', credentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', credentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/disable-credential-types',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator(
      'query',
      type({
        'client_id?': 'string',
        'lifespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'redirect_uri?': 'string',
      }),
    ),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/federated-identity',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', provider: 'string' })),
    sValidator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups/count',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('query', type({ 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/impersonation',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/logout',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', clientUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password-email',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('query', type({ 'client_id?': 'string', 'redirect_uri?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    sValidator('param', type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator('json', type(RoleRepresentationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/available',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator(
      'query',
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/send-verify-email',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    sValidator(
      'query',
      type({
        'client_id?': 'string',
        'lifespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'redirect_uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/sessions',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/unmanagedAttributes',
    sValidator('param', type({ realm: 'string', 'user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows',
    sValidator('param', type({ realm: 'string' })),
    sValidator(
      'query',
      type({
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows',
    sValidator('param', type({ realm: 'string' })),
    sValidator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/migrate',
    sValidator('param', type({ realm: 'string' })),
    sValidator('query', type({ 'from?': 'string', 'to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/scheduled/:resource-id',
    sValidator('param', type({ realm: 'string', 'resource-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'includeId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    sValidator('json', WorkflowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/workflows/:id',
    sValidator('param', type({ realm: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    sValidator(
      'param',
      type({ realm: 'string', id: 'string', resourceId: 'string', type: type({}) }),
    ),
    sValidator('query', type({ 'notBefore?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId',
    sValidator(
      'param',
      type({ realm: 'string', id: 'string', resourceId: 'string', type: type({}) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
