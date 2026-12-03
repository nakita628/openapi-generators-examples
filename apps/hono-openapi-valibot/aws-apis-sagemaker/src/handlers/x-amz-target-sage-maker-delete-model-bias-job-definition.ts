import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceNotFoundSchema, DeleteModelBiasJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
  describeRoute({
    operationId: 'DeleteModelBiasJobDefinition',
    description: 'Deletes an Amazon SageMaker model bias job definition.',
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
      'x-amz-target': v.literal('SageMaker.DeleteModelBiasJobDefinition'),
    }),
  ),
  validator('json', DeleteModelBiasJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
