import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateFlowDefinition'",
    }),
  ),
  validator('json', CreateFlowDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
