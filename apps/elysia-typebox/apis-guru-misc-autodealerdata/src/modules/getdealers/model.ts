import { t, type UnwrapSchema } from 'elysia'

export const GetdealersModel = {
  getDealers_getDealers_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    zipCode: t.Integer({ maximum: 9007199254740991, title: 'Zipcode' }),
  }),
} as const

export type GetdealersModel = {
  [k in keyof typeof GetdealersModel]: UnwrapSchema<(typeof GetdealersModel)[k]>
}
