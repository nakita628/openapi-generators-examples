import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  ConversationModelCreateSchemaSchema,
  ConversationModelSchemaSchema,
  ConversationModelUpdateSchemaSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    ConversationModelCreateSchema: ConversationModelCreateSchemaSchema,
    ConversationModelSchema: ConversationModelSchemaSchema,
    ConversationModelUpdateSchema: ConversationModelUpdateSchemaSchema,
  })
  .get('/conversations/models', () => { throw new Error('Not implemented') }, {
    response: { 200: ConversationsModel.retrieveAllConversationModelsResponse200 },
    detail: {
      tags: ['conversations'],
      summary: 'List all conversation models',
      description: 'Retrieve all conversation models',
      operationId: 'retrieveAllConversationModels',
    },
  })
  .post('/conversations/models', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConversationModelCreateSchema',
    response: { 201: 'ConversationModelSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['conversations'],
      summary: 'Create a conversation model',
      description: 'Create a Conversation Model',
      operationId: 'createConversationModel',
    },
  })
  .get('/conversations/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.retrieveConversationModelParams,
    response: { 200: 'ConversationModelSchema' },
    detail: {
      tags: ['conversations'],
      summary: 'Retrieve a conversation model',
      description: 'Retrieve a conversation model',
      operationId: 'retrieveConversationModel',
    },
  })
  .put('/conversations/models/:modelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.updateConversationModelParams,
    body: 'ConversationModelUpdateSchema',
    response: { 200: 'ConversationModelSchema' },
    detail: {
      tags: ['conversations'],
      summary: 'Update a conversation model',
      description: 'Update a conversation model',
      operationId: 'updateConversationModel',
    },
  })
  .delete('/conversations/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.deleteConversationModelParams,
    response: { 200: 'ConversationModelSchema' },
    detail: {
      tags: ['conversations'],
      summary: 'Delete a conversation model',
      description: 'Delete a conversation model',
      operationId: 'deleteConversationModel',
    },
  })
