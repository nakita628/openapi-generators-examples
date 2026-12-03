import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListCandidatesForAutoMLJob'),
    }),
  ),
  validator('json', ListCandidatesForAutoMLJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
