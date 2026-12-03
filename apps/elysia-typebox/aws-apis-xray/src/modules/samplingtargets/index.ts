import { Elysia } from 'elysia'
import {
  BorrowCountSchema,
  ClientIDSchema,
  DoubleSchema,
  GetSamplingTargetsResultSchema,
  InvalidRequestExceptionSchema,
  NullableIntegerSchema,
  RequestCountSchema,
  RuleNameSchema,
  SampledCountSchema,
  SamplingStatisticsDocumentSchema,
  SamplingTargetDocumentSchema,
  SamplingTargetDocumentListSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
  UnprocessedStatisticsSchema,
  UnprocessedStatisticsListSchema,
} from '../../components/schemas'
import { SamplingtargetsModel } from './model'

export const samplingtargets = new Elysia()
  .model({
    BorrowCount: BorrowCountSchema,
    ClientID: ClientIDSchema,
    Double: DoubleSchema,
    GetSamplingTargetsResult: GetSamplingTargetsResultSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableInteger: NullableIntegerSchema,
    RequestCount: RequestCountSchema,
    RuleName: RuleNameSchema,
    SampledCount: SampledCountSchema,
    SamplingStatisticsDocument: SamplingStatisticsDocumentSchema,
    SamplingTargetDocument: SamplingTargetDocumentSchema,
    SamplingTargetDocumentList: SamplingTargetDocumentListSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
    UnprocessedStatistics: UnprocessedStatisticsSchema,
    UnprocessedStatisticsList: UnprocessedStatisticsListSchema,
  })
  .post('/SamplingTargets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SamplingtargetsModel.GetSamplingTargetsHeaders,
    body: SamplingtargetsModel.GetSamplingTargetsBody,
    response: {
      200: 'GetSamplingTargetsResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Requests a sampling quota for rules that the service is using to sample requests. ',
      operationId: 'GetSamplingTargets',
    },
  })
