import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteFlowDefinitionResponseSchema,
  DeleteFlowDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteFlowDefinition',
  describeRoute({
    operationId: 'DeleteFlowDefinition',
    description: 'Deletes the specified flow definition.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteFlowDefinitionResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteFlowDefinition'",
    }),
  ),
  validator('json', DeleteFlowDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
