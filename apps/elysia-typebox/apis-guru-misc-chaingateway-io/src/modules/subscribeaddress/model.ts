import { t, type UnwrapSchema } from 'elysia'

export const SubscribeaddressModel = {
  subscribeAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type SubscribeaddressModel = {
  [k in keyof typeof SubscribeaddressModel]: UnwrapSchema<(typeof SubscribeaddressModel)[k]>
}
