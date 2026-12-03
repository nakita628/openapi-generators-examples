import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListExperiments'),
    }),
  ),
  validator('json', ListExperimentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
