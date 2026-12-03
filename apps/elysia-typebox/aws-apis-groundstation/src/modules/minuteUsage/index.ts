import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DependencyExceptionSchema,
  GetMinuteUsageResponseSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { MinuteUsageModel } from './model'

export const minuteUsage = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DependencyException: DependencyExceptionSchema,
    GetMinuteUsageResponse: GetMinuteUsageResponseSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/minute-usage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MinuteUsageModel.GetMinuteUsageHeaders,
    body: MinuteUsageModel.GetMinuteUsageBody,
    response: {
      200: 'GetMinuteUsageResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns the number of minutes used by account.',
      operationId: 'GetMinuteUsage',
    },
  })
