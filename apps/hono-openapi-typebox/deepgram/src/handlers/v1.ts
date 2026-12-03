import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  V1ListenPostParametersExtraSchema,
  V1ListenPostParametersSummarize0Schema,
  V1ListenPostParametersTagSchema,
  V1ListenPostParametersCustomTopicSchema,
  V1ListenPostParametersCustomTopicModeSchema,
  V1ListenPostParametersCustomIntentSchema,
  V1ListenPostParametersCustomIntentModeSchema,
  V1ListenPostParametersDiarizeModelSchema,
  V1ListenPostParametersEncodingSchema,
  V1ListenPostParametersKeywordsSchema,
  V1ListenPostParametersLanguageHintSchema,
  V1ListenPostParametersModelSchema,
  V1ListenPostParametersRedactSchema,
  V1ListenPostParametersReplaceSchema,
  V1ListenPostParametersSearchSchema,
  V1ListenPostParametersVersionSchema,
  ListenV1RequestUrlSchema,
  ListenV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  V1SpeakPostParametersCallbackMethodSchema,
  V1SpeakPostParametersTagSchema,
  V1SpeakPostParametersBitRate0Schema,
  V1SpeakPostParametersContainerSchema,
  V1SpeakPostParametersEncodingSchema,
  V1SpeakPostParametersModelSchema,
  V1SpeakPostParametersSampleRateSchema,
  SpeakV1RequestSchema,
  SpeakV1AudioGenerateResponse200Schema,
  V1ReadPostParametersCallbackMethodSchema,
  V1ReadPostParametersSummarize0Schema,
  V1ReadPostParametersTagSchema,
  V1ReadPostParametersCustomTopicSchema,
  V1ReadPostParametersCustomTopicModeSchema,
  V1ReadPostParametersCustomIntentSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentThinkModelsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAgentConfigurationsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAgentConfigurationV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateAgentConfigurationV1RequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentConfigurationV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), agent_id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentConfigurationV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), agent_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateAgentMetadataV1RequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAgentConfigurationV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), agent_id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAgentVariablesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentVariableV1Schema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateAgentVariableV1RequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentVariableV1Schema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), variable_id: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAgentVariableV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), variable_id: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentVariableV1Schema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), variable_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateAgentVariableV1RequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListenV1MediaTranscribeResponse200Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListenV1ResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          callback: Type.Optional(Type.String()),
          callback_method: Type.Optional(
            Type.Intersect([V1ListenPostParametersCallbackMethodSchema], { default: 'POST' }),
          ),
          extra: Type.Optional(V1ListenPostParametersExtraSchema),
          sentiment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          summarize: Type.Optional(
            Type.Union([
              V1ListenPostParametersSummarize0Schema,
              Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    default: 'false',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
            ]),
          ),
          tag: Type.Optional(V1ListenPostParametersTagSchema),
          topics: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_topic: Type.Optional(V1ListenPostParametersCustomTopicSchema),
          custom_topic_mode: Type.Optional(
            Type.Intersect([V1ListenPostParametersCustomTopicModeSchema], { default: 'extended' }),
          ),
          intents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_intent: Type.Optional(V1ListenPostParametersCustomIntentSchema),
          custom_intent_mode: Type.Optional(
            Type.Intersect([V1ListenPostParametersCustomIntentModeSchema], { default: 'extended' }),
          ),
          detect_entities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          detect_language: Type.Optional(
            Type.Union([
              Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    default: 'false',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Type.Array(Type.String()),
            ]),
          ),
          diarize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          diarize_model: Type.Optional(V1ListenPostParametersDiarizeModelSchema),
          dictation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          encoding: Type.Optional(V1ListenPostParametersEncodingSchema),
          filler_words: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          keyterm: Type.Optional(Type.Array(Type.String())),
          keywords: Type.Optional(V1ListenPostParametersKeywordsSchema),
          language: Type.Optional(Type.String({ default: 'en' })),
          language_hint: Type.Optional(V1ListenPostParametersLanguageHintSchema),
          measurements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          model: Type.Optional(
            Type.Intersect([V1ListenPostParametersModelSchema], { default: 'base-general' }),
          ),
          multichannel: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          numerals: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paragraphs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          profanity_filter: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          punctuate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          redact: Type.Optional(
            Type.Intersect([V1ListenPostParametersRedactSchema], { default: false }),
          ),
          redact_usage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          replace: Type.Optional(V1ListenPostParametersReplaceSchema),
          search: Type.Optional(V1ListenPostParametersSearchSchema),
          smart_format: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          utterances: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          utt_split: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0.8',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          version: Type.Optional(
            Type.Intersect([V1ListenPostParametersVersionSchema], { default: 'latest' }),
          ),
          mip_opt_out: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ListenV1RequestUrlSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpeakV1AudioGenerateResponse200Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          callback: Type.Optional(Type.String()),
          callback_method: Type.Optional(
            Type.Intersect([V1SpeakPostParametersCallbackMethodSchema], { default: 'POST' }),
          ),
          mip_opt_out: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(V1SpeakPostParametersTagSchema),
          bit_rate: Type.Optional(
            Type.Union(
              [
                V1SpeakPostParametersBitRate0Schema,
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                      (value) => Number(value) >= 4000,
                      () => 'must be >= 4000',
                    ),
                    (value) => Number(value) <= 650000,
                    () => 'must be <= 650000',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                      (value) => Number(value) >= 4000,
                      () => 'must be >= 4000',
                    ),
                    (value) => Number(value) <= 192000,
                    () => 'must be <= 192000',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { default: 48000 },
            ),
          ),
          container: Type.Optional(
            Type.Intersect([V1SpeakPostParametersContainerSchema], { default: 'wav' }),
          ),
          encoding: Type.Optional(
            Type.Intersect([V1SpeakPostParametersEncodingSchema], { default: 'mp3' }),
          ),
          model: Type.Optional(
            Type.Intersect([V1SpeakPostParametersModelSchema], { default: 'aura-asteria-en' }),
          ),
          sample_rate: Type.Optional(
            Type.Intersect([V1SpeakPostParametersSampleRateSchema], { default: 24000 }),
          ),
          speed: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '1',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0.7,
                  () => 'must be >= 0.7',
                ),
                (value) => Number(value) <= 1.5,
                () => 'must be <= 1.5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SpeakV1RequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReadV1ResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          callback: Type.Optional(Type.String()),
          callback_method: Type.Optional(
            Type.Intersect([V1ReadPostParametersCallbackMethodSchema], { default: 'POST' }),
          ),
          sentiment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          summarize: Type.Optional(
            Type.Union([
              V1ReadPostParametersSummarize0Schema,
              Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    default: 'false',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
            ]),
          ),
          tag: Type.Optional(V1ReadPostParametersTagSchema),
          topics: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_topic: Type.Optional(V1ReadPostParametersCustomTopicSchema),
          custom_topic_mode: Type.Optional(
            Type.Intersect([V1ReadPostParametersCustomTopicModeSchema], { default: 'extended' }),
          ),
          intents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_intent: Type.Optional(V1ReadPostParametersCustomIntentSchema),
          custom_intent_mode: Type.Optional(
            Type.Intersect([V1ReadPostParametersCustomIntentModeSchema], { default: 'extended' }),
          ),
          language: Type.Optional(Type.String({ default: 'en' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReadV1RequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '10',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateProjectV1RequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListModelsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_outdated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetModelV1ResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), model_id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListModelsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_outdated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetModelV1ResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectKeysV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ status: Type.Optional(V1ProjectsProjectIdKeysGetParametersStatusSchema) }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateKeyV1ResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateKeyV1RequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectKeyV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), key_id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteProjectKeyV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), key_id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectMembersV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteProjectMemberV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), member_id: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectMemberScopesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), member_id: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateProjectMemberScopesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), member_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateProjectMemberScopesV1RequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectInvitesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateProjectInviteV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateProjectInviteV1RequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteProjectInviteV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), email: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectRequestsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '10',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          accessor: Type.Optional(Type.String()),
          request_id: Type.Optional(Type.String()),
          deployment: Type.Optional(V1ProjectsProjectIdRequestsGetParametersDeploymentSchema),
          endpoint: Type.Optional(V1ProjectsProjectIdRequestsGetParametersEndpointSchema),
          method: Type.Optional(V1ProjectsProjectIdRequestsGetParametersMethodSchema),
          status: Type.Optional(V1ProjectsProjectIdRequestsGetParametersStatusSchema),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectRequestV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), request_id: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UsageV1ResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      deprecated: true,
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date' })),
          end: Type.Optional(Type.String({ format: 'date' })),
          accessor: Type.Optional(Type.String()),
          alternatives: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          callback_method: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          callback: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          channels: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_intent_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_intent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_topic_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_topic: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          deployment: Type.Optional(V1ProjectsProjectIdUsageGetParametersDeploymentSchema),
          detect_entities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          detect_language: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          diarize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dictation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          encoding: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          endpoint: Type.Optional(V1ProjectsProjectIdUsageGetParametersEndpointSchema),
          extra: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filler_words: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          intents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          keyterm: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          keywords: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          measurements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          method: Type.Optional(V1ProjectsProjectIdUsageGetParametersMethodSchema),
          model: Type.Optional(Type.String()),
          multichannel: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          numerals: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paragraphs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          profanity_filter: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          punctuate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          redact: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          replace: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sample_rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sentiment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          smart_format: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          summarize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(Type.String()),
          topics: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          utt_split: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          utterances: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          version: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageFieldsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date' })),
          end: Type.Optional(Type.String({ format: 'date' })),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageBreakdownV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date' })),
          end: Type.Optional(Type.String({ format: 'date' })),
          grouping: Type.Optional(V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema),
          accessor: Type.Optional(Type.String()),
          alternatives: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          callback_method: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          callback: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          channels: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_intent_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_intent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_topic_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          custom_topic: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          deployment: Type.Optional(V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema),
          detect_entities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          detect_language: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          diarize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dictation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          encoding: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          endpoint: Type.Optional(V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema),
          extra: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filler_words: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          intents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          keyterm: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          keywords: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          measurements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          method: Type.Optional(V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema),
          model: Type.Optional(Type.String()),
          multichannel: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          numerals: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paragraphs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          profanity_filter: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          punctuate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          redact: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          replace: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sample_rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sentiment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          smart_format: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          summarize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(Type.String()),
          topics: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          utt_split: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          utterances: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          version: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectBalancesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectBalanceV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), balance_id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingBreakdownV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date' })),
          end: Type.Optional(Type.String({ format: 'date' })),
          accessor: Type.Optional(Type.String()),
          deployment: Type.Optional(
            V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
          ),
          tag: Type.Optional(Type.String()),
          line_item: Type.Optional(Type.String()),
          grouping: Type.Optional(
            Type.Array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListBillingFieldsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date' })),
          end: Type.Optional(Type.String({ format: 'date' })),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectPurchasesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '10',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(ListProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(CreateProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scopes: Type.Optional(
            Type.Array(
              V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
              { default: ['self-hosted:products'] },
            ),
          ),
          provider: Type.Optional(
            Type.Intersect(
              [V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema],
              { default: 'quay' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateProjectDistributionCredentialsV1RequestSchema)),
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
              schema: resolver(
                toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), distribution_credentials_id: Type.String() }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), distribution_credentials_id: Type.String() }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantV1ResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(GrantV1RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
