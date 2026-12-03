import { t, type UnwrapSchema } from 'elysia'

export const CreditsModel = {
  getCreditsQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    creditable_id: t.Optional(t.String({ format: 'uuid' })),
    creditable_type: t.Optional(
      t.UnionEnum(['Series', 'Season', 'Episode'], { default: undefined }),
    ),
    sort: t.Optional(
      t.Array(t.UnionEnum(['created_at', 'position', 'updated_at'], { default: undefined }), {
        default: 'position',
      }),
    ),
  }),
  getCreditsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type CreditsModel = {
  [k in keyof typeof CreditsModel]: UnwrapSchema<(typeof CreditsModel)[k]>
}
