import { Elysia } from 'elysia'
import {
  RejectQualificationRequestRequestSchema,
  RejectQualificationRequestResponseSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117RejectqualificationrequestModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Rejectqualificationrequest = new Elysia()
  .model({
    RejectQualificationRequestRequest: RejectQualificationRequestRequestSchema,
    RejectQualificationRequestResponse: RejectQualificationRequestResponseSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117RejectqualificationrequestModel.RejectQualificationRequestHeaders,
      body: 'RejectQualificationRequestRequest',
      response: {
        200: 'RejectQualificationRequestResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          "<p> The <code>RejectQualificationRequest</code> operation rejects a user's request for a Qualification. </p> <p> You can provide a text message explaining why the request was rejected. The Worker who made the request can see this message.</p>",
        operationId: 'RejectQualificationRequest',
      },
    },
  )
