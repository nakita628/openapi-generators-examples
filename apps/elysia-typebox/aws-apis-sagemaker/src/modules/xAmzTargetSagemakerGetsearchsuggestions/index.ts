import { Elysia } from 'elysia'
import {
  GetSearchSuggestionsRequestSchema,
  GetSearchSuggestionsResponseSchema,
  PropertyNameHintSchema,
  PropertyNameQuerySchema,
  PropertyNameSuggestionSchema,
  PropertyNameSuggestionListSchema,
  ResourcePropertyNameSchema,
  ResourceTypeSchema,
  SuggestionQuerySchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerGetsearchsuggestionsModel } from './model'

export const xAmzTargetSagemakerGetsearchsuggestions = new Elysia()
  .model({
    GetSearchSuggestionsRequest: GetSearchSuggestionsRequestSchema,
    GetSearchSuggestionsResponse: GetSearchSuggestionsResponseSchema,
    PropertyNameHint: PropertyNameHintSchema,
    PropertyNameQuery: PropertyNameQuerySchema,
    PropertyNameSuggestion: PropertyNameSuggestionSchema,
    PropertyNameSuggestionList: PropertyNameSuggestionListSchema,
    ResourcePropertyName: ResourcePropertyNameSchema,
    ResourceType: ResourceTypeSchema,
    SuggestionQuery: SuggestionQuerySchema,
  })
  .post('/#X-Amz-Target=SageMaker.GetSearchSuggestions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerGetsearchsuggestionsModel.GetSearchSuggestionsHeaders,
    body: 'GetSearchSuggestionsRequest',
    response: { 200: 'GetSearchSuggestionsResponse' },
    detail: {
      tags: [],
      description:
        'An auto-complete API for the search functionality in the SageMaker console. It returns suggestions of possible matches for the property name to use in <code>Search</code> queries. Provides suggestions for <code>HyperParameters</code>, <code>Tags</code>, and <code>Metrics</code>.',
      operationId: 'GetSearchSuggestions',
    },
  })
