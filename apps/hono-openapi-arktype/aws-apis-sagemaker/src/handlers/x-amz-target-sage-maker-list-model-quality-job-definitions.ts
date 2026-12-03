import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListModelQualityJobDefinitionsResponseSchema,
  ListModelQualityJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelQualityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
  describeRoute({
    operationId: 'ListModelQualityJobDefinitions',
    description: 'Gets a list of model quality monitoring job definitions in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListModelQualityJobDefinitionsResponseSchema) },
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
      'x-amz-target': "'SageMaker.ListModelQualityJobDefinitions'",
    }),
  ),
  validator('json', ListModelQualityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
