import { t, type UnwrapSchema } from 'elysia'
import { ChildSchema } from '../../components/schemas'

export const ProductChildItemFindJsonModel = {
  ProductChildItemFindQuery: t.Object({
    find_value: t.String(),
    find_where: t.Optional(t.String({ default: 'name' })),
    find_params: t.Optional(t.String({ default: 'whole_words' })),
    store_id: t.Optional(t.String()),
  }),
  ProductChildItemFindResponse200: t.Object({
    result: t.Optional(t.Object({ children: t.Optional(t.Array(ChildSchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductChildItemFindJsonModel = {
  [k in keyof typeof ProductChildItemFindJsonModel]: UnwrapSchema<
    (typeof ProductChildItemFindJsonModel)[k]
  >
}
