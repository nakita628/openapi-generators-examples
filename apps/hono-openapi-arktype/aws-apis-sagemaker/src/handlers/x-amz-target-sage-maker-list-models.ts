import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListModelsOutputSchema, ListModelsInputSchema } from '../components'

export const xAmzTargetSageMakerListModelsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModels',
  describeRoute({
    operationId: 'ListModels',
    description: 'Lists models created with the <code>CreateModel</code> API.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListModelsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListModels'",
    }),
  ),
  validator('json', ListModelsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
