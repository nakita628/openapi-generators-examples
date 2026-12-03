import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EntityIdSchema,
  GetQualificationTypeRequestSchema,
  GetQualificationTypeResponseSchema,
  IntegerSchema,
  LongSchema,
  QualificationTypeSchema,
  QualificationTypeStatusSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117GetqualificationtypeModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Getqualificationtype = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EntityId: EntityIdSchema,
    GetQualificationTypeRequest: GetQualificationTypeRequestSchema,
    GetQualificationTypeResponse: GetQualificationTypeResponseSchema,
    Integer: IntegerSchema,
    Long: LongSchema,
    QualificationType: QualificationTypeSchema,
    QualificationTypeStatus: QualificationTypeStatusSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117GetqualificationtypeModel.GetQualificationTypeHeaders,
      body: 'GetQualificationTypeRequest',
      response: { 200: 'GetQualificationTypeResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>GetQualificationType</code>operation retrieves information about a Qualification type using its ID. ',
        operationId: 'GetQualificationType',
      },
    },
  )
