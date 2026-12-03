import { Elysia } from 'elysia'
import {
  ChatCompletionRequestSchema,
  ChatMessageSchema,
  HTTPValidationErrorSchema,
  ToolExecuteRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ChatModel } from './model'

export const chat = new Elysia()
  .model({
    ChatCompletionRequest: ChatCompletionRequestSchema,
    ChatMessage: ChatMessageSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ToolExecuteRequest: ToolExecuteRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/chat/tools', () => { throw new Error('Not implemented') }, {
    response: { 200: ChatModel.get_tools_chat_tools_getResponse200 },
    detail: {
      tags: ['Chat'],
      summary: 'Get available tools',
      description:
        '**Access:** Admin role required.\n\nReturns OpenAI-compatible tool definitions for function calling.',
      operationId: 'get_tools_chat_tools_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/chat/execute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ToolExecuteRequest',
    response: {
      200: ChatModel.execute_tool_chat_execute_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Chat'],
      summary: 'Execute a tool',
      description: '**Access:** Admin role required.\n\nExecute a tool function call from an LLM.',
      operationId: 'execute_tool_chat_execute_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/chat/completion', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatCompletionRequest',
    response: {
      200: ChatModel.chat_completion_chat_completion_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Chat'],
      summary: 'Chat completion with tool calling',
      description:
        '**Access:** Admin role required.\n\nSend a chat message to the configured GenAI provider with tool calling support. The LLM can call Frigate tools to answer questions about your cameras and events.',
      operationId: 'chat_completion_chat_completion_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
