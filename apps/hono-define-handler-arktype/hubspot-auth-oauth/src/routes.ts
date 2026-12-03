import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessTokenResponseSchema = type({
  access_token: type('string').describe(
    'A string representing the access token that allows access to the API.',
  ),
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer in int64 format indicating the duration in seconds until the access token expires.',
    ),
  'hub_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
  ),
  'id_token?': type('string').describe(
    'A string representing the ID token, which is an optional part of the response.',
  ),
  refresh_token: type('string').describe(
    'A string representing the refresh token, which can be used to obtain a new access token.',
  ),
  'scopes?': type('string[]').describe(
    'An array of strings specifying the scopes that are granted with the access token.',
  ),
  token_type: type('string').describe('A string indicating the type of token issued.'),
  token_use: type("'access_token'").describe(
    "Indicates the usage of the token, which is 'access_token' by default. It is a string with a fixed value of 'access_token'.",
  ),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the user associated with the token.',
  ),
})

export type AccessTokenResponse = typeof AccessTokenResponseSchema.infer

export const ClientCredentialsTokenResponseSchema = type({
  access_token: type('string').describe('A string representing the access token issued.'),
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer indicating the number of seconds until the token expires, in int64 format.',
    ),
  'hub_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the HubSpot account ID associated with the token.',
  ),
  'id_token?': type('string').describe('A string representing the ID token, if applicable.'),
  'scopes?': type('string[]').describe(
    'An array of strings representing the scopes granted by the token.',
  ),
  token_type: type('string').describe('A string indicating the type of the token.'),
  token_use: type("'client_credentials'").describe(
    "Indicates the usage of the token, which is 'client_credentials' by default.",
  ),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the user ID associated with the token.',
  ),
})

export type ClientCredentialsTokenResponse = typeof ClientCredentialsTokenResponseSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const SignedAccessTokenSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer identifying the application that issued the token.',
  ),
  appInstallId: type('string').describe(
    'A string identifying the installation instance of the application associated with the token.',
  ),
  audience: type('string').describe('A string representing the intended audience for the token.'),
  expiresAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the expiration time of the token, in Unix timestamp format.',
    ),
  hubId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer identifying the HubSpot account associated with the token.',
  ),
  hublet: type('string').describe('A string indicating the specific HubSpot region or cluster.'),
  installingUserId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer identifying the user who installed the application associated with the token.',
  ),
  isPrivateDistribution: type('boolean').describe(
    'A boolean indicating whether the token is for a private distribution of the application.',
  ),
  isServiceAccount: type('boolean').describe(
    'A boolean indicating whether the token is for a service account.',
  ),
  isUserLevel: type('boolean').describe(
    'A boolean indicating whether the token is associated with a user-level scope.',
  ),
  newSignature: type('string').describe(
    'A string representing a new cryptographic signature for the token.',
  ),
  scopeToScopeGroupPks: type('string').describe(
    'A string mapping scopes to their respective scope group primary keys.',
  ),
  scopes: type('string').describe('A string detailing the permissions granted by the token.'),
  signature: type('string').describe(
    'A string representing the cryptographic signature of the token.',
  ),
  trialScopeToScopeGroupPks: type('string').describe(
    'A string mapping trial scopes to their respective scope group primary keys.',
  ),
  trialScopes: type('string').describe(
    'A string detailing the trial permissions granted by the token.',
  ),
  userId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer identifying the user associated with the token.',
  ),
})

export type SignedAccessToken = typeof SignedAccessTokenSchema.infer

export const PublicAccessTokenInfoResponseSchema = type({
  active: type('boolean').describe('A boolean indicating whether the token is currently active.'),
  app_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the application associated with the token.',
  ),
  client_id: type('string').describe(
    'A string representing the client ID associated with the token.',
  ),
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer in int64 format representing the time in seconds until the token expires.',
    ),
  'hub_domain?': type('string').describe(
    'A string representing the domain of the HubSpot account associated with the token.',
  ),
  hub_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
  ),
  is_private_distribution: type('boolean').describe(
    'A boolean indicating whether the token is for private distribution.',
  ),
  scopes: type('string[]').describe(
    'An array of strings representing the scopes (permissions) granted to the token.',
  ),
  signed_access_token: SignedAccessTokenSchema,
  token: type('string').describe('A string representing the token itself.'),
  token_type: type('string').describe('A string representing the type of the token.'),
  token_use: type("'access_token'").describe(
    "A string indicating the use of the token, which defaults to 'access_token'.",
  ),
  'user?': type('string').describe('A string representing the username associated with the token.'),
  user_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the user associated with the token.',
  ),
})

export type PublicAccessTokenInfoResponse = typeof PublicAccessTokenInfoResponseSchema.infer

export const PublicRefreshTokenInfoResponseSchema = type({
  active: type('boolean').describe('A boolean indicating whether the token is currently active.'),
  app_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the application associated with the token.',
  ),
  client_id: type('string').describe(
    'A string representing the unique identifier of the client that requested the token.',
  ),
  'hub_domain?': type('string').describe(
    'A string representing the domain of the HubSpot account associated with the token.',
  ),
  hub_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the HubSpot account associated with the token.',
  ),
  scopes: type('string[]').describe(
    'An array of strings representing the scopes associated with the token.',
  ),
  token: type('string').describe('The string representation of the refresh token.'),
  token_type: type('string').describe('A string indicating the type of the token.'),
  token_use: type("'refresh_token'").describe(
    "Indicates the use of the token, which is 'refresh_token' by default.",
  ),
  'user?': type('string').describe('A string representing the user associated with the token.'),
  user_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the user associated with the token.',
  ),
})

export type PublicRefreshTokenInfoResponse = typeof PublicRefreshTokenInfoResponseSchema.infer

export const TokenInfoResponseBaseIFSchema = type(PublicAccessTokenInfoResponseSchema).or(
  PublicRefreshTokenInfoResponseSchema,
)

export type TokenInfoResponseBaseIF = typeof TokenInfoResponseBaseIFSchema.infer

export const TokenResponseIFSchema = type(AccessTokenResponseSchema).or(
  ClientCredentialsTokenResponseSchema,
)

export type TokenResponseIF = typeof TokenResponseIFSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postOauth202609TokenHandler = defineHandler({
  form: {
    '~standard': type({
      'assertion?': 'string',
      'client_assertion?': 'string',
      'client_assertion_type?': 'string',
      'client_id?': 'string',
      'client_secret?': 'string',
      'code?': 'string',
      'code_verifier?': 'string',
      'grant_type?':
        "'authorization_code' | 'client_credentials' | 'refresh_token' | 'urn:ietf:params:oauth:grant-type:jwt-bearer'",
      'redirect_uri?': 'string',
      'refresh_token?': 'string',
      'scope?': 'string',
    })['~standard'],
  },
  response: { '~standard': TokenResponseIFSchema['~standard'] },
})

export const postOauth202609TokenIntrospectHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'token?': 'string',
      'token_type_hint?': 'string',
    })['~standard'],
  },
  response: { '~standard': TokenInfoResponseBaseIFSchema['~standard'] },
})

export const postOauth202609TokenRevokeHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'token?': 'string',
      'token_type_hint?': 'string',
    })['~standard'],
  },
})
