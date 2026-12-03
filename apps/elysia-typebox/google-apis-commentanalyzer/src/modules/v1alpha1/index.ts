import { Elysia } from 'elysia'
import {
  AnalyzeCommentRequestSchema,
  AnalyzeCommentResponseSchema,
  ArticleAndParentCommentSchema,
  AttributeParametersSchema,
  AttributeScoresSchema,
  ContextSchema,
  ScoreSchema,
  SpanScoreSchema,
  SuggestCommentScoreRequestSchema,
  SuggestCommentScoreResponseSchema,
  TextEntrySchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    AnalyzeCommentRequest: AnalyzeCommentRequestSchema,
    AnalyzeCommentResponse: AnalyzeCommentResponseSchema,
    ArticleAndParentComment: ArticleAndParentCommentSchema,
    AttributeParameters: AttributeParametersSchema,
    AttributeScores: AttributeScoresSchema,
    Context: ContextSchema,
    Score: ScoreSchema,
    SpanScore: SpanScoreSchema,
    SuggestCommentScoreRequest: SuggestCommentScoreRequestSchema,
    SuggestCommentScoreResponse: SuggestCommentScoreResponseSchema,
    TextEntry: TextEntrySchema,
  })
  .post('/v1alpha1/comments:analyze', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.commentanalyzerCommentsAnalyzeQuery,
    body: 'AnalyzeCommentRequest',
    response: { 200: 'AnalyzeCommentResponse' },
    detail: {
      tags: ['comments'],
      description: 'Analyzes the provided text and returns scores for requested attributes.',
      operationId: 'commentanalyzer.comments.analyze',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1alpha1/comments:suggestscore', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.commentanalyzerCommentsSuggestscoreQuery,
    body: 'SuggestCommentScoreRequest',
    response: { 200: 'SuggestCommentScoreResponse' },
    detail: {
      tags: ['comments'],
      description: 'Suggest comment scores as training data.',
      operationId: 'commentanalyzer.comments.suggestscore',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
