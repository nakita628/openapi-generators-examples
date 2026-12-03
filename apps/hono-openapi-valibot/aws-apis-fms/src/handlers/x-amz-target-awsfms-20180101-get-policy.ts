import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetPolicyResponseSchema,
  GetPolicyRequestSchema,
  InvalidTypeExceptionSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetPolicy',
  describeRoute({
    operationId: 'GetPolicy',
    description: 'Returns information about the specified Firewall Manager policy.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetPolicyResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '483': {
        description: 'InvalidTypeException',
        content: { 'application/json': { schema: resolver(InvalidTypeExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSFMS_20180101.GetPolicy'),
    }),
  ),
  validator('json', GetPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
