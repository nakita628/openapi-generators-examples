import { t, type UnwrapSchema } from 'elysia'

export const GetsubuserkeysModel = {
  getSubUserKeys_getSubUserKeys_getQuery: t.Object({
    apiID: t.String({ title: 'Apiid' }),
    apiKey: t.String({ title: 'Apikey' }),
  }),
} as const

export type GetsubuserkeysModel = {
  [k in keyof typeof GetsubuserkeysModel]: UnwrapSchema<(typeof GetsubuserkeysModel)[k]>
}
