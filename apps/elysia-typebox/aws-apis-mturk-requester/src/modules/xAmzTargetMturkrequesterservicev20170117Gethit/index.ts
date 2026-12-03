import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ComparatorSchema,
  CountryParametersSchema,
  CurrencyAmountSchema,
  EntityIdSchema,
  GetHITRequestSchema,
  GetHITResponseSchema,
  HITSchema,
  HITAccessActionsSchema,
  HITReviewStatusSchema,
  HITStatusSchema,
  IntegerSchema,
  IntegerListSchema,
  LocaleSchema,
  LocaleListSchema,
  LongSchema,
  QualificationRequirementSchema,
  QualificationRequirementListSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117GethitModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Gethit = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Comparator: ComparatorSchema,
    CountryParameters: CountryParametersSchema,
    CurrencyAmount: CurrencyAmountSchema,
    EntityId: EntityIdSchema,
    GetHITRequest: GetHITRequestSchema,
    GetHITResponse: GetHITResponseSchema,
    HIT: HITSchema,
    HITAccessActions: HITAccessActionsSchema,
    HITReviewStatus: HITReviewStatusSchema,
    HITStatus: HITStatusSchema,
    Integer: IntegerSchema,
    IntegerList: IntegerListSchema,
    Locale: LocaleSchema,
    LocaleList: LocaleListSchema,
    Long: LongSchema,
    QualificationRequirement: QualificationRequirementSchema,
    QualificationRequirementList: QualificationRequirementListSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMturkrequesterservicev20170117GethitModel.GetHITHeaders,
    body: 'GetHITRequest',
    response: { 200: 'GetHITResponse', 480: 'ServiceFault', 481: 'RequestError' },
    detail: {
      tags: [],
      description:
        ' The <code>GetHIT</code> operation retrieves the details of the specified HIT. ',
      operationId: 'GetHIT',
    },
  })
