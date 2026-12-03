import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListProjectsOutputSchema, ListProjectsInputSchema } from '../components'

export const xAmzTargetSageMakerListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListProjects',
  describeRoute({
    operationId: 'ListProjects',
    description: 'Gets a list of the projects in an Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProjectsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListProjects'",
    }),
  ),
  validator('json', ListProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
