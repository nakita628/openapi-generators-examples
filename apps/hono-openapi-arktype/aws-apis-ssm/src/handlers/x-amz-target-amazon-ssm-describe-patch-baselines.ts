import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DescribePatchBaselinesResultSchema,
  DescribePatchBaselinesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribePatchBaselinesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
  describeRoute({
    operationId: 'DescribePatchBaselines',
    description: 'Lists the patch baselines in your Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribePatchBaselinesResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribePatchBaselines'",
    }),
  ),
  validator('json', DescribePatchBaselinesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
