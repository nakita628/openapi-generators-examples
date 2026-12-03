import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, StarSchema } from '../../components/schemas'

export const StarsCreateModel = {
  starsCreateBody: t.Object({
    documentId: t.Optional(
      t.String({
        description:
          'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
      }),
    ),
    collectionId: t.Optional(t.String({ format: 'uuid' })),
    index: t.Optional(t.String()),
  }),
  starsCreateResponse200: t.Object({
    data: t.Optional(StarSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  starsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type StarsCreateModel = {
  [k in keyof typeof StarsCreateModel]: UnwrapSchema<(typeof StarsCreateModel)[k]>
}
