import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'A string representing the access token that allows access to the API.',
    jsonSchemaExamples: [null],
  }),
  expires_in: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer in int64 format indicating the duration in seconds until the access token expires.',
      jsonSchemaExamples: [null],
    }),
  hub_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  id_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the ID token, which is an optional part of the response.',
      jsonSchemaExamples: [null],
    }),
  ),
  refresh_token: Schema.String.annotate({
    description:
      'A string representing the refresh token, which can be used to obtain a new access token.',
    jsonSchemaExamples: [null],
  }),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings specifying the scopes that are granted with the access token.',
      jsonSchemaExamples: [null],
    }),
  ),
  token_type: Schema.String.annotate({
    description: 'A string indicating the type of token issued.',
    jsonSchemaExamples: [null],
  }),
  token_use: Schema.Literal('access_token')
    .pipe(Schema.withDecodingDefault(Effect.succeed('access_token')))
    .annotate({
      description:
        "Indicates the usage of the token, which is 'access_token' by default. It is a string with a fixed value of 'access_token'.",
      jsonSchemaExamples: [null],
    }),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the unique identifier of the user associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type AccessTokenResponse = Schema.Schema.Type<typeof AccessTokenResponseSchema>

export const ClientCredentialsTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'A string representing the access token issued.',
    jsonSchemaExamples: [null],
  }),
  expires_in: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer indicating the number of seconds until the token expires, in int64 format.',
      jsonSchemaExamples: [null],
    }),
  hub_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the HubSpot account ID associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  id_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the ID token, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of strings representing the scopes granted by the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  token_type: Schema.String.annotate({
    description: 'A string indicating the type of the token.',
    jsonSchemaExamples: [null],
  }),
  token_use: Schema.Literal('client_credentials')
    .pipe(Schema.withDecodingDefault(Effect.succeed('client_credentials')))
    .annotate({
      description: "Indicates the usage of the token, which is 'client_credentials' by default.",
      jsonSchemaExamples: [null],
    }),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the user ID associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ClientCredentialsTokenResponse = Schema.Schema.Type<
  typeof ClientCredentialsTokenResponseSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const SignedAccessTokenSchema = Schema.Struct({
  appId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer identifying the application that issued the token.',
    jsonSchemaExamples: [null],
  }),
  appInstallId: Schema.String.annotate({
    description:
      'A string identifying the installation instance of the application associated with the token.',
    jsonSchemaExamples: [null],
  }),
  audience: Schema.String.annotate({
    description: 'A string representing the intended audience for the token.',
    jsonSchemaExamples: [null],
  }),
  expiresAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the expiration time of the token, in Unix timestamp format.',
      jsonSchemaExamples: [null],
    }),
  hubId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer identifying the HubSpot account associated with the token.',
    jsonSchemaExamples: [null],
  }),
  hublet: Schema.String.annotate({
    description: 'A string indicating the specific HubSpot region or cluster.',
    jsonSchemaExamples: [null],
  }),
  installingUserId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer identifying the user who installed the application associated with the token.',
    jsonSchemaExamples: [null],
  }),
  isPrivateDistribution: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the token is for a private distribution of the application.',
    jsonSchemaExamples: [null],
  }),
  isServiceAccount: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the token is for a service account.',
    jsonSchemaExamples: [null],
  }),
  isUserLevel: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the token is associated with a user-level scope.',
    jsonSchemaExamples: [null],
  }),
  newSignature: Schema.String.annotate({
    description: 'A string representing a new cryptographic signature for the token.',
    jsonSchemaExamples: [null],
  }),
  scopeToScopeGroupPks: Schema.String.annotate({
    description: 'A string mapping scopes to their respective scope group primary keys.',
    jsonSchemaExamples: [null],
  }),
  scopes: Schema.String.annotate({
    description: 'A string detailing the permissions granted by the token.',
    jsonSchemaExamples: [null],
  }),
  signature: Schema.String.annotate({
    description: 'A string representing the cryptographic signature of the token.',
    jsonSchemaExamples: [null],
  }),
  trialScopeToScopeGroupPks: Schema.String.annotate({
    description: 'A string mapping trial scopes to their respective scope group primary keys.',
    jsonSchemaExamples: [null],
  }),
  trialScopes: Schema.String.annotate({
    description: 'A string detailing the trial permissions granted by the token.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer identifying the user associated with the token.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SignedAccessToken = Schema.Schema.Type<typeof SignedAccessTokenSchema>

export const PublicAccessTokenInfoResponseSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the token is currently active.',
    jsonSchemaExamples: [null],
  }),
  app_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the application associated with the token.',
    jsonSchemaExamples: [null],
  }),
  client_id: Schema.String.annotate({
    description: 'A string representing the client ID associated with the token.',
    jsonSchemaExamples: [null],
  }),
  expires_in: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer in int64 format representing the time in seconds until the token expires.',
      jsonSchemaExamples: [null],
    }),
  hub_domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the domain of the HubSpot account associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  hub_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
    jsonSchemaExamples: [null],
  }),
  is_private_distribution: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the token is for private distribution.',
    jsonSchemaExamples: [null],
  }),
  scopes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the scopes (permissions) granted to the token.',
    jsonSchemaExamples: [null],
  }),
  signed_access_token: SignedAccessTokenSchema,
  token: Schema.String.annotate({
    description: 'A string representing the token itself.',
    jsonSchemaExamples: [null],
  }),
  token_type: Schema.String.annotate({
    description: 'A string representing the type of the token.',
    jsonSchemaExamples: [null],
  }),
  token_use: Schema.Literal('access_token')
    .pipe(Schema.withDecodingDefault(Effect.succeed('access_token')))
    .annotate({
      description: "A string indicating the use of the token, which defaults to 'access_token'.",
      jsonSchemaExamples: [null],
    }),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the username associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  user_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the user associated with the token.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAccessTokenInfoResponse = Schema.Schema.Type<
  typeof PublicAccessTokenInfoResponseSchema
>

export const PublicRefreshTokenInfoResponseSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the token is currently active.',
    jsonSchemaExamples: [null],
  }),
  app_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the application associated with the token.',
    jsonSchemaExamples: [null],
  }),
  client_id: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the client that requested the token.',
    jsonSchemaExamples: [null],
  }),
  hub_domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the domain of the HubSpot account associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  hub_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the HubSpot account associated with the token.',
    jsonSchemaExamples: [null],
  }),
  scopes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the scopes associated with the token.',
    jsonSchemaExamples: [null],
  }),
  token: Schema.String.annotate({
    description: 'The string representation of the refresh token.',
    jsonSchemaExamples: [null],
  }),
  token_type: Schema.String.annotate({
    description: 'A string indicating the type of the token.',
    jsonSchemaExamples: [null],
  }),
  token_use: Schema.Literal('refresh_token')
    .pipe(Schema.withDecodingDefault(Effect.succeed('refresh_token')))
    .annotate({
      description: "Indicates the use of the token, which is 'refresh_token' by default.",
      jsonSchemaExamples: [null],
    }),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the user associated with the token.',
      jsonSchemaExamples: [null],
    }),
  ),
  user_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the user associated with the token.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicRefreshTokenInfoResponse = Schema.Schema.Type<
  typeof PublicRefreshTokenInfoResponseSchema
>

export const TokenInfoResponseBaseIFSchema = Schema.Union([
  PublicAccessTokenInfoResponseSchema,
  PublicRefreshTokenInfoResponseSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type TokenInfoResponseBaseIF = Schema.Schema.Type<typeof TokenInfoResponseBaseIFSchema>

export const TokenResponseIFSchema = Schema.Union([
  AccessTokenResponseSchema,
  ClientCredentialsTokenResponseSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type TokenResponseIF = Schema.Schema.Type<typeof TokenResponseIFSchema>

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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      assertion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      client_assertion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      client_assertion_type: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: [null] }),
      ),
      client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      code_verifier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      grant_type: Schema.optionalKey(
        Schema.Literals([
          'authorization_code',
          'client_credentials',
          'refresh_token',
          'urn:ietf:params:oauth:grant-type:jwt-bearer',
        ]).annotate({ jsonSchemaExamples: [null] }),
      ),
      redirect_uri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      refresh_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(TokenResponseIFSchema),
})

export const postOauth202609TokenIntrospectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      token_type_hint: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(TokenInfoResponseBaseIFSchema),
})

export const postOauth202609TokenRevokeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      token_type_hint: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
})
