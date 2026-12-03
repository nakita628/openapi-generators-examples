import { Elysia } from 'elysia'
import {
  AcceptQualificationRequestRequestSchema,
  AcceptQualificationRequestResponseSchema,
  IntegerSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117AcceptqualificationrequestModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Acceptqualificationrequest = new Elysia()
  .model({
    AcceptQualificationRequestRequest: AcceptQualificationRequestRequestSchema,
    AcceptQualificationRequestResponse: AcceptQualificationRequestResponseSchema,
    Integer: IntegerSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117AcceptqualificationrequestModel.AcceptQualificationRequestHeaders,
      body: 'AcceptQualificationRequestRequest',
      response: {
        200: 'AcceptQualificationRequestResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          "<p> The <code>AcceptQualificationRequest</code> operation approves a Worker's request for a Qualification. </p> <p> Only the owner of the Qualification type can grant a Qualification request for that type. </p> <p> A successful request for the <code>AcceptQualificationRequest</code> operation returns with no errors and an empty body. </p>",
        operationId: 'AcceptQualificationRequest',
      },
    },
  )
