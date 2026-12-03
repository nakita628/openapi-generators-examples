import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
        content: { 'application/json': { schema: resolver(z.object({ remoteUrl: z.string() })) } },
      },
      '400': {
        description: 'Creating share is not possible',
        content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
      },
    },
  }),
  validator(
    'json',
    z.object({
      shareWith: z.string().meta({ description: 'Username to share with' }),
      token: z.string().meta({ description: 'Token of the share' }),
      password: z
        .string()
        .default('')
        .meta({ description: 'Password of the share' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
