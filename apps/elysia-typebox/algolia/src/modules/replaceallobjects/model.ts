import { t, type UnwrapSchema } from 'elysia'

export const ReplaceallobjectsModel = {
  replaceAllObjectsQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
    scopes: t.Optional(
      t.Array(t.UnionEnum(['settings', 'synonyms', 'rules'], { default: undefined })),
    ),
  }),
} as const

export type ReplaceallobjectsModel = {
  [k in keyof typeof ReplaceallobjectsModel]: UnwrapSchema<(typeof ReplaceallobjectsModel)[k]>
}
