import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const signingKeyGpgHandler = new Hono().get(
  '/signing-key.gpg',
  describeRoute({
    operationId: 'getSigningKey',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'GPG armored public key',
      },
    },
    summary: 'Get default signing-key.gpg',
    tags: ['miscellaneous'],
  }),
  (c) => { throw new Error('Not implemented') },
)
