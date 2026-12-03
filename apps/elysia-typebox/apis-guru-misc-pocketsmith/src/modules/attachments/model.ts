import { t, type UnwrapSchema } from 'elysia'

export const AttachmentsModel = {
  getAttachmentsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putAttachmentsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putAttachmentsByIdBody: t.Object({
    title: t.Optional(
      t.String({
        example: 'Invoice for taxi',
        description:
          'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
      }),
    ),
  }),
  deleteAttachmentsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type AttachmentsModel = {
  [k in keyof typeof AttachmentsModel]: UnwrapSchema<(typeof AttachmentsModel)[k]>
}
