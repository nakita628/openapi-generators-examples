import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .get('/:realm', tbValidator('param', Type.Object({ realm: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:realm',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', RealmRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:realm', tbValidator('param', Type.Object({ realm: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:realm/admin-events',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        authClient: Type.Optional(Type.String()),
        authIpAddress: Type.Optional(Type.String()),
        authRealm: Type.Optional(Type.String()),
        authUser: Type.Optional(Type.String()),
        dateFrom: Type.Optional(Type.String()),
        dateTo: Type.Optional(Type.String()),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        operationTypes: Type.Optional(Type.Array(Type.String())),
        resourcePath: Type.Optional(Type.String()),
        resourceTypes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/admin-events',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/attack-detection/brute-force/users/:userId',
    tbValidator('param', Type.Object({ realm: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users/:userId',
    tbValidator('param', Type.Object({ realm: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/authenticator-providers',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/client-authenticator-providers',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config-description/:providerId',
    tbValidator('param', Type.Object({ realm: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/config/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/config/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', AuthenticationExecutionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/executions/:executionId',
    tbValidator('param', Type.Object({ realm: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/executions/:executionId',
    tbValidator('param', Type.Object({ realm: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/config',
    tbValidator('param', Type.Object({ realm: Type.String(), executionId: Type.String() })),
    tbValidator('json', AuthenticatorConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/lower-priority',
    tbValidator('param', Type.Object({ realm: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/raise-priority',
    tbValidator('param', Type.Object({ realm: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/copy',
    tbValidator('param', Type.Object({ realm: Type.String(), flowAlias: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:flowAlias/executions',
    tbValidator('param', Type.Object({ realm: Type.String(), flowAlias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:flowAlias/executions',
    tbValidator('param', Type.Object({ realm: Type.String(), flowAlias: Type.String() })),
    tbValidator('json', AuthenticationExecutionInfoRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/execution',
    tbValidator('param', Type.Object({ realm: Type.String(), flowAlias: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/flow',
    tbValidator('param', Type.Object({ realm: Type.String(), flowAlias: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', AuthenticationFlowRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/flows/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-action-providers',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-providers',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/per-client-config-description',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/register-required-action',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions/:alias',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/required-actions/:alias',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    tbValidator('json', RequiredActionProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/required-actions/:alias',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/lower-priority',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/raise-priority',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/unregistered-required-actions',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-keys-cache',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-realm-cache',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-user-cache',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-description-converter',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-registration-policy/providers',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id1: Type.String(), id2: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id1: Type.String(), id2: Type.String() }),
    ),
    tbValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id1: Type.String(), id2: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ClientScopeRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/add-models',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/protocol/:protocol',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), protocol: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/available',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/composite',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/available',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/composite',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-session-stats',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        clientId: Type.Optional(Type.String()),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        viewableOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients-initial-access',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients-initial-access',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', ClientInitialAccessCreatePresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients-initial-access/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id1: Type.String(), id2: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id1: Type.String(), id2: Type.String() }),
    ),
    tbValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id1: Type.String(), id2: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ClientRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/certificates/:attr',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), attr: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/download',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), attr: Type.String() }),
    ),
    tbValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), attr: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate-and-download',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), attr: Type.String() }),
    ),
    tbValidator('json', KeyStoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), attr: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload-certificate',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), attr: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/client-secret',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/client-secret',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/default-client-scopes',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), clientScopeId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), clientScopeId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/generate-example-access-token',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ scope: Type.Optional(Type.String()), userId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/protocol-mappers',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ scope: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), roleContainerId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ scope: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), roleContainerId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ scope: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/installation/providers/:providerId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), providerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/nodes',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/nodes/:node',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), node: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-session-count',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-sessions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/optional-client-scopes',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), clientScopeId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), clientScopeId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/add-models',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/models',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/models',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ProtocolMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/protocol/:protocol',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), protocol: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/push-revocation',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/registration-access-token',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    tbValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles/:role-name/composites',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name/composites',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/clients/:client',
    tbValidator(
      'param',
      Type.Object({
        realm: Type.String(),
        id: Type.String(),
        'role-name': Type.String(),
        client: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/realm',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/groups',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/users',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), 'role-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/available',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/composite',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/available',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/composite',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/service-account-user',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/session-count',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/test-nodes-available',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/user-sessions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        parent: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/components',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/components/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ComponentRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/components/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id/sub-component-types',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/credential-registrators',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-default-client-scopes',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-default-client-scopes/:clientScopeId',
    tbValidator('param', Type.Object({ realm: Type.String(), clientScopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-default-client-scopes/:clientScopeId',
    tbValidator('param', Type.Object({ realm: Type.String(), clientScopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-groups',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-groups/:groupId',
    tbValidator('param', Type.Object({ realm: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-groups/:groupId',
    tbValidator('param', Type.Object({ realm: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-optional-client-scopes',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    tbValidator('param', Type.Object({ realm: Type.String(), clientScopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    tbValidator('param', Type.Object({ realm: Type.String(), clientScopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/events',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        client: Type.Optional(Type.String()),
        dateFrom: Type.Optional(Type.String()),
        dateTo: Type.Optional(Type.String()),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ipAddress: Type.Optional(Type.String()),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.Array(Type.String())),
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:realm/events', tbValidator('param', Type.Object({ realm: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:realm/events/config',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/events/config',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', RealmEventsConfigRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/group-by-path/:path',
    tbValidator('param', Type.Object({ realm: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/count',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        top: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/children',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', GroupRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/members',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/available',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/composite',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/available',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/composite',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/import-config',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    tbValidator('json', IdentityProviderRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/export',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    tbValidator('query', Type.Object({ format: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mapper-types',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances/:alias/mappers',
    tbValidator('param', Type.Object({ realm: Type.String(), alias: Type.String() })),
    tbValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), alias: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), alias: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', IdentityProviderMapperRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), alias: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/providers/:provider_id',
    tbValidator('param', Type.Object({ realm: Type.String(), provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:realm/keys', tbValidator('param', Type.Object({ realm: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:realm/logout-all',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/partial-export',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        exportClients: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exportGroupsAndRoles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/partialImport',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', PartialImportRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/push-revocation',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    tbValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles-by-id/:role-id/composites',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id/composites',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), 'role-id': Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-id': Type.String() })),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    tbValidator('json', RoleRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles/:role-name/composites',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name/composites',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), 'role-name': Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/groups',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name/management/permissions',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/users',
    tbValidator('param', Type.Object({ realm: Type.String(), 'role-name': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/sessions/:session',
    tbValidator('param', Type.Object({ realm: Type.String(), session: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testLDAPConnection',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', TestLdapConnectionRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testSMTPConnection',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/user-storage/:id/name',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/remove-imported-users',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/sync',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ action: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/unlink-users',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:parentId/mappers/:id/sync',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), parentId: Type.String(), id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ direction: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        email: Type.Optional(Type.String()),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        firstName: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String()),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users-management-permissions',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users-management-permissions',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator('json', ManagementPermissionReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/count',
    tbValidator('param', Type.Object({ realm: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String()),
        firstName: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', UserRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/configured-user-storage-credential-types',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/consents',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/consents/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/credentials',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/credentials/:credentialId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), credentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    tbValidator(
      'param',
      Type.Object({
        realm: Type.String(),
        id: Type.String(),
        credentialId: Type.String(),
        newPreviousCredentialId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveToFirst',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), credentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/credentials/:credentialId/userLabel',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), credentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/disable-credential-types',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/execute-actions-email',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        lifespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        redirect_uri: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/federated-identity',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/federated-identity/:provider',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), provider: Type.String() }),
    ),
    tbValidator('json', FederatedIdentityRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/federated-identity/:provider',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), provider: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        briefRepresentation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups/count',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), groupId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), groupId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/impersonation',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/logout',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/offline-sessions/:clientId',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), clientId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/reset-password',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', CredentialRepresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/clients/:client',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/available',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/composite',
    tbValidator(
      'param',
      Type.Object({ realm: Type.String(), id: Type.String(), client: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/realm',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Array(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/available',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/composite',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/send-verify-email',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        redirect_uri: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/sessions',
    tbValidator('param', Type.Object({ realm: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
