import { t, type UnwrapSchema } from 'elysia'

export const SummariesModel = {
  list_imagetagsQuery: t.Object({
    image_status: t.Optional(
      t.Array(t.UnionEnum(['all', 'active', 'deleting'], { default: undefined }), {
        default: ['active'],
      }),
    ),
  }),
  list_imagetagsHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
} as const

export type SummariesModel = {
  [k in keyof typeof SummariesModel]: UnwrapSchema<(typeof SummariesModel)[k]>
}
