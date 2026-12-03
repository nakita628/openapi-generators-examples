import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetCalculationExecutionCodeResponseSchema,
  GetCalculationExecutionCodeRequestSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetCalculationExecutionCodeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
  describeRoute({
    operationId: 'GetCalculationExecutionCode',
    description: 'Retrieves the unencrypted code that was executed for the calculation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetCalculationExecutionCodeResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonAthena.GetCalculationExecutionCode'),
    }),
  ),
  validator('json', GetCalculationExecutionCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
