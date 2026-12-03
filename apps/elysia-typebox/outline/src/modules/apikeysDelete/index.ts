import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ApikeysDeleteModel } from './model'

export const apikeysDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/apiKeys.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApikeysDeleteModel.apiKeysDeleteBody,
    response: {
      200: ApikeysDeleteModel.apiKeysDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: ApikeysDeleteModel.apiKeysDeleteResponse429,
    },
    detail: {
      tags: ['ApiKeys'],
      summary: 'Delete an API key',
      description:
        'Permanently revoke an API key. Any requests made with the key afterwards will be rejected.',
      operationId: 'apiKeysDelete',
    },
  })
