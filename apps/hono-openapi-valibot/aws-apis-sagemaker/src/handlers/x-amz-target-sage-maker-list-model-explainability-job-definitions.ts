import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListModelExplainabilityJobDefinitions'),
    }),
  ),
  validator('json', ListModelExplainabilityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
