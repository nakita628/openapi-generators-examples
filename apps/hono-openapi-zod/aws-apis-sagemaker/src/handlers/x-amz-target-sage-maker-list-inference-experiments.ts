import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListInferenceExperimentsResponseSchema,
  ListInferenceExperimentsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListInferenceExperimentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
  describeRoute({
    operationId: 'ListInferenceExperiments',
    description: 'Returns the list of all inference experiments.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListInferenceExperimentsResponseSchema) },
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
      'x-amz-target': z.literal('SageMaker.ListInferenceExperiments'),
    }),
  ),
  validator('json', ListInferenceExperimentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
