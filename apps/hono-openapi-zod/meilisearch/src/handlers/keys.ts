import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateApiKeySchema,
  KeyViewSchema,
  PaginationViewKeyViewSchema,
  PatchApiKeySchema,
  ResponseErrorSchema,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      tags: ['Keys'],
      summary: 'Get API Keys',
      description: 'List all API Keys',
      operationId: 'list_api_keys',
      responses: {
        '202': {
          description: 'List of keys',
          content: {
            'application/json': {
              schema: resolver(PaginationViewKeyViewSchema),
              example: {
                results: [
                  {
                    uid: '01b4bc42-eb33-4041-b481-254d00cce834',
                    key: 'd0552b41536279a0ad88bd595327b96f01176a60c2243e906c52ac02375f9bc4',
                    name: 'An API Key',
                    description: null,
                    actions: ['documents.add'],
                    indexes: ['movies'],
                    expiresAt: '2022-11-12T10:00:00Z',
                    createdAt: '2021-11-12T10:00:00Z',
                    updatedAt: '2021-11-12T10:00:00Z',
                  },
                ],
                limit: 20,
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
      security: [{ Bearer: ['keys.get', 'keys.*', '*'] }],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    describeRoute({
      tags: ['Keys'],
      summary: 'Create an API Key',
      description: 'Create an API Key.',
      operationId: 'create_api_key',
      responses: {
        '202': {
          description: 'Key has been created',
          content: {
            'application/json': {
              schema: resolver(KeyViewSchema),
              example: {
                uid: '01b4bc42-eb33-4041-b481-254d00cce834',
                key: 'd0552b41536279a0ad88bd595327b96f01176a60c2243e906c52ac02375f9bc4',
                name: 'Indexing Products API key',
                description: null,
                actions: ['documents.add'],
                indexes: ['products'],
                expiresAt: '2021-11-13T00:00:00Z',
                createdAt: '2021-11-12T10:00:00Z',
                updatedAt: '2021-11-12T10:00:00Z',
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
      security: [{ Bearer: ['keys.create', 'keys.*', '*'] }],
    }),
    validator('json', CreateApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:uidOrKey',
    describeRoute({
      tags: ['Keys'],
      summary: 'Get an API Key',
      description: 'Get an API key from its `uid` or its `key` field.',
      operationId: 'get_api_key',
      responses: {
        '200': {
          description: 'The key is returned',
          content: {
            'application/json': {
              schema: resolver(KeyViewSchema),
              example: {
                uid: '01b4bc42-eb33-4041-b481-254d00cce834',
                key: 'd0552b41536279a0ad88bd595327b96f01176a60c2243e906c52ac02375f9bc4',
                name: 'An API Key',
                description: null,
                actions: ['documents.add'],
                indexes: ['movies'],
                expiresAt: '2022-11-12T10:00:00Z',
                createdAt: '2021-11-12T10:00:00Z',
                updatedAt: '2021-11-12T10:00:00Z',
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
      security: [{ Bearer: ['keys.get', 'keys.*', '*'] }],
    }),
    validator('param', z.object({ uidOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:uidOrKey',
    describeRoute({
      tags: ['Keys'],
      summary: 'Delete a key',
      description: 'Delete the specified API key.',
      operationId: 'delete_api_key',
      responses: {
        '204': { description: 'The key have been removed' },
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
      security: [{ Bearer: ['keys.delete', 'keys.*', '*'] }],
    }),
    validator('param', z.object({ uidOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/:uidOrKey',
    describeRoute({
      tags: ['Keys'],
      summary: 'Update a Key',
      description:
        'Update the name and description of an API key.\nUpdates to keys are partial. This means you should provide only the fields you intend to update, as any fields not present in the payload will remain unchanged.',
      operationId: 'patch_api_key',
      responses: {
        '200': {
          description: 'The key have been updated',
          content: {
            'application/json': {
              schema: resolver(KeyViewSchema),
              example: {
                uid: '01b4bc42-eb33-4041-b481-254d00cce834',
                key: 'd0552b41536279a0ad88bd595327b96f01176a60c2243e906c52ac02375f9bc4',
                name: 'An API Key',
                description: null,
                actions: ['documents.add'],
                indexes: ['movies'],
                expiresAt: '2022-11-12T10:00:00Z',
                createdAt: '2021-11-12T10:00:00Z',
                updatedAt: '2021-11-12T10:00:00Z',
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
      security: [{ Bearer: ['keys.update', 'keys.*', '*'] }],
    }),
    validator('param', z.object({ uidOrKey: z.string() })),
    validator('json', PatchApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
