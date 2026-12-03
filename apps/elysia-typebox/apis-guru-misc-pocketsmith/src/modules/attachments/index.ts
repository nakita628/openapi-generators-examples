import { Elysia, t } from 'elysia'
import { AttachmentSchema, ErrorSchema } from '../../components/schemas'
import { AttachmentsModel } from './model'

export const attachments = new Elysia()
  .model({ Attachment: AttachmentSchema, Error: ErrorSchema })
  .get('/attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.getAttachmentsByIdParams,
    response: { 200: 'Attachment', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Get attachment',
      description: 'Gets a particular attachment by its ID.',
      operationId: 'getAttachmentsById',
    },
  })
  .put('/attachments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.putAttachmentsByIdParams,
    body: AttachmentsModel.putAttachmentsByIdBody,
    response: { 200: 'Attachment', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Update attachment',
      description: 'Updates the title of the attachment.',
      operationId: 'putAttachmentsById',
    },
  })
  .delete('/attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.deleteAttachmentsByIdParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete attachment',
      description: 'Deletes a particular attachment by its ID.',
      operationId: 'deleteAttachmentsById',
    },
  })
