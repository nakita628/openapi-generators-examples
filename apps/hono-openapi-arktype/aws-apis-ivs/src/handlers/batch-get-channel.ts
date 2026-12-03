import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

export const batchGetChannelHandler = new Hono().post(
  '/BatchGetChannel',
  describeRoute({
    operationId: 'BatchGetChannel',
    description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetChannelResponseSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      arns: type(type(ChannelArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per channel.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
