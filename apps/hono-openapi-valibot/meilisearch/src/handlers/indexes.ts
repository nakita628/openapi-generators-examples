import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BrowseQuerySchema,
  ChatSettingsSchema,
  DocumentDeletionByFilterSchema,
  DocumentEditionByFunctionSchema,
  FacetSearchQuerySchema,
  FacetingSettingsSchema,
  FilterableAttributesRuleSchema,
  IndexCreateRequestSchema,
  IndexStatsSchema,
  IndexViewSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  PaginationSettingsSchema,
  PaginationViewIndexViewSchema,
  PaginationViewValueSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  ResponseErrorSchema,
  SearchQuerySchema,
  SearchResultSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarQuerySchema,
  SimilarResultSchema,
  SummarizedTaskViewSchema,
  TypoSettingsSchema,
  UpdateIndexRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    describeRoute({
      tags: ['Indexes'],
      summary: 'List indexes',
      description: 'List all indexes.',
      operationId: 'list_indexes',
      responses: {
        '200': {
          description: 'Indexes are returned',
          content: {
            'application/json': {
              schema: resolver(PaginationViewIndexViewSchema),
              example: {
                results: [
                  {
                    uid: 'movies',
                    primaryKey: 'movie_id',
                    createdAt: '2019-11-20T09:40:33.711324Z',
                    updatedAt: '2019-11-20T09:40:33.711324Z',
                  },
                ],
                limit: 1,
                offset: 0,
                total: 1,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['indexes.get', 'indexes.*', '*'] }],
    }),
    validator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    describeRoute({
      tags: ['Indexes'],
      summary: 'Create index',
      description: 'Create an index.',
      operationId: 'create_index',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'indexCreation',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['indexes.create', 'indexes.*', '*'] }],
    }),
    validator('json', IndexCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid',
    describeRoute({
      tags: ['Indexes'],
      summary: 'Get index',
      description: 'Get information about an index.',
      operationId: 'get_index',
      responses: {
        '200': {
          description: 'The index is returned',
          content: {
            'application/json': {
              schema: resolver(IndexViewSchema),
              example: {
                uid: 'movies',
                primaryKey: 'movie_id',
                createdAt: '2019-11-20T09:40:33.711324Z',
                updatedAt: '2019-11-20T09:40:33.711324Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['indexes.get', 'indexes.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid',
    describeRoute({
      tags: ['Indexes'],
      summary: 'Delete index',
      description: 'Delete an index.',
      operationId: 'delete_index',
      responses: {
        '202': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 0,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'indexDeletion',
                enqueuedAt: '2021-01-01T09:39:00.000000Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['indexes.delete', 'indexes.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid',
    describeRoute({
      tags: ['Indexes'],
      summary: 'Update index',
      description:
        "Update the `primaryKey` of an index.\nReturn an error if the index doesn't exists yet or if it contains documents.",
      operationId: 'update_index',
      responses: {
        '202': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 0,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'indexUpdate',
                enqueuedAt: '2021-01-01T09:39:00.000000Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['indexes.update', 'indexes.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', UpdateIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/delete-batch',
    describeRoute({
      tags: ['Documents'],
      summary: 'Delete documents by batch',
      description: 'Delete a set of documents based on an array of document ids.',
      operationId: 'delete_documents_batch',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentAdditionOrUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents',
    describeRoute({
      tags: ['Documents'],
      summary: 'Get documents',
      description: 'Get documents by batches.',
      operationId: 'get_documents',
      responses: {
        '200': {
          description: 'The documents are returned',
          content: {
            'application/json': {
              schema: resolver(PaginationViewValueSchema),
              example: {
                results: [
                  {
                    id: 25684,
                    title: 'American Ninja 5',
                    poster: 'https://image.tmdb.org/t/p/w1280/iuAQVI4mvjI83wnirpD8GVNRVuY.jpg',
                    overview:
                      'When a scientists daughter is kidnapped, American Ninja, attempts to find her, but this time he teams up with a youngster he has trained in the ways of the ninja.',
                    release_date: 725846400,
                  },
                  {
                    id: 45881,
                    title: 'The Bridge of San Luis Rey',
                    poster: 'https://image.tmdb.org/t/p/w500/4X7quIcdkc24Cveg5XdpfRqxtYA.jpg',
                    overview:
                      "The Bridge of San Luis Rey is American author Thornton Wilder's second novel, first published in 1927 to worldwide acclaim. It tells the story of several interrelated people who die in the collapse of an Inca rope-fiber suspension bridge in Peru, and the events that lead up to their being on the bridge.[ A friar who has witnessed the tragic accident then goes about inquiring into the lives of the victims, seeking some sort of cosmic answer to the question of why each had to die. The novel won the Pulitzer Prize in 1928.",
                    release_date: 1072915200,
                  },
                ],
                limit: 20,
                offset: 0,
                total: 2,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['documents.get', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          retrieveVectors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/documents',
    describeRoute({
      tags: ['Documents'],
      summary: 'Add or update documents',
      description:
        'Add a list of documents or update them if they already exist.\nIf you send an already existing document (same id) the old document will be only partially updated according to the fields of the new document. Thus, any fields not present in the new document are kept and remained unchanged.\nTo completely overwrite a document, see Add or replace documents route.\n> info\n> If the provided index does not exist, it will be created.\n> info\n> Use the reserved `_geo` object to add geo coordinates to a document. `_geo` is an object made of `lat` and `lng` field.\n>\n> When the vectorStore feature is enabled you can use the reserved `_vectors` field in your documents.\n> It can accept an array of floats, multiple arrays of floats in an outer array or an object.\n> This object accepts keys corresponding to the different embedders defined your index settings.',
      operationId: 'update_documents',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentAdditionOrUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.add', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'query',
      v.object({ primaryKey: v.optional(v.string()), csvDelimiter: v.optional(v.string(), ',') }),
    ),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents',
    describeRoute({
      tags: ['Documents'],
      summary: 'Add or replace documents',
      description:
        'Add a list of documents or replace them if they already exist.\n\nIf you send an already existing document (same id) the whole existing document will be overwritten by the new document. Fields previously in the document not present in the new document are removed.\n\nFor a partial update of the document see Add or update documents route.\n> info\n> If the provided index does not exist, it will be created.\n> info\n> Use the reserved `_geo` object to add geo coordinates to a document. `_geo` is an object made of `lat` and `lng` field.\n>\n> When the vectorStore feature is enabled you can use the reserved `_vectors` field in your documents.\n> It can accept an array of floats, multiple arrays of floats in an outer array or an object.\n> This object accepts keys corresponding to the different embedders defined your index settings.',
      operationId: 'replace_documents',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentAdditionOrUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.add', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'query',
      v.object({ primaryKey: v.optional(v.string()), csvDelimiter: v.optional(v.string(), ',') }),
    ),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents',
    describeRoute({
      tags: ['Documents'],
      summary: 'Delete all documents',
      description: 'Delete all documents in the specified index.',
      operationId: 'clear_all_documents',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentDeletion',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/delete',
    describeRoute({
      tags: ['Documents'],
      summary: 'Delete documents by filter',
      description: 'Delete a set of documents based on a filter.',
      operationId: 'delete_documents_by_filter',
      responses: {
        '202': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentDeletion',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', DocumentDeletionByFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/edit',
    describeRoute({
      tags: ['Documents'],
      summary: 'Edit documents by function.',
      description:
        'Use a [RHAI function](https://rhai.rs/book/engine/hello-world.html) to edit one or more documents directly in Meilisearch.',
      operationId: 'edit_documents_by_function',
      responses: {
        '202': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentDeletion',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', DocumentEditionByFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/fetch',
    describeRoute({
      tags: ['Documents'],
      summary: 'Get documents with POST',
      description: 'Get a set of documents.',
      operationId: 'documents_by_query_post',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(PaginationViewValueSchema),
              example: {
                results: [
                  {
                    title: 'The Travels of Ibn Battuta',
                    genres: ['Travel', 'Adventure'],
                    language: 'English',
                    rating: 4.5,
                  },
                  {
                    title: 'Pride and Prejudice',
                    genres: ['Classics', 'Fiction', 'Romance', 'Literature'],
                    language: 'English',
                    rating: 4,
                  },
                ],
                offset: 0,
                limit: 2,
                total: 5,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', BrowseQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents/:documentId',
    describeRoute({
      tags: ['Documents'],
      summary: 'Get one document',
      description: 'Get one document from its primary key.',
      operationId: 'get_document',
      responses: {
        '200': {
          description: 'The document is returned',
          content: {
            'application/json': {
              schema: {},
              example: {
                id: 25684,
                title: 'American Ninja 5',
                poster: 'https://image.tmdb.org/t/p/w1280/iuAQVI4mvjI83wnirpD8GVNRVuY.jpg',
                overview:
                  'When a scientists daughter is kidnapped, American Ninja, attempts to find her, but this time he teams up with a youngster he has trained in the ways of the ninja.',
                release_date: 725846400,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Document not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Document `a` not found.',
                code: 'document_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#document_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['documents.get', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string(), documentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          retrieveVectors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents/:documentId',
    describeRoute({
      tags: ['Documents'],
      summary: 'Delete a document',
      description: 'Delete a single document by id.',
      operationId: 'delete_document',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'documentAdditionOrUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string(), documentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/facet-search',
    describeRoute({
      tags: ['Facet Search'],
      summary: 'Perform a facet search',
      description: 'Search for a facet value within a given facet.',
      operationId: 'search',
      responses: {
        '200': {
          description: 'The documents are returned',
          content: {
            'application/json': {
              schema: resolver(SearchResultSchema),
              example: {
                hits: [
                  {
                    id: 2770,
                    title: 'American Pie 2',
                    poster: 'https://image.tmdb.org/t/p/w1280/q4LNgUnRfltxzp3gf1MAGiK5LhV.jpg',
                    overview:
                      'The whole gang are back and as close as ever. They decide to get even closer by spending the summer together at a beach house. They decide to hold the biggest…',
                    release_date: 997405200,
                  },
                  {
                    id: 190859,
                    title: 'American Sniper',
                    poster: 'https://image.tmdb.org/t/p/w1280/svPHnYE7N5NAGO49dBmRhq0vDQ3.jpg',
                    overview:
                      'U.S. Navy SEAL Chris Kyle takes his sole mission—protect his comrades—to heart and becomes one of the most lethal snipers in American history. His pinpoint accuracy not only saves countless lives but also makes him a prime…',
                    release_date: 1418256000,
                  },
                ],
                offset: 0,
                limit: 2,
                estimatedTotalHits: 976,
                processingTimeMs: 35,
                query: 'american ',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['search', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', FacetSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/search',
    describeRoute({
      tags: ['Indexes', 'Search'],
      summary: 'Search an index with GET',
      description: 'Search for documents matching a specific query in the given index.',
      operationId: 'search_with_url_query',
      responses: {
        '200': {
          description: 'The documents are returned',
          content: {
            'application/json': {
              schema: resolver(SearchResultSchema),
              example: {
                hits: [
                  {
                    id: 2770,
                    title: 'American Pie 2',
                    poster: 'https://image.tmdb.org/t/p/w1280/q4LNgUnRfltxzp3gf1MAGiK5LhV.jpg',
                    overview:
                      'The whole gang are back and as close as ever. They decide to get even closer by spending the summer together at a beach house. They decide to hold the biggest…',
                    release_date: 997405200,
                  },
                  {
                    id: 190859,
                    title: 'American Sniper',
                    poster: 'https://image.tmdb.org/t/p/w1280/svPHnYE7N5NAGO49dBmRhq0vDQ3.jpg',
                    overview:
                      'U.S. Navy SEAL Chris Kyle takes his sole mission—protect his comrades—to heart and becomes one of the most lethal snipers in American history. His pinpoint accuracy not only saves countless lives but also makes him a prime…',
                    release_date: 1418256000,
                  },
                ],
                offset: 0,
                limit: 2,
                estimatedTotalHits: 976,
                processingTimeMs: 35,
                query: 'american ',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['search', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'query',
      v.object({
        q: v.optional(v.string()),
        vector: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        hitsPerPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        attributesToRetrieve: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        retrieveVectors: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        attributesToCrop: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        cropLength: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        attributesToHighlight: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
        distinct: v.optional(v.string()),
        showMatchesPosition: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        showRankingScore: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        showRankingScoreDetails: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        facets: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        highlightPreTag: v.optional(v.string(), '<em>'),
        highlightPostTag: v.optional(v.string(), '</em>'),
        cropMarker: v.optional(v.string(), '…'),
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hybridEmbedder: v.optional(v.string()),
        hybridSemanticRatio: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        rankingScoreThreshold: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        locales: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LocaleSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/search',
    describeRoute({
      tags: ['Indexes', 'Search'],
      summary: 'Search with POST',
      description: 'Search for documents matching a specific query in the given index.',
      operationId: 'search_with_post',
      responses: {
        '200': {
          description: 'The documents are returned',
          content: {
            'application/json': {
              schema: resolver(SearchResultSchema),
              example: {
                hits: [
                  {
                    id: 2770,
                    title: 'American Pie 2',
                    poster: 'https://image.tmdb.org/t/p/w1280/q4LNgUnRfltxzp3gf1MAGiK5LhV.jpg',
                    overview:
                      'The whole gang are back and as close as ever. They decide to get even closer by spending the summer together at a beach house. They decide to hold the biggest…',
                    release_date: 997405200,
                  },
                  {
                    id: 190859,
                    title: 'American Sniper',
                    poster: 'https://image.tmdb.org/t/p/w1280/svPHnYE7N5NAGO49dBmRhq0vDQ3.jpg',
                    overview:
                      'U.S. Navy SEAL Chris Kyle takes his sole mission—protect his comrades—to heart and becomes one of the most lethal snipers in American history. His pinpoint accuracy not only saves countless lives but also makes him a prime…',
                    release_date: 1418256000,
                  },
                ],
                offset: 0,
                limit: 2,
                estimatedTotalHits: 976,
                processingTimeMs: 35,
                query: 'american ',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['search', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', SearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'All settings',
      description:
        "This route allows you to retrieve, configure, or reset all of an index's settings at once.",
      operationId: 'get_all',
      responses: {
        '200': {
          description: 'Settings are returned',
          content: {
            'application/json': { schema: resolver(SettingsUncheckedSchema), example: {} },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset settings',
      description: 'Reset all the settings of an index to their default value.',
      operationId: 'delete_all',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update settings',
      description:
        'Update the settings of an index.\nPassing null to an index setting will reset it to its default value.\nUpdates in the settings route are partial. This means that any parameters not provided in the body will be left unchanged.\nIf the provided index does not exist, it will be created.',
      operationId: 'update_all',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', SettingsUncheckedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/chat',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get chat',
      description: 'Get an user defined chat',
      operationId: 'getchat',
      responses: {
        '200': {
          description: 'chat is returned',
          content: { 'application/json': { schema: resolver(ChatSettingsSchema), example: {} } },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/chat',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update chat',
      description: "Update an index's user defined chat",
      operationId: 'putchat',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/chat',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset chat',
      description: "Reset an index's chat to its default value",
      operationId: 'deletechat',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/dictionary',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get dictionary',
      description: 'Get an user defined dictionary',
      operationId: 'getdictionary',
      responses: {
        '200': {
          description: 'dictionary is returned',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/dictionary',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update dictionary',
      description: "Update an index's user defined dictionary",
      operationId: 'putdictionary',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/dictionary',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset dictionary',
      description: "Reset an index's dictionary to its default value",
      operationId: 'deletedictionary',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/displayed-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get displayedAttributes',
      description: 'Get an user defined displayedAttributes',
      operationId: 'getdisplayedAttributes',
      responses: {
        '200': {
          description: 'displayedAttributes is returned',
          content: { 'application/json': { schema: resolver(v.array(v.string())), example: [] } },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/displayed-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update displayedAttributes',
      description: "Update an index's user defined displayedAttributes",
      operationId: 'putdisplayedAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/displayed-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset displayedAttributes',
      description: "Reset an index's displayedAttributes to its default value",
      operationId: 'deletedisplayedAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/distinct-attribute',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get distinctAttribute',
      description: 'Get an user defined distinctAttribute',
      operationId: 'getdistinctAttribute',
      responses: {
        '200': {
          description: 'distinctAttribute is returned',
          content: { 'application/json': { schema: resolver(v.string()), example: '' } },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/distinct-attribute',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update distinctAttribute',
      description: "Update an index's user defined distinctAttribute",
      operationId: 'putdistinctAttribute',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/distinct-attribute',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset distinctAttribute',
      description: "Reset an index's distinctAttribute to its default value",
      operationId: 'deletedistinctAttribute',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/embedders',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get embedders',
      description: 'Get an user defined embedders',
      operationId: 'getembedders',
      responses: {
        '200': {
          description: 'embedders is returned',
          content: {
            'application/json': {
              schema: resolver(v.record(v.string(), SettingEmbeddingSettingsSchema)),
              example: {},
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/embedders',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset embedders',
      description: "Reset an index's embedders to its default value",
      operationId: 'deleteembedders',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.record(v.string(), SettingEmbeddingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/embedders',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update embedders',
      description: "Update an index's user defined embedders",
      operationId: 'patchembedders',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.record(v.string(), SettingEmbeddingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/facet-search',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get facetSearch',
      description: 'Get an user defined facetSearch',
      operationId: 'getfacetSearch',
      responses: {
        '200': {
          description: 'facetSearch is returned',
          content: { 'application/json': { schema: resolver(v.boolean()), example: false } },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/facet-search',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update facetSearch',
      description: "Update an index's user defined facetSearch",
      operationId: 'putfacetSearch',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/facet-search',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset facetSearch',
      description: "Reset an index's facetSearch to its default value",
      operationId: 'deletefacetSearch',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/faceting',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get faceting',
      description: 'Get an user defined faceting',
      operationId: 'getfaceting',
      responses: {
        '200': {
          description: 'faceting is returned',
          content: {
            'application/json': { schema: resolver(FacetingSettingsSchema), example: {} },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/faceting',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset faceting',
      description: "Reset an index's faceting to its default value",
      operationId: 'deletefaceting',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/faceting',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update faceting',
      description: "Update an index's user defined faceting",
      operationId: 'patchfaceting',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/filterable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get filterableAttributes',
      description: 'Get an user defined filterableAttributes',
      operationId: 'getfilterableAttributes',
      responses: {
        '200': {
          description: 'filterableAttributes is returned',
          content: {
            'application/json': {
              schema: resolver(v.array(FilterableAttributesRuleSchema)),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/filterable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update filterableAttributes',
      description: "Update an index's user defined filterableAttributes",
      operationId: 'putfilterableAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(FilterableAttributesRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/filterable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset filterableAttributes',
      description: "Reset an index's filterableAttributes to its default value",
      operationId: 'deletefilterableAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(FilterableAttributesRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/localized-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get localizedAttributes',
      description: 'Get an user defined localizedAttributes',
      operationId: 'getlocalizedAttributes',
      responses: {
        '200': {
          description: 'localizedAttributes is returned',
          content: {
            'application/json': {
              schema: resolver(v.array(LocalizedAttributesRuleViewSchema)),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/localized-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update localizedAttributes',
      description: "Update an index's user defined localizedAttributes",
      operationId: 'putlocalizedAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(LocalizedAttributesRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/localized-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset localizedAttributes',
      description: "Reset an index's localizedAttributes to its default value",
      operationId: 'deletelocalizedAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(LocalizedAttributesRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/non-separator-tokens',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get nonSeparatorTokens',
      description: 'Get an user defined nonSeparatorTokens',
      operationId: 'getnonSeparatorTokens',
      responses: {
        '200': {
          description: 'nonSeparatorTokens is returned',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/non-separator-tokens',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update nonSeparatorTokens',
      description: "Update an index's user defined nonSeparatorTokens",
      operationId: 'putnonSeparatorTokens',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/non-separator-tokens',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset nonSeparatorTokens',
      description: "Reset an index's nonSeparatorTokens to its default value",
      operationId: 'deletenonSeparatorTokens',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/pagination',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get pagination',
      description: 'Get an user defined pagination',
      operationId: 'getpagination',
      responses: {
        '200': {
          description: 'pagination is returned',
          content: {
            'application/json': { schema: resolver(PaginationSettingsSchema), example: {} },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/pagination',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset pagination',
      description: "Reset an index's pagination to its default value",
      operationId: 'deletepagination',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/pagination',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update pagination',
      description: "Update an index's user defined pagination",
      operationId: 'patchpagination',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/prefix-search',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get prefixSearch',
      description: 'Get an user defined prefixSearch',
      operationId: 'getprefixSearch',
      responses: {
        '200': {
          description: 'prefixSearch is returned',
          content: {
            'application/json': {
              schema: resolver(PrefixSearchSettingsSchema),
              example: 'indexingTime',
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/prefix-search',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update prefixSearch',
      description: "Update an index's user defined prefixSearch",
      operationId: 'putprefixSearch',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/prefix-search',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset prefixSearch',
      description: "Reset an index's prefixSearch to its default value",
      operationId: 'deleteprefixSearch',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/proximity-precision',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get proximityPrecision',
      description: 'Get an user defined proximityPrecision',
      operationId: 'getproximityPrecision',
      responses: {
        '200': {
          description: 'proximityPrecision is returned',
          content: {
            'application/json': {
              schema: resolver(ProximityPrecisionViewSchema),
              example: 'byWord',
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/proximity-precision',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update proximityPrecision',
      description: "Update an index's user defined proximityPrecision",
      operationId: 'putproximityPrecision',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/proximity-precision',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset proximityPrecision',
      description: "Reset an index's proximityPrecision to its default value",
      operationId: 'deleteproximityPrecision',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/ranking-rules',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get rankingRules',
      description: 'Get an user defined rankingRules',
      operationId: 'getrankingRules',
      responses: {
        '200': {
          description: 'rankingRules is returned',
          content: {
            'application/json': { schema: resolver(v.array(RankingRuleViewSchema)), example: [] },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/ranking-rules',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update rankingRules',
      description: "Update an index's user defined rankingRules",
      operationId: 'putrankingRules',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(RankingRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/ranking-rules',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset rankingRules',
      description: "Reset an index's rankingRules to its default value",
      operationId: 'deleterankingRules',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(RankingRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get searchCutoffMs',
      description: 'Get an user defined searchCutoffMs',
      operationId: 'getsearchCutoffMs',
      responses: {
        '200': {
          description: 'searchCutoffMs is returned',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.number(), v.integer(), v.minValue(0))),
              example: 0,
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update searchCutoffMs',
      description: "Update an index's user defined searchCutoffMs",
      operationId: 'putsearchCutoffMs',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset searchCutoffMs',
      description: "Reset an index's searchCutoffMs to its default value",
      operationId: 'deletesearchCutoffMs',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/searchable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get searchableAttributes',
      description: 'Get an user defined searchableAttributes',
      operationId: 'getsearchableAttributes',
      responses: {
        '200': {
          description: 'searchableAttributes is returned',
          content: { 'application/json': { schema: resolver(v.array(v.string())), example: [] } },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/searchable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update searchableAttributes',
      description: "Update an index's user defined searchableAttributes",
      operationId: 'putsearchableAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/searchable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset searchableAttributes',
      description: "Reset an index's searchableAttributes to its default value",
      operationId: 'deletesearchableAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/separator-tokens',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get separatorTokens',
      description: 'Get an user defined separatorTokens',
      operationId: 'getseparatorTokens',
      responses: {
        '200': {
          description: 'separatorTokens is returned',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/separator-tokens',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update separatorTokens',
      description: "Update an index's user defined separatorTokens",
      operationId: 'putseparatorTokens',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/separator-tokens',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset separatorTokens',
      description: "Reset an index's separatorTokens to its default value",
      operationId: 'deleteseparatorTokens',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/sortable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get sortableAttributes',
      description: 'Get an user defined sortableAttributes',
      operationId: 'getsortableAttributes',
      responses: {
        '200': {
          description: 'sortableAttributes is returned',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/sortable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update sortableAttributes',
      description: "Update an index's user defined sortableAttributes",
      operationId: 'putsortableAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/sortable-attributes',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset sortableAttributes',
      description: "Reset an index's sortableAttributes to its default value",
      operationId: 'deletesortableAttributes',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/stop-words',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get stopWords',
      description: 'Get an user defined stopWords',
      operationId: 'getstopWords',
      responses: {
        '200': {
          description: 'stopWords is returned',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              example: [],
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/stop-words',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update stopWords',
      description: "Update an index's user defined stopWords",
      operationId: 'putstopWords',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/stop-words',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset stopWords',
      description: "Reset an index's stopWords to its default value",
      operationId: 'deletestopWords',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/synonyms',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get synonyms',
      description: 'Get an user defined synonyms',
      operationId: 'getsynonyms',
      responses: {
        '200': {
          description: 'synonyms is returned',
          content: {
            'application/json': {
              schema: resolver(v.record(v.string(), v.array(v.string()))),
              example: {},
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/synonyms',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update synonyms',
      description: "Update an index's user defined synonyms",
      operationId: 'putsynonyms',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.record(v.string(), v.array(v.string()))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/synonyms',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset synonyms',
      description: "Reset an index's synonyms to its default value",
      operationId: 'deletesynonyms',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', v.record(v.string(), v.array(v.string()))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/typo-tolerance',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get typoTolerance',
      description: 'Get an user defined typoTolerance',
      operationId: 'gettypoTolerance',
      responses: {
        '200': {
          description: 'typoTolerance is returned',
          content: { 'application/json': { schema: resolver(TypoSettingsSchema), example: {} } },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/typo-tolerance',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset typoTolerance',
      description: "Reset an index's typoTolerance to its default value",
      operationId: 'deletetypoTolerance',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/typo-tolerance',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update typoTolerance',
      description: "Update an index's user defined typoTolerance",
      operationId: 'patchtypoTolerance',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(SummarizedTaskViewSchema),
              example: {
                taskUid: 147,
                indexUid: 'movies',
                status: 'enqueued',
                type: 'settingsUpdate',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/similar',
    describeRoute({
      tags: ['Similar documents'],
      summary: 'Get similar documents with GET',
      description: 'Retrieve documents similar to a specific search result.',
      operationId: 'similar_get',
      responses: {
        '200': {
          description: 'The documents are returned',
          content: {
            'application/json': {
              schema: resolver(SimilarResultSchema),
              example: {
                hits: [
                  {
                    id: 2770,
                    title: 'American Pie 2',
                    poster: 'https://image.tmdb.org/t/p/w1280/q4LNgUnRfltxzp3gf1MAGiK5LhV.jpg',
                    overview:
                      'The whole gang are back and as close as ever. They decide to get even closer by spending the summer together at a beach house. They decide to hold the biggest…',
                    release_date: 997405200,
                  },
                  {
                    id: 190859,
                    title: 'American Sniper',
                    poster: 'https://image.tmdb.org/t/p/w1280/svPHnYE7N5NAGO49dBmRhq0vDQ3.jpg',
                    overview:
                      'U.S. Navy SEAL Chris Kyle takes his sole mission—protect his comrades—to heart and becomes one of the most lethal snipers in American history. His pinpoint accuracy not only saves countless lives but also makes him a prime…',
                    release_date: 1418256000,
                  },
                ],
                offset: 0,
                limit: 2,
                estimatedTotalHits: 976,
                processingTimeMs: 35,
                query: 'american ',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['search', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator(
      'query',
      v.object({
        id: v.string(),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        attributes_to_retrieve: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        retrieve_vectors: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        filter: v.optional(v.string()),
        show_ranking_score: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        show_ranking_score_details: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        ranking_score_threshold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        embedder: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/similar',
    describeRoute({
      tags: ['Similar documents'],
      summary: 'Get similar documents with POST',
      description: 'Retrieve documents similar to a specific search result.',
      operationId: 'similar_post',
      responses: {
        '200': {
          description: 'The documents are returned',
          content: {
            'application/json': {
              schema: resolver(SimilarResultSchema),
              example: {
                hits: [
                  {
                    id: 2770,
                    title: 'American Pie 2',
                    poster: 'https://image.tmdb.org/t/p/w1280/q4LNgUnRfltxzp3gf1MAGiK5LhV.jpg',
                    overview:
                      'The whole gang are back and as close as ever. They decide to get even closer by spending the summer together at a beach house. They decide to hold the biggest…',
                    release_date: 997405200,
                  },
                  {
                    id: 190859,
                    title: 'American Sniper',
                    poster: 'https://image.tmdb.org/t/p/w1280/svPHnYE7N5NAGO49dBmRhq0vDQ3.jpg',
                    overview:
                      'U.S. Navy SEAL Chris Kyle takes his sole mission—protect his comrades—to heart and becomes one of the most lethal snipers in American history. His pinpoint accuracy not only saves countless lives but also makes him a prime…',
                    release_date: 1418256000,
                  },
                ],
                offset: 0,
                limit: 2,
                estimatedTotalHits: 976,
                processingTimeMs: 35,
                query: 'american ',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['search', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    validator('json', SimilarQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/stats',
    describeRoute({
      tags: ['Stats'],
      summary: 'Get stats of index',
      description: 'Get the stats of an index.',
      operationId: 'get_index_stats',
      responses: {
        '200': {
          description: 'The stats of the index',
          content: {
            'application/json': {
              schema: resolver(IndexStatsSchema),
              example: {
                numberOfDocuments: 10,
                rawDocumentDbSize: 10,
                avgDocumentSize: 10,
                numberOfEmbeddings: 10,
                numberOfEmbeddedDocuments: 10,
                isIndexing: true,
                fieldDistribution: { genre: 10, author: 9 },
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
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
        '404': {
          description: 'Index not found',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message: 'Index `movies` not found.',
                code: 'index_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#index_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['stats.get', 'stats.*', '*'] }],
    }),
    validator('param', v.object({ indexUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
