import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

export const batchGetStreamKeyHandler = new Hono().post(
  '/BatchGetStreamKey',
  describeRoute({
    operationId: 'BatchGetStreamKey',
    description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetStreamKeyResponseSchema) } },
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
      arns: type(type(StreamKeyArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per stream key.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
