import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  NotFoundSchema,
  TokenCreatePayloadSchema,
  TokenListResponseSchema,
  UploadTokenSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    describeRoute({
      description:
        'A delegated token is used to allow secure uploads without exposing your API key. Use this endpoint to retrieve a list of all currently active delegated tokens.\nTutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
      operationId: 'GET_upload-tokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        createdAt: '2020-12-02T10:26:46+00:00',
                        expiresAt: '2020-12-02T11:26:46+00:00',
                        token: 'to37YfoPDRR2pcDKa6LsUE0M',
                        ttl: 3600,
                      },
                      {
                        createdAt: '2020-12-02T10:26:28+00:00',
                        expiresAt: null,
                        token: 'to1W3ZS9PdUBZWzzTEZr1B79',
                        ttl: 0,
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 2,
                      itemsTotal: 2,
                      links: [
                        { rel: 'self', uri: '/upload-tokens?currentPage=1&pageSize=25' },
                        { rel: 'first', uri: '/upload-tokens?currentPage=1&pageSize=25' },
                        { rel: 'last', uri: '/upload-tokens?currentPage=1&pageSize=25' },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TokenListResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List all active upload tokens.',
      tags: ['Videos - Delegated upload'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortBy: Type.Optional(Type.Union([Type.Literal('createdAt'), Type.Literal('ttl')])),
          sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/upload-tokens',
    describeRoute({
      description:
        'Use this endpoint to generate an upload token. You can use this token to authenticate video uploads while keeping your API key safe. Tutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
      operationId: 'POST_upload-tokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2020-12-02T10:13:19+00:00',
                    expiresAt: '2020-12-02T11:13:19+00:00',
                    token: 'to1tcmSFHeYY5KzyhOqVKMKb',
                    ttl: 3600,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(UploadTokenSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Generate an upload token',
      tags: ['Videos - Delegated upload'],
    }),
    validator('json', toStandardSchemaV1(TokenCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/upload-tokens/:uploadToken',
    describeRoute({
      description:
        'You can retrieve details about a specific upload token if you have the unique identifier for the upload token. Add it in the path of the endpoint. Details include time-to-live (ttl), when the token was created, and when it will expire.',
      operationId: 'GET_upload-tokens-uploadToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2020-12-02T10:13:19+00:00',
                    expiresAt: null,
                    token: 'to1tcmSFHeYY5KzyhOqVKMKb',
                    ttl: 0,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(UploadTokenSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show upload token',
      tags: ['Videos - Delegated upload'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uploadToken: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/upload-tokens/:uploadToken',
    describeRoute({
      description:
        'Delete an existing upload token. This is especially useful for tokens you may have created that do not expire.',
      operationId: 'DELETE_upload-tokens-uploadToken',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete an upload token',
      tags: ['Videos - Delegated upload'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uploadToken: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
