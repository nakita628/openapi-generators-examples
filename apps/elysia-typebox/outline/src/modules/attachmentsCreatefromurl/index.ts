import { Elysia } from 'elysia'
import { AttachmentSchema, ErrorSchema } from '../../components/schemas'
import { AttachmentsCreatefromurlModel } from './model'

export const attachmentsCreatefromurl = new Elysia()
  .model({ Attachment: AttachmentSchema, Error: ErrorSchema })
  .post('/attachments.createFromUrl', ({ body }) => { throw new Error('Not implemented') }, {
    body: AttachmentsCreatefromurlModel.attachmentsCreateFromUrlBody,
    response: {
      200: AttachmentsCreatefromurlModel.attachmentsCreateFromUrlResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: AttachmentsCreatefromurlModel.attachmentsCreateFromUrlResponse429,
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Create an attachment from a URL',
      description:
        'Fetch a file from a remote URL and store it as an attachment. Unlike `attachments.create`, the server downloads and uploads the file, so the returned attachment is immediately available.',
      operationId: 'attachmentsCreateFromUrl',
    },
  })
