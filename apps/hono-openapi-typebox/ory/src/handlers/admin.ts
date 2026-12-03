import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchPatchIdentitiesResponseSchema,
  CourierMessageStatusSchema,
  CreateIdentityBodySchema,
  CreateRecoveryCodeForIdentityBodySchema,
  CreateRecoveryLinkForIdentityBodySchema,
  CreateTestLoginFlowBodySchema,
  ErrorGenericSchema,
  IdentitySchema,
  JsonPatchDocumentSchema,
  LoginFlowSchema,
  ManageSessionsBodySchema,
  ManageSessionsResponseSchema,
  MessageSchema,
  PatchIdentitiesBodySchema,
  RecoveryCodeForIdentitySchema,
  RecoveryLinkForIdentitySchema,
  SessionSchema,
  UpdateIdentityBodySchema,
  EmptyResponseResponse,
  ListCourierMessagesResponse,
  ListIdentitiesResponse,
  ListIdentitySessionsResponse,
  ListSessionsResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const adminHandler = new Hono()
  .get(
    '/admin/courier/messages',
    describeRoute({
      description: 'Lists all messages by given status and recipient.',
      operationId: 'listCourierMessages',
      responses: {
        '200': ListCourierMessagesResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'List Messages',
      tags: ['courier'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          status: Type.Optional(CourierMessageStatusSchema),
          recipient: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/courier/messages/:id',
    describeRoute({
      description: 'Gets a specific messages by the given ID.',
      operationId: 'getCourierMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MessageSchema)) } },
          description: 'message',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Get a Message',
      tags: ['courier'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities',
    describeRoute({
      description:
        'Lists all [identities](https://www.ory.com/docs/kratos/concepts/identity-user-model) in the system. Note: filters cannot be combined.',
      operationId: 'listIdentities',
      responses: {
        '200': ListIdentitiesResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'List Identities',
      tags: ['identity'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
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
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          consistency: Type.Optional(
            Type.Union([Type.Literal(''), Type.Literal('strong'), Type.Literal('eventual')]),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          credentials_identifier: Type.Optional(Type.String()),
          preview_credentials_identifier_similar: Type.Optional(Type.String()),
          include_credential: Type.Optional(Type.Array(Type.String())),
          organization_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/identities',
    describeRoute({
      description:
        'Create an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model).  This endpoint can also be used to\n[import credentials](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities)\nfor instance passwords, social sign in configurations, or multifactor methods.',
      operationId: 'createIdentity',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IdentitySchema)) } },
          description: 'identity',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Create an Identity',
      tags: ['identity'],
    }),
    validator('json', toStandardSchemaV1(CreateIdentityBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/identities',
    describeRoute({
      description:
        'Creates multiple [identities](https://www.ory.com/docs/kratos/concepts/identity-user-model).\n\nYou can also use this endpoint to [import credentials](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities),\nincluding passwords, social sign-in settings, and multi-factor authentication methods.\n\nIf the patch includes hashed passwords you can import up to 1,000 identities per request.\n\nIf the patch includes at least one plaintext password you can import up to 200 identities per request.\n\nAvoid importing large batches with plaintext passwords. They can cause timeouts as the passwords need to be hashed before they are stored.\n\nIf at least one identity is imported successfully, the response status is 200 OK.\nIf all imports fail, the response is one of the following 4xx errors:\n400 Bad Request: The request payload is invalid or improperly formatted.\n409 Conflict: Duplicate identities or conflicting data were detected.\n\nIf you get a 504 Gateway Timeout:\nReduce the batch size\nAvoid duplicate identities\nPre-hash passwords with BCrypt\n\nIf the issue persists, contact support.',
      operationId: 'batchPatchIdentities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchPatchIdentitiesResponseSchema)),
            },
          },
          description: 'batchPatchIdentitiesResponse',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Create multiple identities',
      tags: ['identity'],
    }),
    validator('json', toStandardSchemaV1(PatchIdentitiesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/by/external/:externalID',
    describeRoute({
      description:
        'Return an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) by its external ID. You can optionally\ninclude credentials (e.g. social sign in connections) in the response by using the `include_credential` query parameter.',
      operationId: 'getIdentityByExternalID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IdentitySchema)) } },
          description: 'identity',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Get an Identity by its External ID',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ externalID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_credential: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('password'),
                Type.Literal('oidc'),
                Type.Literal('totp'),
                Type.Literal('lookup_secret'),
                Type.Literal('webauthn'),
                Type.Literal('code'),
                Type.Literal('passkey'),
                Type.Literal('profile'),
                Type.Literal('saml'),
                Type.Literal('deviceauthn'),
                Type.Literal('identifier_first'),
                Type.Literal('link_recovery'),
                Type.Literal('code_recovery'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id',
    describeRoute({
      description:
        'Return an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) by its ID. You can optionally\ninclude credentials (e.g. social sign in connections) in the response by using the `include_credential` query parameter.',
      operationId: 'getIdentity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IdentitySchema)) } },
          description: 'identity',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Get an Identity',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_credential: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('password'),
                Type.Literal('oidc'),
                Type.Literal('totp'),
                Type.Literal('lookup_secret'),
                Type.Literal('webauthn'),
                Type.Literal('code'),
                Type.Literal('passkey'),
                Type.Literal('profile'),
                Type.Literal('saml'),
                Type.Literal('deviceauthn'),
                Type.Literal('identifier_first'),
                Type.Literal('link_recovery'),
                Type.Literal('code_recovery'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/identities/:id',
    describeRoute({
      description:
        'This endpoint updates an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model). The full identity\npayload (except credentials) is expected.\n\nIt is possible to update the identity\'s credentials as well. Using this operation, credentials will not be overwritten\nbut instead added to the list. For example, if a user has a social sign in connection set up, updating the credentials\nwill keep the social sign in connection and add the new credentials to the list. This prevents accidentally overwriting\ncredentials and locking out users. A complete view of all credential types is here:\n\n`password`: The existing password credential will be completely replaced with the new configuration. You can provide either a hashed password, a plaintext password (which will be hashed), or enable the password migration hook.\n`oidc`, `saml`: The existing OIDC and SAML credentials will be kept and the new credentials will be added to the list.\n`totp`: The existing TOTP credentials will be replaced with the new configuration.\n`lookup_secret`: The existing Lookup Secret codes will be kept and the new codes will be added to the list.\n`webauthn`, `passkey`: The existing credentials are preserved, new credentials are added, and credentials with matching IDs are updated with new values. If a new `user_handle` is provided, it\'s added to the identity\'s identifiers list while preserving previous user handles.\n`code`: To import code credentials, configure your identity schema to use one of the identity traits as an identifier source (`{"ory.sh/kratos":{"code":{"identifier":true", "via":"email"}}}`).',
      operationId: 'updateIdentity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IdentitySchema)) } },
          description: 'identity',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Update an Identity',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateIdentityBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id',
    describeRoute({
      description:
        'Calling this endpoint irrecoverably and permanently deletes the [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) given its ID. This action can not be undone.\nThis endpoint returns 204 when the identity was deleted or 404 if the identity was not found.',
      operationId: 'deleteIdentity',
      responses: {
        '204': EmptyResponseResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Delete an Identity',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/identities/:id',
    describeRoute({
      description:
        "Partially updates an [identity's](https://www.ory.com/docs/kratos/concepts/identity-user-model) field using [JSON Patch](https://jsonpatch.com/).\nThe fields `id`, `stateChangedAt` and `credentials` can not be updated using this method.",
      operationId: 'patchIdentity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IdentitySchema)) } },
          description: 'identity',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Patch an Identity',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(JsonPatchDocumentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/credentials/:type',
    describeRoute({
      description:
        'Delete an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) credential by its type.\nYou cannot delete passkeys or code auth credentials through this API.',
      operationId: 'deleteIdentityCredentials',
      responses: {
        '204': EmptyResponseResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Delete a credential for a specific identity',
      tags: ['identity'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([
            Type.Literal('password'),
            Type.Literal('oidc'),
            Type.Literal('totp'),
            Type.Literal('lookup_secret'),
            Type.Literal('webauthn'),
            Type.Literal('code'),
            Type.Literal('passkey'),
            Type.Literal('profile'),
            Type.Literal('saml'),
            Type.Literal('deviceauthn'),
            Type.Literal('identifier_first'),
            Type.Literal('link_recovery'),
            Type.Literal('code_recovery'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ identifier: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id/sessions',
    describeRoute({
      description: 'This endpoint returns all sessions that belong to the given Identity.',
      operationId: 'listIdentitySessions',
      responses: {
        '200': ListIdentitySessionsResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: "List an Identity's Sessions",
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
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
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          active: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/sessions',
    describeRoute({
      description:
        'Calling this endpoint irrecoverably and permanently deletes and invalidates all sessions that belong to the given Identity.',
      operationId: 'deleteIdentitySessions',
      responses: {
        '204': EmptyResponseResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: "Delete & Invalidate an Identity's Sessions",
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/code',
    describeRoute({
      description:
        'This endpoint creates a recovery code which should be given to the user in order for them to recover\n(or activate) their account.',
      operationId: 'createRecoveryCodeForIdentity',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecoveryCodeForIdentitySchema)),
            },
          },
          description: 'recoveryCodeForIdentity',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Create a Recovery Code',
      tags: ['identity'],
    }),
    validator('json', toStandardSchemaV1(CreateRecoveryCodeForIdentityBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/link',
    describeRoute({
      description:
        'This endpoint creates a recovery link which should be given to the user in order for them to recover\n(or activate) their account.',
      operationId: 'createRecoveryLinkForIdentity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecoveryLinkForIdentitySchema)),
            },
          },
          description: 'recoveryLinkForIdentity',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Create a Recovery Link',
      tags: ['identity'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ return_to: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateRecoveryLinkForIdentityBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sessions',
    describeRoute({
      description: 'Listing all sessions that exist.',
      operationId: 'listSessions',
      responses: {
        '200': ListSessionsResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'List All Sessions',
      tags: ['identity'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Type.Array(Type.Union([Type.Literal('identity'), Type.Literal('devices')])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sessions',
    describeRoute({
      description:
        'Disable or delete sessions for a list of identities or a list of sessions in\na single call. The `action` field selects the operation:\n\n`disable` — deactivate matching sessions (sets `active = false`, preserves\naudit data).\n`delete` — permanently delete matching sessions.\n\nExactly one of `identities` or `sessions` must be provided. To scope the\noperation to every session in the network, pass `identities: ["*"]`; the\nwildcard is not accepted in the `sessions` field. Up to 500 explicit IDs\nare accepted per call.\n\nAll requests return `200 OK` with `{processed, more}`. `processed` reports\nhow many rows the call affected; for `disable` it counts only sessions\nthat were active before the call. `more` is `true` only when a wildcard\nrequest reached the per-call batch limit and additional rows may remain;\ncallers drain the network by re-issuing the same request while `more` is\n`true`. Explicit-IDs requests always return `more: false`.',
      operationId: 'manageSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ManageSessionsResponseSchema)),
            },
          },
          description: 'manageSessionsResponse',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Manage sessions in bulk',
      tags: ['identity'],
    }),
    validator('json', toStandardSchemaV1(ManageSessionsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sessions/:id',
    describeRoute({
      description:
        'This endpoint is useful for:\n\nGetting a session object with all specified expandables that exist in an administrative context.',
      operationId: 'getSession',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SessionSchema)) } },
          description: 'session',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Get Session',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(
            Type.Array(Type.Union([Type.Literal('identity'), Type.Literal('devices')])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sessions/:id',
    describeRoute({
      description:
        'Calling this endpoint deactivates the specified session. Session data is not deleted.',
      operationId: 'disableSession',
      responses: {
        '204': EmptyResponseResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Deactivate a Session',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/sessions/:id/extend',
    describeRoute({
      description:
        'Calling this endpoint extends the given session ID. If `session.earliest_possible_extend` is set it\nwill only extend the session after the specified time has passed.\n\nThis endpoint returns per default a 204 No Content response on success. Older Ory Network projects may\nreturn a 200 OK response with the session in the body. Returning the session as part of the response\nwill be deprecated in the future and should not be relied upon.\n\nThis endpoint ignores consecutive requests to extend the same session and returns a 404 error in those\nscenarios. This endpoint also returns 404 errors if the session does not exist.\n\nRetrieve the session ID from the `/sessions/whoami` endpoint / `toSession` SDK method.',
      operationId: 'extendSession',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SessionSchema)) } },
          description: 'session',
        },
        '204': EmptyResponseResponse,
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      security: [{ oryAccessToken: [] }],
      summary: 'Extend a Session',
      tags: ['identity'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/test-login-flows',
    describeRoute({
      description:
        "Creates a dry-run OIDC test login flow pre-scoped to one provider. The\nreturned flow carries a single-submit UI and a CSRF bearer token. No\nidentity is persisted and no session is issued when the flow completes;\nthe captured debug data is returned in the flow's test_context.",
      operationId: 'createTestLoginFlow',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoginFlowSchema)) },
          },
          description: 'loginFlow',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Create a test OIDC login flow',
      tags: ['identity'],
    }),
    validator('json', toStandardSchemaV1(CreateTestLoginFlowBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
