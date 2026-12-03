import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokenResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'A string representing the access token that allows access to the API.',
        examples: [null],
      }),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer in int64 format indicating the duration in seconds until the access token expires.',
        examples: [null],
      }),
    hub_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
        examples: [null],
      })
      .exactOptional(),
    id_token: z
      .string()
      .meta({
        description:
          'A string representing the ID token, which is an optional part of the response.',
        examples: [null],
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'A string representing the refresh token, which can be used to obtain a new access token.',
        examples: [null],
      }),
    scopes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the scopes that are granted with the access token.',
        examples: [null],
      })
      .exactOptional(),
    token_type: z
      .string()
      .meta({ description: 'A string indicating the type of token issued.', examples: [null] }),
    token_use: z
      .literal('access_token')
      .default('access_token')
      .meta({
        description:
          "Indicates the usage of the token, which is 'access_token' by default. It is a string with a fixed value of 'access_token'.",
        examples: [null],
      }),
    user_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the user associated with the token.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type AccessTokenResponse = z.infer<typeof AccessTokenResponseSchema>

export const ClientCredentialsTokenResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'A string representing the access token issued.', examples: [null] }),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer indicating the number of seconds until the token expires, in int64 format.',
        examples: [null],
      }),
    hub_id: z
      .int32()
      .meta({
        description: 'An integer representing the HubSpot account ID associated with the token.',
        examples: [null],
      })
      .exactOptional(),
    id_token: z
      .string()
      .meta({ description: 'A string representing the ID token, if applicable.', examples: [null] })
      .exactOptional(),
    scopes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the scopes granted by the token.',
        examples: [null],
      })
      .exactOptional(),
    token_type: z
      .string()
      .meta({ description: 'A string indicating the type of the token.', examples: [null] }),
    token_use: z
      .literal('client_credentials')
      .default('client_credentials')
      .meta({
        description: "Indicates the usage of the token, which is 'client_credentials' by default.",
        examples: [null],
      }),
    user_id: z
      .int32()
      .meta({
        description: 'An integer representing the user ID associated with the token.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ClientCredentialsTokenResponse = z.infer<typeof ClientCredentialsTokenResponseSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const SignedAccessTokenSchema = z
  .object({
    appId: z
      .int32()
      .meta({
        description: 'An integer identifying the application that issued the token.',
        examples: [null],
      }),
    appInstallId: z
      .string()
      .meta({
        description:
          'A string identifying the installation instance of the application associated with the token.',
        examples: [null],
      }),
    audience: z
      .string()
      .meta({
        description: 'A string representing the intended audience for the token.',
        examples: [null],
      }),
    expiresAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the expiration time of the token, in Unix timestamp format.',
        examples: [null],
      }),
    hubId: z
      .int32()
      .meta({
        description: 'An integer identifying the HubSpot account associated with the token.',
        examples: [null],
      }),
    hublet: z
      .string()
      .meta({
        description: 'A string indicating the specific HubSpot region or cluster.',
        examples: [null],
      }),
    installingUserId: z
      .int32()
      .meta({
        description:
          'An integer identifying the user who installed the application associated with the token.',
        examples: [null],
      }),
    isPrivateDistribution: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the token is for a private distribution of the application.',
        examples: [null],
      }),
    isServiceAccount: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the token is for a service account.',
        examples: [null],
      }),
    isUserLevel: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the token is associated with a user-level scope.',
        examples: [null],
      }),
    newSignature: z
      .string()
      .meta({
        description: 'A string representing a new cryptographic signature for the token.',
        examples: [null],
      }),
    scopeToScopeGroupPks: z
      .string()
      .meta({
        description: 'A string mapping scopes to their respective scope group primary keys.',
        examples: [null],
      }),
    scopes: z
      .string()
      .meta({
        description: 'A string detailing the permissions granted by the token.',
        examples: [null],
      }),
    signature: z
      .string()
      .meta({
        description: 'A string representing the cryptographic signature of the token.',
        examples: [null],
      }),
    trialScopeToScopeGroupPks: z
      .string()
      .meta({
        description: 'A string mapping trial scopes to their respective scope group primary keys.',
        examples: [null],
      }),
    trialScopes: z
      .string()
      .meta({
        description: 'A string detailing the trial permissions granted by the token.',
        examples: [null],
      }),
    userId: z
      .int32()
      .meta({
        description: 'An integer identifying the user associated with the token.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SignedAccessToken = z.infer<typeof SignedAccessTokenSchema>

export const PublicAccessTokenInfoResponseSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the token is currently active.',
        examples: [null],
      }),
    app_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the application associated with the token.',
        examples: [null],
      }),
    client_id: z
      .string()
      .meta({
        description: 'A string representing the client ID associated with the token.',
        examples: [null],
      }),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer in int64 format representing the time in seconds until the token expires.',
        examples: [null],
      }),
    hub_domain: z
      .string()
      .meta({
        description:
          'A string representing the domain of the HubSpot account associated with the token.',
        examples: [null],
      })
      .exactOptional(),
    hub_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the HubSpot account (hub) associated with the token.',
        examples: [null],
      }),
    is_private_distribution: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the token is for private distribution.',
        examples: [null],
      }),
    scopes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the scopes (permissions) granted to the token.',
        examples: [null],
      }),
    signed_access_token: SignedAccessTokenSchema,
    token: z
      .string()
      .meta({ description: 'A string representing the token itself.', examples: [null] }),
    token_type: z
      .string()
      .meta({ description: 'A string representing the type of the token.', examples: [null] }),
    token_use: z
      .literal('access_token')
      .default('access_token')
      .meta({
        description: "A string indicating the use of the token, which defaults to 'access_token'.",
        examples: [null],
      }),
    user: z
      .string()
      .meta({
        description: 'A string representing the username associated with the token.',
        examples: [null],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the user associated with the token.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAccessTokenInfoResponse = z.infer<typeof PublicAccessTokenInfoResponseSchema>

export const PublicRefreshTokenInfoResponseSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the token is currently active.',
        examples: [null],
      }),
    app_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the application associated with the token.',
        examples: [null],
      }),
    client_id: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the client that requested the token.',
        examples: [null],
      }),
    hub_domain: z
      .string()
      .meta({
        description:
          'A string representing the domain of the HubSpot account associated with the token.',
        examples: [null],
      })
      .exactOptional(),
    hub_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the HubSpot account associated with the token.',
        examples: [null],
      }),
    scopes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the scopes associated with the token.',
        examples: [null],
      }),
    token: z
      .string()
      .meta({ description: 'The string representation of the refresh token.', examples: [null] }),
    token_type: z
      .string()
      .meta({ description: 'A string indicating the type of the token.', examples: [null] }),
    token_use: z
      .literal('refresh_token')
      .default('refresh_token')
      .meta({
        description: "Indicates the use of the token, which is 'refresh_token' by default.",
        examples: [null],
      }),
    user: z
      .string()
      .meta({
        description: 'A string representing the user associated with the token.',
        examples: [null],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the user associated with the token.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicRefreshTokenInfoResponse = z.infer<typeof PublicRefreshTokenInfoResponseSchema>

export const TokenInfoResponseBaseIFSchema = z
  .xor([PublicAccessTokenInfoResponseSchema, PublicRefreshTokenInfoResponseSchema])
  .meta({ examples: [null] })

export type TokenInfoResponseBaseIF = z.infer<typeof TokenInfoResponseBaseIFSchema>

export const TokenResponseIFSchema = z
  .xor([AccessTokenResponseSchema, ClientCredentialsTokenResponseSchema])
  .meta({ examples: [null] })

export type TokenResponseIF = z.infer<typeof TokenResponseIFSchema>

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
  form: z
    .object({
      assertion: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      client_assertion: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      client_assertion_type: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      client_secret: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      code: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      code_verifier: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      grant_type: z
        .enum([
          'authorization_code',
          'client_credentials',
          'refresh_token',
          'urn:ietf:params:oauth:grant-type:jwt-bearer',
        ])
        .meta({ examples: [null] })
        .exactOptional(),
      redirect_uri: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      scope: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: TokenResponseIFSchema,
})

export const postOauth202609TokenIntrospectHandler = defineHandler({
  form: z
    .object({
      client_id: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      client_secret: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      token: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      token_type_hint: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: TokenInfoResponseBaseIFSchema,
})

export const postOauth202609TokenRevokeHandler = defineHandler({
  form: z
    .object({
      client_id: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      client_secret: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      token: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      token_type_hint: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
})
