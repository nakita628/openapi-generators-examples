import { t, type UnwrapSchema } from 'elysia'
import { AttachmentSchema } from '../../components/schemas'

export const AttachmentsCreatefromurlModel = {
  attachmentsCreateFromUrlBody: t.Object({
    url: t.String({ format: 'uri', description: 'The remote URL to fetch the file from.' }),
    documentId: t.Optional(
      t.String({ format: 'uuid', description: 'Identifier for the associated document, if any.' }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'An optional client-generated identifier for the attachment.',
      }),
    ),
  }),
  attachmentsCreateFromUrlResponse200: t.Object({ data: t.Optional(AttachmentSchema) }),
  attachmentsCreateFromUrlResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AttachmentsCreatefromurlModel = {
  [k in keyof typeof AttachmentsCreatefromurlModel]: UnwrapSchema<
    (typeof AttachmentsCreatefromurlModel)[k]
  >
}
