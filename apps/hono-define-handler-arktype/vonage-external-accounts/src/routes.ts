import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _401ResponseSchema = type({ 'detail?': 'string', 'title?': 'string' })

export type _401Response = typeof _401ResponseSchema.infer

export const _403ResponseSchema = type({ 'title?': 'string' })

export type _403Response = typeof _403ResponseSchema.infer

export const AccountResponseSchema = type({
  'access_token?': type('string').describe('The provider access token (only for `messenger`)'),
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type("'messenger' | 'viber_service_msg' | 'whatsapp'").describe(
    'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
  ),
})

export type AccountResponse = typeof AccountResponseSchema.infer

export const MessengerAccountResponseSchema = type({
  access_token: type('string').describe('The provider access token'),
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type('string').describe('The provider (will be `messenger`).'),
})

export type MessengerAccountResponse = typeof MessengerAccountResponseSchema.infer

export const VSMAccountResponseSchema = type({
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type('string').describe('The provider (will be `viber_service_msg`).'),
})

export type VSMAccountResponse = typeof VSMAccountResponseSchema.infer

export const WAAccountResponseSchema = type({
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type('string').describe('The provider (will be `whatsapp`).'),
})

export type WAAccountResponse = typeof WAAccountResponseSchema.infer

export const GetAllAccountResponseSchema = type(
  type(MessengerAccountResponseSchema).and(VSMAccountResponseSchema),
).and(WAAccountResponseSchema)

export type GetAllAccountResponse = typeof GetAllAccountResponseSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      'provider?': "'messenger' | 'viber_service_msg' | 'whatsapp'",
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type(GetAllAccountResponseSchema).array(),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'last?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'page_number?': 'number.integer',
      'page_size?': 'number.integer',
    })['~standard'],
  },
})

export const postMessengerHandler = defineHandler({
  json: {
    '~standard': type({
      access_token: type('string').describe(
        'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
      ),
      'applications?': type('string[]')
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
        ),
      external_id: type('string').describe(
        'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
      ),
      'name?': type('string').describe('Custom account name'),
    })['~standard'],
  },
  response: { '~standard': MessengerAccountResponseSchema['~standard'] },
})

export const getMessengerExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  response: { '~standard': MessengerAccountResponseSchema['~standard'] },
})

export const deleteMessengerExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
})

export const patchMessengerExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'access_token?': 'string',
      'applications?': 'string[]',
      'name?': type('string').describe('The new account name'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      access_token: type('string').describe('The provider access token'),
      api_key: type('string').describe('The external api key for this account'),
      'applications?': type('string[]').describe('The array of associated application ids'),
      external_id: type('string').describe(
        'The external identifier for this account. In this case it is the Facebook Page ID.',
      ),
      'name?': type('string').describe('The account name'),
      provider: type('string').describe('The provider (will be `messenger`).'),
    })['~standard'],
  },
})

export const getViberServiceMsgExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  response: { '~standard': VSMAccountResponseSchema['~standard'] },
})

export const getWhatsappExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  response: { '~standard': WAAccountResponseSchema['~standard'] },
})

export const postProviderExternalIdApplicationsHandler = defineHandler({
  param: {
    '~standard': type({
      provider: "'messenger' | 'viber_service_msg' | 'whatsapp'",
      external_id: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      application: type('string').describe(
        'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountResponseSchema['~standard'] },
})

export const deleteProviderExternalIdApplicationsApplicationIdHandler = defineHandler({
  param: {
    '~standard': type({
      provider: "'messenger' | 'viber_service_msg' | 'whatsapp'",
      external_id: 'string',
      application_id: 'string',
    })['~standard'],
  },
})
