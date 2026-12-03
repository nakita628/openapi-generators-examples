import { t, type UnwrapSchema } from 'elysia'

export const AttachmentsRedirectModel = {
  attachmentsRedirectBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the attachment.' }),
  }),
  attachmentsRedirectResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AttachmentsRedirectModel = {
  [k in keyof typeof AttachmentsRedirectModel]: UnwrapSchema<(typeof AttachmentsRedirectModel)[k]>
}
