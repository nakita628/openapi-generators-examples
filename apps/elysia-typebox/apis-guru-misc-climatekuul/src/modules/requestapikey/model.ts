import { t, type UnwrapSchema } from 'elysia'

export const RequestapikeyModel = {
  requestApiKeyBody: t.Object({
    apiKey_l1: t.String({ example: 'qNahlSrEaduQ', description: 'Api Key for client' }),
    apiKey_l2: t.String({ example: 'eCqMeAfaDBWG', description: 'Integration Partner Api Key' }),
    email: t.String({ example: 'abcd@gmail.com', description: 'User email' }),
    password: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 234,
      description: 'User password',
    }),
    userFirstName: t.String({ example: 'usman', description: 'User first name' }),
    userLastName: t.String({ example: 'ch', description: 'User last name' }),
  }),
} as const

export type RequestapikeyModel = {
  [k in keyof typeof RequestapikeyModel]: UnwrapSchema<(typeof RequestapikeyModel)[k]>
}
