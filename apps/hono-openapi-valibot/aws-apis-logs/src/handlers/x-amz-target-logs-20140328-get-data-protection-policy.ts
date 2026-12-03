import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationAbortedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  GetDataProtectionPolicyResponseSchema,
  GetDataProtectionPolicyRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328GetDataProtectionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
  describeRoute({
    operationId: 'GetDataProtectionPolicy',
    description: 'Returns information about a log group data protection policy.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetDataProtectionPolicyResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OperationAbortedException',
        content: { 'application/json': { schema: resolver(OperationAbortedExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': v.literal('Logs_20140328.GetDataProtectionPolicy'),
    }),
  ),
  validator('json', GetDataProtectionPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
