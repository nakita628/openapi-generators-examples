import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeSubscribedWorkteam'),
    }),
  ),
  validator('json', DescribeSubscribedWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
