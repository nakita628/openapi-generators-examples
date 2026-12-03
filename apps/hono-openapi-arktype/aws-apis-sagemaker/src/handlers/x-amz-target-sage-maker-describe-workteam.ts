import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DescribeWorkteamResponseSchema, DescribeWorkteamRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeWorkteam',
  describeRoute({
    operationId: 'DescribeWorkteam',
    description:
      "Gets information about a specific work team. You can see information such as the create date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN).",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeWorkteamResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeWorkteam'",
    }),
  ),
  validator('json', DescribeWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
