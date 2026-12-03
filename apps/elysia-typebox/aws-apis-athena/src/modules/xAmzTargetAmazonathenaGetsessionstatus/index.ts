import { Elysia } from 'elysia'
import {
  DateSchema,
  DescriptionStringSchema,
  GetSessionStatusRequestSchema,
  GetSessionStatusResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  SessionStateSchema,
  SessionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetsessionstatusModel } from './model'

export const xAmzTargetAmazonathenaGetsessionstatus = new Elysia()
  .model({
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    GetSessionStatusRequest: GetSessionStatusRequestSchema,
    GetSessionStatusResponse: GetSessionStatusResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    SessionState: SessionStateSchema,
    SessionStatus: SessionStatusSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetSessionStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetsessionstatusModel.GetSessionStatusHeaders,
    body: 'GetSessionStatusRequest',
    response: {
      200: 'GetSessionStatusResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets the current status of a session.',
      operationId: 'GetSessionStatus',
    },
  })
