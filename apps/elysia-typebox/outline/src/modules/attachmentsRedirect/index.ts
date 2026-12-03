import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AttachmentsRedirectModel } from './model'

export const attachmentsRedirect = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/attachments.redirect', ({ body }) => { throw new Error('Not implemented') }, {
    body: AttachmentsRedirectModel.attachmentsRedirectBody,
    response: {
      302: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: AttachmentsRedirectModel.attachmentsRedirectResponse429,
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Retrieve an attachment',
      description:
        'Load an attachment from where it is stored based on the id. If the attachment is private then a temporary, signed url with embedded credentials is generated on demand.',
      operationId: 'attachmentsRedirect',
    },
  })
