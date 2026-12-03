import { Elysia } from 'elysia'
import {
  CreateAiApiKeyRequestSchema,
  CreateAiApiKeyResponseSchema,
  CreateDeploymentRequestSchema,
  CreateModelRequestSchema,
  DeleteModelConflictResponseSchema,
  ErrorResponseSchema,
  GetAiApiKeyResponseSchema,
  GetDeploymentLogsEntrySchema,
  GetDeploymentLogsResponseSchema,
  GetDeploymentResponseSchema,
  GetInferenceEngineHelpResponseSchema,
  GetModelResponseSchema,
  InferenceEngineParameterEntrySchema,
  InferenceEngineVersionSchema,
  InstanceTypeEntrySchema,
  ListAiApiKeysResponseSchema,
  ListAiApiKeysResponseEntrySchema,
  ListAiInstanceTypesResponseSchema,
  ListDeploymentsResponseSchema,
  ListDeploymentsResponseEntrySchema,
  ListModelsResponseSchema,
  ListModelsResponseEntrySchema,
  ModelRefSchema,
  OperationSchema,
  OrgConsumptionQuotaResponseSchema,
  RevealAiApiKeyResponseSchema,
  RevealDeploymentApiKeyResponseSchema,
  RotateAiApiKeyResponseSchema,
  ScaleDeploymentRequestSchema,
  UpdateAiApiKeyRequestSchema,
  UpdateAiApiKeyResponseSchema,
  UpdateDeploymentRequestSchema,
} from '../../components/schemas'
import { AiModel } from './model'

export const ai = new Elysia()
  .model({
    CreateAiApiKeyRequest: CreateAiApiKeyRequestSchema,
    CreateAiApiKeyResponse: CreateAiApiKeyResponseSchema,
    CreateDeploymentRequest: CreateDeploymentRequestSchema,
    CreateModelRequest: CreateModelRequestSchema,
    DeleteModelConflictResponse: DeleteModelConflictResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAiApiKeyResponse: GetAiApiKeyResponseSchema,
    GetDeploymentLogsEntry: GetDeploymentLogsEntrySchema,
    GetDeploymentLogsResponse: GetDeploymentLogsResponseSchema,
    GetDeploymentResponse: GetDeploymentResponseSchema,
    GetInferenceEngineHelpResponse: GetInferenceEngineHelpResponseSchema,
    GetModelResponse: GetModelResponseSchema,
    InferenceEngineParameterEntry: InferenceEngineParameterEntrySchema,
    InferenceEngineVersion: InferenceEngineVersionSchema,
    InstanceTypeEntry: InstanceTypeEntrySchema,
    ListAiApiKeysResponse: ListAiApiKeysResponseSchema,
    ListAiApiKeysResponseEntry: ListAiApiKeysResponseEntrySchema,
    ListAiInstanceTypesResponse: ListAiInstanceTypesResponseSchema,
    ListDeploymentsResponse: ListDeploymentsResponseSchema,
    ListDeploymentsResponseEntry: ListDeploymentsResponseEntrySchema,
    ListModelsResponse: ListModelsResponseSchema,
    ListModelsResponseEntry: ListModelsResponseEntrySchema,
    ModelRef: ModelRefSchema,
    Operation: OperationSchema,
    OrgConsumptionQuotaResponse: OrgConsumptionQuotaResponseSchema,
    RevealAiApiKeyResponse: RevealAiApiKeyResponseSchema,
    RevealDeploymentApiKeyResponse: RevealDeploymentApiKeyResponseSchema,
    RotateAiApiKeyResponse: RotateAiApiKeyResponseSchema,
    ScaleDeploymentRequest: ScaleDeploymentRequestSchema,
    UpdateAiApiKeyRequest: UpdateAiApiKeyRequestSchema,
    UpdateAiApiKeyResponse: UpdateAiApiKeyResponseSchema,
    UpdateDeploymentRequest: UpdateDeploymentRequestSchema,
  })
  .get('/ai/help/inference-engine-parameters', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiModel.getInferenceEngineHelpQuery,
    response: { 200: 'GetInferenceEngineHelpResponse' },
    detail: {
      tags: ['deployment'],
      summary: 'Get inference-engine Help',
      description:
        'Get list of allowed inference engine parameters with their descriptions and allowed values',
      operationId: 'get-inference-engine-help',
    },
  })
  .get('/ai/model', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListModelsResponse' },
    detail: {
      tags: ['model'],
      summary: 'List Models',
      description: 'List Models',
      operationId: 'list-models',
    },
  })
  .post('/ai/model', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateModelRequest',
    response: { 200: 'Operation', 403: 'ErrorResponse' },
    detail: {
      tags: ['model'],
      summary: 'Create Model',
      description:
        'Model files will be downloaded from Huggingface.\n\nName must be the exact name of the model on huggingface (ex: openai/gpt-oss-120b or ggml-org/gpt-oss-120b-GGUF).\n\nIf the model is under a license then you must provide a Huggingface access token for an account that signed the license agreement',
      operationId: 'create-model',
    },
  })
  .post('/ai/deployment/:id/scale', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AiModel.scaleDeploymentParams,
    body: 'ScaleDeploymentRequest',
    response: {
      200: 'Operation',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['deployment'],
      summary: 'Scale Deployment',
      description: 'Scale Deployment',
      operationId: 'scale-deployment',
    },
  })
  .get('/ai/deployment', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiModel.listDeploymentsQuery,
    response: { 200: 'ListDeploymentsResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['deployment'],
      summary: 'List Deployments',
      description: 'List Deployments',
      operationId: 'list-deployments',
    },
  })
  .post('/ai/deployment', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeploymentRequest',
    response: {
      200: 'Operation',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['deployment'],
      summary: 'Create Deployment',
      description: 'Deploy a model on an inference server',
      operationId: 'create-deployment',
    },
  })
  .get('/ai/api-key/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.getAiApiKeyParams,
    response: { 200: 'GetAiApiKeyResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Get AI API Key',
      description: 'Get AI API key metadata',
      operationId: 'get-ai-api-key',
    },
  })
  .delete('/ai/api-key/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.deleteAiApiKeyParams,
    response: { 200: 'Operation', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Delete AI API Key',
      description: 'Delete AI API key',
      operationId: 'delete-ai-api-key',
    },
  })
  .patch('/ai/api-key/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AiModel.updateAiApiKeyParams,
    body: 'UpdateAiApiKeyRequest',
    response: {
      200: 'UpdateAiApiKeyResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Update AI API Key',
      description: 'Update AI API key name and/or scope',
      operationId: 'update-ai-api-key',
    },
  })
  .post('/ai/api-key/:id/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.rotateAiApiKeyParams,
    response: { 200: 'RotateAiApiKeyResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Rotate AI API Key',
      description: 'Rotate AI API key value',
      operationId: 'rotate-ai-api-key',
    },
  })
  .get('/ai/deployment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.getDeploymentParams,
    response: { 200: 'GetDeploymentResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['deployment'],
      summary: 'Get Deployment',
      description: 'Get Deployment details',
      operationId: 'get-deployment',
    },
  })
  .delete('/ai/deployment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.deleteDeploymentParams,
    response: {
      200: 'Operation',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['deployment'],
      summary: 'Delete Deployment',
      description: 'Delete Deployment',
      operationId: 'delete-deployment',
    },
  })
  .patch('/ai/deployment/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AiModel.updateDeploymentParams,
    body: 'UpdateDeploymentRequest',
    response: {
      200: 'Operation',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['deployment'],
      summary: 'Update Deployment',
      description: 'Update AI deployment',
      operationId: 'update-deployment',
    },
  })
  .get('/ai/instance-type', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListAiInstanceTypesResponse' },
    detail: {
      tags: ['deployment'],
      summary: 'List Instance Types',
      description:
        'List available instance types with authorization status based on GPU availability',
      operationId: 'list-ai-instance-types',
    },
  })
  .get('/ai/model/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.getModelParams,
    response: { 200: 'GetModelResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['model'],
      summary: 'Get Model',
      description: 'Get Model details',
      operationId: 'get-model',
    },
  })
  .delete('/ai/model/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.deleteModelParams,
    response: {
      200: 'Operation',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      412: 'DeleteModelConflictResponse',
    },
    detail: {
      tags: ['model'],
      summary: 'Delete Model',
      description: 'Delete Model',
      operationId: 'delete-model',
    },
  })
  .get('/ai/api-key/:id/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.revealAiApiKeyParams,
    response: { 200: 'RevealAiApiKeyResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Reveal AI API Key',
      description: 'Reveal AI API key plaintext value',
      operationId: 'reveal-ai-api-key',
    },
  })
  .get('/ai/api-key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListAiApiKeysResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] List AI API Keys',
      description: 'List AI API keys for an organization',
      operationId: 'list-ai-api-keys',
    },
  })
  .post('/ai/api-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAiApiKeyRequest',
    response: {
      200: 'CreateAiApiKeyResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Create AI API Key',
      description: 'Create a new AI API key',
      operationId: 'create-ai-api-key',
    },
  })
  .get('/ai/quota', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OrgConsumptionQuotaResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['ai-api-key'],
      summary: '[BETA] Get Organization Consumption Quota',
      description:
        'Get per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
      operationId: 'get-user-org-consumption-quota',
    },
  })
  .get('/ai/deployment/:id/api-key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AiModel.revealDeploymentApiKeyParams,
    response: { 200: 'RevealDeploymentApiKeyResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['deployment'],
      summary: 'Reveal Deployment API Key',
      description: 'Get Deployment API Key',
      operationId: 'reveal-deployment-api-key',
    },
  })
  .get('/ai/deployment/:id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AiModel.getDeploymentLogsParams,
    query: AiModel.getDeploymentLogsQuery,
    response: {
      200: 'GetDeploymentLogsResponse',
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['deployment'],
      summary: 'Get Deployment Logs',
      description:
        'Return logs for the vLLM deployment (deploy/<release-name>--deployment-vllm). Optional ?stream=true to request streaming (may not be supported).',
      operationId: 'get-deployment-logs',
    },
  })
