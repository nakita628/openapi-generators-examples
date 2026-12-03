import { t, type UnwrapSchema } from 'elysia'
import { AttachmentSchema } from '../../components/schemas'

export const AttachmentsCreateModel = {
  attachmentsCreateBody: t.Object({
    name: t.String({ example: 'image.png', description: 'Name of the file attachment.' }),
    documentId: t.Optional(
      t.String({ format: 'uuid', description: 'Identifier for the associated document, if any.' }),
    ),
    contentType: t.String({
      example: 'image/png',
      description: 'MIME type of the file attachment.',
    }),
    size: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Size of the file attachment in bytes.',
    }),
  }),
  attachmentsCreateResponse200: t.Object({
    data: t.Optional(
      t.Object({
        maxUploadSize: t.Optional(t.Number()),
        mode: t.Optional(
          t.UnionEnum(['post', 'put'], {
            description:
              'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
            default: undefined,
          }),
        ),
        uploadUrl: t.Optional(
          t.String({
            format: 'uri',
            description:
              'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
          }),
        ),
        form: t.Optional(
          t.Object(
            {},
            {
              description:
                'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
            },
          ),
        ),
        url: t.Optional(
          t.String({
            format: 'uri',
            description:
              'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
          }),
        ),
        headers: t.Optional(
          t.Object(
            {},
            {
              description:
                'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
            },
          ),
        ),
        attachment: t.Optional(AttachmentSchema),
      }),
    ),
  }),
  attachmentsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AttachmentsCreateModel = {
  [k in keyof typeof AttachmentsCreateModel]: UnwrapSchema<(typeof AttachmentsCreateModel)[k]>
}
