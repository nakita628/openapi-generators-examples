import { Elysia } from 'elysia'
import {
  ContentsRequestSchema,
  ContentsResponseSchema,
  CostDollarsOutputSchema,
  ErrorResponseSchema,
  JsonValueSchema,
  SearchCompanyEntityOutputSchema,
  SearchPersonEntityOutputSchema,
  SearchPublicationEntityOutputSchema,
  SearchResultOutputSchema,
  X402PaymentChallengeSchema,
} from '../../components/schemas'
import { ContentsModel } from './model'

export const contents = new Elysia()
  .model({
    ContentsRequest: ContentsRequestSchema,
    ContentsResponse: ContentsResponseSchema,
    CostDollarsOutput: CostDollarsOutputSchema,
    ErrorResponse: ErrorResponseSchema,
    JsonValue: JsonValueSchema,
    SearchCompanyEntityOutput: SearchCompanyEntityOutputSchema,
    SearchPersonEntityOutput: SearchPersonEntityOutputSchema,
    SearchPublicationEntityOutput: SearchPublicationEntityOutputSchema,
    SearchResultOutput: SearchResultOutputSchema,
    X402PaymentChallenge: X402PaymentChallengeSchema,
  })
  .post('/contents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentsRequest',
    response: {
      200: 'ContentsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: ContentsModel.getContentsResponse402,
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: { tags: [], summary: 'Contents', operationId: 'getContents' },
  })
