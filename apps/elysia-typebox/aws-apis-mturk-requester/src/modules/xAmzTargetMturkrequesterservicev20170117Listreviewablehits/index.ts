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
  ListReviewableHITsRequestSchema,
  ListReviewableHITsResponseSchema,
  LocaleSchema,
  LocaleListSchema,
  LongSchema,
  PaginationTokenSchema,
  QualificationRequirementSchema,
  QualificationRequirementListSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ReviewableHITStatusSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListreviewablehitsModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listreviewablehits = new Elysia()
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
    ListReviewableHITsRequest: ListReviewableHITsRequestSchema,
    ListReviewableHITsResponse: ListReviewableHITsResponseSchema,
    Locale: LocaleSchema,
    LocaleList: LocaleListSchema,
    Long: LongSchema,
    PaginationToken: PaginationTokenSchema,
    QualificationRequirement: QualificationRequirementSchema,
    QualificationRequirementList: QualificationRequirementListSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ReviewableHITStatus: ReviewableHITStatusSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListreviewablehitsModel.ListReviewableHITsQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListreviewablehitsModel.ListReviewableHITsHeaders,
      body: 'ListReviewableHITsRequest',
      response: { 200: 'ListReviewableHITsResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>ListReviewableHITs</code> operation retrieves the HITs with Status equal to Reviewable or Status equal to Reviewing that belong to the Requester calling the operation. ',
        operationId: 'ListReviewableHITs',
      },
    },
  )
