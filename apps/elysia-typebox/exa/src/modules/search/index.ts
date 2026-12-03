import { Elysia } from 'elysia'
import {
  ContentsOptionsSchema,
  CostDollarsOutputSchema,
  ErrorResponseSchema,
  JsonValueSchema,
  OutputSchemaObjectSchema,
  OutputSchemaTextSchema,
  SearchCompanyEntityOutputSchema,
  SearchNoticeOutputSchema,
  SearchPersonEntityOutputSchema,
  SearchPublicationEntityOutputSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SearchResultOutputSchema,
  SearchResultsResponseSchema,
  SearchSynthesisOutputOutputSchema,
  SearchSynthesisResponseSchema,
  SearchWarningOutputSchema,
  X402PaymentChallengeSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    ContentsOptions: ContentsOptionsSchema,
    CostDollarsOutput: CostDollarsOutputSchema,
    ErrorResponse: ErrorResponseSchema,
    JsonValue: JsonValueSchema,
    OutputSchemaObject: OutputSchemaObjectSchema,
    OutputSchemaText: OutputSchemaTextSchema,
    SearchCompanyEntityOutput: SearchCompanyEntityOutputSchema,
    SearchNoticeOutput: SearchNoticeOutputSchema,
    SearchPersonEntityOutput: SearchPersonEntityOutputSchema,
    SearchPublicationEntityOutput: SearchPublicationEntityOutputSchema,
    SearchRequest: SearchRequestSchema,
    SearchResponse: SearchResponseSchema,
    SearchResultOutput: SearchResultOutputSchema,
    SearchResultsResponse: SearchResultsResponseSchema,
    SearchSynthesisOutputOutput: SearchSynthesisOutputOutputSchema,
    SearchSynthesisResponse: SearchSynthesisResponseSchema,
    SearchWarningOutput: SearchWarningOutputSchema,
    X402PaymentChallenge: X402PaymentChallengeSchema,
  })
  .post('/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchRequest',
    response: {
      200: 'SearchResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: SearchModel.searchResponse402,
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Search',
      description:
        'Perform a search with an Exa prompt-engineered query and retrieve a list of relevant results. Optionally get contents.',
      operationId: 'search',
    },
  })
