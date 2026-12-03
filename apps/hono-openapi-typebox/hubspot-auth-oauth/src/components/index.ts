import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AccessTokenResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'A string representing the access token that allows access to the API.',
      examples: [null],
    }),
    expires_in: Type.Integer({
      description:
        'An integer in int64 format indicating the duration in seconds until the access token expires.',
      examples: [null],
    }),
    hub_id: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
        examples: [null],
      }),
    ),
    id_token: Type.Optional(
      Type.String({
        description:
          'A string representing the ID token, which is an optional part of the response.',
        examples: [null],
      }),
    ),
    refresh_token: Type.String({
      description:
        'A string representing the refresh token, which can be used to obtain a new access token.',
      examples: [null],
    }),
    scopes: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings specifying the scopes that are granted with the access token.',
        examples: [null],
      }),
    ),
    token_type: Type.String({
      description: 'A string indicating the type of token issued.',
      examples: [null],
    }),
    token_use: Type.Optional(
      Type.Literal('access_token', {
        description:
          "Indicates the usage of the token, which is 'access_token' by default. It is a string with a fixed value of 'access_token'.",
        examples: [null],
        default: 'access_token',
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the unique identifier of the user associated with the token.',
        examples: [null],
      }),
    ),
  },
  { ref: 'AccessTokenResponse', examples: [null] },
)

export type AccessTokenResponse = Static<typeof AccessTokenResponseSchema>

export const ClientCredentialsTokenResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'A string representing the access token issued.',
      examples: [null],
    }),
    expires_in: Type.Integer({
      description:
        'An integer indicating the number of seconds until the token expires, in int64 format.',
      examples: [null],
    }),
    hub_id: Type.Optional(
      Type.Integer({
        description: 'An integer representing the HubSpot account ID associated with the token.',
        examples: [null],
      }),
    ),
    id_token: Type.Optional(
      Type.String({
        description: 'A string representing the ID token, if applicable.',
        examples: [null],
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of strings representing the scopes granted by the token.',
        examples: [null],
      }),
    ),
    token_type: Type.String({
      description: 'A string indicating the type of the token.',
      examples: [null],
    }),
    token_use: Type.Optional(
      Type.Literal('client_credentials', {
        description: "Indicates the usage of the token, which is 'client_credentials' by default.",
        examples: [null],
        default: 'client_credentials',
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'An integer representing the user ID associated with the token.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ClientCredentialsTokenResponse', examples: [null] },
)

export type ClientCredentialsTokenResponse = Static<typeof ClientCredentialsTokenResponseSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const SignedAccessTokenSchema = Type.Object(
  {
    appId: Type.Integer({
      description: 'An integer identifying the application that issued the token.',
      examples: [null],
    }),
    appInstallId: Type.String({
      description:
        'A string identifying the installation instance of the application associated with the token.',
      examples: [null],
    }),
    audience: Type.String({
      description: 'A string representing the intended audience for the token.',
      examples: [null],
    }),
    expiresAt: Type.Integer({
      description:
        'An integer representing the expiration time of the token, in Unix timestamp format.',
      examples: [null],
    }),
    hubId: Type.Integer({
      description: 'An integer identifying the HubSpot account associated with the token.',
      examples: [null],
    }),
    hublet: Type.String({
      description: 'A string indicating the specific HubSpot region or cluster.',
      examples: [null],
    }),
    installingUserId: Type.Integer({
      description:
        'An integer identifying the user who installed the application associated with the token.',
      examples: [null],
    }),
    isPrivateDistribution: Type.Boolean({
      description:
        'A boolean indicating whether the token is for a private distribution of the application.',
      examples: [null],
    }),
    isServiceAccount: Type.Boolean({
      description: 'A boolean indicating whether the token is for a service account.',
      examples: [null],
    }),
    isUserLevel: Type.Boolean({
      description: 'A boolean indicating whether the token is associated with a user-level scope.',
      examples: [null],
    }),
    newSignature: Type.String({
      description: 'A string representing a new cryptographic signature for the token.',
      examples: [null],
    }),
    scopeToScopeGroupPks: Type.String({
      description: 'A string mapping scopes to their respective scope group primary keys.',
      examples: [null],
    }),
    scopes: Type.String({
      description: 'A string detailing the permissions granted by the token.',
      examples: [null],
    }),
    signature: Type.String({
      description: 'A string representing the cryptographic signature of the token.',
      examples: [null],
    }),
    trialScopeToScopeGroupPks: Type.String({
      description: 'A string mapping trial scopes to their respective scope group primary keys.',
      examples: [null],
    }),
    trialScopes: Type.String({
      description: 'A string detailing the trial permissions granted by the token.',
      examples: [null],
    }),
    userId: Type.Integer({
      description: 'An integer identifying the user associated with the token.',
      examples: [null],
    }),
  },
  { ref: 'SignedAccessToken', examples: [null] },
)

export type SignedAccessToken = Static<typeof SignedAccessTokenSchema>

export const PublicAccessTokenInfoResponseSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'A boolean indicating whether the token is currently active.',
      examples: [null],
    }),
    app_id: Type.Integer({
      description:
        'An integer representing the unique identifier of the application associated with the token.',
      examples: [null],
    }),
    client_id: Type.String({
      description: 'A string representing the client ID associated with the token.',
      examples: [null],
    }),
    expires_in: Type.Integer({
      description:
        'An integer in int64 format representing the time in seconds until the token expires.',
      examples: [null],
    }),
    hub_domain: Type.Optional(
      Type.String({
        description:
          'A string representing the domain of the HubSpot account associated with the token.',
        examples: [null],
      }),
    ),
    hub_id: Type.Integer({
      description:
        'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
      examples: [null],
    }),
    is_private_distribution: Type.Boolean({
      description: 'A boolean indicating whether the token is for private distribution.',
      examples: [null],
    }),
    scopes: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the scopes (permissions) granted to the token.',
      examples: [null],
    }),
    signed_access_token: SignedAccessTokenSchema,
    token: Type.String({
      description: 'A string representing the token itself.',
      examples: [null],
    }),
    token_type: Type.String({
      description: 'A string representing the type of the token.',
      examples: [null],
    }),
    token_use: Type.Optional(
      Type.Literal('access_token', {
        description: "A string indicating the use of the token, which defaults to 'access_token'.",
        examples: [null],
        default: 'access_token',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description: 'A string representing the username associated with the token.',
        examples: [null],
      }),
    ),
    user_id: Type.Integer({
      description:
        'An integer representing the unique identifier of the user associated with the token.',
      examples: [null],
    }),
  },
  { ref: 'PublicAccessTokenInfoResponse', examples: [null] },
)

export type PublicAccessTokenInfoResponse = Static<typeof PublicAccessTokenInfoResponseSchema>

export const PublicRefreshTokenInfoResponseSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'A boolean indicating whether the token is currently active.',
      examples: [null],
    }),
    app_id: Type.Integer({
      description:
        'An integer representing the unique identifier of the application associated with the token.',
      examples: [null],
    }),
    client_id: Type.String({
      description:
        'A string representing the unique identifier of the client that requested the token.',
      examples: [null],
    }),
    hub_domain: Type.Optional(
      Type.String({
        description:
          'A string representing the domain of the HubSpot account associated with the token.',
        examples: [null],
      }),
    ),
    hub_id: Type.Integer({
      description:
        'An integer representing the unique identifier of the HubSpot account associated with the token.',
      examples: [null],
    }),
    scopes: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the scopes associated with the token.',
      examples: [null],
    }),
    token: Type.String({
      description: 'The string representation of the refresh token.',
      examples: [null],
    }),
    token_type: Type.String({
      description: 'A string indicating the type of the token.',
      examples: [null],
    }),
    token_use: Type.Optional(
      Type.Literal('refresh_token', {
        description: "Indicates the use of the token, which is 'refresh_token' by default.",
        examples: [null],
        default: 'refresh_token',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description: 'A string representing the user associated with the token.',
        examples: [null],
      }),
    ),
    user_id: Type.Integer({
      description:
        'An integer representing the unique identifier of the user associated with the token.',
      examples: [null],
    }),
  },
  { ref: 'PublicRefreshTokenInfoResponse', examples: [null] },
)

export type PublicRefreshTokenInfoResponse = Static<typeof PublicRefreshTokenInfoResponseSchema>

export const TokenInfoResponseBaseIFSchema = Type.Union(
  [PublicAccessTokenInfoResponseSchema, PublicRefreshTokenInfoResponseSchema],
  { ref: 'TokenInfoResponseBaseIF', examples: [null] },
)

export type TokenInfoResponseBaseIF = Static<typeof TokenInfoResponseBaseIFSchema>

export const TokenResponseIFSchema = Type.Union(
  [AccessTokenResponseSchema, ClientCredentialsTokenResponseSchema],
  { ref: 'TokenResponseIF', examples: [null] },
)

export type TokenResponseIF = Static<typeof TokenResponseIFSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {},
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
