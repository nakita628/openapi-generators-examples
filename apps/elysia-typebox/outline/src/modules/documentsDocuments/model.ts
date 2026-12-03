import { t, type UnwrapSchema } from 'elysia'
import { NavigationNodeSchema } from '../../components/schemas'

export const DocumentsDocumentsModel = {
  documentsDocumentsBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
  }),
  documentsDocumentsResponse200: t.Object({ data: t.Optional(NavigationNodeSchema) }),
  documentsDocumentsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsDocumentsModel = {
  [k in keyof typeof DocumentsDocumentsModel]: UnwrapSchema<(typeof DocumentsDocumentsModel)[k]>
}
