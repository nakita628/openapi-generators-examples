import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DescribeAvailablePatchesResultSchema,
  DescribeAvailablePatchesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAvailablePatchesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
  describeRoute({
    operationId: 'DescribeAvailablePatches',
    description: 'Lists all patches eligible to be included in a patch baseline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAvailablePatchesResultSchema) } },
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
      'x-amz-target': "'AmazonSSM.DescribeAvailablePatches'",
    }),
  ),
  validator('json', DescribeAvailablePatchesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
