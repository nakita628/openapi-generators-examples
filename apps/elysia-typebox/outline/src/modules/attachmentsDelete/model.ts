import { t, type UnwrapSchema } from 'elysia'

export const AttachmentsDeleteModel = {
  attachmentsDeleteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the attachment.' }),
  }),
  attachmentsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  attachmentsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AttachmentsDeleteModel = {
  [k in keyof typeof AttachmentsDeleteModel]: UnwrapSchema<(typeof AttachmentsDeleteModel)[k]>
}
