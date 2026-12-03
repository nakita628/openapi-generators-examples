import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  BatchStartRecommendationsErrorEntrySchema,
  BatchStartRecommendationsErrorEntryListSchema,
  BatchStartRecommendationsRequestSchema,
  BatchStartRecommendationsResponseSchema,
  InvalidResourceStateFaultSchema,
  RecommendationSettingsSchema,
  ResourceNotFoundFaultSchema,
  StartRecommendationsRequestEntrySchema,
  StartRecommendationsRequestEntryListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101BatchstartrecommendationsModel } from './model'

export const xAmzTargetAmazondmsv20160101Batchstartrecommendations = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    BatchStartRecommendationsErrorEntry: BatchStartRecommendationsErrorEntrySchema,
    BatchStartRecommendationsErrorEntryList: BatchStartRecommendationsErrorEntryListSchema,
    BatchStartRecommendationsRequest: BatchStartRecommendationsRequestSchema,
    BatchStartRecommendationsResponse: BatchStartRecommendationsResponseSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    RecommendationSettings: RecommendationSettingsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    StartRecommendationsRequestEntry: StartRecommendationsRequestEntrySchema,
    StartRecommendationsRequestEntryList: StartRecommendationsRequestEntryListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101BatchstartrecommendationsModel.BatchStartRecommendationsHeaders,
    body: 'BatchStartRecommendationsRequest',
    response: {
      200: 'BatchStartRecommendationsResponse',
      480: 'InvalidResourceStateFault',
      481: 'AccessDeniedFault',
      482: 'ResourceNotFoundFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts the analysis of up to 20 source databases to recommend target engines for each source database. This is a batch version of <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartRecommendations.html">StartRecommendations</a>.</p> <p>The result of analysis of each source database is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p>',
      operationId: 'BatchStartRecommendations',
    },
  })
