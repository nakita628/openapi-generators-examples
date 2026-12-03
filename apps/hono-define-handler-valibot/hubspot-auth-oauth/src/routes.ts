import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTokenResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description('A string representing the access token that allows access to the API.'),
      v.metadata({ examples: [null] }),
    ),
    expires_in: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'An integer in int64 format indicating the duration in seconds until the access token expires.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hub_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the ID token, which is an optional part of the response.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    refresh_token: v.pipe(
      v.string(),
      v.description(
        'A string representing the refresh token, which can be used to obtain a new access token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings specifying the scopes that are granted with the access token.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    token_type: v.pipe(
      v.string(),
      v.description('A string indicating the type of token issued.'),
      v.metadata({ examples: [null] }),
    ),
    token_use: v.pipe(
      v.optional(v.literal('access_token'), 'access_token'),
      v.description(
        "Indicates the usage of the token, which is 'access_token' by default. It is a string with a fixed value of 'access_token'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the unique identifier of the user associated with the token.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AccessTokenResponse = v.InferOutput<typeof AccessTokenResponseSchema>

export const ClientCredentialsTokenResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description('A string representing the access token issued.'),
      v.metadata({ examples: [null] }),
    ),
    expires_in: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'An integer indicating the number of seconds until the token expires, in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hub_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the HubSpot account ID associated with the token.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id_token: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the ID token, if applicable.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the scopes granted by the token.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    token_type: v.pipe(
      v.string(),
      v.description('A string indicating the type of the token.'),
      v.metadata({ examples: [null] }),
    ),
    token_use: v.pipe(
      v.optional(v.literal('client_credentials'), 'client_credentials'),
      v.description("Indicates the usage of the token, which is 'client_credentials' by default."),
      v.metadata({ examples: [null] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the user ID associated with the token.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ClientCredentialsTokenResponse = v.InferOutput<
  typeof ClientCredentialsTokenResponseSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const SignedAccessTokenSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer identifying the application that issued the token.'),
      v.metadata({ examples: [null] }),
    ),
    appInstallId: v.pipe(
      v.string(),
      v.description(
        'A string identifying the installation instance of the application associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    audience: v.pipe(
      v.string(),
      v.description('A string representing the intended audience for the token.'),
      v.metadata({ examples: [null] }),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'An integer representing the expiration time of the token, in Unix timestamp format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hubId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer identifying the HubSpot account associated with the token.'),
      v.metadata({ examples: [null] }),
    ),
    hublet: v.pipe(
      v.string(),
      v.description('A string indicating the specific HubSpot region or cluster.'),
      v.metadata({ examples: [null] }),
    ),
    installingUserId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer identifying the user who installed the application associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    isPrivateDistribution: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the token is for a private distribution of the application.',
      ),
      v.metadata({ examples: [null] }),
    ),
    isServiceAccount: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the token is for a service account.'),
      v.metadata({ examples: [null] }),
    ),
    isUserLevel: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the token is associated with a user-level scope.',
      ),
      v.metadata({ examples: [null] }),
    ),
    newSignature: v.pipe(
      v.string(),
      v.description('A string representing a new cryptographic signature for the token.'),
      v.metadata({ examples: [null] }),
    ),
    scopeToScopeGroupPks: v.pipe(
      v.string(),
      v.description('A string mapping scopes to their respective scope group primary keys.'),
      v.metadata({ examples: [null] }),
    ),
    scopes: v.pipe(
      v.string(),
      v.description('A string detailing the permissions granted by the token.'),
      v.metadata({ examples: [null] }),
    ),
    signature: v.pipe(
      v.string(),
      v.description('A string representing the cryptographic signature of the token.'),
      v.metadata({ examples: [null] }),
    ),
    trialScopeToScopeGroupPks: v.pipe(
      v.string(),
      v.description('A string mapping trial scopes to their respective scope group primary keys.'),
      v.metadata({ examples: [null] }),
    ),
    trialScopes: v.pipe(
      v.string(),
      v.description('A string detailing the trial permissions granted by the token.'),
      v.metadata({ examples: [null] }),
    ),
    userId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer identifying the user associated with the token.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SignedAccessToken = v.InferOutput<typeof SignedAccessTokenSchema>

export const PublicAccessTokenInfoResponseSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the token is currently active.'),
      v.metadata({ examples: [null] }),
    ),
    app_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the application associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('A string representing the client ID associated with the token.'),
      v.metadata({ examples: [null] }),
    ),
    expires_in: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'An integer in int64 format representing the time in seconds until the token expires.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hub_domain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the domain of the HubSpot account associated with the token.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hub_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    is_private_distribution: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the token is for private distribution.'),
      v.metadata({ examples: [null] }),
    ),
    scopes: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the scopes (permissions) granted to the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    signed_access_token: SignedAccessTokenSchema,
    token: v.pipe(
      v.string(),
      v.description('A string representing the token itself.'),
      v.metadata({ examples: [null] }),
    ),
    token_type: v.pipe(
      v.string(),
      v.description('A string representing the type of the token.'),
      v.metadata({ examples: [null] }),
    ),
    token_use: v.pipe(
      v.optional(v.literal('access_token'), 'access_token'),
      v.description("A string indicating the use of the token, which defaults to 'access_token'."),
      v.metadata({ examples: [null] }),
    ),
    user: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the username associated with the token.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the user associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAccessTokenInfoResponse = v.InferOutput<
  typeof PublicAccessTokenInfoResponseSchema
>

export const PublicRefreshTokenInfoResponseSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the token is currently active.'),
      v.metadata({ examples: [null] }),
    ),
    app_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the application associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier of the client that requested the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hub_domain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the domain of the HubSpot account associated with the token.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hub_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the HubSpot account associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
    scopes: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of strings representing the scopes associated with the token.'),
      v.metadata({ examples: [null] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('The string representation of the refresh token.'),
      v.metadata({ examples: [null] }),
    ),
    token_type: v.pipe(
      v.string(),
      v.description('A string indicating the type of the token.'),
      v.metadata({ examples: [null] }),
    ),
    token_use: v.pipe(
      v.optional(v.literal('refresh_token'), 'refresh_token'),
      v.description("Indicates the use of the token, which is 'refresh_token' by default."),
      v.metadata({ examples: [null] }),
    ),
    user: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the user associated with the token.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the user associated with the token.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicRefreshTokenInfoResponse = v.InferOutput<
  typeof PublicRefreshTokenInfoResponseSchema
>

export const TokenInfoResponseBaseIFSchema = v.pipe(
  v.union([PublicAccessTokenInfoResponseSchema, PublicRefreshTokenInfoResponseSchema]),
  v.metadata({ examples: [null] }),
)

export type TokenInfoResponseBaseIF = v.InferOutput<typeof TokenInfoResponseBaseIFSchema>

export const TokenResponseIFSchema = v.pipe(
  v.union([AccessTokenResponseSchema, ClientCredentialsTokenResponseSchema]),
  v.metadata({ examples: [null] }),
)

export type TokenResponseIF = v.InferOutput<typeof TokenResponseIFSchema>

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
  form: v.pipe(
    v.partial(
      v.object({
        assertion: v.pipe(v.string(), v.metadata({ examples: [null] })),
        client_assertion: v.pipe(v.string(), v.metadata({ examples: [null] })),
        client_assertion_type: v.pipe(v.string(), v.metadata({ examples: [null] })),
        client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
        client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
        code: v.pipe(v.string(), v.metadata({ examples: [null] })),
        code_verifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
        grant_type: v.pipe(
          v.picklist([
            'authorization_code',
            'client_credentials',
            'refresh_token',
            'urn:ietf:params:oauth:grant-type:jwt-bearer',
          ]),
          v.metadata({ examples: [null] }),
        ),
        redirect_uri: v.pipe(v.string(), v.metadata({ examples: [null] })),
        refresh_token: v.pipe(v.string(), v.metadata({ examples: [null] })),
        scope: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  response: TokenResponseIFSchema,
})

export const postOauth202609TokenIntrospectHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
        client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
        token: v.pipe(v.string(), v.metadata({ examples: [null] })),
        token_type_hint: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  response: TokenInfoResponseBaseIFSchema,
})

export const postOauth202609TokenRevokeHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
        client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
        token: v.pipe(v.string(), v.metadata({ examples: [null] })),
        token_type_hint: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
})
