import { Elysia, t } from 'elysia'
import {
  GenerateRecommendationsResponseSchema,
  RecommendationSchema,
  RecommendationCallToActionSchema,
  RecommendationCreativeSchema,
  RecommendationDescriptionSchema,
  ReportInteractionRequestSchema,
} from '../../components/schemas'
import { RecommendationsModel } from './model'

export const recommendations = new Elysia()
  .model({
    GenerateRecommendationsResponse: GenerateRecommendationsResponseSchema,
    Recommendation: RecommendationSchema,
    RecommendationCallToAction: RecommendationCallToActionSchema,
    RecommendationCreative: RecommendationCreativeSchema,
    RecommendationDescription: RecommendationDescriptionSchema,
    ReportInteractionRequest: ReportInteractionRequestSchema,
  })
  .get('/:cssGroupId/recommendations/generate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecommendationsModel.contentRecommendationsGenerateParams,
    query: RecommendationsModel.contentRecommendationsGenerateQuery,
    response: { 200: 'GenerateRecommendationsResponse' },
    detail: {
      tags: ['recommendations'],
      description: 'Generates recommendations for a merchant.',
      operationId: 'content.recommendations.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/recommendations/reportInteraction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RecommendationsModel.contentRecommendationsReportInteractionParams,
    query: RecommendationsModel.contentRecommendationsReportInteractionQuery,
    body: 'ReportInteractionRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['recommendations'],
      description: 'Reports an interaction on a recommendation for a merchant.',
      operationId: 'content.recommendations.reportInteraction',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
