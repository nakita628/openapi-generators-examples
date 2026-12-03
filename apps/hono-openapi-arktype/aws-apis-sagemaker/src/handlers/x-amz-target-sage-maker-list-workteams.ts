import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListWorkteamsResponseSchema, ListWorkteamsRequestSchema } from '../components'

export const xAmzTargetSageMakerListWorkteamsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListWorkteams',
  describeRoute({
    operationId: 'ListWorkteams',
    description:
      'Gets a list of private work teams that you have defined in a region. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkteamsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListWorkteams'",
    }),
  ),
  validator('json', ListWorkteamsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
