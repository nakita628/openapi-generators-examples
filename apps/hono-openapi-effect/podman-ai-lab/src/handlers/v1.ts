import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OpenAIModelListResponseSchema,
  OpenAIChatCompletionRequestSchema,
  OpenAIChatCompletionResponseSchema,
  OpenAIErrorResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/models',
    describeRoute({
      operationId: 'listOpenAIModels',
      tags: ['openai'],
      description:
        'List the models that are available locally, in the OpenAI API format.\nThis is the OpenAI-compatible equivalent of /api/tags: it lists the\nmodels downloaded by the user, whether their inference server is\nrunning or not.\n',
      summary: 'List the locally available models in the OpenAI API format',
      responses: {
        '200': {
          description: 'The models were successfully fetched',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIModelListResponseSchema)),
            },
          },
        },
        '500': {
          description: 'The models could not be fetched',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/completions',
    describeRoute({
      operationId: 'createOpenAIChatCompletion',
      tags: ['openai', 'chat', 'generate'],
      description:
        "Create a chat completion for a provided model, in the OpenAI API\nformat. The inference server for the model is created and started if\nnecessary. The request is forwarded as is to the inference server's\nOpenAI endpoint (only the model field is rewritten), so any OpenAI\nchat completion field (tools, tool_choice, temperature, max_tokens,\nstream_options, ...) is passed through, and the inference server\nresponse (including streaming server-sent events) is returned\nunchanged.\n",
      summary: 'Create a chat completion in the OpenAI API format',
      responses: {
        '200': {
          description:
            'The completion was successfully generated. When stream is true the\nresponse is a stream of server-sent events terminated by a\n"data: [DONE]" event\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIChatCompletionResponseSchema)),
            },
            'text/event-stream': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '400': {
          description: 'The request is invalid (malformed body or missing model)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'The model does not exist or has not been downloaded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIErrorResponseSchema)),
            },
          },
        },
        '413': {
          description: 'The request body is too large',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'The inference server could not be created or started',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIErrorResponseSchema)),
            },
          },
        },
        '502': {
          description: 'The inference server could not be reached',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenAIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OpenAIChatCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
