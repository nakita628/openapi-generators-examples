import { Elysia } from 'elysia'
import {
  AttackSummariesSchema,
  AttackSummarySchema,
  AttackTimestampSchema,
  AttackVectorDescriptionSchema,
  AttackVectorDescriptionListSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  ListAttacksRequestSchema,
  ListAttacksResponseSchema,
  MaxResultsSchema,
  ResourceArnSchema,
  ResourceArnFilterListSchema,
  StringSchema,
  TimeRangeSchema,
  TimestampSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616ListattacksModel } from './model'

export const xAmzTargetAwsshield20160616Listattacks = new Elysia()
  .model({
    AttackSummaries: AttackSummariesSchema,
    AttackSummary: AttackSummarySchema,
    AttackTimestamp: AttackTimestampSchema,
    AttackVectorDescription: AttackVectorDescriptionSchema,
    AttackVectorDescriptionList: AttackVectorDescriptionListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListAttacksRequest: ListAttacksRequestSchema,
    ListAttacksResponse: ListAttacksResponseSchema,
    MaxResults: MaxResultsSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnFilterList: ResourceArnFilterListSchema,
    String: StringSchema,
    TimeRange: TimeRangeSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.ListAttacks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsshield20160616ListattacksModel.ListAttacksQuery,
    headers: XAmzTargetAwsshield20160616ListattacksModel.ListAttacksHeaders,
    body: 'ListAttacksRequest',
    response: {
      200: 'ListAttacksResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'InvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Returns all ongoing DDoS attacks or all DDoS attacks during a specified time period.',
      operationId: 'ListAttacks',
    },
  })
