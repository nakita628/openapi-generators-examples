import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  V1ListenPostParametersModelSchema,
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
  V1ListenPostParametersVersionSchema,
  ListenV1RequestUrlSchema,
  ListenV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  V1SpeakPostParametersCallbackMethodSchema,
  V1SpeakPostParametersBitRate0Schema,
  V1SpeakPostParametersContainerSchema,
  V1SpeakPostParametersEncodingSchema,
  V1SpeakPostParametersModelSchema,
  V1SpeakPostParametersSampleRateSchema,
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), agent_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), agent_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), agent_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), variable_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), variable_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), variable_id: v.string() })),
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
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V1ListenPostParametersCallbackMethodSchema, 'POST'),
        extra: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        sentiment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        summarize: v.optional(
          v.union([
            V1ListenPostParametersSummarize0Schema,
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ]),
        ),
        tag: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        topics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        custom_topic: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        custom_topic_mode: v.optional(V1ListenPostParametersCustomTopicModeSchema, 'extended'),
        intents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        custom_intent: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        custom_intent_mode: v.optional(V1ListenPostParametersCustomIntentModeSchema, 'extended'),
        detect_entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        detect_language: v.optional(
          v.union([
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        diarize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        diarize_model: v.optional(V1ListenPostParametersDiarizeModelSchema),
        dictation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        encoding: v.optional(V1ListenPostParametersEncodingSchema),
        filler_words: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        keyterm: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        keywords: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        language: v.optional(v.string(), 'en'),
        language_hint: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        measurements: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        model: v.optional(V1ListenPostParametersModelSchema, 'base-general'),
        multichannel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        numerals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        paragraphs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        profanity_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        punctuate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        redact: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(V1ListenPostParametersRedactSchemaOneOf1ItemsSchema),
            ),
          ]),
          'false',
        ),
        redact_usage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        replace: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        search: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        smart_format: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        utterances: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        utt_split: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0.8',
          ),
          v.metadata({ default: 0.8 }),
        ),
        version: v.optional(V1ListenPostParametersVersionSchema, 'latest'),
        mip_opt_out: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V1SpeakPostParametersCallbackMethodSchema, 'POST'),
        mip_opt_out: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tag: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        bit_rate: v.pipe(
          v.optional(
            v.union([
              V1SpeakPostParametersBitRate0Schema,
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 4000, maximum: 650000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(4000),
                v.maxValue(650000),
              ),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 4000, maximum: 192000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(4000),
                v.maxValue(192000),
              ),
            ]),
            '48000',
          ),
          v.metadata({ default: 48000 }),
        ),
        container: v.optional(V1SpeakPostParametersContainerSchema, 'wav'),
        encoding: v.optional(V1SpeakPostParametersEncodingSchema, 'mp3'),
        model: v.optional(V1SpeakPostParametersModelSchema, 'aura-asteria-en'),
        sample_rate: v.pipe(
          v.optional(V1SpeakPostParametersSampleRateSchema, '24000'),
          v.metadata({ default: 24000 }),
        ),
        speed: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0.7, maximum: 1.5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0.7),
              v.maxValue(1.5),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V1ReadPostParametersCallbackMethodSchema, 'POST'),
        sentiment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        summarize: v.optional(
          v.union([
            V1ReadPostParametersSummarize0Schema,
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ]),
        ),
        tag: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        topics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        custom_topic: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        custom_topic_mode: v.optional(V1ReadPostParametersCustomTopicModeSchema, 'extended'),
        intents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        custom_intent: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        custom_intent_mode: v.optional(V1ReadPostParametersCustomIntentModeSchema, 'extended'),
        language: v.optional(v.string(), 'en'),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include_outdated: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
    validator('param', v.object({ project_id: v.string(), model_id: v.string() })),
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
    validator(
      'query',
      v.partial(
        v.object({
          include_outdated: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
    validator('param', v.object({ model_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(v.object({ status: V1ProjectsProjectIdKeysGetParametersStatusSchema })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), key_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), key_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), member_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), member_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), member_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), email: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        accessor: v.optional(v.string()),
        request_id: v.optional(v.string()),
        deployment: v.optional(V1ProjectsProjectIdRequestsGetParametersDeploymentSchema),
        endpoint: v.optional(V1ProjectsProjectIdRequestsGetParametersEndpointSchema),
        method: v.optional(V1ProjectsProjectIdRequestsGetParametersMethodSchema),
        status: v.optional(V1ProjectsProjectIdRequestsGetParametersStatusSchema),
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
    validator('param', v.object({ project_id: v.string(), request_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          accessor: v.string(),
          alternatives: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          callback_method: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          callback: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          channels: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_intent_mode: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_intent: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_topic_mode: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_topic: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          deployment: V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
          detect_entities: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          detect_language: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          diarize: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          dictation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          encoding: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          endpoint: V1ProjectsProjectIdUsageGetParametersEndpointSchema,
          extra: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filler_words: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          intents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          keyterm: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          keywords: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          language: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          measurements: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          method: V1ProjectsProjectIdUsageGetParametersMethodSchema,
          model: v.string(),
          multichannel: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          numerals: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          paragraphs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          profanity_filter: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          punctuate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          redact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          replace: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sample_rate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sentiment: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          smart_format: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          summarize: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          tag: v.string(),
          topics: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          utt_split: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          utterances: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          version: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          grouping: V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
          accessor: v.string(),
          alternatives: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          callback_method: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          callback: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          channels: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_intent_mode: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_intent: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_topic_mode: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          custom_topic: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          deployment: V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
          detect_entities: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          detect_language: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          diarize: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          dictation: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          encoding: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          endpoint: V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
          extra: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filler_words: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          intents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          keyterm: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          keywords: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          language: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          measurements: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          method: V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
          model: v.string(),
          multichannel: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          numerals: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          paragraphs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          profanity_filter: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          punctuate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          redact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          replace: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sample_rate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sentiment: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          smart_format: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          summarize: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          tag: v.string(),
          topics: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          utt_split: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          utterances: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          version: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string(), balance_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          accessor: v.string(),
          deployment: V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
          tag: v.string(),
          line_item: v.string(),
          grouping: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
          ),
        }),
      ),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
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
    validator('param', v.object({ project_id: v.string() })),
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
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.object({
        scopes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
            ),
          ),
          ['self-hosted:products'],
        ),
        provider: v.optional(
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
          'quay',
        ),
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
      v.object({ project_id: v.string(), distribution_credentials_id: v.string() }),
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
      v.object({ project_id: v.string(), distribution_credentials_id: v.string() }),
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
