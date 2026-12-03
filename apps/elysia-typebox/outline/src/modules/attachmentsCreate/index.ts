import { Elysia } from 'elysia'
import { AttachmentSchema, ErrorSchema } from '../../components/schemas'
import { AttachmentsCreateModel } from './model'

export const attachmentsCreate = new Elysia()
  .model({ Attachment: AttachmentSchema, Error: ErrorSchema })
  .post('/attachments.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: AttachmentsCreateModel.attachmentsCreateBody,
    response: {
      200: AttachmentsCreateModel.attachmentsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: AttachmentsCreateModel.attachmentsCreateResponse429,
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Create an attachment',
      description:
        'Creating an attachment object creates a database record and returns the inputs needed to generate a signed url and upload the file from the client to cloud storage.',
      operationId: 'attachmentsCreate',
    },
  })
