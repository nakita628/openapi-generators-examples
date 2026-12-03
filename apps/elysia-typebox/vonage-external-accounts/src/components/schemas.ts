import { t } from 'elysia'

export const _401ResponseSchema = t.Object({
  detail: t.Optional(
    t.String({ example: "Request header 'Authorization' missing / Invalid Token" }),
  ),
  title: t.Optional(t.String({ example: 'Unauthorised' })),
})

export const _403ResponseSchema = t.Object({
  title: t.Optional(
    t.String({ example: 'Wrong authentication - You are not authorised to access this resource' }),
  ),
})

export const AccountResponseSchema = t.Object({
  access_token: t.Optional(
    t.String({
      example: 'accessToken',
      description: 'The provider access token (only for `messenger`)',
    }),
  ),
  api_key: t.String({ example: 'abcd1234', description: 'The external api key for this account' }),
  applications: t.Optional(
    t.Array(t.String(), {
      example: ['applicationId'],
      description: 'The array of associated application ids',
    }),
  ),
  external_id: t.String({
    example: '12345678',
    description: 'The external identifier for this account',
  }),
  name: t.Optional(t.String({ example: 'name', description: 'The account name' })),
  provider: t.UnionEnum(['messenger', 'viber_service_msg', 'whatsapp'], {
    example: 'messenger',
    description: 'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
    default: undefined,
  }),
})

export const MessengerAccountResponseSchema = t.Object({
  access_token: t.String({ example: 'myAccessToken', description: 'The provider access token' }),
  api_key: t.String({ example: 'abcd1234', description: 'The external api key for this account' }),
  applications: t.Optional(
    t.Array(t.String(), {
      example: ['optionalApplicationId'],
      description: 'The array of associated application ids',
    }),
  ),
  external_id: t.String({
    example: '12345678',
    description: 'The external identifier for this account',
  }),
  name: t.Optional(t.String({ example: 'optionalName', description: 'The account name' })),
  provider: t.String({ example: 'messenger', description: 'The provider (will be `messenger`).' }),
})

export const VSMAccountResponseSchema = t.Object({
  api_key: t.String({ example: 'abcd1234', description: 'The external api key for this account' }),
  applications: t.Optional(
    t.Array(t.String(), {
      example: ['optionalApplicationId'],
      description: 'The array of associated application ids',
    }),
  ),
  external_id: t.String({
    example: '12345678',
    description: 'The external identifier for this account',
  }),
  name: t.Optional(t.String({ example: 'optionalName', description: 'The account name' })),
  provider: t.String({
    example: 'viber_service_msg',
    description: 'The provider (will be `viber_service_msg`).',
  }),
})

export const WAAccountResponseSchema = t.Object({
  api_key: t.String({ example: 'abcd1234', description: 'The external api key for this account' }),
  applications: t.Optional(
    t.Array(t.String(), {
      example: ['optionalApplicationId'],
      description: 'The array of associated application ids',
    }),
  ),
  external_id: t.String({
    example: '12345678',
    description: 'The external identifier for this account',
  }),
  name: t.Optional(t.String({ example: 'optionalName', description: 'The account name' })),
  provider: t.String({ example: 'whatsapp', description: 'The provider (will be `whatsapp`).' }),
})

export const GetAllAccountResponseSchema = t.Intersect([
  MessengerAccountResponseSchema,
  VSMAccountResponseSchema,
  WAAccountResponseSchema,
])
