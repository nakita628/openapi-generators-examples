import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  GetSystemInstanceResponseSchema,
  GetSystemInstanceRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
  describeRoute({
    deprecated: true,
    operationId: 'GetSystemInstance',
    description: 'Gets a system instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSystemInstanceResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetSystemInstance'),
    }),
  ),
  validator('json', GetSystemInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
