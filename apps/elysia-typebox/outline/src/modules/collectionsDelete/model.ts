import { t, type UnwrapSchema } from 'elysia'

export const CollectionsDeleteModel = {
  collectionsDeleteBody: t.Object({
    id: t.String({ format: 'uuid' }),
    reason: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        }),
        t.Null(),
      ]),
    ),
  }),
  collectionsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  collectionsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsDeleteModel = {
  [k in keyof typeof CollectionsDeleteModel]: UnwrapSchema<(typeof CollectionsDeleteModel)[k]>
}
