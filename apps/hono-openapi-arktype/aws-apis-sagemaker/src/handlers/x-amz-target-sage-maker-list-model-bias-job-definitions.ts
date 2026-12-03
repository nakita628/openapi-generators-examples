import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListModelBiasJobDefinitionsResponseSchema,
  ListModelBiasJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelBiasJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
  describeRoute({
    operationId: 'ListModelBiasJobDefinitions',
    description: 'Lists model bias jobs definitions that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListModelBiasJobDefinitionsResponseSchema) },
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
      'x-amz-target': "'SageMaker.ListModelBiasJobDefinitions'",
    }),
  ),
  validator('json', ListModelBiasJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
