import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, PolicySchema } from '../../components/schemas'

export const CollectionsDuplicateModel = {
  collectionsDuplicateBody: t.Object({
    id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the collection to duplicate.',
    }),
    name: t.Optional(
      t.String({
        maxLength: 100,
        description:
          "An optional name for the new collection. If omitted, the original collection's name is reused.",
      }),
    ),
  }),
  collectionsDuplicateResponse200: t.Object({
    data: t.Optional(CollectionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  collectionsDuplicateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsDuplicateModel = {
  [k in keyof typeof CollectionsDuplicateModel]: UnwrapSchema<(typeof CollectionsDuplicateModel)[k]>
}
