import { t, type UnwrapSchema } from 'elysia'

export const CategorizedObjectNamesModel = {
  categorized_object_names_categorized_object_names_getQuery: t.Object({
    object_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Object Type' })),
  }),
  categorized_object_names_categorized_object_names_getResponse200: t.Unknown(),
} as const

export type CategorizedObjectNamesModel = {
  [k in keyof typeof CategorizedObjectNamesModel]: UnwrapSchema<
    (typeof CategorizedObjectNamesModel)[k]
  >
}
