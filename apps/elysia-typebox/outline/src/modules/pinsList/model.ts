import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, PinSchema, PolicySchema } from '../../components/schemas'

export const PinsListModel = {
  pinsListBody: t.Intersect([
    PaginationSchema,
    t.Object({
      collectionId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description: 'The collection to list pins for. Omit to list home screen pins.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ]),
  pinsListResponse200: t.Object({
    data: t.Optional(t.Array(PinSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  pinsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type PinsListModel = {
  [k in keyof typeof PinsListModel]: UnwrapSchema<(typeof PinsListModel)[k]>
}
