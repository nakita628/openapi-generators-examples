import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { PinsDeleteModel } from './model'

export const pinsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/pins.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: PinsDeleteModel.pinsDeleteBody,
    response: {
      200: PinsDeleteModel.pinsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: PinsDeleteModel.pinsDeleteResponse429,
    },
    detail: {
      tags: ['Pins'],
      summary: 'Delete a pin',
      description:
        'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
      operationId: 'pinsDelete',
    },
  })
