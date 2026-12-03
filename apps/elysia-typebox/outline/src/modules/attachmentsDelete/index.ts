import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AttachmentsDeleteModel } from './model'

export const attachmentsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/attachments.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: AttachmentsDeleteModel.attachmentsDeleteBody,
    response: {
      200: AttachmentsDeleteModel.attachmentsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: AttachmentsDeleteModel.attachmentsDeleteResponse429,
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description:
        'Deleting an attachment is permanent. It will not delete references or links to the attachment that may exist in your documents.',
      operationId: 'attachmentsDelete',
    },
  })
