import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { IamApiKeySchema, OperationSchema, IamApiKeyCreatedSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/api-key',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ 'api-keys': Schema.optionalKey(Schema.Array(IamApiKeySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: null,
      summary: 'List API keys',
      operationId: 'list-api-keys',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-key',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IamApiKeyCreatedSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Create a new API key',
      operationId: 'create-api-key',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'role-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'IAM API Key Role ID',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'IAM API Key Name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-key/:id',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IamApiKeySchema)) },
          },
        },
      },
      description: null,
      summary: 'Get API key',
      operationId: 'get-api-key',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-key/:id',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete an API key',
      operationId: 'delete-api-key',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
