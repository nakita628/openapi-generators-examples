import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetPolicy'",
    }),
  ),
  validator('json', GetPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
