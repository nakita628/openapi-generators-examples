import { t, type UnwrapSchema } from 'elysia'
import { DocumentSchema, PolicySchema } from '../../components/schemas'

export const DocumentsUnpublishModel = {
  documentsUnpublishBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    detach: t.Optional(
      t.Boolean({
        description: 'Whether to detach the document from the collection',
        default: false,
      }),
    ),
  }),
  documentsUnpublishResponse200: t.Object({
    data: t.Optional(DocumentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsUnpublishResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsUnpublishModel = {
  [k in keyof typeof DocumentsUnpublishModel]: UnwrapSchema<(typeof DocumentsUnpublishModel)[k]>
}
