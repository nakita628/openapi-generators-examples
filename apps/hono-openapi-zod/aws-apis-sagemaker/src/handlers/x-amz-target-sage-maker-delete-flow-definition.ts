import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteFlowDefinition'),
    }),
  ),
  validator('json', DeleteFlowDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
