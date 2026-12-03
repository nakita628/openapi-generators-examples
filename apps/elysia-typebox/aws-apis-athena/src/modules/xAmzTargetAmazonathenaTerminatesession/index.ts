import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  SessionStateSchema,
  TerminateSessionRequestSchema,
  TerminateSessionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaTerminatesessionModel } from './model'

export const xAmzTargetAmazonathenaTerminatesession = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    SessionState: SessionStateSchema,
    TerminateSessionRequest: TerminateSessionRequestSchema,
    TerminateSessionResponse: TerminateSessionResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.TerminateSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaTerminatesessionModel.TerminateSessionHeaders,
    body: 'TerminateSessionRequest',
    response: {
      200: 'TerminateSessionResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Terminates an active session. A <code>TerminateSession</code> call on a session that is already inactive (for example, in a <code>FAILED</code>, <code>TERMINATED</code> or <code>TERMINATING</code> state) succeeds but has no effect. Calculations running in the session when <code>TerminateSession</code> is called are forcefully stopped, but may display as <code>FAILED</code> instead of <code>STOPPED</code>.',
      operationId: 'TerminateSession',
    },
  })
