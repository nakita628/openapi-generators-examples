import { t, type UnwrapSchema } from 'elysia'

export const AccountCartAddJsonModel = {
  AccountCartAddResponse200: t.Object({
    result: t.Optional(t.Object({ store_key: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AccountCartAddJsonModel = {
  [k in keyof typeof AccountCartAddJsonModel]: UnwrapSchema<(typeof AccountCartAddJsonModel)[k]>
}
