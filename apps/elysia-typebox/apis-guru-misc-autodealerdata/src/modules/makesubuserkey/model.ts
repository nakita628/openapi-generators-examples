import { t, type UnwrapSchema } from 'elysia'

export const MakesubuserkeyModel = {
  makeSubUserKey_makeSubUserKey_postQuery: t.Object({
    apiID: t.String({ title: 'Apiid' }),
    apiKey: t.String({ title: 'Apikey' }),
    siteName: t.Optional(t.String({ title: 'Sitename', default: 'localhost' })),
  }),
} as const

export type MakesubuserkeyModel = {
  [k in keyof typeof MakesubuserkeyModel]: UnwrapSchema<(typeof MakesubuserkeyModel)[k]>
}
