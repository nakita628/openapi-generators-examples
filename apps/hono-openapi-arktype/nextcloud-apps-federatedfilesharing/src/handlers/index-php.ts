import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  describeRoute({
    operationId: 'mount_public_link-create-federated-share',
    summary: 'send federated share to a user of a public link',
    tags: ['mount_public_link'],
    security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Remote URL returned',
        content: { 'application/json': { schema: resolver(type({ remoteUrl: 'string' })) } },
      },
      '400': {
        description: 'Creating share is not possible',
        content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
      },
    },
  }),
  validator(
    'json',
    type({
      shareWith: type('string').describe('Username to share with'),
      token: type('string').describe('Token of the share'),
      'password?': type('string').describe('Password of the share'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
