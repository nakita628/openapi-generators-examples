import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListModelExplainabilityJobDefinitionsResponseSchema,
  ListModelExplainabilityJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelExplainabilityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
  describeRoute({
    operationId: 'ListModelExplainabilityJobDefinitions',
    description: 'Lists model explainability job definitions that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListModelExplainabilityJobDefinitionsResponseSchema),
          },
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
      'x-amz-target': z.literal('SageMaker.ListModelExplainabilityJobDefinitions'),
    }),
  ),
  validator('json', ListModelExplainabilityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
