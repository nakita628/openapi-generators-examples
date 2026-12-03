import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
  UnauthorizedResponse,
  MetadataNotFoundResponse,
  ServerErrorResponse,
  ValidationErrorResponse,
} from '../components'

export const metadataHandler = new Hono()
  .post(
    '/metadata/list',
    describeRoute({
      tags: ['Metadata'],
      summary: 'List custom metadata fields',
      description: 'Get the list of custom metadata fields indexed for the account',
      operationId: 'metadata/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetadataListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MetadataListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/add',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Add custom metadata field',
      description: 'Add a new custom metadata field to be indexed for the account',
      operationId: 'metadata/add',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetadataResponseDataSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MetadataAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/update',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Update custom metadata field',
      description: 'Update an existing custom metadata field',
      operationId: 'metadata/update',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetadataResponseDataSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MetadataNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MetadataUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/delete',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Delete custom metadata field',
      description:
        'Delete an existing custom metadata field. Deletion is not instantaneous, and /metadata/list will continue to return the field until the asynchronous deletion process is complete.',
      operationId: 'metadata/delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetadataResponseDataSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MetadataNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MetadataDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
