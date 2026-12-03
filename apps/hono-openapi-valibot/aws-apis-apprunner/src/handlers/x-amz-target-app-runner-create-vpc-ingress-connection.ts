import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AppRunner.CreateVpcIngressConnection'),
    }),
  ),
  validator('json', CreateVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
