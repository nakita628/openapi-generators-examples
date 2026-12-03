import { t, type UnwrapSchema } from 'elysia'

export const UnsubscribeaddressModel = {
  unsubscribeAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type UnsubscribeaddressModel = {
  [k in keyof typeof UnsubscribeaddressModel]: UnwrapSchema<(typeof UnsubscribeaddressModel)[k]>
}
