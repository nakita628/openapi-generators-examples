import { Elysia } from 'elysia'
import {
  CalculationExecutionIdSchema,
  CodeBlockSchema,
  GetCalculationExecutionCodeRequestSchema,
  GetCalculationExecutionCodeResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetcalculationexecutioncodeModel } from './model'

export const xAmzTargetAmazonathenaGetcalculationexecutioncode = new Elysia()
  .model({
    CalculationExecutionId: CalculationExecutionIdSchema,
    CodeBlock: CodeBlockSchema,
    GetCalculationExecutionCodeRequest: GetCalculationExecutionCodeRequestSchema,
    GetCalculationExecutionCodeResponse: GetCalculationExecutionCodeResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonathenaGetcalculationexecutioncodeModel.GetCalculationExecutionCodeHeaders,
    body: 'GetCalculationExecutionCodeRequest',
    response: {
      200: 'GetCalculationExecutionCodeResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the unencrypted code that was executed for the calculation.',
      operationId: 'GetCalculationExecutionCode',
    },
  })
