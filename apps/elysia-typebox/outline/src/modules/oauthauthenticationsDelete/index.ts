import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { OauthauthenticationsDeleteModel } from './model'

export const oauthauthenticationsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/oauthAuthentications.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthauthenticationsDeleteModel.oauthAuthenticationsDeleteBody,
    response: {
      200: OauthauthenticationsDeleteModel.oauthAuthenticationsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: OauthauthenticationsDeleteModel.oauthAuthenticationsDeleteResponse429,
    },
    detail: {
      tags: ['OAuthAuthentications'],
      summary: 'Delete an OAuth authentiation',
      description:
        "Revoke an OAuth authentication, removing the third-party application's access to the user's account.",
      operationId: 'oauthAuthenticationsDelete',
    },
  })
