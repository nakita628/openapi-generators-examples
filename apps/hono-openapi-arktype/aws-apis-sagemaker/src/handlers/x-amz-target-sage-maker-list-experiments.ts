import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListExperiments'",
    }),
  ),
  validator('json', ListExperimentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
