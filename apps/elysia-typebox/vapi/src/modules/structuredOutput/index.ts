import { Elysia } from 'elysia'
import {
  AnthropicThinkingConfigSchema,
  AssistantManagedConflictResponseDTOSchema,
  AssistantManagedVapiAgentsDTOSchema,
  ComplianceOverrideSchema,
  CreateStructuredOutputDTOSchema,
  EndedReasonConditionSchema,
  JsonSchemaSchema,
  MinCallDurationConditionSchema,
  MinMessagesConditionSchema,
  OpenAIMessageSchema,
  PaginationMetaSchema,
  SkippedStructuredOutputSchema,
  StructuredOutputSchema,
  StructuredOutputPaginatedResponseSchema,
  StructuredOutputRerunResponseSchema,
  StructuredOutputRunDTOSchema,
  StructuredOutputRunPreviewResponseSchema,
  StructuredOutputRunResultSchema,
  UpdateStructuredOutputDTOSchema,
  WorkflowAnthropicBedrockModelSchema,
  WorkflowAnthropicModelSchema,
  WorkflowCustomModelSchema,
  WorkflowGoogleModelSchema,
  WorkflowOpenAIModelSchema,
} from '../../components/schemas'
import { StructuredOutputModel } from './model'

export const structuredOutput = new Elysia()
  .model({
    AnthropicThinkingConfig: AnthropicThinkingConfigSchema,
    AssistantManagedConflictResponseDTO: AssistantManagedConflictResponseDTOSchema,
    AssistantManagedVapiAgentsDTO: AssistantManagedVapiAgentsDTOSchema,
    ComplianceOverride: ComplianceOverrideSchema,
    CreateStructuredOutputDTO: CreateStructuredOutputDTOSchema,
    EndedReasonCondition: EndedReasonConditionSchema,
    JsonSchema: JsonSchemaSchema,
    MinCallDurationCondition: MinCallDurationConditionSchema,
    MinMessagesCondition: MinMessagesConditionSchema,
    OpenAIMessage: OpenAIMessageSchema,
    PaginationMeta: PaginationMetaSchema,
    SkippedStructuredOutput: SkippedStructuredOutputSchema,
    StructuredOutput: StructuredOutputSchema,
    StructuredOutputPaginatedResponse: StructuredOutputPaginatedResponseSchema,
    StructuredOutputRerunResponse: StructuredOutputRerunResponseSchema,
    StructuredOutputRunDTO: StructuredOutputRunDTOSchema,
    StructuredOutputRunPreviewResponse: StructuredOutputRunPreviewResponseSchema,
    StructuredOutputRunResult: StructuredOutputRunResultSchema,
    UpdateStructuredOutputDTO: UpdateStructuredOutputDTOSchema,
    WorkflowAnthropicBedrockModel: WorkflowAnthropicBedrockModelSchema,
    WorkflowAnthropicModel: WorkflowAnthropicModelSchema,
    WorkflowCustomModel: WorkflowCustomModelSchema,
    WorkflowGoogleModel: WorkflowGoogleModelSchema,
    WorkflowOpenAIModel: WorkflowOpenAIModelSchema,
  })
  .get('/structured-output', ({ query }) => { throw new Error('Not implemented') }, {
    query: StructuredOutputModel.StructuredOutputController_findAllQuery,
    response: { 200: 'StructuredOutputPaginatedResponse' },
    detail: {
      tags: ['Structured Outputs'],
      summary: 'List Structured Outputs',
      operationId: 'StructuredOutputController_findAll',
      security: [{ bearer: [] }],
    },
  })
  .post('/structured-output', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateStructuredOutputDTO',
    response: { 201: 'StructuredOutput', 409: 'AssistantManagedConflictResponseDTO' },
    detail: {
      tags: ['Structured Outputs'],
      summary: 'Create Structured Output',
      operationId: 'StructuredOutputController_create',
      security: [{ bearer: [] }],
    },
  })
  .get('/structured-output/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StructuredOutputModel.StructuredOutputController_findOneParams,
    response: { 200: 'StructuredOutput' },
    detail: {
      tags: ['Structured Outputs'],
      summary: 'Get Structured Output',
      operationId: 'StructuredOutputController_findOne',
      security: [{ bearer: [] }],
    },
  })
  .delete('/structured-output/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StructuredOutputModel.StructuredOutputController_removeParams,
    response: { 200: 'StructuredOutput', 409: 'AssistantManagedConflictResponseDTO' },
    detail: {
      tags: ['Structured Outputs'],
      summary: 'Delete Structured Output',
      operationId: 'StructuredOutputController_remove',
      security: [{ bearer: [] }],
    },
  })
  .patch('/structured-output/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: StructuredOutputModel.StructuredOutputController_updateParams,
    query: StructuredOutputModel.StructuredOutputController_updateQuery,
    body: 'UpdateStructuredOutputDTO',
    response: { 200: 'StructuredOutput', 409: 'AssistantManagedConflictResponseDTO' },
    detail: {
      tags: ['Structured Outputs'],
      summary: 'Update Structured Output',
      operationId: 'StructuredOutputController_update',
      security: [{ bearer: [] }],
    },
  })
  .post('/structured-output/run', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StructuredOutputRunDTO',
    response: {
      200: StructuredOutputModel.StructuredOutputController_runResponse200,
      201: StructuredOutputModel.StructuredOutputController_runResponse201,
    },
    detail: {
      tags: ['Structured Outputs'],
      summary: 'Run Structured Output',
      operationId: 'StructuredOutputController_run',
      security: [{ bearer: [] }],
    },
  })
