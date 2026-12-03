import { t, type UnwrapSchema } from 'elysia'

export const GetdealersbyidModel = {
  getDealers_getDealersByID_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    dealerID: t.Integer({ maximum: 9007199254740991, title: 'Dealerid' }),
  }),
} as const

export type GetdealersbyidModel = {
  [k in keyof typeof GetdealersbyidModel]: UnwrapSchema<(typeof GetdealersbyidModel)[k]>
}
