import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataNotFoundErrorSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
  ServerErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    MetadataAddRequest: MetadataAddRequestSchema,
    MetadataDeleteRequest: MetadataDeleteRequestSchema,
    MetadataListRequest: MetadataListRequestSchema,
    MetadataListResponse: MetadataListResponseSchema,
    MetadataNotFoundError: MetadataNotFoundErrorSchema,
    MetadataResponseData: MetadataResponseDataSchema,
    MetadataUpdateRequest: MetadataUpdateRequestSchema,
    ServerError: ServerErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/metadata/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataListRequest',
    response: { 200: 'MetadataListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Metadata'],
      summary: 'List custom metadata fields',
      description: 'Get the list of custom metadata fields indexed for the account',
      operationId: 'metadata/list',
    },
  })
  .post('/metadata/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataAddRequest',
    response: {
      200: 'MetadataResponseData',
      401: 'InvalidKeyError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Add custom metadata field',
      description: 'Add a new custom metadata field to be indexed for the account',
      operationId: 'metadata/add',
    },
  })
  .post('/metadata/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataUpdateRequest',
    response: {
      200: 'MetadataResponseData',
      401: 'InvalidKeyError',
      404: 'MetadataNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Update custom metadata field',
      description: 'Update an existing custom metadata field',
      operationId: 'metadata/update',
    },
  })
  .post('/metadata/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataDeleteRequest',
    response: {
      200: 'MetadataResponseData',
      401: 'InvalidKeyError',
      404: 'MetadataNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Delete custom metadata field',
      description:
        'Delete an existing custom metadata field. Deletion is not instantaneous, and /metadata/list will continue to return the field until the asynchronous deletion process is complete.',
      operationId: 'metadata/delete',
    },
  })
