import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListCandidatesForAutoMLJobResponseSchema,
  ListCandidatesForAutoMLJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListCandidatesForAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
  describeRoute({
    operationId: 'ListCandidatesForAutoMLJob',
    description: 'List the candidates created for the job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListCandidatesForAutoMLJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.ListCandidatesForAutoMLJob'",
    }),
  ),
  validator('json', ListCandidatesForAutoMLJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
