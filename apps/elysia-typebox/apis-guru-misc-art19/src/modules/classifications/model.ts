import { t, type UnwrapSchema } from 'elysia'

export const ClassificationsModel = {
  getClassificationsQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    type: t.Optional(
      t.UnionEnum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'], {
        default: undefined,
      }),
    ),
    q: t.Optional(t.String()),
    is_country: t.Optional(t.String()),
    sort: t.Optional(
      t.Array(t.UnionEnum(['created_at', 'updated_at', 'value'], { default: undefined }), {
        default: 'value',
      }),
    ),
  }),
  getClassificationsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ClassificationsModel = {
  [k in keyof typeof ClassificationsModel]: UnwrapSchema<(typeof ClassificationsModel)[k]>
}
