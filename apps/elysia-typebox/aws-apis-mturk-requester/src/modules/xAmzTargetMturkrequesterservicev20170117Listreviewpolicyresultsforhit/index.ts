import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EntityIdSchema,
  ListReviewPolicyResultsForHITRequestSchema,
  ListReviewPolicyResultsForHITResponseSchema,
  PaginationTokenSchema,
  ParameterMapEntrySchema,
  ParameterMapEntryListSchema,
  PolicyParameterSchema,
  PolicyParameterListSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ReviewActionDetailSchema,
  ReviewActionDetailListSchema,
  ReviewActionStatusSchema,
  ReviewPolicySchema,
  ReviewPolicyLevelSchema,
  ReviewPolicyLevelListSchema,
  ReviewReportSchema,
  ReviewResultDetailSchema,
  ReviewResultDetailListSchema,
  ServiceFaultSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListreviewpolicyresultsforhitModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listreviewpolicyresultsforhit = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EntityId: EntityIdSchema,
    ListReviewPolicyResultsForHITRequest: ListReviewPolicyResultsForHITRequestSchema,
    ListReviewPolicyResultsForHITResponse: ListReviewPolicyResultsForHITResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ParameterMapEntry: ParameterMapEntrySchema,
    ParameterMapEntryList: ParameterMapEntryListSchema,
    PolicyParameter: PolicyParameterSchema,
    PolicyParameterList: PolicyParameterListSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ReviewActionDetail: ReviewActionDetailSchema,
    ReviewActionDetailList: ReviewActionDetailListSchema,
    ReviewActionStatus: ReviewActionStatusSchema,
    ReviewPolicy: ReviewPolicySchema,
    ReviewPolicyLevel: ReviewPolicyLevelSchema,
    ReviewPolicyLevelList: ReviewPolicyLevelListSchema,
    ReviewReport: ReviewReportSchema,
    ReviewResultDetail: ReviewResultDetailSchema,
    ReviewResultDetailList: ReviewResultDetailListSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListreviewpolicyresultsforhitModel.ListReviewPolicyResultsForHITQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListreviewpolicyresultsforhitModel.ListReviewPolicyResultsForHITHeaders,
      body: 'ListReviewPolicyResultsForHITRequest',
      response: {
        200: 'ListReviewPolicyResultsForHITResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          ' The <code>ListReviewPolicyResultsForHIT</code> operation retrieves the computed results and the actions taken in the course of executing your Review Policies for a given HIT. For information about how to specify Review Policies when you call CreateHIT, see Review Policies. The ListReviewPolicyResultsForHIT operation can return results for both Assignment-level and HIT-level review results. ',
        operationId: 'ListReviewPolicyResultsForHIT',
      },
    },
  )
