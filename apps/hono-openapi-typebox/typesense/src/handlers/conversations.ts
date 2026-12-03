import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseSchema,
  ConversationModelCreateSchemaSchema,
  ConversationModelUpdateSchemaSchema,
  ConversationModelSchemaSchema,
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

export const conversationsHandler = new Hono()
  .get(
    '/conversations/models',
    describeRoute({
      description: 'Retrieve all conversation models',
      operationId: 'retrieveAllConversationModels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationModelSchemaSchema))),
            },
          },
          description: 'List of all conversation models',
        },
      },
      summary: 'List all conversation models',
      tags: ['conversations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/models',
    describeRoute({
      summary: 'Create a conversation model',
      description: 'Create a Conversation Model',
      operationId: 'createConversationModel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversationModelSchemaSchema)),
            },
          },
          description: 'Created Conversation Model',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'Bad request, see error message for details',
        },
      },
      tags: ['conversations'],
    }),
    validator('json', toStandardSchemaV1(ConversationModelCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/models/:modelId',
    describeRoute({
      description: 'Retrieve a conversation model',
      operationId: 'retrieveConversationModel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversationModelSchemaSchema)),
            },
          },
          description: 'A conversation model',
        },
      },
      summary: 'Retrieve a conversation model',
      tags: ['conversations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/models/:modelId',
    describeRoute({
      description: 'Update a conversation model',
      operationId: 'updateConversationModel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversationModelSchemaSchema)),
            },
          },
          description: 'The conversation model was successfully updated',
        },
      },
      summary: 'Update a conversation model',
      tags: ['conversations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
    validator('json', toStandardSchemaV1(ConversationModelUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/models/:modelId',
    describeRoute({
      description: 'Delete a conversation model',
      operationId: 'deleteConversationModel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversationModelSchemaSchema)),
            },
          },
          description: 'The conversation model was successfully deleted',
        },
      },
      summary: 'Delete a conversation model',
      tags: ['conversations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
