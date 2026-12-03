import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateAlgorithmOutputSchema, CreateAlgorithmInputSchema } from '../components'

export const xAmzTargetSageMakerCreateAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAlgorithm',
  describeRoute({
    operationId: 'CreateAlgorithm',
    description:
      'Create a machine learning algorithm that you can use in SageMaker and list in the Amazon Web Services Marketplace.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAlgorithmOutputSchema) } },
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
      'x-amz-target': "'SageMaker.CreateAlgorithm'",
    }),
  ),
  validator('json', CreateAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)
