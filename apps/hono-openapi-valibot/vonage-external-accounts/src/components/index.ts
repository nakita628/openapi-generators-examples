import * as v from 'valibot'

export const _401ResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.metadata({ examples: ["Request header 'Authorization' missing / Invalid Token"] }),
      ),
      title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorised'] })),
    }),
  ),
  v.metadata({ ref: '401Response' }),
)

export type _401Response = v.InferOutput<typeof _401ResponseSchema>

export const _403ResponseSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Wrong authentication - You are not authorised to access this resource'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: '403Response' }),
)

export type _403Response = v.InferOutput<typeof _403ResponseSchema>

export const AccountResponseSchema = v.pipe(
  v.object({
    access_token: v.optional(
      v.pipe(
        v.string(),
        v.description('The provider access token (only for `messenger`)'),
        v.metadata({ examples: ['accessToken'] }),
      ),
    ),
    api_key: v.pipe(
      v.string(),
      v.description('The external api key for this account'),
      v.metadata({ examples: ['abcd1234'] }),
    ),
    applications: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The array of associated application ids'),
        v.metadata({ examples: [['applicationId']] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description('The external identifier for this account'),
      v.metadata({ examples: ['12345678'] }),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('The account name'), v.metadata({ examples: ['name'] })),
    ),
    provider: v.pipe(
      v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
      v.description('The provider (will be one of `messenger, viber_service_msg, whatsapp`).'),
      v.metadata({ examples: ['messenger'] }),
    ),
  }),
  v.metadata({ ref: 'AccountResponse' }),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description('The provider access token'),
      v.metadata({ examples: ['myAccessToken'] }),
    ),
    api_key: v.pipe(
      v.string(),
      v.description('The external api key for this account'),
      v.metadata({ examples: ['abcd1234'] }),
    ),
    applications: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The array of associated application ids'),
        v.metadata({ examples: [['optionalApplicationId']] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description('The external identifier for this account'),
      v.metadata({ examples: ['12345678'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The account name'),
        v.metadata({ examples: ['optionalName'] }),
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description('The provider (will be `messenger`).'),
      v.metadata({ examples: ['messenger'] }),
    ),
  }),
  v.metadata({ ref: 'MessengerAccountResponse' }),
)

export type MessengerAccountResponse = v.InferOutput<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = v.pipe(
  v.object({
    api_key: v.pipe(
      v.string(),
      v.description('The external api key for this account'),
      v.metadata({ examples: ['abcd1234'] }),
    ),
    applications: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The array of associated application ids'),
        v.metadata({ examples: [['optionalApplicationId']] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description('The external identifier for this account'),
      v.metadata({ examples: ['12345678'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The account name'),
        v.metadata({ examples: ['optionalName'] }),
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description('The provider (will be `viber_service_msg`).'),
      v.metadata({ examples: ['viber_service_msg'] }),
    ),
  }),
  v.metadata({ ref: 'VSMAccountResponse' }),
)

export type VSMAccountResponse = v.InferOutput<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = v.pipe(
  v.object({
    api_key: v.pipe(
      v.string(),
      v.description('The external api key for this account'),
      v.metadata({ examples: ['abcd1234'] }),
    ),
    applications: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The array of associated application ids'),
        v.metadata({ examples: [['optionalApplicationId']] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description('The external identifier for this account'),
      v.metadata({ examples: ['12345678'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The account name'),
        v.metadata({ examples: ['optionalName'] }),
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description('The provider (will be `whatsapp`).'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
  }),
  v.metadata({ ref: 'WAAccountResponse' }),
)

export type WAAccountResponse = v.InferOutput<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = v.pipe(
  v.intersect([MessengerAccountResponseSchema, VSMAccountResponseSchema, WAAccountResponseSchema]),
  v.metadata({ ref: 'GetAllAccountResponse' }),
)

export type GetAllAccountResponse = v.InferOutput<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
