import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CollectionSchema,
  CollectionDefinitionSchema,
  CollectionNameSchema,
  CollectionsListSchema,
  ErrorMessageSchema,
  BadRequestResponse,
  CollectionNotFoundResponse,
  InternalErrorResponse,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      description: 'This operation returns a list of your Pinecone collections.',
      operationId: 'list_collections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollectionsListSchema)),
            },
          },
          description:
            'This operation returns a list of all the collections in your current project.',
        },
      },
      summary: 'List collections',
      tags: ['Index Operations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    describeRoute({
      description: 'This operation creates a Pinecone collection.',
      operationId: 'create_collection',
      responses: {
        '201': {
          content: {
            'text/plain': {
              example: 'Created',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The collection has been successfully created.',
        },
        '400': BadRequestResponse,
        '409': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'A collection with the name provided already exists.',
        },
        '500': InternalErrorResponse,
      },
      summary: 'Create collection',
      tags: ['Index Operations'],
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName',
    describeRoute({
      description: 'Get a description of a collection.',
      operationId: 'describe_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)) },
          },
          description:
            'This operation returns a list of all the collections in your current project.',
        },
        '404': CollectionNotFoundResponse,
        '500': InternalErrorResponse,
      },
      summary: 'Describe collection',
      tags: ['Index Operations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName',
    describeRoute({
      description: 'This operation deletes an existing collection.',
      operationId: 'delete_collection',
      responses: {
        '202': {
          content: {
            'text/plain': {
              example: 'Accepted',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The collection has been successfully deleted.',
        },
        '404': CollectionNotFoundResponse,
        '500': InternalErrorResponse,
      },
      summary: 'Delete Collection',
      tags: ['Index Operations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
