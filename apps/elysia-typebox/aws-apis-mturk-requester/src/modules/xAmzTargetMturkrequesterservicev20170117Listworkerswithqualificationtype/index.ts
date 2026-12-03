import { Elysia } from 'elysia'
import {
  CountryParametersSchema,
  CustomerIdSchema,
  EntityIdSchema,
  IntegerSchema,
  ListWorkersWithQualificationTypeRequestSchema,
  ListWorkersWithQualificationTypeResponseSchema,
  LocaleSchema,
  PaginationTokenSchema,
  QualificationSchema,
  QualificationListSchema,
  QualificationStatusSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListworkerswithqualificationtypeModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listworkerswithqualificationtype = new Elysia()
  .model({
    CountryParameters: CountryParametersSchema,
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    Integer: IntegerSchema,
    ListWorkersWithQualificationTypeRequest: ListWorkersWithQualificationTypeRequestSchema,
    ListWorkersWithQualificationTypeResponse: ListWorkersWithQualificationTypeResponseSchema,
    Locale: LocaleSchema,
    PaginationToken: PaginationTokenSchema,
    Qualification: QualificationSchema,
    QualificationList: QualificationListSchema,
    QualificationStatus: QualificationStatusSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListworkerswithqualificationtypeModel.ListWorkersWithQualificationTypeQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListworkerswithqualificationtypeModel.ListWorkersWithQualificationTypeHeaders,
      body: 'ListWorkersWithQualificationTypeRequest',
      response: {
        200: 'ListWorkersWithQualificationTypeResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          ' The <code>ListWorkersWithQualificationType</code> operation returns all of the Workers that have been associated with a given Qualification type. ',
        operationId: 'ListWorkersWithQualificationType',
      },
    },
  )
