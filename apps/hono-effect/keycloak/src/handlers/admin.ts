import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms',
    sValidator('json', Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RealmRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/admin-events',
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
          direction: Schema.optionalKey(Schema.String),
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
    '/admin/realms/:realm/admin-events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/authenticator-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/client-authenticator-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config-description/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, providerId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationExecutionRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationExecutionInfoRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-action-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/form-providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/per-client-config-description',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/register-required-action',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequiredActionConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/authentication/unregistered-required-actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-description-converter',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include-global-policies': Schema.optionalKey(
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
  .put(
    '/admin/realms/:realm/client-policies/policies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientPoliciesRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include-global-profiles': Schema.optionalKey(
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
  .put(
    '/admin/realms/:realm/client-policies/profiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientProfilesRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-registration-policy/providers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          protocol: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-session-stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          protocol: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/client-types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/client-types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientTypesRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients',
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
          q: Schema.optionalKey(Schema.String),
          search: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          viewableOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients-initial-access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientInitialAccessCreatePresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients-initial-access/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResourceServerRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResourceServerRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          permission: Schema.optionalKey(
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
          policyId: Schema.optionalKey(Schema.String),
          resource: Schema.optionalKey(Schema.String),
          resourceType: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PolicyEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          permission: Schema.optionalKey(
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
          policyId: Schema.optionalKey(Schema.String),
          resource: Schema.optionalKey(Schema.String),
          resourceType: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PolicyEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResourceRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'resource-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'resource-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResourceRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'resource-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'resource-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'resource-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'resource-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(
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
          exactName: Schema.optionalKey(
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
          matchingUri: Schema.optionalKey(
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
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
          name: Schema.optionalKey(Schema.String),
          scopeId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScopeRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyStoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyStoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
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
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          roleContainerId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          roleContainerId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          providerId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/nodes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/nodes/:node',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, node: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-session-count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          protocol: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/push-revocation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/registration-access-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          targetClientUuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/service-account-user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/session-count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/test-nodes-available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/user-sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/components',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ComponentRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/components/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ComponentRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/components/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/components/:id/sub-component-types',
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
    '/admin/realms/:realm/credential-registrators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-default-client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/default-optional-client-scopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.String),
          dateTo: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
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
    '/admin/realms/:realm/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/events/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/events/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/group-by-path/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, path: Schema.String.check(Schema.isPattern(/.*/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          exact: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          populateHierarchy: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          top: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          exact: Schema.optionalKey(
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
          first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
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
    '/admin/realms/:realm/groups/:group-id/role-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/import-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances',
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
          capability: Schema.optionalKey(Schema.String),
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
          realmOnly: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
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
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mapper-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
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
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/reload-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/identity-provider/providers/:provider_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, provider_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/identity-provider/upload-certificate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useRealmDefaultLocaleFallback: Schema.optionalKey(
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
    '/admin/realms/:realm/localization/:locale',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/localization/:locale/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/logout-all',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          exact: Schema.optionalKey(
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
          first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          identityProvider: Schema.optionalKey(Schema.String),
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exact: Schema.optionalKey(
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
          identityProvider: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'member-id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          exact: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          populateHierarchy: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          path: Schema.String.check(Schema.isPattern(/.*/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          subGroupsCount: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subGroupsCount: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exact: Schema.optionalKey(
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
          first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.optionalKey(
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
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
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
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationIdentityProviderLinkRepresentationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          exact: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          exact: Schema.optionalKey(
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
          first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          membershipType: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MembershipTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/partial-export',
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
    '/admin/realms/:realm/partialImport',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/push-revocation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          clientUuid: Schema.String,
          'role-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name',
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
    '/admin/realms/:realm/roles/:role-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/roles/:role-name/composites',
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
    '/admin/realms/:realm/roles/:role-name/composites',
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
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          targetClientUuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/groups',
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
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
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
    '/admin/realms/:realm/roles/:role-name/users',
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
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/sessions/:session',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, session: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isOffline: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/testSMTPConnection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users',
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
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(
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
          enabled: Schema.optionalKey(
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
          exact: Schema.optionalKey(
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
          firstName: Schema.optionalKey(Schema.String),
          idpAlias: Schema.optionalKey(Schema.String),
          idpUserId: Schema.optionalKey(Schema.String),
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
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users-management-permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(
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
          enabled: Schema.optionalKey(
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
          exact: Schema.optionalKey(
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
          firstName: Schema.optionalKey(Schema.String),
          idpAlias: Schema.optionalKey(Schema.String),
          idpUserId: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/profile',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/profile/metadata',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userProfileMetadata: Schema.optionalKey(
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
  .put(
    '/admin/realms/:realm/users/:user-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/consents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/consents/:client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, client: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
          newPreviousCredentialId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/disable-credential-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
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
    '/admin/realms/:realm/users/:user-id/federated-identity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, provider: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FederatedIdentityRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, provider: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
    '/admin/realms/:realm/users/:user-id/groups/count',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/impersonation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/logout',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          clientUuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CredentialRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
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
    '/admin/realms/:realm/users/:user-id/role-mappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/available',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/send-verify-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/unmanagedAttributes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exact: Schema.optionalKey(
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
          first: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/migrate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/scheduled/:resource-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'resource-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/realms/:realm/workflows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeId: Schema.optionalKey(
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
  .put(
    '/admin/realms/:realm/workflows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/realms/:realm/workflows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          resourceId: Schema.String,
          type: Schema.Struct({}),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ notBefore: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          resourceId: Schema.String,
          type: Schema.Struct({}),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
