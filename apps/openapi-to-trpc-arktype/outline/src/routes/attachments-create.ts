import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsCreateRouter = t.router({
  postAttachmentsCreate: t.procedure
    .input(
      type({
        name: type('string').describe('Name of the file attachment.'),
        'documentId?': type('string.uuid').describe(
          'Identifier for the associated document, if any.',
        ),
        contentType: type('string').describe('MIME type of the file attachment.'),
        size: type('number.integer >= 0').describe('Size of the file attachment in bytes.'),
      }),
    )
    .output(
      type({
        'data?': type({
          'maxUploadSize?': 'number',
          'mode?': type("'post' | 'put'").describe(
            'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
          ),
          'uploadUrl?': type('string.url').describe(
            'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
          ),
          'form?': type({}).describe(
            'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
          ),
          'url?': type('string.url').describe(
            'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
          ),
          'headers?': type({}).describe(
            'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
          ),
          'attachment?': AttachmentSchema,
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
