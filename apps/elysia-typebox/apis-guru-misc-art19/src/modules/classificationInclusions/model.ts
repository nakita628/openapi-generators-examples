import { t, type UnwrapSchema } from 'elysia'

export const ClassificationInclusionsModel = {
  getClassification_inclusionsQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    classification_id: t.Optional(t.String({ format: 'uuid' })),
    classification_type: t.Optional(
      t.UnionEnum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'], {
        default: undefined,
      }),
    ),
    classified_id: t.Optional(t.String({ format: 'uuid' })),
    classified_type: t.Optional(
      t.UnionEnum(['Series', 'Season', 'Episode'], { default: undefined }),
    ),
    q: t.Optional(t.String()),
    sort: t.Optional(
      t.Array(
        t.UnionEnum(['classification_value', 'created_at', 'position'], { default: undefined }),
        { default: 'created_at' },
      ),
    ),
  }),
  getClassification_inclusionsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ClassificationInclusionsModel = {
  [k in keyof typeof ClassificationInclusionsModel]: UnwrapSchema<
    (typeof ClassificationInclusionsModel)[k]
  >
}
