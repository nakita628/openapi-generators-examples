import { Elysia, t } from 'elysia'
import {
  ChatRequestSchema,
  ChatResponseSchema,
  DurationSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListModelResponseSchema,
  ListResponseSchema,
  MessageSchema,
  ModelDetailsSchema,
  OptionsSchema,
  ProcessModelResponseSchema,
  ProcessResponseSchema,
  PullRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ChatRequest: ChatRequestSchema,
    ChatResponse: ChatResponseSchema,
    Duration: DurationSchema,
    GenerateRequest: GenerateRequestSchema,
    GenerateResponse: GenerateResponseSchema,
    ListModelResponse: ListModelResponseSchema,
    ListResponse: ListResponseSchema,
    Message: MessageSchema,
    ModelDetails: ModelDetailsSchema,
    Options: OptionsSchema,
    ProcessModelResponse: ProcessModelResponseSchema,
    ProcessResponse: ProcessResponseSchema,
    PullRequest: PullRequestSchema,
    ShowRequest: ShowRequestSchema,
    ShowResponse: ShowResponseSchema,
  })
  .get('/api/version', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getServerVersionResponse200 },
    detail: {
      tags: ['server'],
      summary: 'Return the Podman Desktop AI Lab API server version',
      description: 'Return the Podman Desktop AI Lab API server version',
      operationId: 'getServerVersion',
    },
  })
  .get('/api/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListResponse' },
    detail: {
      tags: ['models'],
      summary: 'List models that are available locally',
      description: 'List models that are available locally',
      operationId: 'getModels',
    },
  })
  .post('/api/pull', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PullRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['models'],
      summary: 'Download a model from the Podman AI Lab Catalog.\n',
      description: 'Download a model from the Podman AI Lab catalog.\n',
      operationId: 'pullModel',
    },
  })
  .post('/api/show', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ShowRequest',
    response: { 200: 'ShowResponse' },
    detail: {
      tags: ['models'],
      summary:
        'Show information about a model including details, modelfile, template, \nparameters, license, and system prompt.\n',
      description:
        'Not implemented, returns an empty object - Show information about a model including details, modelfile, template, \nparameters, license, and system prompt.\n',
      operationId: 'showModel',
    },
  })
  .post('/api/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateRequest',
    response: { 200: 'GenerateResponse' },
    detail: {
      tags: ['generate'],
      summary:
        'Generate a response for a given prompt with a provided model. This is \na streaming endpoint, so there will be a series of responses. The final \nresponse object will include statistics and additional data from the \nrequest.\n',
      description:
        'Generate a response for a given prompt with a provided model. This is \na streaming endpoint, so there will be a series of responses. The \nfinal response object will include statistics and additional data from \nthe request.\n',
      operationId: 'generateResponse',
    },
  })
  .post('/api/chat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatRequest',
    response: { 200: 'ChatResponse' },
    detail: {
      tags: ['chat', 'generate'],
      summary:
        'Generate the next message in a chat with a provided model. This is a \nstreaming endpoint, so there will be a series of responses. Streaming \ncan be disabled using "stream": false. The final response object will \ninclude statistics and additional data from the request.\n',
      description:
        'Generate the next message in a chat with a provided model. This is a \nstreaming endpoint, so there will be a series of responses. Streaming \ncan be disabled using "stream": false. The final response object will \ninclude statistics and additional data from the request.\n',
      operationId: 'generateChat',
    },
  })
  .get('/api/ps', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ProcessResponse' },
    detail: {
      tags: ['models'],
      summary: 'List running models',
      description: 'List running models',
      operationId: 'getRunningModels',
    },
  })
