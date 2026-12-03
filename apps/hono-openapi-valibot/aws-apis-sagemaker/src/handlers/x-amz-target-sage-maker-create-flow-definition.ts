import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateFlowDefinitionResponseSchema,
  CreateFlowDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateFlowDefinition',
  describeRoute({
    operationId: 'CreateFlowDefinition',
    description: 'Creates a flow definition.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFlowDefinitionResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.CreateFlowDefinition'),
    }),
  ),
  validator('json', CreateFlowDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
