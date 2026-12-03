import { Elysia, t } from 'elysia'
import {
  BalanceResponseSchema,
  ChatMessageSchema,
  ChatRequestSchema,
  ChatResponseSchema,
  CopyRequestSchema,
  CreateRequestSchema,
  DeleteRequestSchema,
  EmbedRequestSchema,
  EmbedResponseSchema,
  ErrorResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  IncludedBalanceSchema,
  LegacyBalanceLimitSchema,
  LegacyIncludedBalanceSchema,
  ListResponseSchema,
  LogprobSchema,
  ModelOptionsSchema,
  ModelSummarySchema,
  PsSchema,
  PsResponseSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
  StatusResponseSchema,
  ThinkValueSchema,
  ThinkingSchema,
  TokenLogprobSchema,
  ToolCallSchema,
  ToolDefinitionSchema,
  UsageBucketSchema,
  UsageGroupSchema,
  UsageMetricsSchema,
  UsageResponseSchema,
  UsageSummarySchema,
  VersionResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    BalanceResponse: BalanceResponseSchema,
    ChatMessage: ChatMessageSchema,
    ChatRequest: ChatRequestSchema,
    ChatResponse: ChatResponseSchema,
    CopyRequest: CopyRequestSchema,
    CreateRequest: CreateRequestSchema,
    DeleteRequest: DeleteRequestSchema,
    EmbedRequest: EmbedRequestSchema,
    EmbedResponse: EmbedResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    GenerateRequest: GenerateRequestSchema,
    GenerateResponse: GenerateResponseSchema,
    IncludedBalance: IncludedBalanceSchema,
    LegacyBalanceLimit: LegacyBalanceLimitSchema,
    LegacyIncludedBalance: LegacyIncludedBalanceSchema,
    ListResponse: ListResponseSchema,
    Logprob: LogprobSchema,
    ModelOptions: ModelOptionsSchema,
    ModelSummary: ModelSummarySchema,
    Ps: PsSchema,
    PsResponse: PsResponseSchema,
    PullRequest: PullRequestSchema,
    PushRequest: PushRequestSchema,
    ShowRequest: ShowRequestSchema,
    ShowResponse: ShowResponseSchema,
    StatusResponse: StatusResponseSchema,
    ThinkValue: ThinkValueSchema,
    Thinking: ThinkingSchema,
    TokenLogprob: TokenLogprobSchema,
    ToolCall: ToolCallSchema,
    ToolDefinition: ToolDefinitionSchema,
    UsageBucket: UsageBucketSchema,
    UsageGroup: UsageGroupSchema,
    UsageMetrics: UsageMetricsSchema,
    UsageResponse: UsageResponseSchema,
    UsageSummary: UsageSummarySchema,
    VersionResponse: VersionResponseSchema,
  })
  .post('/api/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateRequest',
    response: { 200: 'GenerateResponse' },
    detail: {
      tags: [],
      summary: 'Generate a response',
      description: 'Generates a response for the provided prompt',
      operationId: 'generate',
    },
  })
  .post('/api/chat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatRequest',
    response: { 200: 'ChatResponse' },
    detail: {
      tags: [],
      summary: 'Generate a chat message',
      description:
        'Generate the next chat message in a conversation between a user and an assistant.',
      operationId: 'chat',
    },
  })
  .post('/api/embed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbedRequest',
    response: { 200: 'EmbedResponse' },
    detail: {
      tags: [],
      summary: 'Generate embeddings',
      description: 'Creates vector embeddings representing the input text',
      operationId: 'embed',
    },
  })
  .get('/api/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListResponse' },
    detail: {
      tags: [],
      summary: 'List models',
      description: 'Fetch a list of models and their details',
      operationId: 'list',
    },
  })
  .get('/api/ps', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PsResponse' },
    detail: {
      tags: [],
      summary: 'List running models',
      description: 'Retrieve a list of models that are currently running',
      operationId: 'ps',
    },
  })
  .post('/api/show', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ShowRequest',
    response: { 200: 'ShowResponse' },
    detail: { tags: [], summary: 'Show model details', operationId: 'show' },
  })
  .post('/api/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRequest',
    response: { 200: 'StatusResponse' },
    detail: { tags: [], summary: 'Create a model', operationId: 'create' },
  })
  .post('/api/blobs/:digest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createBlobParams,
    body: ApiModel.createBlobBody,
    response: { 200: t.Void(), 201: t.Void(), 400: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: [], summary: 'Push a blob', operationId: 'createBlob' },
  })
  .head('/api/blobs/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.headBlobParams,
    response: { 200: t.Void(), 400: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: [], summary: 'Check if a blob exists', operationId: 'headBlob' },
  })
  .post('/api/copy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CopyRequest',
    response: { 200: 'StatusResponse', 400: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: [], summary: 'Copy a model', operationId: 'copy' },
  })
  .post('/api/pull', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PullRequest',
    response: { 200: 'StatusResponse' },
    detail: { tags: [], summary: 'Pull a model', operationId: 'pull' },
  })
  .post('/api/push', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PushRequest',
    response: { 200: 'StatusResponse' },
    detail: { tags: [], summary: 'Push a model', operationId: 'push' },
  })
  .delete('/api/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteRequest',
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Delete a model', operationId: 'delete' },
  })
  .get('/api/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionResponse' },
    detail: {
      tags: [],
      summary: 'Get version',
      description: 'Retrieve the version of the Ollama',
      operationId: 'version',
    },
  })
  .get('/api/usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.usageQuery,
    response: {
      200: 'UsageResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Cloud usage',
      description: 'Usage statistics for cloud inference, web search, and web fetch.',
      operationId: 'usage',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/api/balance', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'BalanceResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Balance',
      description: 'Check your remaining usage credits.',
      operationId: 'balance',
      security: [{ bearerAuth: [] }],
    },
  })
