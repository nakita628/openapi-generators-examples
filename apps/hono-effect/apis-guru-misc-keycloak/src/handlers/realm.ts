import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
  .get(
    '/:realm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RealmRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/admin-events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authClient: Schema.optionalKey(Schema.String),
          authIpAddress: Schema.optionalKey(Schema.String),
          authRealm: Schema.optionalKey(Schema.String),
          authUser: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.String),
          dateTo: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          operationTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          resourcePath: Schema.optionalKey(Schema.String),
          resourceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/admin-events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/attack-detection/brute-force/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/attack-detection/brute-force/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/authenticator-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/client-authenticator-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config-description/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, providerId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationExecutionRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/lower-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/executions/:executionId/raise-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:flowAlias/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:flowAlias/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationExecutionInfoRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/execution',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/flow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-action-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/form-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/per-client-config-description',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/register-required-action',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/required-actions/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/authentication/required-actions/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/authentication/required-actions/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/lower-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/authentication/required-actions/:alias/raise-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/authentication/unregistered-required-actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-keys-cache',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-realm-cache',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clear-user-cache',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-description-converter',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-registration-policy/providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/client-scopes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/add-models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, protocol: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/client-session-stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          viewableOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients-initial-access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients-initial-access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientInitialAccessCreatePresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients-initial-access/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/certificates/:attr',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyStoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate-and-download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyStoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload-certificate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/client-secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/client-secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/default-client-scopes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/generate-example-access-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/protocol-mappers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, roleContainerId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, roleContainerId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/installation/providers/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, providerId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/nodes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/nodes/:node',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, node: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-session-count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/offline-sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/optional-client-scopes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/add-models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, protocol: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/push-revocation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/registration-access-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/clients/:id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/service-account-user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/session-count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/test-nodes-available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/clients/:id/user-sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/components',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ComponentRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/components/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ComponentRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/components/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/components/:id/sub-component-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/credential-registrators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-default-client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/default-optional-client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.String),
          dateTo: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          ipAddress: Schema.optionalKey(Schema.String),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/events/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/events/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/group-by-path/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, path: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          top: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/groups/:id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/groups/:id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/groups/:id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/import-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mapper-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/identity-provider/instances/:alias/mappers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/identity-provider/providers/:provider_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, provider_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/logout-all',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/partial-export',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportClients: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          exportGroupsAndRoles: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/partialImport',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PartialImportRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/push-revocation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles-by-id/:role-id/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles-by-id/:role-id/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-id': Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles-by-id/:role-id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles-by-id/:role-id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/composites/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/roles/:role-name/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/sessions/:session',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, session: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testLDAPConnection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TestLdapConnectionRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/testSMTPConnection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/user-storage/:id/name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/remove-imported-users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/sync',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:id/unlink-users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/user-storage/:parentId/mappers/:id/sync',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, parentId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ direction: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          email: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users-management-permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users-management-permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/configured-user-storage-credential-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/consents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/consents/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/credentials/:credentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          credentialId: Schema.String,
          newPreviousCredentialId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveToFirst',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/credentials/:credentialId/userLabel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/disable-credential-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/execute-actions-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          lifespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          redirect_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/federated-identity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/federated-identity/:provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, provider: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FederatedIdentityRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/federated-identity/:provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, provider: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/groups/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/impersonation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/logout',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/offline-sessions/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/reset-password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CredentialRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:realm/users/:id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:realm/users/:id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:realm/users/:id/send-verify-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:realm/users/:id/sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
