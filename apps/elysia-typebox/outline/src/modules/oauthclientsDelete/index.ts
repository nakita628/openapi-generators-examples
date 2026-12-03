import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { OauthclientsDeleteModel } from './model'

export const oauthclientsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/oauthClients.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthclientsDeleteModel.oauthClientsDeleteBody,
    response: {
      200: OauthclientsDeleteModel.oauthClientsDeleteResponse200,
      401: 'Error',
      403: 'Error',
      429: OauthclientsDeleteModel.oauthClientsDeleteResponse429,
    },
    detail: {
      tags: ['OAuthClients'],
      summary: 'Delete an OAuth client',
      description:
        'Permanently delete an OAuth client and revoke all associated access tokens. This action cannot be undone.',
      operationId: 'oauthClientsDelete',
    },
  })
