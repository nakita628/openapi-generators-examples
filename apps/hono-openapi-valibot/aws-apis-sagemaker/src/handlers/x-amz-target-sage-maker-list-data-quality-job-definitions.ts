import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListDataQualityJobDefinitions'),
    }),
  ),
  validator('json', ListDataQualityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
