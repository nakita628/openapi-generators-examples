import { t, type UnwrapSchema } from 'elysia'

export const CartValidateJsonModel = {
  CartValidateQuery: t.Object({ validate_version: t.Optional(t.Boolean({ default: false })) }),
  CartValidateResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartValidateJsonModel = {
  [k in keyof typeof CartValidateJsonModel]: UnwrapSchema<(typeof CartValidateJsonModel)[k]>
}
