import { Elysia } from 'elysia'
import {
  OpenAIChatCompletionRequestSchema,
  OpenAIChatCompletionResponseSchema,
  OpenAIErrorResponseSchema,
  OpenAIMessageSchema,
  OpenAIModelSchema,
  OpenAIModelListResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    OpenAIChatCompletionRequest: OpenAIChatCompletionRequestSchema,
    OpenAIChatCompletionResponse: OpenAIChatCompletionResponseSchema,
    OpenAIErrorResponse: OpenAIErrorResponseSchema,
    OpenAIMessage: OpenAIMessageSchema,
    OpenAIModel: OpenAIModelSchema,
    OpenAIModelListResponse: OpenAIModelListResponseSchema,
  })
  .get('/v1/models', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenAIModelListResponse', 500: 'OpenAIErrorResponse' },
    detail: {
      tags: ['openai'],
      summary: 'List the locally available models in the OpenAI API format',
      description:
        'List the models that are available locally, in the OpenAI API format.\nThis is the OpenAI-compatible equivalent of /api/tags: it lists the\nmodels downloaded by the user, whether their inference server is\nrunning or not.\n',
      operationId: 'listOpenAIModels',
    },
  })
  .post('/v1/chat/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OpenAIChatCompletionRequest',
    response: {
      200: 'OpenAIChatCompletionResponse',
      400: 'OpenAIErrorResponse',
      404: 'OpenAIErrorResponse',
      413: 'OpenAIErrorResponse',
      500: 'OpenAIErrorResponse',
      502: 'OpenAIErrorResponse',
    },
    detail: {
      tags: ['openai', 'chat', 'generate'],
      summary: 'Create a chat completion in the OpenAI API format',
      description:
        "Create a chat completion for a provided model, in the OpenAI API\nformat. The inference server for the model is created and started if\nnecessary. The request is forwarded as is to the inference server's\nOpenAI endpoint (only the model field is rewritten), so any OpenAI\nchat completion field (tools, tool_choice, temperature, max_tokens,\nstream_options, ...) is passed through, and the inference server\nresponse (including streaming server-sent events) is returned\nunchanged.\n",
      operationId: 'createOpenAIChatCompletion',
    },
  })
