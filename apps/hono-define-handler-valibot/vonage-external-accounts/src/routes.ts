import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const _401ResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.metadata({ examples: ["Request header 'Authorization' missing / Invalid Token"] }),
    ),
    title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorised'] })),
  }),
)

export type _401Response = v.InferOutput<typeof _401ResponseSchema>

export const _403ResponseSchema = v.partial(
  v.object({
    title: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Wrong authentication - You are not authorised to access this resource'],
      }),
    ),
  }),
)

export type _403Response = v.InferOutput<typeof _403ResponseSchema>

export const AccountResponseSchema = v.object({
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
})

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = v.object({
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
})

export type MessengerAccountResponse = v.InferOutput<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = v.object({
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
})

export type VSMAccountResponse = v.InferOutput<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = v.object({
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
})

export type WAAccountResponse = v.InferOutput<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = v.intersect([
  MessengerAccountResponseSchema,
  VSMAccountResponseSchema,
  WAAccountResponseSchema,
])

export type GetAllAccountResponse = v.InferOutput<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  query: v.object({
    provider: v.optional(v.picklist(['messenger', 'viber_service_msg', 'whatsapp'])),
    page_number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ examples: [1], default: 20 }),
    ),
  }),
  response: v.partial(
    v.object({
      _embedded: v.array(GetAllAccountResponseSchema),
      _links: v.partial(
        v.object({
          first: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          last: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          next: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          prev: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    }),
  ),
})

export const postMessengerHandler = defineHandler({
  json: v.object({
    access_token: v.pipe(
      v.string(),
      v.description(
        'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
      ),
      v.metadata({ examples: ['myAccessToken'] }),
    ),
    applications: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1)),
        v.description(
          'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
        ),
        v.metadata({ examples: [['optionalApplicationId']] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
      ),
      v.metadata({ examples: ['12345678'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Custom account name'),
        v.metadata({ examples: ['optionalName'] }),
      ),
    ),
  }),
  response: MessengerAccountResponseSchema,
})

export const getMessengerExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
  response: MessengerAccountResponseSchema,
})

export const deleteMessengerExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
})

export const patchMessengerExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
  json: v.partial(
    v.object({
      access_token: v.pipe(v.string(), v.metadata({ examples: ['updatedAccessToken'] })),
      applications: v.pipe(v.array(v.string()), v.metadata({ examples: [['newApplicationId']] })),
      name: v.pipe(
        v.string(),
        v.description('The new account name'),
        v.metadata({ examples: ['newName'] }),
      ),
    }),
  ),
  response: v.object({
    access_token: v.pipe(
      v.string(),
      v.description('The provider access token'),
      v.metadata({ examples: ['updatedAccessToken'] }),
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
        v.metadata({ examples: [['newApplicationId']] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'The external identifier for this account. In this case it is the Facebook Page ID.',
      ),
      v.metadata({ examples: ['12345678'] }),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('The account name'), v.metadata({ examples: ['newName'] })),
    ),
    provider: v.pipe(
      v.string(),
      v.description('The provider (will be `messenger`).'),
      v.metadata({ examples: ['messenger'] }),
    ),
  }),
})

export const getViberServiceMsgExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
  response: VSMAccountResponseSchema,
})

export const getWhatsappExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
  response: WAAccountResponseSchema,
})

export const postProviderExternalIdApplicationsHandler = defineHandler({
  param: v.object({
    provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
    external_id: v.string(),
  }),
  json: v.object({
    application: v.pipe(
      v.string(),
      v.description(
        'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
      ),
      v.metadata({ examples: ['applicationId'] }),
    ),
  }),
  response: AccountResponseSchema,
})

export const deleteProviderExternalIdApplicationsApplicationIdHandler = defineHandler({
  param: v.object({
    provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
    external_id: v.string(),
    application_id: v.string(),
  }),
})
