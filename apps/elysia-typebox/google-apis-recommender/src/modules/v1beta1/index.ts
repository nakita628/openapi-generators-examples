import { Elysia } from 'elysia'
import {
  GoogleCloudRecommenderV1beta1CostProjectionSchema,
  GoogleCloudRecommenderV1beta1ImpactSchema,
  GoogleCloudRecommenderV1beta1InsightSchema,
  GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema,
  GoogleCloudRecommenderV1beta1InsightStateInfoSchema,
  GoogleCloudRecommenderV1beta1ListInsightsResponseSchema,
  GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema,
  GoogleCloudRecommenderV1beta1OperationSchema,
  GoogleCloudRecommenderV1beta1OperationGroupSchema,
  GoogleCloudRecommenderV1beta1RecommendationSchema,
  GoogleCloudRecommenderV1beta1RecommendationContentSchema,
  GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema,
  GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema,
  GoogleCloudRecommenderV1beta1RecommenderConfigSchema,
  GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema,
  GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema,
  GoogleCloudRecommenderV1beta1SecurityProjectionSchema,
  GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema,
  GoogleCloudRecommenderV1beta1ValueMatcherSchema,
  GoogleTypeMoneySchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudRecommenderV1beta1CostProjection: GoogleCloudRecommenderV1beta1CostProjectionSchema,
    GoogleCloudRecommenderV1beta1Impact: GoogleCloudRecommenderV1beta1ImpactSchema,
    GoogleCloudRecommenderV1beta1Insight: GoogleCloudRecommenderV1beta1InsightSchema,
    GoogleCloudRecommenderV1beta1InsightRecommendationReference:
      GoogleCloudRecommenderV1beta1InsightRecommendationReferenceSchema,
    GoogleCloudRecommenderV1beta1InsightStateInfo:
      GoogleCloudRecommenderV1beta1InsightStateInfoSchema,
    GoogleCloudRecommenderV1beta1ListInsightsResponse:
      GoogleCloudRecommenderV1beta1ListInsightsResponseSchema,
    GoogleCloudRecommenderV1beta1ListRecommendationsResponse:
      GoogleCloudRecommenderV1beta1ListRecommendationsResponseSchema,
    GoogleCloudRecommenderV1beta1Operation: GoogleCloudRecommenderV1beta1OperationSchema,
    GoogleCloudRecommenderV1beta1OperationGroup: GoogleCloudRecommenderV1beta1OperationGroupSchema,
    GoogleCloudRecommenderV1beta1Recommendation: GoogleCloudRecommenderV1beta1RecommendationSchema,
    GoogleCloudRecommenderV1beta1RecommendationContent:
      GoogleCloudRecommenderV1beta1RecommendationContentSchema,
    GoogleCloudRecommenderV1beta1RecommendationInsightReference:
      GoogleCloudRecommenderV1beta1RecommendationInsightReferenceSchema,
    GoogleCloudRecommenderV1beta1RecommendationStateInfo:
      GoogleCloudRecommenderV1beta1RecommendationStateInfoSchema,
    GoogleCloudRecommenderV1beta1RecommenderConfig:
      GoogleCloudRecommenderV1beta1RecommenderConfigSchema,
    GoogleCloudRecommenderV1beta1RecommenderGenerationConfig:
      GoogleCloudRecommenderV1beta1RecommenderGenerationConfigSchema,
    GoogleCloudRecommenderV1beta1ReliabilityProjection:
      GoogleCloudRecommenderV1beta1ReliabilityProjectionSchema,
    GoogleCloudRecommenderV1beta1SecurityProjection:
      GoogleCloudRecommenderV1beta1SecurityProjectionSchema,
    GoogleCloudRecommenderV1beta1SustainabilityProjection:
      GoogleCloudRecommenderV1beta1SustainabilityProjectionSchema,
    GoogleCloudRecommenderV1beta1ValueMatcher: GoogleCloudRecommenderV1beta1ValueMatcherSchema,
    GoogleTypeMoney: GoogleTypeMoneySchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommenderProjectsLocationsRecommendersRecommendationsGetParams,
    query: V1beta1Model.recommenderProjectsLocationsRecommendersRecommendationsGetQuery,
    response: { 200: 'GoogleCloudRecommenderV1beta1Recommendation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the requested recommendation. Requires the recommender.*.get IAM permission for the specified recommender.',
      operationId: 'recommender.projects.locations.recommenders.recommendations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommenderProjectsLocationsRecommendersUpdateConfigParams,
    query: V1beta1Model.recommenderProjectsLocationsRecommendersUpdateConfigQuery,
    body: 'GoogleCloudRecommenderV1beta1RecommenderConfig',
    response: { 200: 'GoogleCloudRecommenderV1beta1RecommenderConfig' },
    detail: {
      tags: ['projects'],
      description: 'Updates a Recommender Config. This will create a new revision of the config.',
      operationId: 'recommender.projects.locations.recommenders.updateConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/insights', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommenderProjectsLocationsInsightTypesInsightsListParams,
    query: V1beta1Model.recommenderProjectsLocationsInsightTypesInsightsListQuery,
    response: { 200: 'GoogleCloudRecommenderV1beta1ListInsightsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists insights for the specified Cloud Resource. Requires the recommender.*.list IAM permission for the specified insight type.',
      operationId: 'recommender.projects.locations.insightTypes.insights.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommenderProjectsLocationsRecommendersRecommendationsListParams,
    query: V1beta1Model.recommenderProjectsLocationsRecommendersRecommendationsListQuery,
    response: { 200: 'GoogleCloudRecommenderV1beta1ListRecommendationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists recommendations for the specified Cloud Resource. Requires the recommender.*.list IAM permission for the specified recommender.',
      operationId: 'recommender.projects.locations.recommenders.recommendations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
