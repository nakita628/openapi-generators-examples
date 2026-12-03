import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListDataQualityJobDefinitionsResponseSchema,
  ListDataQualityJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListDataQualityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
  describeRoute({
    operationId: 'ListDataQualityJobDefinitions',
    description: 'Lists the data quality job definitions in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListDataQualityJobDefinitionsResponseSchema) },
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
      'x-amz-target': "'SageMaker.ListDataQualityJobDefinitions'",
    }),
  ),
  validator('json', ListDataQualityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
