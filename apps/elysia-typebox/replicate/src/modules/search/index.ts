import { Elysia } from 'elysia'
import {
  SchemasModelResponseSchema,
  SchemasPageResponseSchema,
  SchemasSearchCollectionResponseSchema,
  SchemasSearchModelMetadataResponseSchema,
  SchemasSearchResponseSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    SchemasModelResponse: SchemasModelResponseSchema,
    SchemasPageResponse: SchemasPageResponseSchema,
    SchemasSearchCollectionResponse: SchemasSearchCollectionResponseSchema,
    SchemasSearchModelMetadataResponse: SchemasSearchModelMetadataResponseSchema,
    SchemasSearchResponse: SchemasSearchResponseSchema,
  })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchQuery,
    response: {
      200: 'SchemasSearchResponse',
      400: SearchModel.searchResponse400,
      500: SearchModel.searchResponse500,
    },
    detail: {
      tags: [],
      summary: 'Search models, collections, and docs (beta)',
      description:
        'Search for public models, collections, and docs using a text query.\n\nFor models, the response includes all model data, plus a new `metadata` object with the following fields:\n\n- `generated_description`: A longer and more detailed AI-generated description of the model\n- `tags`: An array of tags for the model\n- `score`: A score for the model\'s relevance to the search query\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  "https://api.replicate.com/v1/search?query=nano+banana"\n```\n\nNote: This search API is currently in beta and may change in future versions.\n',
      operationId: 'search',
    },
  })
