import { t, type UnwrapSchema } from 'elysia'

export const DocumentsRemoveUserModel = {
  documentsRemoveUserBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    userId: t.String({ format: 'uuid' }),
  }),
  documentsRemoveUserResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  documentsRemoveUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsRemoveUserModel = {
  [k in keyof typeof DocumentsRemoveUserModel]: UnwrapSchema<(typeof DocumentsRemoveUserModel)[k]>
}
