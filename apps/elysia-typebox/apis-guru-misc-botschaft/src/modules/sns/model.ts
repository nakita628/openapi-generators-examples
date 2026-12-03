import { t, type UnwrapSchema } from 'elysia'

export const SnsModel = {
  sns_get_sns_getQuery: t.Object({
    message: t.Optional(t.String({ title: 'Message' })),
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
  }),
  sns_get_sns_getHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  sns_get_sns_getResponse200: t.Unknown(),
  sns_post_sns_postHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  sns_post_sns_postResponse200: t.Unknown(),
} as const

export type SnsModel = { [k in keyof typeof SnsModel]: UnwrapSchema<(typeof SnsModel)[k]> }
