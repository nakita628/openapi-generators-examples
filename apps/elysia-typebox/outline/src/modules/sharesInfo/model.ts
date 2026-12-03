import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, ShareSchema } from '../../components/schemas'

export const SharesInfoModel = {
  sharesInfoBody: t.Object({
    id: t.Optional(
      t.String({
        description:
          'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
      }),
    ),
    documentId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier for a document. One of id or documentId must be provided.',
      }),
    ),
  }),
  sharesInfoResponse200: t.Object({
    data: t.Optional(ShareSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  sharesInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SharesInfoModel = {
  [k in keyof typeof SharesInfoModel]: UnwrapSchema<(typeof SharesInfoModel)[k]>
}
