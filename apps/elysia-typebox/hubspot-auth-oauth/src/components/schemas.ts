import { t } from 'elysia'

export const AccessTokenResponseSchema = t.Object(
  {
    access_token: t.String({
      example: null,
      description: 'A string representing the access token that allows access to the API.',
    }),
    expires_in: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer in int64 format indicating the duration in seconds until the access token expires.',
    }),
    hub_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
      }),
    ),
    id_token: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the ID token, which is an optional part of the response.',
      }),
    ),
    refresh_token: t.String({
      example: null,
      description:
        'A string representing the refresh token, which can be used to obtain a new access token.',
    }),
    scopes: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings specifying the scopes that are granted with the access token.',
      }),
    ),
    token_type: t.String({
      example: null,
      description: 'A string indicating the type of token issued.',
    }),
    token_use: t.Literal('access_token', {
      example: null,
      description:
        "Indicates the usage of the token, which is 'access_token' by default. It is a string with a fixed value of 'access_token'.",
      default: 'access_token',
    }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the unique identifier of the user associated with the token.',
      }),
    ),
  },
  { example: null },
)

export const ClientCredentialsTokenResponseSchema = t.Object(
  {
    access_token: t.String({
      example: null,
      description: 'A string representing the access token issued.',
    }),
    expires_in: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer indicating the number of seconds until the token expires, in int64 format.',
    }),
    hub_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the HubSpot account ID associated with the token.',
      }),
    ),
    id_token: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the ID token, if applicable.',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of strings representing the scopes granted by the token.',
      }),
    ),
    token_type: t.String({
      example: null,
      description: 'A string indicating the type of the token.',
    }),
    token_use: t.Literal('client_credentials', {
      example: null,
      description: "Indicates the usage of the token, which is 'client_credentials' by default.",
      default: 'client_credentials',
    }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the user ID associated with the token.',
      }),
    ),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const SignedAccessTokenSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer identifying the application that issued the token.',
    }),
    appInstallId: t.String({
      example: null,
      description:
        'A string identifying the installation instance of the application associated with the token.',
    }),
    audience: t.String({
      example: null,
      description: 'A string representing the intended audience for the token.',
    }),
    expiresAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the expiration time of the token, in Unix timestamp format.',
    }),
    hubId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer identifying the HubSpot account associated with the token.',
    }),
    hublet: t.String({
      example: null,
      description: 'A string indicating the specific HubSpot region or cluster.',
    }),
    installingUserId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer identifying the user who installed the application associated with the token.',
    }),
    isPrivateDistribution: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the token is for a private distribution of the application.',
    }),
    isServiceAccount: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the token is for a service account.',
    }),
    isUserLevel: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the token is associated with a user-level scope.',
    }),
    newSignature: t.String({
      example: null,
      description: 'A string representing a new cryptographic signature for the token.',
    }),
    scopeToScopeGroupPks: t.String({
      example: null,
      description: 'A string mapping scopes to their respective scope group primary keys.',
    }),
    scopes: t.String({
      example: null,
      description: 'A string detailing the permissions granted by the token.',
    }),
    signature: t.String({
      example: null,
      description: 'A string representing the cryptographic signature of the token.',
    }),
    trialScopeToScopeGroupPks: t.String({
      example: null,
      description: 'A string mapping trial scopes to their respective scope group primary keys.',
    }),
    trialScopes: t.String({
      example: null,
      description: 'A string detailing the trial permissions granted by the token.',
    }),
    userId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer identifying the user associated with the token.',
    }),
  },
  { example: null },
)

export const PublicAccessTokenInfoResponseSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the token is currently active.',
    }),
    app_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the application associated with the token.',
    }),
    client_id: t.String({
      example: null,
      description: 'A string representing the client ID associated with the token.',
    }),
    expires_in: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer in int64 format representing the time in seconds until the token expires.',
    }),
    hub_domain: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the domain of the HubSpot account associated with the token.',
      }),
    ),
    hub_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
    }),
    is_private_distribution: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the token is for private distribution.',
    }),
    scopes: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the scopes (permissions) granted to the token.',
    }),
    signed_access_token: SignedAccessTokenSchema,
    token: t.String({ example: null, description: 'A string representing the token itself.' }),
    token_type: t.String({
      example: null,
      description: 'A string representing the type of the token.',
    }),
    token_use: t.Literal('access_token', {
      example: null,
      description: "A string indicating the use of the token, which defaults to 'access_token'.",
      default: 'access_token',
    }),
    user: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the username associated with the token.',
      }),
    ),
    user_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the user associated with the token.',
    }),
  },
  { example: null },
)

export const PublicRefreshTokenInfoResponseSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the token is currently active.',
    }),
    app_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the application associated with the token.',
    }),
    client_id: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the client that requested the token.',
    }),
    hub_domain: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the domain of the HubSpot account associated with the token.',
      }),
    ),
    hub_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the HubSpot account associated with the token.',
    }),
    scopes: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the scopes associated with the token.',
    }),
    token: t.String({
      example: null,
      description: 'The string representation of the refresh token.',
    }),
    token_type: t.String({
      example: null,
      description: 'A string indicating the type of the token.',
    }),
    token_use: t.Literal('refresh_token', {
      example: null,
      description: "Indicates the use of the token, which is 'refresh_token' by default.",
      default: 'refresh_token',
    }),
    user: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the user associated with the token.',
      }),
    ),
    user_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the user associated with the token.',
    }),
  },
  { example: null },
)

export const TokenInfoResponseBaseIFSchema = t.Union(
  [PublicAccessTokenInfoResponseSchema, PublicRefreshTokenInfoResponseSchema],
  { example: null },
)

export const TokenResponseIFSchema = t.Union(
  [AccessTokenResponseSchema, ClientCredentialsTokenResponseSchema],
  { example: null },
)
