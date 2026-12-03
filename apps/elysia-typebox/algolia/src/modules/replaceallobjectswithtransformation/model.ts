import { t, type UnwrapSchema } from 'elysia'

export const ReplaceallobjectswithtransformationModel = {
  replaceAllObjectsWithTransformationQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
    scopes: t.Optional(
      t.Array(t.UnionEnum(['settings', 'synonyms', 'rules'], { default: undefined })),
    ),
  }),
} as const

export type ReplaceallobjectswithtransformationModel = {
  [k in keyof typeof ReplaceallobjectswithtransformationModel]: UnwrapSchema<
    (typeof ReplaceallobjectswithtransformationModel)[k]
  >
}
