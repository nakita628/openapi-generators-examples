import { t, type UnwrapSchema } from 'elysia'

export const AttachmentModel = {
  getAttachmentParams: t.Object({ law_revision_id: t.String() }),
  getAttachmentQuery: t.Object({ src: t.Optional(t.String()) }),
} as const

export type AttachmentModel = {
  [k in keyof typeof AttachmentModel]: UnwrapSchema<(typeof AttachmentModel)[k]>
}
