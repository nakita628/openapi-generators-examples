import { t, type UnwrapSchema } from 'elysia'

export const ClearaddressModel = {
  clearAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type ClearaddressModel = {
  [k in keyof typeof ClearaddressModel]: UnwrapSchema<(typeof ClearaddressModel)[k]>
}
