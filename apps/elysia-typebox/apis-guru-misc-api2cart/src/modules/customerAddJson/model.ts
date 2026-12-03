import { t, type UnwrapSchema } from 'elysia'

export const CustomerAddJsonModel = {
  CustomerAddResponse200: t.Object({
    result: t.Optional(t.Object({ customer_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CustomerAddJsonModel = {
  [k in keyof typeof CustomerAddJsonModel]: UnwrapSchema<(typeof CustomerAddJsonModel)[k]>
}
