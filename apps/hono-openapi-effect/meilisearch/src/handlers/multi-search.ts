import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  FederatedSearchSchema,
  FederatedSearchResultSchema,
  ResponseErrorSchema,
} from '../components'

export const multiSearchHandler = new Hono().post(
  '/multi-search',
  describeRoute({
    tags: ['Multi-search'],
    summary: 'Perform a multi-search',
    description:
      'Bundle multiple search queries in a single API request. Use this endpoint to search through multiple indexes at once.',
    operationId: 'multi_search_with_post',
    responses: {
      '200': {
        description: 'Federated multi-search',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FederatedSearchResultSchema)),
            example: {
              hits: [
                {
                  id: 42,
                  title: 'Batman returns',
                  overview: 'The overview of batman returns',
                  _federation: { indexUid: 'movies', queriesPosition: 0 },
                },
                {
                  comicsId: 'batman-killing-joke',
                  description: 'This comic is really awesome',
                  title: 'Batman: the killing joke',
                  _federation: { indexUid: 'comics', queriesPosition: 1 },
                },
              ],
              processingTimeMs: 0,
              limit: 20,
              offset: 0,
              estimatedTotalHits: 2,
              semanticHitCount: 0,
            },
          },
        },
      },
      '401': {
        description: 'The authorization header is missing',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            example: {
              message:
                'The Authorization header is missing. It must use the bearer authorization method.',
              code: 'missing_authorization_header',
              type: 'auth',
              link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
            },
          },
        },
      },
    },
    security: [{ Bearer: ['search', '*'] }],
  }),
  validator('json', Schema.toStandardSchemaV1(FederatedSearchSchema)),
  (c) => { throw new Error('Not implemented') },
)
