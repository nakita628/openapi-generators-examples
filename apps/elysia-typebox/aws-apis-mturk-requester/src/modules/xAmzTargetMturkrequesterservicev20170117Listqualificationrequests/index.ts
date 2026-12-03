import { Elysia } from 'elysia'
import {
  CustomerIdSchema,
  EntityIdSchema,
  IntegerSchema,
  ListQualificationRequestsRequestSchema,
  ListQualificationRequestsResponseSchema,
  PaginationTokenSchema,
  QualificationRequestSchema,
  QualificationRequestListSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListqualificationrequestsModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listqualificationrequests = new Elysia()
  .model({
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    Integer: IntegerSchema,
    ListQualificationRequestsRequest: ListQualificationRequestsRequestSchema,
    ListQualificationRequestsResponse: ListQualificationRequestsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    QualificationRequest: QualificationRequestSchema,
    QualificationRequestList: QualificationRequestListSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListqualificationrequestsModel.ListQualificationRequestsQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListqualificationrequestsModel.ListQualificationRequestsHeaders,
      body: 'ListQualificationRequestsRequest',
      response: {
        200: 'ListQualificationRequestsResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          ' The <code>ListQualificationRequests</code> operation retrieves requests for Qualifications of a particular Qualification type. The owner of the Qualification type calls this operation to poll for pending requests, and accepts them using the AcceptQualification operation. ',
        operationId: 'ListQualificationRequests',
      },
    },
  )
