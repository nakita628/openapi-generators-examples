import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.CreateAlgorithm'),
    }),
  ),
  validator('json', CreateAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)
