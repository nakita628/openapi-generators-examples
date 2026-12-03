import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  BooleanSchema,
  DetailedInfoSchema,
  EvaluationResultSchema,
  EvaluationResultsSchema,
  InternalErrorExceptionSchema,
  IssueInfoMapSchema,
  ListComplianceStatusRequestSchema,
  ListComplianceStatusResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  PolicyComplianceStatusSchema,
  PolicyComplianceStatusListSchema,
  PolicyComplianceStatusTypeSchema,
  PolicyIdSchema,
  ResourceCountSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListcompliancestatusModel } from './model'

export const xAmzTargetAwsfms20180101Listcompliancestatus = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    Boolean: BooleanSchema,
    DetailedInfo: DetailedInfoSchema,
    EvaluationResult: EvaluationResultSchema,
    EvaluationResults: EvaluationResultsSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    IssueInfoMap: IssueInfoMapSchema,
    ListComplianceStatusRequest: ListComplianceStatusRequestSchema,
    ListComplianceStatusResponse: ListComplianceStatusResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    PolicyComplianceStatus: PolicyComplianceStatusSchema,
    PolicyComplianceStatusList: PolicyComplianceStatusListSchema,
    PolicyComplianceStatusType: PolicyComplianceStatusTypeSchema,
    PolicyId: PolicyIdSchema,
    ResourceCount: ResourceCountSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsfms20180101ListcompliancestatusModel.ListComplianceStatusQuery,
    headers: XAmzTargetAwsfms20180101ListcompliancestatusModel.ListComplianceStatusHeaders,
    body: 'ListComplianceStatusRequest',
    response: {
      200: 'ListComplianceStatusResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns an array of <code>PolicyComplianceStatus</code> objects. Use <code>PolicyComplianceStatus</code> to get a summary of which member accounts are protected by the specified policy. ',
      operationId: 'ListComplianceStatus',
    },
  })
