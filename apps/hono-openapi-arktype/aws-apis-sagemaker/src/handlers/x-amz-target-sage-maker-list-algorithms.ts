import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListAlgorithmsOutputSchema, ListAlgorithmsInputSchema } from '../components'

export const xAmzTargetSageMakerListAlgorithmsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAlgorithms',
  describeRoute({
    operationId: 'ListAlgorithms',
    description: 'Lists the machine learning algorithms that have been created.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAlgorithmsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListAlgorithms'",
    }),
  ),
  validator('json', ListAlgorithmsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
