import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListExperimentsResponseSchema, ListExperimentsRequestSchema } from '../components'

export const xAmzTargetSageMakerListExperimentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListExperiments',
  describeRoute({
    operationId: 'ListExperiments',
    description:
      'Lists all the experiments in your account. The list can be filtered to show only experiments that were created in a specific time range. The list can be sorted by experiment name or creation time.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListExperimentsResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ListExperiments'),
    }),
  ),
  validator('json', ListExperimentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
