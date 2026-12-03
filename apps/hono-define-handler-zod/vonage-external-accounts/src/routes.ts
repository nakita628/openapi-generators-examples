import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const _401ResponseSchema = z.object({
  detail: z
    .string()
    .meta({ examples: ["Request header 'Authorization' missing / Invalid Token"] })
    .exactOptional(),
  title: z
    .string()
    .meta({ examples: ['Unauthorised'] })
    .exactOptional(),
})

export type _401Response = z.infer<typeof _401ResponseSchema>

export const _403ResponseSchema = z.object({
  title: z
    .string()
    .meta({ examples: ['Wrong authentication - You are not authorised to access this resource'] })
    .exactOptional(),
})

export type _403Response = z.infer<typeof _403ResponseSchema>

export const AccountResponseSchema = z.object({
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
    .meta({ description: 'The array of associated application ids', examples: [['applicationId']] })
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

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = z.object({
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

export type MessengerAccountResponse = z.infer<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = z.object({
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

export type VSMAccountResponse = z.infer<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = z.object({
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

export type WAAccountResponse = z.infer<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = z.intersection(
  z.intersection(MessengerAccountResponseSchema, VSMAccountResponseSchema),
  WAAccountResponseSchema,
)

export type GetAllAccountResponse = z.infer<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  query: z.object({
    provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']).exactOptional(),
    page_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    _embedded: z.array(GetAllAccountResponseSchema).exactOptional(),
    _links: z
      .object({
        first: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        last: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        next: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        prev: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    page_number: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
  }),
})

export const postMessengerHandler = defineHandler({
  json: z.object({
    access_token: z
      .string()
      .meta({
        description:
          'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
        examples: ['myAccessToken'],
      }),
    applications: z
      .array(z.string())
      .min(0)
      .max(1)
      .meta({
        description:
          'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
        examples: [['optionalApplicationId']],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
        examples: ['12345678'],
      }),
    name: z
      .string()
      .meta({ description: 'Custom account name', examples: ['optionalName'] })
      .exactOptional(),
  }),
  response: MessengerAccountResponseSchema,
})

export const getMessengerExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
  response: MessengerAccountResponseSchema,
})

export const deleteMessengerExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
})

export const patchMessengerExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
  json: z.object({
    access_token: z
      .string()
      .meta({ examples: ['updatedAccessToken'] })
      .exactOptional(),
    applications: z
      .array(z.string())
      .meta({ examples: [['newApplicationId']] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The new account name', examples: ['newName'] })
      .exactOptional(),
  }),
  response: z.object({
    access_token: z
      .string()
      .meta({ description: 'The provider access token', examples: ['updatedAccessToken'] }),
    api_key: z
      .string()
      .meta({ description: 'The external api key for this account', examples: ['abcd1234'] }),
    applications: z
      .array(z.string())
      .meta({
        description: 'The array of associated application ids',
        examples: [['newApplicationId']],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'The external identifier for this account. In this case it is the Facebook Page ID.',
        examples: ['12345678'],
      }),
    name: z
      .string()
      .meta({ description: 'The account name', examples: ['newName'] })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'The provider (will be `messenger`).', examples: ['messenger'] }),
  }),
})

export const getViberServiceMsgExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
  response: VSMAccountResponseSchema,
})

export const getWhatsappExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
  response: WAAccountResponseSchema,
})

export const postProviderExternalIdApplicationsHandler = defineHandler({
  param: z.object({
    provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
    external_id: z.string(),
  }),
  json: z.object({
    application: z
      .string()
      .meta({
        description:
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        examples: ['applicationId'],
      }),
  }),
  response: AccountResponseSchema,
})

export const deleteProviderExternalIdApplicationsApplicationIdHandler = defineHandler({
  param: z.object({
    provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
    external_id: z.string(),
    application_id: z.string(),
  }),
})
