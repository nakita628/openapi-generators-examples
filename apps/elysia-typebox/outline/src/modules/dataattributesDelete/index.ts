import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DataattributesDeleteModel } from './model'

export const dataattributesDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/dataAttributes.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: DataattributesDeleteModel.dataAttributesDeleteBody,
    response: {
      200: DataattributesDeleteModel.dataAttributesDeleteResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DataattributesDeleteModel.dataAttributesDeleteResponse429,
    },
    detail: {
      tags: ['DataAttributes'],
      summary: 'Delete a data attribute',
      description: 'Delete a data attribute. Only admins can delete data attributes.',
      operationId: 'dataAttributesDelete',
    },
  })
