import { t, type UnwrapSchema } from 'elysia'

export const ProductFieldsJsonModel = {
  ProductFieldsResponse200: t.Object({
    result: t.Optional(t.Object({})),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductFieldsJsonModel = {
  [k in keyof typeof ProductFieldsJsonModel]: UnwrapSchema<(typeof ProductFieldsJsonModel)[k]>
}
