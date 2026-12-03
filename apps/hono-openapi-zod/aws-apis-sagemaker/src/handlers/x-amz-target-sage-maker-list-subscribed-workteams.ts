import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListSubscribedWorkteamsResponseSchema,
  ListSubscribedWorkteamsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListSubscribedWorkteamsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
  describeRoute({
    operationId: 'ListSubscribedWorkteams',
    description:
      'Gets a list of the work teams that you are subscribed to in the Amazon Web Services Marketplace. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListSubscribedWorkteamsResponseSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListSubscribedWorkteams'),
    }),
  ),
  validator('json', ListSubscribedWorkteamsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
