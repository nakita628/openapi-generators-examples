import { t, type UnwrapSchema } from 'elysia'
import { AttachmentSchema, CodedErrorSchema, JsonSuccessBaseSchema } from '../../components/schemas'

export const AttachmentsModel = {
  getAttachmentsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        attachments: t.Optional(
          t.Array(AttachmentSchema, {
            description:
              'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
          }),
        ),
        upload_space_used: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The total size of all files uploaded by users in the organization,\nin bytes.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          attachments: [
            {
              id: 1,
              name: '166050.jpg',
              path_id: '2/ce/DfOkzwdg_IwlrN3myw3KGtiJ/166050.jpg',
              size: 571946,
              create_time: 1588145417,
              message_ids: [102, 103],
            },
          ],
          upload_space_used: 571946,
        },
      },
    ),
  ]),
  removeAttachmentParams: t.Object({ attachment_id: t.Integer({ maximum: 9007199254740991 }) }),
  removeAttachmentResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  removeAttachmentResponse401: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type AttachmentsModel = {
  [k in keyof typeof AttachmentsModel]: UnwrapSchema<(typeof AttachmentsModel)[k]>
}
