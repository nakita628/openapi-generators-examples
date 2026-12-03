import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateFileRequestSchema,
  DeleteFileResponseSchema,
  ListFilesResponseSchema,
  OpenAIFileSchema,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    describeRoute({
      operationId: 'listFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFilesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of files that belong to the user's organization.",
      tags: ['OpenAI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    describeRoute({
      operationId: 'createFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OpenAIFileSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Upload a file that contains document(s) to be used across various endpoints/features. Currently, the size of all the files uploaded by one organization can be up to 1 GB. Please contact us if you need to increase the storage limit.\n',
      tags: ['OpenAI'],
    }),
    validator('form', Schema.toStandardSchemaV1(CreateFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id',
    describeRoute({
      operationId: 'retrieveFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OpenAIFileSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a specific file.',
      tags: ['OpenAI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    describeRoute({
      operationId: 'deleteFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteFileResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete a file.',
      tags: ['OpenAI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    describeRoute({
      operationId: 'downloadFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the contents of the specified file',
      tags: ['OpenAI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
