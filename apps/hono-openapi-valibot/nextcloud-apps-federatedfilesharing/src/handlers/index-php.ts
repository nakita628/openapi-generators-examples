import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'application/json': { schema: resolver(v.object({ remoteUrl: v.string() })) } },
      },
      '400': {
        description: 'Creating share is not possible',
        content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
      },
    },
  }),
  validator(
    'json',
    v.object({
      shareWith: v.pipe(v.string(), v.description('Username to share with')),
      token: v.pipe(v.string(), v.description('Token of the share')),
      password: v.pipe(v.optional(v.string(), ''), v.description('Password of the share')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
