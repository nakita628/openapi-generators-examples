import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListSubscribedWorkteams'",
    }),
  ),
  validator('json', ListSubscribedWorkteamsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
