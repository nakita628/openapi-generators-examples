import { Elysia } from 'elysia'
import {
  HumanTaskUiArnSchema,
  HumanTaskUiNameSchema,
  HumanTaskUiSummariesSchema,
  HumanTaskUiSummarySchema,
  ListHumanTaskUisRequestSchema,
  ListHumanTaskUisResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListhumantaskuisModel } from './model'

export const xAmzTargetSagemakerListhumantaskuis = new Elysia()
  .model({
    HumanTaskUiArn: HumanTaskUiArnSchema,
    HumanTaskUiName: HumanTaskUiNameSchema,
    HumanTaskUiSummaries: HumanTaskUiSummariesSchema,
    HumanTaskUiSummary: HumanTaskUiSummarySchema,
    ListHumanTaskUisRequest: ListHumanTaskUisRequestSchema,
    ListHumanTaskUisResponse: ListHumanTaskUisResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListHumanTaskUis', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListhumantaskuisModel.ListHumanTaskUisQuery,
    headers: XAmzTargetSagemakerListhumantaskuisModel.ListHumanTaskUisHeaders,
    body: 'ListHumanTaskUisRequest',
    response: { 200: 'ListHumanTaskUisResponse' },
    detail: {
      tags: [],
      description: 'Returns information about the human task user interfaces in your account.',
      operationId: 'ListHumanTaskUis',
    },
  })
