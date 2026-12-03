import { Elysia } from 'elysia'
import {
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  ResumeSessionRequestSchema,
  ResumeSessionResponseSchema,
  SessionIdSchema,
  StreamUrlSchema,
  TokenValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmResumesessionModel } from './model'

export const xAmzTargetAmazonssmResumesession = new Elysia()
  .model({
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    ResumeSessionRequest: ResumeSessionRequestSchema,
    ResumeSessionResponse: ResumeSessionResponseSchema,
    SessionId: SessionIdSchema,
    StreamUrl: StreamUrlSchema,
    TokenValue: TokenValueSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ResumeSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmResumesessionModel.ResumeSessionHeaders,
    body: 'ResumeSessionRequest',
    response: {
      200: 'ResumeSessionResponse',
      480: 'DoesNotExistException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions.</p> <note> <p>This command is primarily for use by client machines to automatically reconnect during intermittent network issues. It isn't intended for any other use.</p> </note>",
      operationId: 'ResumeSession',
    },
  })
