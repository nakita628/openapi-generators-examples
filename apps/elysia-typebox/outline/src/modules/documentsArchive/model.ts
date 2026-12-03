import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsArchiveModel = {
  documentsArchiveBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    reason: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
        }),
        t.Null(),
      ]),
    ),
  }),
  documentsArchiveResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsArchiveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsArchiveModel = {
  [k in keyof typeof DocumentsArchiveModel]: UnwrapSchema<(typeof DocumentsArchiveModel)[k]>
}
