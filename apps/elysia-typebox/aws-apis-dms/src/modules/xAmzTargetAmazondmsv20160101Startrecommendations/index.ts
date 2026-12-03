import { Elysia, t } from 'elysia'
import {
  AccessDeniedFaultSchema,
  InvalidResourceStateFaultSchema,
  RecommendationSettingsSchema,
  ResourceNotFoundFaultSchema,
  StartRecommendationsRequestSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101StartrecommendationsModel } from './model'

export const xAmzTargetAmazondmsv20160101Startrecommendations = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    RecommendationSettings: RecommendationSettingsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    StartRecommendationsRequest: StartRecommendationsRequestSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101StartrecommendationsModel.StartRecommendationsHeaders,
    body: 'StartRecommendationsRequest',
    response: {
      200: t.Void(),
      480: 'InvalidResourceStateFault',
      481: 'AccessDeniedFault',
      482: 'ResourceNotFoundFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts the analysis of your source database to provide recommendations of target engines.</p> <p>You can create recommendations for multiple source databases using <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_BatchStartRecommendations.html">BatchStartRecommendations</a>.</p>',
      operationId: 'StartRecommendations',
    },
  })
