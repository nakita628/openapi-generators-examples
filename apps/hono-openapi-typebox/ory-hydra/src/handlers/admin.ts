import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptDeviceUserCodeRequestSchema,
  AcceptOAuth2ConsentRequestSchema,
  AcceptOAuth2LoginRequestSchema,
  CreateJsonWebKeySetSchema,
  ErrorOAuth2Schema,
  GenericErrorSchema,
  IntrospectedOAuth2TokenSchema,
  JsonPatchDocumentSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  OAuth2ClientSchema,
  OAuth2ClientTokenLifespansSchema,
  OAuth2ConsentRequestSchema,
  OAuth2ConsentSessionsSchema,
  OAuth2LoginRequestSchema,
  OAuth2LogoutRequestSchema,
  OAuth2RedirectToSchema,
  RejectOAuth2RequestSchema,
  TrustOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuersSchema,
  EmptyResponseResponse,
  ErrorOAuth2BadRequestResponse,
  ErrorOAuth2DefaultResponse,
  ErrorOAuth2NotFoundResponse,
  ListOAuth2ClientsResponse,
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
    '/admin/clients',
    describeRoute({
      description:
        'This endpoint lists all clients in the database, and never returns client secrets.\nAs a default it lists the first 100 clients.',
      operationId: 'listOAuth2Clients',
      responses: { '200': ListOAuth2ClientsResponse, default: ErrorOAuth2DefaultResponse },
      summary: 'List OAuth 2.0 Clients',
      tags: ['oAuth2'],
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
          client_name: Type.Optional(Type.String()),
          owner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients',
    describeRoute({
      description:
        'Create a new OAuth 2.0 client. If you pass `client_secret` the secret is used, otherwise a random secret\nis generated. The secret is echoed in the response. It is not possible to retrieve it later on.',
      operationId: 'createOAuth2Client',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '400': ErrorOAuth2BadRequestResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Create OAuth 2.0 Client',
      tags: ['oAuth2'],
    }),
    validator('json', toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/clients/:id',
    describeRoute({
      description:
        'Get an OAuth 2.0 client by its ID. This endpoint never returns the client secret.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      operationId: 'getOAuth2Client',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Get an OAuth 2.0 Client',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id',
    describeRoute({
      description:
        'Replaces an existing OAuth 2.0 Client with the payload you send. If you pass `client_secret` the secret is used,\notherwise the existing secret is used. Rotated secrets will be cleared if you pass a new `client_secret`.\n\nIf set, the secret is echoed in the response. It is not possible to retrieve it later on.\n\nTo perform a seamless client secret rotation, use the `rotateOAuth2ClientSecret` endpoint instead.\n\nOAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      operationId: 'setOAuth2Client',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '400': ErrorOAuth2BadRequestResponse,
        '404': ErrorOAuth2NotFoundResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Set OAuth 2.0 Client',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id',
    describeRoute({
      description:
        'Delete an existing OAuth 2.0 Client by its ID.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.\n\nMake sure that this endpoint is well protected and only callable by first-party components.',
      operationId: 'deleteOAuth2Client',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Delete OAuth 2.0 Client',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/clients/:id',
    describeRoute({
      description:
        'Patch an existing OAuth 2.0 Client using JSON Patch. If you update\n`client_secret`, the secret will be updated and returned via the API. This is\nthe only time you will be able to retrieve the client secret. Passing a new\n`client_secret` will clear all rotated secrets.\n\nTo perform a seamless client secret rotation, use the `rotateOAuth2ClientSecret` endpoint instead.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      operationId: 'patchOAuth2Client',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '404': ErrorOAuth2NotFoundResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Patch OAuth 2.0 Client',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(JsonPatchDocumentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id/lifespans',
    describeRoute({
      description:
        'Set lifespans of different token types issued for this OAuth 2.0 client. Does not modify other fields.',
      operationId: 'setOAuth2ClientLifespans',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Set OAuth2 Client Token Lifespans',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(OAuth2ClientTokenLifespansSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients/:id/secrets/rotate',
    describeRoute({
      description:
        "Rotates an OAuth 2.0 client's secrets. The old secret will remain valid for\nauthentication, allowing for zero-downtime secret rotations. A new secret\nwill be generated and returned in the response.\n\nUp to five rotated secrets are retained. Use the\n`deleteRotatedOAuth2ClientSecrets` endpoint to remove old rotated secrets\nwhen they are no longer needed.",
      operationId: 'rotateOAuth2ClientSecret',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '404': ErrorOAuth2NotFoundResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Rotate OAuth 2.0 Client Secret',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id/secrets/rotate',
    describeRoute({
      description:
        'Removes all rotated secrets from an OAuth 2.0 client. This should be called after all services\nhave been updated to use the new secret and the old secrets are no longer needed.',
      operationId: 'deleteRotatedOAuth2ClientSecrets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '404': ErrorOAuth2NotFoundResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Delete Rotated OAuth 2.0 Client Secrets',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/keys/:set',
    describeRoute({
      description:
        'This endpoint can be used to retrieve JWK Sets stored in ORY Hydra.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'getJsonWebKeySet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonWebKeySetSchema)) },
          },
          description: 'jsonWebKeySet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Retrieve a JSON Web Key Set',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set',
    describeRoute({
      description:
        'Use this method if you do not want to let Hydra generate the JWKs for you, but instead save your own.\n\nThis operation replaces the entire JSON Web Key Set: keys that exist in the set but are not part of the request body are deleted. To add a newly generated key to the set while keeping the existing keys, use the `createJsonWebKeySet` operation (`POST /admin/keys/{set}`).\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'setJsonWebKeySet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonWebKeySetSchema)) },
          },
          description: 'jsonWebKeySet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Update a JSON Web Key Set',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String() }))),
    validator('json', toStandardSchemaV1(JsonWebKeySetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/keys/:set',
    describeRoute({
      description:
        'This endpoint is capable of generating JSON Web Key Sets for you. There are different strategies available, such as symmetric cryptographic keys (HS256, HS512) and asymmetric cryptographic keys (RS256, ECDSA). If the specified JSON Web Key Set does not exist, it will be created.\n\nIf the set already exists, the newly generated key is added to it and all existing keys are kept. This allows you to rotate keys: tokens signed with an older key in the set remain verifiable. Exception: when Ory Hydra is configured to use a Hardware Security Module (HSM), generating a key replaces the set, which then contains only the new key. To replace a set and all of its keys instead, use the `setJsonWebKeySet` operation (`PUT /admin/keys/{set}`).\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'createJsonWebKeySet',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonWebKeySetSchema)) },
          },
          description: 'jsonWebKeySet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Create JSON Web Key',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateJsonWebKeySetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set',
    describeRoute({
      description:
        'Use this endpoint to delete a complete JSON Web Key Set and all the keys in that set.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'deleteJsonWebKeySet',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Delete JSON Web Key Set',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/keys/:set/:kid',
    describeRoute({
      description:
        'This endpoint returns a singular JSON Web Key contained in a set. It is identified by the set and the specific key ID (kid).',
      operationId: 'getJsonWebKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonWebKeySetSchema)) },
          },
          description: 'jsonWebKeySet',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Get JSON Web Key',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String(), kid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set/:kid',
    describeRoute({
      description:
        'Use this method if you do not want to let Hydra generate the JWKs for you, but instead save your own.\n\nWarning: the key is created or updated under the `kid` given in the request body. The `{kid}` path parameter exists for historical reasons only: it is ignored and not validated against the body.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'setJsonWebKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonWebKeySchema)) },
          },
          description: 'jsonWebKey',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Set JSON Web Key',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String(), kid: Type.String() }))),
    validator('json', toStandardSchemaV1(JsonWebKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set/:kid',
    describeRoute({
      description:
        'Use this endpoint to delete a single JSON Web Key.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A\nJWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses\nthis functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens),\nand allows storing user-defined keys as well.',
      operationId: 'deleteJsonWebKey',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Delete JSON Web Key',
      tags: ['jwk'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String(), kid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    describeRoute({
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      operationId: 'getOAuth2ConsentRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuth2ConsentRequestSchema)),
            },
          },
          description: 'oAuth2ConsentRequest',
        },
        '410': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Get OAuth 2.0 Consent Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ consent_challenge: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    describeRoute({
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThis endpoint tells Ory that the subject has authorized the OAuth 2.0 client to access resources on his/her behalf.\nThe consent provider includes additional information, such as session data for access and ID tokens, and if the\nconsent request should be used as basis for future requests.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      operationId: 'acceptOAuth2ConsentRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Accept OAuth 2.0 Consent Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ consent_challenge: Type.String() }))),
    validator('json', toStandardSchemaV1(AcceptOAuth2ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    describeRoute({
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThis endpoint tells Ory that the subject has not authorized the OAuth 2.0 client to access resources on his/her behalf.\nThe consent provider must include a reason why the consent was not granted.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      operationId: 'rejectOAuth2ConsentRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Reject OAuth 2.0 Consent Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ consent_challenge: Type.String() }))),
    validator('json', toStandardSchemaV1(RejectOAuth2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    describeRoute({
      description: 'Accepts a device grant user_code request',
      operationId: 'acceptUserCodeRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Accepts a device grant user_code request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ device_challenge: Type.String() }))),
    validator('json', toStandardSchemaV1(AcceptDeviceUserCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    describeRoute({
      description:
        'When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nPer default, the login provider is Ory itself. You may use a different login provider which needs to be a web-app\nyou write and host, and it must be able to authenticate ("show the subject a login screen")\na subject (in OAuth2 the proper name for subject is "resource owner").\n\nThe authentication challenge is appended to the login provider URL to which the subject\'s user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.',
      operationId: 'getOAuth2LoginRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2LoginRequestSchema)) },
          },
          description: 'oAuth2LoginRequest',
        },
        '410': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Get OAuth 2.0 Login Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ login_challenge: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    describeRoute({
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nThe authentication challenge is appended to the login provider URL to which the subject's user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.\n\nThis endpoint tells Ory that the subject has successfully authenticated and includes additional information such as\nthe subject's ID and if Ory should remember the subject's subject agent for future authentication attempts by setting\na cookie.\n\nThe response contains a redirect URL which the login provider should redirect the user-agent to.",
      operationId: 'acceptOAuth2LoginRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Accept OAuth 2.0 Login Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ login_challenge: Type.String() }))),
    validator('json', toStandardSchemaV1(AcceptOAuth2LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    describeRoute({
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nThe authentication challenge is appended to the login provider URL to which the subject's user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.\n\nThis endpoint tells Ory that the subject has not authenticated and includes a reason why the authentication\nwas denied.\n\nThe response contains a redirect URL which the login provider should redirect the user-agent to.",
      operationId: 'rejectOAuth2LoginRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Reject OAuth 2.0 Login Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ login_challenge: Type.String() }))),
    validator('json', toStandardSchemaV1(RejectOAuth2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    describeRoute({
      description: 'Use this endpoint to fetch an Ory OAuth 2.0 logout request.',
      operationId: 'getOAuth2LogoutRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2LogoutRequestSchema)) },
          },
          description: 'oAuth2LogoutRequest',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Get OAuth 2.0 Session Logout Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ logout_challenge: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    describeRoute({
      description:
        'When a user or an application requests Ory OAuth 2.0 to remove the session state of a subject, this endpoint is used to confirm that logout request.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.',
      operationId: 'acceptOAuth2LogoutRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2RedirectToSchema)) },
          },
          description: 'oAuth2RedirectTo',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Accept OAuth 2.0 Session Logout Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ logout_challenge: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    describeRoute({
      description:
        'When a user or an application requests Ory OAuth 2.0 to remove the session state of a subject, this endpoint is used to deny that logout request.\nNo HTTP request body is required.\n\nThe response is empty as the logout provider has to chose what action to perform next.',
      operationId: 'rejectOAuth2LogoutRequest',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Reject OAuth 2.0 Session Logout Request',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ logout_challenge: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    describeRoute({
      description:
        "This endpoint lists all subject's granted consent sessions, including client and granted scope.\nIf the subject is unknown or has not granted any consent sessions yet, the endpoint returns an\nempty JSON array with status code 200 OK.",
      operationId: 'listOAuth2ConsentSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuth2ConsentSessionsSchema)),
            },
          },
          description: 'oAuth2ConsentSessions',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'List OAuth 2.0 Consent Sessions of a Subject',
      tags: ['oAuth2'],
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
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          subject: Type.String(),
          login_session_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    describeRoute({
      description:
        "This endpoint revokes a subject's granted consent sessions and invalidates all\nassociated OAuth 2.0 Access Tokens. You may also only revoke sessions for a specific OAuth 2.0 Client ID.",
      operationId: 'revokeOAuth2ConsentSessions',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Revoke OAuth 2.0 Consent Sessions of a Subject',
      tags: ['oAuth2'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject: Type.Optional(Type.String()),
          client: Type.Optional(Type.String()),
          consent_request_id: Type.Optional(Type.String()),
          all: Type.Optional(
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
    '/admin/oauth2/auth/sessions/login',
    describeRoute({
      description:
        'This endpoint invalidates authentication sessions. After revoking the authentication session(s), the subject\nhas to re-authenticate at the Ory OAuth2 Provider. This endpoint does not invalidate any tokens.\n\nIf you send the subject in a query param, all authentication sessions that belong to that subject are revoked.\nNo OpenID Connect Front- or Back-channel logout is performed in this case.\n\nAlternatively, you can send a SessionID via `sid` query param, in which case, only the session that is connected\nto that SessionID is revoked. OpenID Connect Back-channel logout is performed in this case.\n\nWhen using Ory for the identity provider, the login provider will also invalidate the session cookie.',
      operationId: 'revokeOAuth2LoginSessions',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Revokes OAuth 2.0 Login Sessions by either a Subject or a SessionID',
      tags: ['oAuth2'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ subject: Type.Optional(Type.String()), sid: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth2/introspect',
    describeRoute({
      description:
        'The introspection endpoint allows to check if a token (both refresh and access) is active or not. An active token\nis neither expired nor revoked. If a token is active, additional information on the token will be included. You can\nset additional data for a token by setting `session.access_token` during the consent flow.',
      operationId: 'introspectOAuth2Token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntrospectedOAuth2TokenSchema)),
            },
          },
          description: 'introspectedOAuth2Token',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Introspect OAuth2 Access and Refresh Tokens',
      tags: ['oAuth2'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          scope: Type.Optional(
            Type.String({
              description:
                'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
            }),
          ),
          token: Type.String({
            description:
              'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/tokens',
    describeRoute({
      description:
        'This endpoint deletes OAuth2 access tokens issued to an OAuth 2.0 Client from the database.',
      operationId: 'deleteOAuth2Token',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'Delete OAuth 2.0 Access Tokens from specific OAuth 2.0 Client',
      tags: ['oAuth2'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    describeRoute({
      description: 'Use this endpoint to list all trusted JWT Bearer Grant Type Issuers.',
      operationId: 'listTrustedOAuth2JwtGrantIssuers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrustedOAuth2JwtGrantIssuersSchema)),
            },
          },
          description: 'trustedOAuth2JwtGrantIssuers',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'List Trusted OAuth2 JWT Bearer Grant Type Issuers',
      tags: ['oAuth2'],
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
          issuer: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/trust/grants/jwt-bearer/issuers',
    describeRoute({
      description:
        'Use this endpoint to establish a trust relationship for a JWT issuer\nto perform JSON Web Token (JWT) Profile for OAuth 2.0 Client Authentication\nand Authorization Grants [RFC7523](https://datatracker.ietf.org/doc/html/rfc7523).',
      operationId: 'trustOAuth2JwtGrantIssuer',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrustedOAuth2JwtGrantIssuerSchema)),
            },
          },
          description: 'trustedOAuth2JwtGrantIssuer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Trust OAuth2 JWT Bearer Grant Type Issuer',
      tags: ['oAuth2'],
    }),
    validator('json', toStandardSchemaV1(TrustOAuth2JwtGrantIssuerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    describeRoute({
      description:
        'Use this endpoint to get a trusted JWT Bearer Grant Type Issuer. The ID is the one returned when you\ncreated the trust relationship.',
      operationId: 'getTrustedOAuth2JwtGrantIssuer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrustedOAuth2JwtGrantIssuerSchema)),
            },
          },
          description: 'trustedOAuth2JwtGrantIssuer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Get Trusted OAuth2 JWT Bearer Grant Type Issuer',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    describeRoute({
      description:
        'Use this endpoint to delete trusted JWT Bearer Grant Type Issuer. The ID is the one returned when you\ncreated the trust relationship.\n\nOnce deleted, the associated issuer will no longer be able to perform the JSON Web Token (JWT) Profile\nfor OAuth 2.0 Client Authentication and Authorization Grant.',
      operationId: 'deleteTrustedOAuth2JwtGrantIssuer',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Delete Trusted OAuth2 JWT Bearer Grant Type Issuer',
      tags: ['oAuth2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
