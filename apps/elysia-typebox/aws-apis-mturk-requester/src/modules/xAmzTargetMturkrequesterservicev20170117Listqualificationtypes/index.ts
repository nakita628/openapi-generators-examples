import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EntityIdSchema,
  IntegerSchema,
  ListQualificationTypesRequestSchema,
  ListQualificationTypesResponseSchema,
  LongSchema,
  PaginationTokenSchema,
  QualificationTypeSchema,
  QualificationTypeListSchema,
  QualificationTypeStatusSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListqualificationtypesModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listqualificationtypes = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EntityId: EntityIdSchema,
    Integer: IntegerSchema,
    ListQualificationTypesRequest: ListQualificationTypesRequestSchema,
    ListQualificationTypesResponse: ListQualificationTypesResponseSchema,
    Long: LongSchema,
    PaginationToken: PaginationTokenSchema,
    QualificationType: QualificationTypeSchema,
    QualificationTypeList: QualificationTypeListSchema,
    QualificationTypeStatus: QualificationTypeStatusSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListqualificationtypesModel.ListQualificationTypesQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListqualificationtypesModel.ListQualificationTypesHeaders,
      body: 'ListQualificationTypesRequest',
      response: { 200: 'ListQualificationTypesResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>ListQualificationTypes</code> operation returns a list of Qualification types, filtered by an optional search term. ',
        operationId: 'ListQualificationTypes',
      },
    },
  )
