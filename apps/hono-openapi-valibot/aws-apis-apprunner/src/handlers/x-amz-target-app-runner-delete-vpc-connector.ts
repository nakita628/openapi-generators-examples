import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteVpcConnectorResponseSchema,
  DeleteVpcConnectorRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerDeleteVpcConnectorHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteVpcConnector',
  describeRoute({
    operationId: 'DeleteVpcConnector',
    description:
      "Delete an App Runner VPC connector resource. You can't delete a connector that's used by one or more App Runner services.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteVpcConnectorResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AppRunner.DeleteVpcConnector'),
    }),
  ),
  validator('json', DeleteVpcConnectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
