import { Elysia } from 'elysia'
import {
  ChatRequestSchema,
  ChatTokenizeResponseSchema,
  ErrorResponseSchema,
  FunctionDefinitionSchema,
  FunctionNameSchema,
  GrammarTypeSchema,
  JsonSchemaConfigSchema,
  MessageSchema,
  MessageBodySchema,
  MessageChunkSchema,
  MessageContentSchema,
  SimpleTokenSchema,
  StreamOptionsSchema,
  TokenizeResponseSchema,
  ToolSchema,
  ToolCallSchema,
  ToolChoiceSchema,
  UrlSchema,
} from '../../components/schemas'
import { ChatTokenizeModel } from './model'

export const chatTokenize = new Elysia()
  .model({
    ChatRequest: ChatRequestSchema,
    ChatTokenizeResponse: ChatTokenizeResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    FunctionDefinition: FunctionDefinitionSchema,
    FunctionName: FunctionNameSchema,
    GrammarType: GrammarTypeSchema,
    JsonSchemaConfig: JsonSchemaConfigSchema,
    Message: MessageSchema,
    MessageBody: MessageBodySchema,
    MessageChunk: MessageChunkSchema,
    MessageContent: MessageContentSchema,
    SimpleToken: SimpleTokenSchema,
    StreamOptions: StreamOptionsSchema,
    TokenizeResponse: TokenizeResponseSchema,
    Tool: ToolSchema,
    ToolCall: ToolCallSchema,
    ToolChoice: ToolChoiceSchema,
    Url: UrlSchema,
  })
  .post('/chat_tokenize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatRequest',
    response: { 200: 'ChatTokenizeResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Template and tokenize ChatRequest',
      operationId: 'get_chat_tokenize',
    },
  })
