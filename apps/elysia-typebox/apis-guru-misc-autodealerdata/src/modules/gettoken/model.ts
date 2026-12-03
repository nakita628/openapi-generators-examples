import { t, type UnwrapSchema } from 'elysia'

export const GettokenModel = {
  makeToken_getToken_getQuery: t.Object({
    apiID: t.String({ title: 'Apiid' }),
    apiKey: t.String({ title: 'Apikey' }),
  }),
  makeToken_getToken_postQuery: t.Object({
    apiID: t.String({ title: 'Apiid' }),
    apiKey: t.String({ title: 'Apikey' }),
  }),
} as const

export type GettokenModel = {
  [k in keyof typeof GettokenModel]: UnwrapSchema<(typeof GettokenModel)[k]>
}
