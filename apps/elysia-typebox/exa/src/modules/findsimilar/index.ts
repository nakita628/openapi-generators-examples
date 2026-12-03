import { Elysia } from 'elysia'
import {
  ContentsOptionsSchema,
  CostDollarsOutputSchema,
  ErrorResponseSchema,
  FindSimilarRequestSchema,
  FindSimilarResponseSchema,
  FindSimilarResultSchema,
  JsonValueSchema,
  SearchCompanyEntityOutputSchema,
  SearchPersonEntityOutputSchema,
  SearchPublicationEntityOutputSchema,
} from '../../components/schemas'
import { FindsimilarModel } from './model'

export const findsimilar = new Elysia()
  .model({
    ContentsOptions: ContentsOptionsSchema,
    CostDollarsOutput: CostDollarsOutputSchema,
    ErrorResponse: ErrorResponseSchema,
    FindSimilarRequest: FindSimilarRequestSchema,
    FindSimilarResponse: FindSimilarResponseSchema,
    FindSimilarResult: FindSimilarResultSchema,
    JsonValue: JsonValueSchema,
    SearchCompanyEntityOutput: SearchCompanyEntityOutputSchema,
    SearchPersonEntityOutput: SearchPersonEntityOutputSchema,
    SearchPublicationEntityOutput: SearchPublicationEntityOutputSchema,
  })
  .post('/findSimilar', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FindSimilarRequest',
    response: {
      200: 'FindSimilarResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Find similar links',
      description:
        'Find links similar to the provided URL and optionally retrieve their contents. Deprecated: prefer `/search` with a query describing the source.',
      operationId: 'findSimilar',
    },
  })
