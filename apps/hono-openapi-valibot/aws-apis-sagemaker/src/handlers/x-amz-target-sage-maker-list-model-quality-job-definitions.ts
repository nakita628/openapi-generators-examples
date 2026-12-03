import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListModelQualityJobDefinitions'),
    }),
  ),
  validator('json', ListModelQualityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
