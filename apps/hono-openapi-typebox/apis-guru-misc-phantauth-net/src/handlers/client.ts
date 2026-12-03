import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const clientHandler = new Hono()
  .post(
    '/client',
    describeRoute({
      description:
        'To create a selfie token from the client data, you need an opaqe string token, which contains the encoded client properties sent in the request.\nLater, the selfie token can be used as a client ID. In this case, the client data is included in the selfie token, that is, the client properties are taken from the token.\nBy the use of a selfie token, you can use your own client objects in the authentication process.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                response: {
                  value:
                    'eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiZGlyIn0..HQLixaDFwfYXZ2Hu.p4zIoe54Cg3W1hQR2yIXbWMg5fC9X66si7jhz7IuB2-_2m8VuYMP6V3-e3sFsPfZsHlxpdtuSZ5eYphb5qnN-tHEEhnu2OBQDLH6FVmofpSdXVsastRiN7BcESH6-3FaJmsS-gs-C-RFn9YmlE9OdCt2CFwca5584SmSwd5lqC87ljgjKn1afPKTPqG8esxNsj3h_1qkjdzArCo94B-0Gq_dLN3vNImCW0Y9rV4ThviZQh1rFCwD1-hotmsVRwZcGIxGmQd6KtqS9MtSimdFB29QtPm64htB8OPiUZSUeD5MhYty2UyYsru-coyd4Uye59jj8LQWQOi6K5mO46sM6rOOKpVYBDMRyfKZHtw0SEjLKJYFadtnZ4kAAe7faZB8prY50FG-BtVnsWVQRbpbIeuih-iGk-X-5kQ3MEbXcBLkBIEwjVEKT7s9zjLV1NzWNeQHadzMxAa_jMRZi5bpcUxHT5GctLVVRP5_iCQX0lrh7dDkV5oNmxVj0JT7f0Fada709a9uAiVzcQa3maBWx8u7moxMhHT-CeTGXFiGRkKC3q-tXzRItaAFFhYDv38Efj23sTBwjjyK3ldWyhwVXOenzmQP9aesj8lgz0jtpzcjkW_ckRz_POM_fTF-y6M_bHb1eloCXaGem8mfTWBqWydUUWEsH6hmSI5pkmTS2k_9TQ.fu0lDi24J2c1a33NTNwU7g\n',
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a Client Selfie',
      tags: ['Client'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            '@id': Type.Optional(
              Type.String({ description: "URL of the Client's JSON representation." }),
            ),
            client_id: Type.String({ description: 'OAuth 2.0 client identifier string.' }),
            client_name: Type.Optional(
              Type.String({
                description:
                  'Human-readable string name of the client to be presented to the end-user during authorization.',
              }),
            ),
            client_secret: Type.Optional(
              Type.String({ description: 'OAuth 2.0 client secret string. ' }),
            ),
            client_uri: Type.Optional(
              Type.String({
                description: 'URL string of a web page providing information about the client.',
              }),
            ),
            contacts: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
              }),
            ),
            grant_types: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
              }),
            ),
            jwks: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
              }),
            ),
            jwks_uri: Type.Optional(
              Type.String({
                description:
                  "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
              }),
            ),
            logo_email: Type.Optional(
              Type.String({
                description: 'An email address used to generate a gravatar.com logo_uri.',
              }),
            ),
            logo_uri: Type.Optional(
              Type.String({ description: 'URL string that references a logo for the client.' }),
            ),
            policy_uri: Type.Optional(
              Type.String({
                description:
                  'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
              }),
            ),
            redirect_uris: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
              }),
            ),
            response_types: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
              }),
            ),
            scope: Type.Optional(
              Type.String({
                description:
                  'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
              }),
            ),
            software_id: Type.Optional(
              Type.String({
                description:
                  'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
              }),
            ),
            software_version: Type.Optional(
              Type.String({
                description:
                  'A version identifier string for the client software identified by software_id.',
              }),
            ),
            token_endpoint_auth_method: Type.Optional(
              Type.String({
                description:
                  'String indicator of the requested authentication method for the token endpoint.',
              }),
            ),
            tos_uri: Type.Optional(
              Type.String({
                description:
                  'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
              }),
            ),
          },
          {
            examples: [
              {
                client_id: 'magic.toolbox',
                client_name: 'Magic Toolbox',
                client_secret: 'O68dVlLk',
                logo_email: 'magic.toolbox.OUUWE4A@mailinator.com',
                logo_uri:
                  'https://www.gravatar.com/avatar/23a9c0277d8e4062b01f1097037f0d5b?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2F9b68RVeE.png',
                policy_uri: 'https://phantauth.net/client/magic.toolbox/policy',
                software_id: 'igG6Jgx7mfzPdjhBvHvqRQ',
                software_version: '3.8.0',
                tos_uri: 'https://phantauth.net/client/magic.toolbox/tos',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client/:client_id',
    describeRoute({
      description:
        'Use this endpoint to generate a random client. The client is generated in a deterministic way, on the bases of the client ID given as a path parameter.\nIn the case of identical client IDs, the endpoint will generate the same client object. The properties of the generated client object are randomly generated on the basis of the client ID.\nIn lack of a client ID, all calls generate a different client object to the randomly generated client ID.\n\nBy providing an email address as the `client_id` parameter, you can customize the client logo by the use of the gravatar associated with the email address.\n\nIf the `client_id` parameter contains minimum one dot (`.`) or space (` `) character, the client_name is produced from the parameter, rather than being generated.`\n\nThe result is always a client object. If you want to generate multiple clients in one single step, you can do it by the use of *Fleet* generation.\nThe members of a fleet are clients randomly generated from the fleet name.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    '@id': 'https://phantauth.net/client/magic.toolbox',
                    client_id: 'magic.toolbox',
                    client_name: 'Magic Toolbox',
                    client_secret: 'O68dVlLk',
                    client_uri: 'https://phantauth.net/client/magic.toolbox/profile',
                    logo_email: 'magic.toolbox.OUUWE4A@mailinator.com',
                    logo_uri:
                      'https://www.gravatar.com/avatar/23a9c0277d8e4062b01f1097037f0d5b?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2F9b68RVeE.png',
                    policy_uri: 'https://phantauth.net/client/magic.toolbox/policy',
                    software_id: 'igG6Jgx7mfzPdjhBvHvqRQ',
                    software_version: '3.8.0',
                    tos_uri: 'https://phantauth.net/client/magic.toolbox/tos',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    '@id': Type.Optional(
                      Type.String({ description: "URL of the Client's JSON representation." }),
                    ),
                    client_id: Type.String({ description: 'OAuth 2.0 client identifier string.' }),
                    client_name: Type.Optional(
                      Type.String({
                        description:
                          'Human-readable string name of the client to be presented to the end-user during authorization.',
                      }),
                    ),
                    client_secret: Type.Optional(
                      Type.String({ description: 'OAuth 2.0 client secret string. ' }),
                    ),
                    client_uri: Type.Optional(
                      Type.String({
                        description:
                          'URL string of a web page providing information about the client.',
                      }),
                    ),
                    contacts: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
                      }),
                    ),
                    grant_types: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
                      }),
                    ),
                    jwks: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
                      }),
                    ),
                    jwks_uri: Type.Optional(
                      Type.String({
                        description:
                          "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
                      }),
                    ),
                    logo_email: Type.Optional(
                      Type.String({
                        description: 'An email address used to generate a gravatar.com logo_uri.',
                      }),
                    ),
                    logo_uri: Type.Optional(
                      Type.String({
                        description: 'URL string that references a logo for the client.',
                      }),
                    ),
                    policy_uri: Type.Optional(
                      Type.String({
                        description:
                          'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
                      }),
                    ),
                    redirect_uris: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
                      }),
                    ),
                    response_types: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
                      }),
                    ),
                    scope: Type.Optional(
                      Type.String({
                        description:
                          'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
                      }),
                    ),
                    software_id: Type.Optional(
                      Type.String({
                        description:
                          'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
                      }),
                    ),
                    software_version: Type.Optional(
                      Type.String({
                        description:
                          'A version identifier string for the client software identified by software_id.',
                      }),
                    ),
                    token_endpoint_auth_method: Type.Optional(
                      Type.String({
                        description:
                          'String indicator of the requested authentication method for the token endpoint.',
                      }),
                    ),
                    tos_uri: Type.Optional(
                      Type.String({
                        description:
                          'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Client',
      tags: ['Client'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client/:client_id/token/:kind',
    describeRoute({
      description:
        'It is used to generate a OpenID Connect token as a path parameter to a client of a given client ID.\n\nIt is primarily used for testing purposes, when, for example, the token from the standard authentication flow is not available to the test code.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                response: {
                  value:
                    'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJtYWdpYy50b29sYm94IiwidG9rZW5fa2luZCI6IlJFR0lTVFJBVElPTiIsInNjb3BlIjoib3BlbmlkIHByb2ZpbGUgZW1haWwgYWRkcmVzcyBwaG9uZSBpbmRpZWF1dGggdWlkIiwiZXhwIjoxNTg4NDI4NDM4LCJpYXQiOjE1NTY4OTI0Mzh9.TGilMHuWIDYiBAjzXyMuBvMiRlnKFLDX7FJJW_flldg\n',
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Client Token',
      tags: ['Client'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String(),
          kind: Type.Union([
            Type.Literal("'registration'"),
            Type.Literal("'selfie'"),
            Type.Literal("'plain'"),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
