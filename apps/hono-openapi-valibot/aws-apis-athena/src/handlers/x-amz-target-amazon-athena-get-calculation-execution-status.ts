import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetCalculationExecutionStatusResponseSchema,
  GetCalculationExecutionStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
  describeRoute({
    operationId: 'GetCalculationExecutionStatus',
    description: 'Gets the status of a current calculation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetCalculationExecutionStatusResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonAthena.GetCalculationExecutionStatus'),
    }),
  ),
  validator('json', GetCalculationExecutionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
