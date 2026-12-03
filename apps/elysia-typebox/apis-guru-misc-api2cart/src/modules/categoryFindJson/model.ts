import { t, type UnwrapSchema } from 'elysia'

export const CategoryFindJsonModel = {
  CategoryFindQuery: t.Object({
    find_value: t.String(),
    find_where: t.Optional(t.String({ default: 'name' })),
    find_params: t.Optional(t.String({ default: 'whole_words' })),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
  }),
  CategoryFindResponse200: t.Object({
    result: t.Optional(
      t.Object({
        category: t.Optional(
          t.Array(
            t.Object({
              description: t.Optional(t.String()),
              id: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryFindJsonModel = {
  [k in keyof typeof CategoryFindJsonModel]: UnwrapSchema<(typeof CategoryFindJsonModel)[k]>
}
