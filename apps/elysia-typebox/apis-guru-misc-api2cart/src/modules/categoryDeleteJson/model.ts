import { t, type UnwrapSchema } from 'elysia'

export const CategoryDeleteJsonModel = {
  CategoryDeleteQuery: t.Object({ id: t.String() }),
  CategoryDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryDeleteJsonModel = {
  [k in keyof typeof CategoryDeleteJsonModel]: UnwrapSchema<(typeof CategoryDeleteJsonModel)[k]>
}
