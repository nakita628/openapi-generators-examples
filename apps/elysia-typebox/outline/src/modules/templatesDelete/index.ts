import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { TemplatesDeleteModel } from './model'

export const templatesDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/templates.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesDeleteModel.templatesDeleteBody,
    response: {
      200: TemplatesDeleteModel.templatesDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: TemplatesDeleteModel.templatesDeleteResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Delete a template',
      description:
        'Delete a template by its unique identifier. This will soft-delete the template, it can be restored later.',
      operationId: 'templatesDelete',
    },
  })
