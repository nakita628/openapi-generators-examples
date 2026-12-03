import { t, type UnwrapSchema } from 'elysia'

export const ServicesModel = {
  getLatestNewsQuery: t.Object({
    mobile: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    funcs: t.Literal('getLatestNewsForChatGPT'),
  }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
