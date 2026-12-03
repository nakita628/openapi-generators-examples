import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorMessageSchema,
  IndexSchema,
  IndexConfigurationSchema,
  IndexDefinitionSchema,
  IndexNameSchema,
  IndexesListSchema,
  BadRequestResponse,
  IndexNotFoundResponse,
  InternalErrorResponse,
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

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    describeRoute({
      description: 'This operation returns a list of your Pinecone indexes.',
      operationId: 'list_indexes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IndexesListSchema)) },
          },
          description:
            'This operation returns a list of all the indexes that you have previously created, and which are associated with the given API key',
        },
      },
      summary: 'List indexes',
      tags: ['Index Operations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    describeRoute({
      description:
        'This operation creates a Pinecone index. You can use it to specify the measure of similarity, the dimension of vectors to be stored in the index, the numbers of replicas to use, and more.',
      operationId: 'create_index',
      responses: {
        '201': {
          content: {
            'text/plain': {
              example: 'Created',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The collection has been successfully created.',
        },
        '400': BadRequestResponse,
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) } },
          description: 'Index of given name already exists.',
        },
        '500': InternalErrorResponse,
      },
      summary: 'Create index',
      tags: ['Index Operations'],
    }),
    validator('json', toStandardSchemaV1(IndexDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexName',
    describeRoute({
      description: 'Get a description of an index.',
      operationId: 'describe_index',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IndexSchema)) } },
          description:
            'This operation returns a list of all the collections in your current project.',
        },
        '404': IndexNotFoundResponse,
        '500': InternalErrorResponse,
      },
      summary: 'Describe index',
      tags: ['Index Operations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ indexName: IndexNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexName',
    describeRoute({
      description: 'This operation deletes an existing index.',
      operationId: 'delete_index',
      responses: {
        '202': {
          content: {
            'text/plain': {
              example: 'Accepted',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The index has been successfully deleted.',
        },
        '404': IndexNotFoundResponse,
        '500': InternalErrorResponse,
      },
      summary: 'Delete Index',
      tags: ['Index Operations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ indexName: IndexNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexName',
    describeRoute({
      description: 'This operation specifies the pod type and number of replicas for an index.',
      operationId: 'configure_index',
      responses: {
        '201': {
          content: {
            'text/plain': {
              example: 'Accepted',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'The index has been successfully updated.',
        },
        '400': BadRequestResponse,
        '404': IndexNotFoundResponse,
        '500': InternalErrorResponse,
      },
      summary: 'Configure index',
      tags: ['Index Operations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ indexName: IndexNameSchema }))),
    validator('json', toStandardSchemaV1(IndexConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
