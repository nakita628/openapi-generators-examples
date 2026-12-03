import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CreateQualificationTypeRequestSchema,
  CreateQualificationTypeResponseSchema,
  EntityIdSchema,
  IntegerSchema,
  LongSchema,
  QualificationTypeSchema,
  QualificationTypeStatusSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117CreatequalificationtypeModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Createqualificationtype = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CreateQualificationTypeRequest: CreateQualificationTypeRequestSchema,
    CreateQualificationTypeResponse: CreateQualificationTypeResponseSchema,
    EntityId: EntityIdSchema,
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
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117CreatequalificationtypeModel.CreateQualificationTypeHeaders,
      body: 'CreateQualificationTypeRequest',
      response: {
        200: 'CreateQualificationTypeResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          ' The <code>CreateQualificationType</code> operation creates a new Qualification type, which is represented by a <code>QualificationType</code> data structure. ',
        operationId: 'CreateQualificationType',
      },
    },
  )
