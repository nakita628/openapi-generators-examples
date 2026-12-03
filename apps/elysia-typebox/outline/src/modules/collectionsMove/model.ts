import { t, type UnwrapSchema } from 'elysia'

export const CollectionsMoveModel = {
  collectionsMoveBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
    index: t.String({
      description:
        'The fractional index to move the collection to, used for ordering in the sidebar.',
    }),
  }),
  collectionsMoveResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        index: t.Optional(
          t.String({ description: 'The fractional index the collection was moved to.' }),
        ),
      }),
    ),
  }),
  collectionsMoveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsMoveModel = {
  [k in keyof typeof CollectionsMoveModel]: UnwrapSchema<(typeof CollectionsMoveModel)[k]>
}
