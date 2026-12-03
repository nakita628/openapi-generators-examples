import { t, type UnwrapSchema } from 'elysia'

export const NewaddressModel = {
  newAddressHeaders: t.Object({
    authorization: t.String({ example: 'q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m' }),
  }),
} as const

export type NewaddressModel = {
  [k in keyof typeof NewaddressModel]: UnwrapSchema<(typeof NewaddressModel)[k]>
}
