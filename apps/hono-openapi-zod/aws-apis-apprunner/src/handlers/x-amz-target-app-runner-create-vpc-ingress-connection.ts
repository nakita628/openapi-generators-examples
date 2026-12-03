import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidStateExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateVpcIngressConnectionResponseSchema,
  CreateVpcIngressConnectionRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerCreateVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
  describeRoute({
    operationId: 'CreateVpcIngressConnection',
    description:
      'Create an App Runner VPC Ingress Connection resource. App Runner requires this resource when you want to associate your App Runner service with an Amazon VPC endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateVpcIngressConnectionResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InvalidStateException',
        content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '483': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('AppRunner.CreateVpcIngressConnection'),
    }),
  ),
  validator('json', CreateVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
