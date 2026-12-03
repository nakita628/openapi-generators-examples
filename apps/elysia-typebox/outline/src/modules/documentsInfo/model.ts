import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsInfoModel = {
  documentsInfoBody: t.Object({
    id: t.Optional(
      t.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    ),
    shareId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier for a document share, a shareId may be used in place of a document UUID',
      }),
    ),
  }),
  documentsInfoResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsInfoModel = {
  [k in keyof typeof DocumentsInfoModel]: UnwrapSchema<(typeof DocumentsInfoModel)[k]>
}
