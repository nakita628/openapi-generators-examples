import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListAlgorithms'),
    }),
  ),
  validator('json', ListAlgorithmsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
