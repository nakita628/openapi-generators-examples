import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  SessionIdSchema,
  TerminateSessionRequestSchema,
  TerminateSessionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmTerminatesessionModel } from './model'

export const xAmzTargetAmazonssmTerminatesession = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    SessionId: SessionIdSchema,
    TerminateSessionRequest: TerminateSessionRequestSchema,
    TerminateSessionResponse: TerminateSessionResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.TerminateSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmTerminatesessionModel.TerminateSessionHeaders,
    body: 'TerminateSessionRequest',
    response: { 200: 'TerminateSessionResponse', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        "Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed.",
      operationId: 'TerminateSession',
    },
  })
