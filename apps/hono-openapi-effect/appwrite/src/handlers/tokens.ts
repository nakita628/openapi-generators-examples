import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'List tokens',
      operationId: 'tokensList',
      tags: ['tokens'],
      description:
        'List all the tokens created for a specific file or bucket. You can use the query params to filter your results.',
      responses: {
        '200': {
          description: 'Resource Tokens List',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceTokenListSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String, fileId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ queries: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'Create file token',
      operationId: 'tokensCreateFileToken',
      tags: ['tokens'],
      description:
        'Create a new token. A token is linked to a file. Token can be passed as a request URL search parameter.',
      responses: {
        '201': {
          description: 'ResourceToken',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceTokenSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String, fileId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expire: Schema.optionalKey(Schema.String.annotate({ description: 'Token expiry date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:tokenId',
    describeRoute({
      summary: 'Get token',
      operationId: 'tokensGet',
      tags: ['tokens'],
      description: 'Get a token by its unique ID.',
      responses: {
        '200': {
          description: 'ResourceToken',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceTokenSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:tokenId',
    describeRoute({
      summary: 'Delete token',
      operationId: 'tokensDelete',
      tags: ['tokens'],
      description: 'Delete a token by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tokens/:tokenId',
    describeRoute({
      summary: 'Update token',
      operationId: 'tokensUpdate',
      tags: ['tokens'],
      description:
        "Update a token by its unique ID. Use this endpoint to update a token's expiry date.",
      responses: {
        '200': {
          description: 'ResourceToken',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceTokenSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expire: Schema.optionalKey(
            Schema.String.annotate({ description: 'File token expiry date' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
