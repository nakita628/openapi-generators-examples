import { t, type UnwrapSchema } from 'elysia'

export const SubscribeModel = {
  postSubscribeBody: t.Object({ url: t.Optional(t.String({ format: 'uri' })) }),
} as const

export type SubscribeModel = {
  [k in keyof typeof SubscribeModel]: UnwrapSchema<(typeof SubscribeModel)[k]>
}
