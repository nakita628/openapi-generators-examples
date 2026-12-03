import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonAthena.GetCalculationExecutionCode'",
    }),
  ),
  validator('json', GetCalculationExecutionCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
