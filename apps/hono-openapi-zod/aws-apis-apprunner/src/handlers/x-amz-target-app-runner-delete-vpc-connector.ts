import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AppRunner.DeleteVpcConnector'),
    }),
  ),
  validator('json', DeleteVpcConnectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
