import * as z from 'zod'

export const _401ResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({ examples: ["Request header 'Authorization' missing / Invalid Token"] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['Unauthorised'] })
      .exactOptional(),
  })
  .meta({ ref: '401Response' })

export type _401Response = z.infer<typeof _401ResponseSchema>

export const _403ResponseSchema = z
  .object({
    title: z
      .string()
      .meta({ examples: ['Wrong authentication - You are not authorised to access this resource'] })
      .exactOptional(),
  })
  .meta({ ref: '403Response' })

export type _403Response = z.infer<typeof _403ResponseSchema>

export const AccountResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'The provider access token (only for `messenger`)',
        examples: ['accessToken'],
      })
      .exactOptional(),
    api_key: z
      .string()
      .meta({ description: 'The external api key for this account', examples: ['abcd1234'] }),
    applications: z
      .array(z.string())
      .meta({
        description: 'The array of associated application ids',
        examples: [['applicationId']],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The external identifier for this account', examples: ['12345678'] }),
    name: z
      .string()
      .meta({ description: 'The account name', examples: ['name'] })
      .exactOptional(),
    provider: z
      .enum(['messenger', 'viber_service_msg', 'whatsapp'])
      .meta({
        description: 'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
        examples: ['messenger'],
      }),
  })
  .meta({ ref: 'AccountResponse' })

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'The provider access token', examples: ['myAccessToken'] }),
    api_key: z
      .string()
      .meta({ description: 'The external api key for this account', examples: ['abcd1234'] }),
    applications: z
      .array(z.string())
      .meta({
        description: 'The array of associated application ids',
        examples: [['optionalApplicationId']],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The external identifier for this account', examples: ['12345678'] }),
    name: z
      .string()
      .meta({ description: 'The account name', examples: ['optionalName'] })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'The provider (will be `messenger`).', examples: ['messenger'] }),
  })
  .meta({ ref: 'MessengerAccountResponse' })

export type MessengerAccountResponse = z.infer<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = z
  .object({
    api_key: z
      .string()
      .meta({ description: 'The external api key for this account', examples: ['abcd1234'] }),
    applications: z
      .array(z.string())
      .meta({
        description: 'The array of associated application ids',
        examples: [['optionalApplicationId']],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The external identifier for this account', examples: ['12345678'] }),
    name: z
      .string()
      .meta({ description: 'The account name', examples: ['optionalName'] })
      .exactOptional(),
    provider: z
      .string()
      .meta({
        description: 'The provider (will be `viber_service_msg`).',
        examples: ['viber_service_msg'],
      }),
  })
  .meta({ ref: 'VSMAccountResponse' })

export type VSMAccountResponse = z.infer<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = z
  .object({
    api_key: z
      .string()
      .meta({ description: 'The external api key for this account', examples: ['abcd1234'] }),
    applications: z
      .array(z.string())
      .meta({
        description: 'The array of associated application ids',
        examples: [['optionalApplicationId']],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The external identifier for this account', examples: ['12345678'] }),
    name: z
      .string()
      .meta({ description: 'The account name', examples: ['optionalName'] })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'The provider (will be `whatsapp`).', examples: ['whatsapp'] }),
  })
  .meta({ ref: 'WAAccountResponse' })

export type WAAccountResponse = z.infer<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = z
  .intersection(
    z.intersection(MessengerAccountResponseSchema, VSMAccountResponseSchema),
    WAAccountResponseSchema,
  )
  .meta({ ref: 'GetAllAccountResponse' })

export type GetAllAccountResponse = z.infer<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
