import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeSubscribedWorkteamResponseSchema,
  DescribeSubscribedWorkteamRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeSubscribedWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
  describeRoute({
    operationId: 'DescribeSubscribedWorkteam',
    description:
      'Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeSubscribedWorkteamResponseSchema) },
        },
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
      'x-amz-target': "'SageMaker.DescribeSubscribedWorkteam'",
    }),
  ),
  validator('json', DescribeSubscribedWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
