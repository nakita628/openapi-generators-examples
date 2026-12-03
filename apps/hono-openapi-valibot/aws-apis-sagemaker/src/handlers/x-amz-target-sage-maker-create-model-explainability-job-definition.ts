import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateModelExplainabilityJobDefinitionResponseSchema,
  CreateModelExplainabilityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
  describeRoute({
    operationId: 'CreateModelExplainabilityJobDefinition',
    description: 'Creates the definition for a model explainability job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(CreateModelExplainabilityJobDefinitionResponseSchema),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.CreateModelExplainabilityJobDefinition'),
    }),
  ),
  validator('json', CreateModelExplainabilityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
