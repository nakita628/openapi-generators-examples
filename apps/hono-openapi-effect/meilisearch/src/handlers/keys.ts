import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(PaginationViewKeyViewSchema)),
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
      security: [{ Bearer: ['keys.get', 'keys.*', '*'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(KeyViewSchema)),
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
      security: [{ Bearer: ['keys.create', 'keys.*', '*'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateApiKeySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(KeyViewSchema)),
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
      security: [{ Bearer: ['keys.get', 'keys.*', '*'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String }))),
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
      security: [{ Bearer: ['keys.delete', 'keys.*', '*'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(KeyViewSchema)),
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
      security: [{ Bearer: ['keys.update', 'keys.*', '*'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatchApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
