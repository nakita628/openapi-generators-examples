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
