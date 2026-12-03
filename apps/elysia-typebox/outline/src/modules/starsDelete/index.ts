import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { StarsDeleteModel } from './model'

export const starsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/stars.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: StarsDeleteModel.starsDeleteBody,
    response: {
      200: StarsDeleteModel.starsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: StarsDeleteModel.starsDeleteResponse429,
    },
    detail: {
      tags: ['Stars'],
      summary: 'Delete a star',
      description:
        "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
      operationId: 'starsDelete',
    },
  })
