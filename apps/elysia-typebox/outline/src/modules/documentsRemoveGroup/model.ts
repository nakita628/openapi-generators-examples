import { t, type UnwrapSchema } from 'elysia'

export const DocumentsRemoveGroupModel = {
  documentsRemoveGroupBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    groupId: t.String({ format: 'uuid' }),
  }),
  documentsRemoveGroupResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  documentsRemoveGroupResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsRemoveGroupModel = {
  [k in keyof typeof DocumentsRemoveGroupModel]: UnwrapSchema<(typeof DocumentsRemoveGroupModel)[k]>
}
