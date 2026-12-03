import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const signingKeyPubHandler = new Hono().get(
  '/signing-key.pub',
  describeRoute({
    operationId: 'getSigningKeySSH',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(v.string()) } },
        description: 'ssh public key',
      },
    },
    summary: 'Get default signing-key.pub',
    tags: ['miscellaneous'],
  }),
  (c) => { throw new Error('Not implemented') },
)
