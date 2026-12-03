import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceNotFoundSchema, DeleteDataQualityJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
  describeRoute({
    operationId: 'DeleteDataQualityJobDefinition',
    description: 'Deletes a data quality monitoring job definition.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('SageMaker.DeleteDataQualityJobDefinition'),
    }),
  ),
  validator('json', DeleteDataQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
