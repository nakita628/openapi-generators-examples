import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AgentThinkModelsV1ResponseSchema,
  ErrorResponseSchema,
  CreateAgentConfigurationV1RequestSchema,
  CreateAgentConfigurationV1ResponseSchema,
  AgentConfigurationV1Schema,
  ListAgentConfigurationsV1ResponseSchema,
  UpdateAgentMetadataV1RequestSchema,
  DeleteAgentConfigurationV1ResponseSchema,
  CreateAgentVariableV1RequestSchema,
  AgentVariableV1Schema,
  ListAgentVariablesV1ResponseSchema,
  UpdateAgentVariableV1RequestSchema,
  DeleteAgentVariableV1ResponseSchema,
  V1ListenPostParametersCallbackMethodSchema,
  V1ListenPostParametersSummarize0Schema,
  V1ListenPostParametersCustomTopicModeSchema,
  V1ListenPostParametersCustomIntentModeSchema,
  V1ListenPostParametersDiarizeModelSchema,
  V1ListenPostParametersEncodingSchema,
  V1ListenPostParametersModel0Schema,
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
  V1ListenPostParametersVersion0Schema,
  ListenV1RequestUrlSchema,
  ListenV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  V1SpeakPostParametersCallbackMethodSchema,
  V1SpeakPostParametersBitRate0Schema,
  V1SpeakPostParametersContainer0Schema,
  V1SpeakPostParametersContainer1Schema,
  V1SpeakPostParametersContainer2Schema,
  V1SpeakPostParametersContainer3Schema,
  V1SpeakPostParametersContainer4Schema,
  V1SpeakPostParametersEncoding0Schema,
  V1SpeakPostParametersEncoding1Schema,
  V1SpeakPostParametersEncoding2Schema,
  V1SpeakPostParametersEncoding3Schema,
  V1SpeakPostParametersEncoding4Schema,
  V1SpeakPostParametersEncoding5Schema,
  V1SpeakPostParametersEncoding6Schema,
  V1SpeakPostParametersModelSchema,
  V1SpeakPostParametersSampleRate0Schema,
  V1SpeakPostParametersSampleRate1Schema,
  V1SpeakPostParametersSampleRate2Schema,
  V1SpeakPostParametersSampleRate3Schema,
  V1SpeakPostParametersSampleRate4Schema,
  SpeakV1RequestSchema,
  SpeakV1AudioGenerateResponse200Schema,
  V1ReadPostParametersCallbackMethodSchema,
  V1ReadPostParametersSummarize0Schema,
  V1ReadPostParametersCustomTopicModeSchema,
  V1ReadPostParametersCustomIntentModeSchema,
  ReadV1RequestSchema,
  ReadV1ResponseSchema,
  ListProjectsV1ResponseSchema,
  GetProjectV1ResponseSchema,
  UpdateProjectV1RequestSchema,
  UpdateProjectV1ResponseSchema,
  DeleteProjectV1ResponseSchema,
  LeaveProjectV1ResponseSchema,
  ListModelsV1ResponseSchema,
  GetModelV1ResponseSchema,
  V1ProjectsProjectIdKeysGetParametersStatusSchema,
  ListProjectKeysV1ResponseSchema,
  CreateKeyV1RequestSchema,
  CreateKeyV1ResponseSchema,
  GetProjectKeyV1ResponseSchema,
  DeleteProjectKeyV1ResponseSchema,
  ListProjectMembersV1ResponseSchema,
  DeleteProjectMemberV1ResponseSchema,
  ListProjectMemberScopesV1ResponseSchema,
  UpdateProjectMemberScopesV1RequestSchema,
  UpdateProjectMemberScopesV1ResponseSchema,
  ListProjectInvitesV1ResponseSchema,
  CreateProjectInviteV1RequestSchema,
  CreateProjectInviteV1ResponseSchema,
  DeleteProjectInviteV1ResponseSchema,
  V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
  V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
  V1ProjectsProjectIdRequestsGetParametersMethodSchema,
  V1ProjectsProjectIdRequestsGetParametersStatusSchema,
  ListProjectRequestsV1ResponseSchema,
  GetProjectRequestV1ResponseSchema,
  V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageGetParametersMethodSchema,
  UsageV1ResponseSchema,
  UsageFieldsV1ResponseSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
  UsageBreakdownV1ResponseSchema,
  ListProjectBalancesV1ResponseSchema,
  GetProjectBalanceV1ResponseSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
  BillingBreakdownV1ResponseSchema,
  ListBillingFieldsV1ResponseSchema,
  ListProjectPurchasesV1ResponseSchema,
  ListProjectDistributionCredentialsV1ResponseSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
  CreateProjectDistributionCredentialsV1RequestSchema,
  CreateProjectDistributionCredentialsV1ResponseSchema,
  GetProjectDistributionCredentialsV1ResponseSchema,
  GrantV1RequestSchema,
  GrantV1ResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/agent/settings/think/models',
    describeRoute({
      operationId: 'models_list',
      summary: 'List Agent Think Models',
      description: 'Retrieves the available think models that can be used for AI agent processing',
      tags: ['models'],
      responses: {
        '200': {
          description: 'List of available think models',
          content: { 'application/json': { schema: resolver(AgentThinkModelsV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      servers: [{ url: 'https://agent.deepgram.com', description: 'Production' }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agents',
    describeRoute({
      operationId: 'configurations_list',
      summary: 'List Agent Configurations',
      description:
        'Returns all agent configurations for the specified project. Configurations are returned in their uninterpolated form—template variable placeholders appear as-is rather than with their substituted values.',
      tags: ['configurations'],
      responses: {
        '200': {
          description: 'A list of agent configurations',
          content: {
            'application/json': { schema: resolver(ListAgentConfigurationsV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/agents',
    describeRoute({
      operationId: 'configurations_create',
      summary: 'Create an Agent Configuration',
      description:
        'Creates a new reusable agent configuration. The `config` field must be a valid JSON string representing the `agent` block of a Settings message. The returned `agent_id` can be passed in place of the full `agent` object in future Settings messages.',
      tags: ['configurations'],
      responses: {
        '200': {
          description: 'Agent configuration created successfully',
          content: {
            'application/json': { schema: resolver(CreateAgentConfigurationV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator('json', CreateAgentConfigurationV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agents/:agent_id',
    describeRoute({
      operationId: 'configurations_get',
      summary: 'Get an Agent Configuration',
      description: 'Returns the specified agent configuration in its uninterpolated form',
      tags: ['configurations'],
      responses: {
        '200': {
          description: 'An agent configuration',
          content: { 'application/json': { schema: resolver(AgentConfigurationV1Schema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_id/agents/:agent_id',
    describeRoute({
      operationId: 'configurations_update',
      summary: 'Update Agent Metadata',
      description:
        'Updates the metadata associated with an agent configuration. The config itself is immutable—to change the configuration, delete the existing agent and create a new one.',
      tags: ['configurations'],
      responses: {
        '200': {
          description: 'Agent configuration updated',
          content: { 'application/json': { schema: resolver(AgentConfigurationV1Schema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), agent_id: z.string() })),
    validator('json', UpdateAgentMetadataV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/agents/:agent_id',
    describeRoute({
      operationId: 'configurations_delete',
      summary: 'Delete an Agent Configuration',
      description:
        'Deletes the specified agent configuration. Deleting an agent configuration can cause a production outage if your service references this agent UUID. Migrate all active sessions to a new configuration before deleting.',
      tags: ['configurations'],
      responses: {
        '200': {
          description: 'Agent configuration deleted',
          content: {
            'application/json': { schema: resolver(DeleteAgentConfigurationV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agent-variables',
    describeRoute({
      operationId: 'variables_list',
      summary: 'List Agent Variables',
      description: 'Returns all template variables for the specified project',
      tags: ['variables'],
      responses: {
        '200': {
          description: 'A list of agent variables',
          content: { 'application/json': { schema: resolver(ListAgentVariablesV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/agent-variables',
    describeRoute({
      operationId: 'variables_create',
      summary: 'Create an Agent Variable',
      description:
        'Creates a new template variable. Variables follow the `DG_<VARIABLE_NAME>` naming format and can substitute any JSON value in an agent configuration.',
      tags: ['variables'],
      responses: {
        '200': {
          description: 'Agent variable created successfully',
          content: { 'application/json': { schema: resolver(AgentVariableV1Schema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator('json', CreateAgentVariableV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    describeRoute({
      operationId: 'variables_get',
      summary: 'Get an Agent Variable',
      description: 'Returns the specified template variable',
      tags: ['variables'],
      responses: {
        '200': {
          description: 'An agent variable',
          content: { 'application/json': { schema: resolver(AgentVariableV1Schema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), variable_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    describeRoute({
      operationId: 'variables_delete',
      summary: 'Delete an Agent Variable',
      description: 'Deletes the specified template variable',
      tags: ['variables'],
      responses: {
        '200': {
          description: 'Agent variable deleted',
          content: {
            'application/json': { schema: resolver(DeleteAgentVariableV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), variable_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    describeRoute({
      operationId: 'variables_update',
      summary: 'Update an Agent Variable',
      description: 'Updates the value of an existing template variable',
      tags: ['variables'],
      responses: {
        '200': {
          description: 'Agent variable updated',
          content: { 'application/json': { schema: resolver(AgentVariableV1Schema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), variable_id: z.string() })),
    validator('json', UpdateAgentVariableV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/listen',
    describeRoute({
      operationId: 'media_transcribe',
      summary: 'Transcribe and analyze pre-recorded audio and video',
      description: "Transcribe audio and video using Deepgram's speech-to-text REST API",
      tags: ['media'],
      responses: {
        '200': {
          description:
            'Returns either transcription results, or a request_id when using a callback.',
          content: {
            'application/json': { schema: resolver(ListenV1MediaTranscribeResponse200Schema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ListenV1ResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1ListenPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        extra: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        sentiment: z.stringbool().default(false).exactOptional(),
        summarize: z
          .union([V1ListenPostParametersSummarize0Schema, z.stringbool().default(false)])
          .exactOptional(),
        tag: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        topics: z.stringbool().default(false).exactOptional(),
        custom_topic: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        custom_topic_mode:
          V1ListenPostParametersCustomTopicModeSchema.default('extended').exactOptional(),
        intents: z.stringbool().default(false).exactOptional(),
        custom_intent: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        custom_intent_mode:
          V1ListenPostParametersCustomIntentModeSchema.default('extended').exactOptional(),
        detect_entities: z.stringbool().default(false).exactOptional(),
        detect_language: z
          .union([
            z.stringbool().default(false),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        diarize: z.stringbool().default(false).exactOptional(),
        diarize_model: V1ListenPostParametersDiarizeModelSchema.exactOptional(),
        dictation: z.stringbool().default(false).exactOptional(),
        encoding: V1ListenPostParametersEncodingSchema.exactOptional(),
        filler_words: z.stringbool().default(false).exactOptional(),
        keyterm: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        keywords: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        language: z.string().default('en').exactOptional(),
        language_hint: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        measurements: z.stringbool().default(false).exactOptional(),
        model: z
          .union([V1ListenPostParametersModel0Schema, z.string()])
          .default('base-general')
          .exactOptional(),
        multichannel: z.stringbool().default(false).exactOptional(),
        numerals: z.stringbool().default(false).exactOptional(),
        paragraphs: z.stringbool().default(false).exactOptional(),
        profanity_filter: z.stringbool().default(false).exactOptional(),
        punctuate: z.stringbool().default(false).exactOptional(),
        redact: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(V1ListenPostParametersRedactSchemaOneOf1ItemsSchema),
            ),
          ])
          .default('false')
          .exactOptional(),
        redact_usage: z.stringbool().default(false).exactOptional(),
        replace: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        search: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        smart_format: z.stringbool().default(false).exactOptional(),
        utterances: z.stringbool().default(false).exactOptional(),
        utt_split: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0.8)
          .exactOptional(),
        version: z
          .union([V1ListenPostParametersVersion0Schema, z.string()])
          .default('latest')
          .exactOptional(),
        mip_opt_out: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator('json', ListenV1RequestUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speak',
    describeRoute({
      operationId: 'audio_generate',
      summary: 'Text to Speech transformation',
      description: "Convert text into natural-sounding speech using Deepgram's TTS REST API",
      tags: ['audio'],
      responses: {
        '200': {
          description: 'Successful text-to-speech transformation',
          content: {
            'application/json': { schema: resolver(SpeakV1AudioGenerateResponse200Schema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1SpeakPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        mip_opt_out: z.stringbool().default(false).exactOptional(),
        tag: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        bit_rate: z
          .union([
            V1SpeakPostParametersBitRate0Schema,
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number().min(4000).max(650000),
            ),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number().min(4000).max(192000),
            ),
          ])
          .default(48000)
          .exactOptional(),
        container: z
          .union([
            V1SpeakPostParametersContainer0Schema,
            V1SpeakPostParametersContainer1Schema,
            V1SpeakPostParametersContainer2Schema,
            V1SpeakPostParametersContainer3Schema,
            V1SpeakPostParametersContainer4Schema,
          ])
          .default('wav')
          .exactOptional(),
        encoding: z
          .union([
            V1SpeakPostParametersEncoding0Schema,
            V1SpeakPostParametersEncoding1Schema,
            V1SpeakPostParametersEncoding2Schema,
            V1SpeakPostParametersEncoding3Schema,
            V1SpeakPostParametersEncoding4Schema,
            V1SpeakPostParametersEncoding5Schema,
            V1SpeakPostParametersEncoding6Schema,
          ])
          .default('mp3')
          .exactOptional(),
        model: V1SpeakPostParametersModelSchema.default('aura-asteria-en').exactOptional(),
        sample_rate: z
          .union([
            V1SpeakPostParametersSampleRate0Schema,
            V1SpeakPostParametersSampleRate1Schema,
            V1SpeakPostParametersSampleRate2Schema,
            V1SpeakPostParametersSampleRate3Schema,
            V1SpeakPostParametersSampleRate4Schema,
          ])
          .default(24000)
          .exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0.7).max(1.5),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    validator('json', SpeakV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/read',
    describeRoute({
      operationId: 'text_analyze',
      summary: 'Analyze text content',
      description: 'Analyze text content using Deepgrams text analysis API',
      tags: ['text'],
      responses: {
        '200': {
          description: 'Successful text analysis',
          content: { 'application/json': { schema: resolver(ReadV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1ReadPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        sentiment: z.stringbool().default(false).exactOptional(),
        summarize: z
          .union([V1ReadPostParametersSummarize0Schema, z.stringbool().default(false)])
          .exactOptional(),
        tag: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        topics: z.stringbool().default(false).exactOptional(),
        custom_topic: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        custom_topic_mode:
          V1ReadPostParametersCustomTopicModeSchema.default('extended').exactOptional(),
        intents: z.stringbool().default(false).exactOptional(),
        custom_intent: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        custom_intent_mode:
          V1ReadPostParametersCustomIntentModeSchema.default('extended').exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    ),
    validator('json', ReadV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    describeRoute({
      operationId: 'projects_list',
      summary: 'List Projects',
      description: 'Retrieves basic information about the projects associated with the API key',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'A list of projects',
          content: { 'application/json': { schema: resolver(ListProjectsV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id',
    describeRoute({
      operationId: 'projects_get',
      summary: 'Get a Project',
      description: 'Retrieves information about the specified project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'A project',
          content: { 'application/json': { schema: resolver(GetProjectV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id',
    describeRoute({
      operationId: 'projects_delete',
      summary: 'Delete a Project',
      description: 'Deletes the specified project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'A project',
          content: { 'application/json': { schema: resolver(DeleteProjectV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_id',
    describeRoute({
      operationId: 'projects_update',
      summary: 'Update a Project',
      description: 'Updates the name or other properties of an existing project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'A project',
          content: { 'application/json': { schema: resolver(UpdateProjectV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator('json', UpdateProjectV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/leave',
    describeRoute({
      operationId: 'projects_leave',
      summary: 'Leave a Project',
      description: 'Removes the authenticated account from the specific project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'Successfully removed account from project',
          content: { 'application/json': { schema: resolver(LeaveProjectV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/models',
    describeRoute({
      operationId: 'models_list_2',
      summary: 'List Project Models',
      description:
        'Returns metadata on all the latest models that a specific project has access to, including non-public models',
      tags: ['models'],
      responses: {
        '200': {
          description: 'A list of models',
          content: { 'application/json': { schema: resolver(ListModelsV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator('query', z.object({ include_outdated: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/models/:model_id',
    describeRoute({
      operationId: 'models_get',
      summary: 'Get a Project Model',
      description: 'Returns metadata for a specific model',
      tags: ['models'],
      responses: {
        '200': {
          description: 'A model object that can be either STT or TTS',
          content: { 'application/json': { schema: resolver(GetModelV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), model_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    describeRoute({
      operationId: 'models_list_3',
      summary: 'List Models',
      description:
        'Returns metadata on all the latest public models. To retrieve custom models, use Get Project Models.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'A list of models',
          content: { 'application/json': { schema: resolver(ListModelsV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('query', z.object({ include_outdated: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models/:model_id',
    describeRoute({
      operationId: 'models_get_2',
      summary: 'Get a specific Model',
      description: 'Returns metadata for a specific public model',
      tags: ['models'],
      responses: {
        '200': {
          description: 'A model object that can be either STT or TTS',
          content: { 'application/json': { schema: resolver(GetModelV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ model_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/keys',
    describeRoute({
      operationId: 'keys_list',
      summary: 'List Project Keys',
      description: 'Retrieves all API keys associated with the specified project',
      tags: ['keys'],
      responses: {
        '200': {
          description: 'A list of API keys',
          content: { 'application/json': { schema: resolver(ListProjectKeysV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({ status: V1ProjectsProjectIdKeysGetParametersStatusSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/keys',
    describeRoute({
      operationId: 'keys_create',
      summary: 'Create a Project Key',
      description: 'Creates a new API key with specified settings for the project',
      tags: ['keys'],
      responses: {
        '200': {
          description: 'API key created successfully',
          content: { 'application/json': { schema: resolver(CreateKeyV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator('json', CreateKeyV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/keys/:key_id',
    describeRoute({
      operationId: 'keys_get',
      summary: 'Get a Project Key',
      description: 'Retrieves information about a specified API key',
      tags: ['keys'],
      responses: {
        '200': {
          description: 'A specific API key',
          content: { 'application/json': { schema: resolver(GetProjectKeyV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/keys/:key_id',
    describeRoute({
      operationId: 'keys_delete',
      summary: 'Delete a Project Key',
      description: 'Deletes an API key for a specific project',
      tags: ['keys'],
      responses: {
        '200': {
          description: 'API key deleted',
          content: { 'application/json': { schema: resolver(DeleteProjectKeyV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/members',
    describeRoute({
      operationId: 'members_list',
      summary: 'List Project Members',
      description: 'Retrieves a list of members for a given project',
      tags: ['members'],
      responses: {
        '200': {
          description: 'A list of members for a given project',
          content: { 'application/json': { schema: resolver(ListProjectMembersV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/members/:member_id',
    describeRoute({
      operationId: 'members_delete',
      summary: 'Delete a Project Member',
      description: 'Removes a member from the project using their unique member ID',
      tags: ['members'],
      responses: {
        '200': {
          description: 'Delete the specific member from the project',
          content: {
            'application/json': { schema: resolver(DeleteProjectMemberV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/members/:member_id/scopes',
    describeRoute({
      operationId: 'scopes_list',
      summary: 'List Project Member Scopes',
      description: 'Retrieves a list of scopes for a specific member',
      tags: ['scopes'],
      responses: {
        '200': {
          description: 'A list of scopes for a specific member',
          content: {
            'application/json': { schema: resolver(ListProjectMemberScopesV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_id/members/:member_id/scopes',
    describeRoute({
      operationId: 'scopes_update',
      summary: 'Update Project Member Scopes',
      description: 'Updates the scopes for a specific member',
      tags: ['scopes'],
      responses: {
        '200': {
          description: 'Updated the scopes for a specific member',
          content: {
            'application/json': { schema: resolver(UpdateProjectMemberScopesV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), member_id: z.string() })),
    validator('json', UpdateProjectMemberScopesV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/invites',
    describeRoute({
      operationId: 'invites_list',
      summary: 'List Project Invites',
      description: 'Generates a list of invites for a specific project',
      tags: ['invites'],
      responses: {
        '200': {
          description: 'A list of invites for a specific project',
          content: { 'application/json': { schema: resolver(ListProjectInvitesV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/invites',
    describeRoute({
      operationId: 'invites_create',
      summary: 'Create a Project Invite',
      description: 'Generates an invite for a specific project',
      tags: ['invites'],
      responses: {
        '200': {
          description: 'The invite was successfully generated',
          content: {
            'application/json': { schema: resolver(CreateProjectInviteV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator('json', CreateProjectInviteV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/invites/:email',
    describeRoute({
      operationId: 'invites_delete',
      summary: 'Delete a Project Invite',
      description: 'Deletes an invite for a specific project',
      tags: ['invites'],
      responses: {
        '200': {
          description: 'The invite was successfully deleted',
          content: {
            'application/json': { schema: resolver(DeleteProjectInviteV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/requests',
    describeRoute({
      operationId: 'requests_list',
      summary: 'List Project Requests',
      description: 'Generates a list of requests for a specific project',
      tags: ['requests'],
      responses: {
        '200': {
          description: 'A list of requests for a specific project',
          content: {
            'application/json': { schema: resolver(ListProjectRequestsV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        accessor: z.string().exactOptional(),
        request_id: z.string().exactOptional(),
        deployment: V1ProjectsProjectIdRequestsGetParametersDeploymentSchema.exactOptional(),
        endpoint: V1ProjectsProjectIdRequestsGetParametersEndpointSchema.exactOptional(),
        method: V1ProjectsProjectIdRequestsGetParametersMethodSchema.exactOptional(),
        status: V1ProjectsProjectIdRequestsGetParametersStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/requests/:request_id',
    describeRoute({
      operationId: 'requests_get',
      summary: 'Get a Project Request',
      description: 'Retrieves a specific request for a specific project',
      tags: ['requests'],
      responses: {
        '200': {
          description: 'A specific request for a specific project',
          content: { 'application/json': { schema: resolver(GetProjectRequestV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/usage',
    describeRoute({
      operationId: 'usage_get',
      summary: 'Get Project Usage',
      description:
        'Retrieves the usage for a specific project. Use Get Project Usage Breakdown for a more comprehensive usage summary.',
      tags: ['usage'],
      responses: {
        '200': {
          description: 'A specific request for a specific project',
          content: { 'application/json': { schema: resolver(UsageV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      deprecated: true,
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        accessor: z.string().exactOptional(),
        alternatives: z.stringbool().exactOptional(),
        callback_method: z.stringbool().exactOptional(),
        callback: z.stringbool().exactOptional(),
        channels: z.stringbool().exactOptional(),
        custom_intent_mode: z.stringbool().exactOptional(),
        custom_intent: z.stringbool().exactOptional(),
        custom_topic_mode: z.stringbool().exactOptional(),
        custom_topic: z.stringbool().exactOptional(),
        deployment: V1ProjectsProjectIdUsageGetParametersDeploymentSchema.exactOptional(),
        detect_entities: z.stringbool().exactOptional(),
        detect_language: z.stringbool().exactOptional(),
        diarize: z.stringbool().exactOptional(),
        dictation: z.stringbool().exactOptional(),
        encoding: z.stringbool().exactOptional(),
        endpoint: V1ProjectsProjectIdUsageGetParametersEndpointSchema.exactOptional(),
        extra: z.stringbool().exactOptional(),
        filler_words: z.stringbool().exactOptional(),
        intents: z.stringbool().exactOptional(),
        keyterm: z.stringbool().exactOptional(),
        keywords: z.stringbool().exactOptional(),
        language: z.stringbool().exactOptional(),
        measurements: z.stringbool().exactOptional(),
        method: V1ProjectsProjectIdUsageGetParametersMethodSchema.exactOptional(),
        model: z.string().exactOptional(),
        multichannel: z.stringbool().exactOptional(),
        numerals: z.stringbool().exactOptional(),
        paragraphs: z.stringbool().exactOptional(),
        profanity_filter: z.stringbool().exactOptional(),
        punctuate: z.stringbool().exactOptional(),
        redact: z.stringbool().exactOptional(),
        replace: z.stringbool().exactOptional(),
        sample_rate: z.stringbool().exactOptional(),
        search: z.stringbool().exactOptional(),
        sentiment: z.stringbool().exactOptional(),
        smart_format: z.stringbool().exactOptional(),
        summarize: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        topics: z.stringbool().exactOptional(),
        utt_split: z.stringbool().exactOptional(),
        utterances: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/usage/fields',
    describeRoute({
      operationId: 'fields_list',
      summary: 'List Project Usage Fields',
      description:
        'Lists the features, models, tags, languages, and processing method used for requests in the specified project',
      tags: ['fields'],
      responses: {
        '200': {
          description: 'A list of fields for a specific project',
          content: { 'application/json': { schema: resolver(UsageFieldsV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({ start: z.iso.date().exactOptional(), end: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/usage/breakdown',
    describeRoute({
      operationId: 'breakdown_get',
      summary: 'Get Project Usage Breakdown',
      description:
        'Retrieves the usage breakdown for a specific project, with various filter options by API feature or by groupings. Setting a feature (e.g. diarize) to true includes requests that used that feature, while false excludes requests that used it. Multiple true filters are combined with OR logic, while false filters use AND logic.',
      tags: ['breakdown'],
      responses: {
        '200': {
          description: 'Usage breakdown response',
          content: { 'application/json': { schema: resolver(UsageBreakdownV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        grouping: V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema.exactOptional(),
        accessor: z.string().exactOptional(),
        alternatives: z.stringbool().exactOptional(),
        callback_method: z.stringbool().exactOptional(),
        callback: z.stringbool().exactOptional(),
        channels: z.stringbool().exactOptional(),
        custom_intent_mode: z.stringbool().exactOptional(),
        custom_intent: z.stringbool().exactOptional(),
        custom_topic_mode: z.stringbool().exactOptional(),
        custom_topic: z.stringbool().exactOptional(),
        deployment: V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema.exactOptional(),
        detect_entities: z.stringbool().exactOptional(),
        detect_language: z.stringbool().exactOptional(),
        diarize: z.stringbool().exactOptional(),
        dictation: z.stringbool().exactOptional(),
        encoding: z.stringbool().exactOptional(),
        endpoint: V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema.exactOptional(),
        extra: z.stringbool().exactOptional(),
        filler_words: z.stringbool().exactOptional(),
        intents: z.stringbool().exactOptional(),
        keyterm: z.stringbool().exactOptional(),
        keywords: z.stringbool().exactOptional(),
        language: z.stringbool().exactOptional(),
        measurements: z.stringbool().exactOptional(),
        method: V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema.exactOptional(),
        model: z.string().exactOptional(),
        multichannel: z.stringbool().exactOptional(),
        numerals: z.stringbool().exactOptional(),
        paragraphs: z.stringbool().exactOptional(),
        profanity_filter: z.stringbool().exactOptional(),
        punctuate: z.stringbool().exactOptional(),
        redact: z.stringbool().exactOptional(),
        replace: z.stringbool().exactOptional(),
        sample_rate: z.stringbool().exactOptional(),
        search: z.stringbool().exactOptional(),
        sentiment: z.stringbool().exactOptional(),
        smart_format: z.stringbool().exactOptional(),
        summarize: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        topics: z.stringbool().exactOptional(),
        utt_split: z.stringbool().exactOptional(),
        utterances: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/balances',
    describeRoute({
      operationId: 'balances_list',
      summary: 'Get Project Balances',
      description: 'Generates a list of outstanding balances for the specified project',
      tags: ['balances'],
      responses: {
        '200': {
          description: 'A list of outstanding balances',
          content: {
            'application/json': { schema: resolver(ListProjectBalancesV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/balances/:balance_id',
    describeRoute({
      operationId: 'balances_get',
      summary: 'Get a Project Balance',
      description: 'Retrieves details about the specified balance',
      tags: ['balances'],
      responses: {
        '200': {
          description: 'A specific balance',
          content: { 'application/json': { schema: resolver(GetProjectBalanceV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string(), balance_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/billing/breakdown',
    describeRoute({
      operationId: 'breakdown_list',
      summary: 'Get Project Billing Breakdown',
      description:
        'Retrieves the billing summary for a specific project, with various filter options or by grouping options.',
      tags: ['breakdown'],
      responses: {
        '200': {
          description: 'Billing breakdown response',
          content: { 'application/json': { schema: resolver(BillingBreakdownV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        accessor: z.string().exactOptional(),
        deployment:
          V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema.exactOptional(),
        tag: z.string().exactOptional(),
        line_item: z.string().exactOptional(),
        grouping: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/billing/fields',
    describeRoute({
      operationId: 'fields_list_2',
      summary: 'List Project Billing Fields',
      description:
        'Lists the accessors, deployment types, tags, and line items used for billing data in the specified time period. Use this endpoint if you want to filter your results from the Billing Breakdown endpoint and want to know what filters are available.',
      tags: ['fields'],
      responses: {
        '200': {
          description: 'A list of billing fields for a specific project',
          content: { 'application/json': { schema: resolver(ListBillingFieldsV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({ start: z.iso.date().exactOptional(), end: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/purchases',
    describeRoute({
      operationId: 'purchases_list',
      summary: 'List Project Purchases',
      description: 'Returns the original purchased amount on an order transaction',
      tags: ['purchases'],
      responses: {
        '200': {
          description: 'A list of purchases for a specific project',
          content: {
            'application/json': { schema: resolver(ListProjectPurchasesV1ResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/self-hosted/distribution/credentials',
    describeRoute({
      operationId: 'distributionCredentials_list',
      summary: 'List Project Self-Hosted Distribution Credentials',
      description: 'Lists sets of distribution credentials for the specified project',
      tags: ['distributionCredentials'],
      responses: {
        '200': {
          description: 'A list of distribution credentials for a specific project',
          content: {
            'application/json': {
              schema: resolver(ListProjectDistributionCredentialsV1ResponseSchema),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/self-hosted/distribution/credentials',
    describeRoute({
      operationId: 'distributionCredentials_create',
      summary: 'Create a Project Self-Hosted Distribution Credential',
      description: 'Creates a set of distribution credentials for the specified project',
      tags: ['distributionCredentials'],
      responses: {
        '200': {
          description: 'Single distribution credential',
          content: {
            'application/json': {
              schema: resolver(CreateProjectDistributionCredentialsV1ResponseSchema),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ project_id: z.string() })),
    validator(
      'query',
      z.object({
        scopes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
            ),
          )
          .default(['self-hosted:products'])
          .exactOptional(),
        provider:
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema.default(
            'quay',
          ).exactOptional(),
      }),
    ),
    validator('json', CreateProjectDistributionCredentialsV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    describeRoute({
      operationId: 'distributionCredentials_get',
      summary: 'Get a Project Self-Hosted Distribution Credential',
      description: 'Returns a set of distribution credentials for the specified project',
      tags: ['distributionCredentials'],
      responses: {
        '200': {
          description: 'Single distribution credential',
          content: {
            'application/json': {
              schema: resolver(GetProjectDistributionCredentialsV1ResponseSchema),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      z.object({ project_id: z.string(), distribution_credentials_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    describeRoute({
      operationId: 'distributionCredentials_delete',
      summary: 'Delete a Project Self-Hosted Distribution Credential',
      description: 'Deletes a set of distribution credentials for the specified project',
      tags: ['distributionCredentials'],
      responses: {
        '200': {
          description: 'Single distribution credential',
          content: {
            'application/json': {
              schema: resolver(GetProjectDistributionCredentialsV1ResponseSchema),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      z.object({ project_id: z.string(), distribution_credentials_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/grant',
    describeRoute({
      operationId: 'tokens_grant',
      summary: 'Token-based Authentication',
      description:
        'Generates a temporary JSON Web Token (JWT) with a 30-second (by default) TTL and usage::write permission for core voice APIs, requiring an API key with Member or higher authorization. Tokens created with this endpoint will not work with the Manage APIs.',
      tags: ['tokens'],
      responses: {
        '200': {
          description: 'Grant response',
          content: { 'application/json': { schema: resolver(GrantV1ResponseSchema) } },
        },
        '400': {
          description: 'Invalid Request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('json', GrantV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
