import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListModelExplainabilityJobDefinitions'",
    }),
  ),
  validator('json', ListModelExplainabilityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
