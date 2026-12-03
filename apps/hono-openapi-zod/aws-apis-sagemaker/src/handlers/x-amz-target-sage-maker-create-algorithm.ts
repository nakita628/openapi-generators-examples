import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.CreateAlgorithm'),
    }),
  ),
  validator('json', CreateAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)
