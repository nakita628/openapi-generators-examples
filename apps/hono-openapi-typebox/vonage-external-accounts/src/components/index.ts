import { Type, type Static } from 'typebox'

export const _401ResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({ examples: ["Request header 'Authorization' missing / Invalid Token"] }),
    ),
    title: Type.Optional(Type.String({ examples: ['Unauthorised'] })),
  },
  { ref: '401Response' },
)

export type _401Response = Static<typeof _401ResponseSchema>

export const _403ResponseSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        examples: ['Wrong authentication - You are not authorised to access this resource'],
      }),
    ),
  },
  { ref: '403Response' },
)

export type _403Response = Static<typeof _403ResponseSchema>

export const AccountResponseSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description: 'The provider access token (only for `messenger`)',
        examples: ['accessToken'],
      }),
    ),
    api_key: Type.String({
      description: 'The external api key for this account',
      examples: ['abcd1234'],
    }),
    applications: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The array of associated application ids',
        examples: [['applicationId']],
      }),
    ),
    external_id: Type.String({
      description: 'The external identifier for this account',
      examples: ['12345678'],
    }),
    name: Type.Optional(Type.String({ description: 'The account name', examples: ['name'] })),
    provider: Type.Union(
      [Type.Literal('messenger'), Type.Literal('viber_service_msg'), Type.Literal('whatsapp')],
      {
        description: 'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
        examples: ['messenger'],
      },
    ),
  },
  { ref: 'AccountResponse' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The provider access token',
      examples: ['myAccessToken'],
    }),
    api_key: Type.String({
      description: 'The external api key for this account',
      examples: ['abcd1234'],
    }),
    applications: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The array of associated application ids',
        examples: [['optionalApplicationId']],
      }),
    ),
    external_id: Type.String({
      description: 'The external identifier for this account',
      examples: ['12345678'],
    }),
    name: Type.Optional(
      Type.String({ description: 'The account name', examples: ['optionalName'] }),
    ),
    provider: Type.String({
      description: 'The provider (will be `messenger`).',
      examples: ['messenger'],
    }),
  },
  { ref: 'MessengerAccountResponse' },
)

export type MessengerAccountResponse = Static<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = Type.Object(
  {
    api_key: Type.String({
      description: 'The external api key for this account',
      examples: ['abcd1234'],
    }),
    applications: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The array of associated application ids',
        examples: [['optionalApplicationId']],
      }),
    ),
    external_id: Type.String({
      description: 'The external identifier for this account',
      examples: ['12345678'],
    }),
    name: Type.Optional(
      Type.String({ description: 'The account name', examples: ['optionalName'] }),
    ),
    provider: Type.String({
      description: 'The provider (will be `viber_service_msg`).',
      examples: ['viber_service_msg'],
    }),
  },
  { ref: 'VSMAccountResponse' },
)

export type VSMAccountResponse = Static<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = Type.Object(
  {
    api_key: Type.String({
      description: 'The external api key for this account',
      examples: ['abcd1234'],
    }),
    applications: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The array of associated application ids',
        examples: [['optionalApplicationId']],
      }),
    ),
    external_id: Type.String({
      description: 'The external identifier for this account',
      examples: ['12345678'],
    }),
    name: Type.Optional(
      Type.String({ description: 'The account name', examples: ['optionalName'] }),
    ),
    provider: Type.String({
      description: 'The provider (will be `whatsapp`).',
      examples: ['whatsapp'],
    }),
  },
  { ref: 'WAAccountResponse' },
)

export type WAAccountResponse = Static<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = Type.Intersect(
  [MessengerAccountResponseSchema, VSMAccountResponseSchema, WAAccountResponseSchema],
  { ref: 'GetAllAccountResponse' },
)

export type GetAllAccountResponse = Static<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
