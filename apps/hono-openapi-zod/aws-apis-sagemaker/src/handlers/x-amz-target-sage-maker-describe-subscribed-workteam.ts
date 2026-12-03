import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeSubscribedWorkteam'),
    }),
  ),
  validator('json', DescribeSubscribedWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
