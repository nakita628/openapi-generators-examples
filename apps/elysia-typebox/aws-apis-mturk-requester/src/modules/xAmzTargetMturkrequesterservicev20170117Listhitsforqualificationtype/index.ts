import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ComparatorSchema,
  CountryParametersSchema,
  CurrencyAmountSchema,
  EntityIdSchema,
  HITSchema,
  HITAccessActionsSchema,
  HITListSchema,
  HITReviewStatusSchema,
  HITStatusSchema,
  IntegerSchema,
  IntegerListSchema,
  ListHITsForQualificationTypeRequestSchema,
  ListHITsForQualificationTypeResponseSchema,
  LocaleSchema,
  LocaleListSchema,
  LongSchema,
  PaginationTokenSchema,
  QualificationRequirementSchema,
  QualificationRequirementListSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListhitsforqualificationtypeModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listhitsforqualificationtype = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Comparator: ComparatorSchema,
    CountryParameters: CountryParametersSchema,
    CurrencyAmount: CurrencyAmountSchema,
    EntityId: EntityIdSchema,
    HIT: HITSchema,
    HITAccessActions: HITAccessActionsSchema,
    HITList: HITListSchema,
    HITReviewStatus: HITReviewStatusSchema,
    HITStatus: HITStatusSchema,
    Integer: IntegerSchema,
    IntegerList: IntegerListSchema,
    ListHITsForQualificationTypeRequest: ListHITsForQualificationTypeRequestSchema,
    ListHITsForQualificationTypeResponse: ListHITsForQualificationTypeResponseSchema,
    Locale: LocaleSchema,
    LocaleList: LocaleListSchema,
    Long: LongSchema,
    PaginationToken: PaginationTokenSchema,
    QualificationRequirement: QualificationRequirementSchema,
    QualificationRequirementList: QualificationRequirementListSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListhitsforqualificationtypeModel.ListHITsForQualificationTypeQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListhitsforqualificationtypeModel.ListHITsForQualificationTypeHeaders,
      body: 'ListHITsForQualificationTypeRequest',
      response: {
        200: 'ListHITsForQualificationTypeResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          ' The <code>ListHITsForQualificationType</code> operation returns the HITs that use the given Qualification type for a Qualification requirement. The operation returns HITs of any status, except for HITs that have been deleted with the <code>DeleteHIT</code> operation or that have been auto-deleted. ',
        operationId: 'ListHITsForQualificationType',
      },
    },
  )
