import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ComponentRepresentationSchema,
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeyStoreConfigSchema,
  ManagementPermissionReferenceSchema,
  PartialImportRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  RoleRepresentationSchema,
  TestLdapConnectionRepresentationSchema,
  UserRepresentationSchema,
} from '../components'

export const realmHandler = new Hono()
  .get('/:realm', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:realm',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:realm', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:realm/admin-events',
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
  .delete('/:realm/admin-events', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/:realm/attack-detection/brute-force/users',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users/:userId',
    sValidator('param', v.object({ realm: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/authenticator-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/client-authenticator-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config-description/:providerId',
    sValidator('param', v.object({ realm: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/config/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/config/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/executions/:executionId',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/executions/:executionId',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/config',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    sValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/lower-priority',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/raise-priority',
    sValidator('param', v.object({ realm: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/copy',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:flowAlias/executions',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/execution',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/flow',
    sValidator('param', v.object({ realm: v.string(), flowAlias: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/flows/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-action-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/per-client-config-description',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/register-required-action',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/required-actions/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/required-actions/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/lower-priority',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/raise-priority',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/unregistered-required-actions',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/:realm/clear-keys-cache', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:realm/clear-realm-cache',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/:realm/clear-user-cache', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:realm/client-description-converter',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-registration-policy/providers',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:realm/client-scopes', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:realm/client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    sValidator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    sValidator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    sValidator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/add-models',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/protocol/:protocol',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), protocol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-session-stats',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients-initial-access',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients-initial-access',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients-initial-access/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    sValidator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    sValidator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    sValidator('param', v.object({ realm: v.string(), id1: v.string(), id2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/certificates/:attr',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/download',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate-and-download',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    sValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload-certificate',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), attr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/client-secret',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/client-secret',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/default-client-scopes',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/generate-example-access-token',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ scope: v.string(), userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/protocol-mappers',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    sValidator(
      'param',
      v.object({ realm: v.string(), id: v.string(), roleContainerId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    sValidator(
      'param',
      v.object({ realm: v.string(), id: v.string(), roleContainerId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ scope: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/installation/providers/:providerId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/nodes',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/nodes/:node',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), node: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-session-count',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-sessions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/optional-client-scopes',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/add-models',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/models',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/protocol/:protocol',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), protocol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/push-revocation',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/registration-access-token',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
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
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), id: v.string(), 'role-name': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/groups',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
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
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/users',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/service-account-user',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/session-count',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/test-nodes-available',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/user-sessions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ name: v.string(), parent: v.string(), type: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/components',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/components/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/components/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id/sub-component-types',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/credential-registrators',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-default-client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-default-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:realm/default-groups', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:realm/default-groups/:groupId',
    sValidator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-groups/:groupId',
    sValidator('param', v.object({ realm: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-optional-client-scopes',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator('param', v.object({ realm: v.string(), clientScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/events',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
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
  .delete('/:realm/events', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/:realm/events/config', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:realm/events/config',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/group-by-path/:path',
    sValidator('param', v.object({ realm: v.string(), path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups',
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
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/count',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/children',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/members',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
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
    '/:realm/groups/:id/role-mappings',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/import-config',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/export',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mapper-types',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances/:alias/mappers',
    sValidator('param', v.object({ realm: v.string(), alias: v.string() })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    sValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator('param', v.object({ realm: v.string(), alias: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/providers/:provider_id',
    sValidator('param', v.object({ realm: v.string(), provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:realm/keys', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/:realm/logout-all', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:realm/partial-export',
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
    '/:realm/partialImport',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', PartialImportRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/:realm/push-revocation', sValidator('param', v.object({ realm: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:realm/roles',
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
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles-by-id/:role-id/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/clients/:client',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/realm',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-id': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name/composites',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/clients/:client',
    sValidator(
      'param',
      v.object({ realm: v.string(), 'role-name': v.string(), client: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/realm',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/groups',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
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
    '/:realm/roles/:role-name/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name/management/permissions',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/users',
    sValidator('param', v.object({ realm: v.string(), 'role-name': v.string() })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/sessions/:session',
    sValidator('param', v.object({ realm: v.string(), session: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testLDAPConnection',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', TestLdapConnectionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testSMTPConnection',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/user-storage/:id/name',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/remove-imported-users',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/sync',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ action: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/unlink-users',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:parentId/mappers/:id/sync',
    sValidator('param', v.object({ realm: v.string(), parentId: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ direction: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users',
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
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users-management-permissions',
    sValidator('param', v.object({ realm: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users-management-permissions',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/count',
    sValidator('param', v.object({ realm: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/configured-user-storage-credential-types',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/consents',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/consents/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/credentials',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/credentials/:credentialId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), credentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    sValidator(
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
    sValidator('param', v.object({ realm: v.string(), id: v.string(), credentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/credentials/:credentialId/userLabel',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), credentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/disable-credential-types',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/execute-actions-email',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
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
    '/:realm/users/:id/federated-identity',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/federated-identity/:provider',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), provider: v.string() })),
    sValidator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/federated-identity/:provider',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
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
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups/count',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/groups/:groupId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/groups/:groupId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/impersonation',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/logout',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/offline-sessions/:clientId',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/reset-password',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/clients/:client',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string(), client: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/realm',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('json', v.array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/available',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/composite',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/send-verify-email',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ client_id: v.string(), redirect_uri: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/sessions',
    sValidator('param', v.object({ realm: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
