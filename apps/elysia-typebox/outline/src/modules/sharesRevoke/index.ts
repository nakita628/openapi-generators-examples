import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SharesRevokeModel } from './model'

export const sharesRevoke = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/shares.revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: SharesRevokeModel.sharesRevokeBody,
    response: {
      200: SharesRevokeModel.sharesRevokeResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: SharesRevokeModel.sharesRevokeResponse429,
    },
    detail: {
      tags: ['Shares'],
      summary: 'Revoke a share',
      description:
        'Makes the share link inactive so that it can no longer be used to access the document.',
      operationId: 'sharesRevoke',
    },
  })
