import { Elysia } from 'elysia'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: IndexPhpModel.mountPublicLinkCreateFederatedShareBody,
    response: {
      200: IndexPhpModel.mountPublicLinkCreateFederatedShareResponse200,
      400: IndexPhpModel.mountPublicLinkCreateFederatedShareResponse400,
    },
    detail: {
      tags: ['mount_public_link'],
      summary: 'send federated share to a user of a public link',
      operationId: 'mount_public_link-create-federated-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  },
)
