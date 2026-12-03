import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  V1ListenPostParametersSummarize0Schema,
  V1ListenPostParametersDiarizeModelSchema,
  V1ListenPostParametersEncodingSchema,
  V1ListenPostParametersModelSchema,
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
  V1ListenPostParametersVersionSchema,
  ListenV1RequestUrlSchema,
  ListenV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  V1SpeakPostParametersBitRate0Schema,
  V1SpeakPostParametersContainerSchema,
  V1SpeakPostParametersEncodingSchema,
  V1SpeakPostParametersSampleRateSchema,
  SpeakV1RequestSchema,
  SpeakV1AudioGenerateResponse200Schema,
  V1ReadPostParametersSummarize0Schema,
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentThinkModelsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(ListAgentConfigurationsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateAgentConfigurationV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAgentConfigurationV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AgentConfigurationV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(AgentConfigurationV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAgentMetadataV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteAgentConfigurationV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListAgentVariablesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentVariableV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAgentVariableV1RequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentVariableV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteAgentVariableV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentVariableV1Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAgentVariableV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ListenV1MediaTranscribeResponse200Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListenV1ResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: Schema.Literals(['POST', 'PUT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
          extra: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          sentiment: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          summarize: Schema.Union([
            V1ListenPostParametersSummarize0Schema,
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          ]),
          tag: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          topics: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          custom_topic: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          custom_topic_mode: Schema.Literals(['extended', 'strict']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('extended')),
          ),
          intents: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          custom_intent: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          custom_intent_mode: Schema.Literals(['extended', 'strict']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('extended')),
          ),
          detect_entities: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          detect_language: Schema.Union([
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ]),
          diarize: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          diarize_model: Schema.optionalKey(V1ListenPostParametersDiarizeModelSchema),
          dictation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          encoding: Schema.optionalKey(V1ListenPostParametersEncodingSchema),
          filler_words: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          keyterm: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          keywords: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          language_hint: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          measurements: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          model: V1ListenPostParametersModelSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('base-general')),
          ),
          multichannel: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          numerals: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          paragraphs: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          profanity_filter: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          punctuate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          redact: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(V1ListenPostParametersRedactSchemaOneOf1ItemsSchema)),
            ),
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
          redact_usage: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          replace: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          smart_format: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          utterances: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          utt_split: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0.8))),
          version: V1ListenPostParametersVersionSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest')),
          ),
          mip_opt_out: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListenV1RequestUrlSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SpeakV1AudioGenerateResponse200Schema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: Schema.Literals(['POST', 'PUT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
          mip_opt_out: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          tag: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          bit_rate: Schema.Union([
            V1SpeakPostParametersBitRate0Schema,
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(4000), Schema.isLessThanOrEqualTo(650000)),
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(4000), Schema.isLessThanOrEqualTo(192000)),
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed(48000))),
          container: V1SpeakPostParametersContainerSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('wav')),
          ),
          encoding: V1SpeakPostParametersEncodingSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('mp3')),
          ),
          model: Schema.Literals([
            'aura-angus-en',
            'aura-arcas-en',
            'aura-asteria-en',
            'aura-athena-en',
            'aura-helios-en',
            'aura-hera-en',
            'aura-luna-en',
            'aura-orion-en',
            'aura-orpheus-en',
            'aura-perseus-en',
            'aura-stella-en',
            'aura-zeus-en',
            'aura-2-amalthea-en',
            'aura-2-andromeda-en',
            'aura-2-apollo-en',
            'aura-2-arcas-en',
            'aura-2-aries-en',
            'aura-2-asteria-en',
            'aura-2-athena-en',
            'aura-2-atlas-en',
            'aura-2-aurora-en',
            'aura-2-callista-en',
            'aura-2-cora-en',
            'aura-2-cordelia-en',
            'aura-2-delia-en',
            'aura-2-draco-en',
            'aura-2-electra-en',
            'aura-2-harmonia-en',
            'aura-2-helena-en',
            'aura-2-hera-en',
            'aura-2-hermes-en',
            'aura-2-hyperion-en',
            'aura-2-iris-en',
            'aura-2-janus-en',
            'aura-2-juno-en',
            'aura-2-jupiter-en',
            'aura-2-luna-en',
            'aura-2-mars-en',
            'aura-2-minerva-en',
            'aura-2-neptune-en',
            'aura-2-odysseus-en',
            'aura-2-ophelia-en',
            'aura-2-orion-en',
            'aura-2-orpheus-en',
            'aura-2-pandora-en',
            'aura-2-phoebe-en',
            'aura-2-pluto-en',
            'aura-2-saturn-en',
            'aura-2-selene-en',
            'aura-2-thalia-en',
            'aura-2-theia-en',
            'aura-2-vesta-en',
            'aura-2-zeus-en',
            'aura-2-agustina-es',
            'aura-2-alvaro-es',
            'aura-2-antonia-es',
            'aura-2-aquila-es',
            'aura-2-carina-es',
            'aura-2-celeste-es',
            'aura-2-diana-es',
            'aura-2-estrella-es',
            'aura-2-gloria-es',
            'aura-2-javier-es',
            'aura-2-luciano-es',
            'aura-2-nestor-es',
            'aura-2-olivia-es',
            'aura-2-selena-es',
            'aura-2-silvia-es',
            'aura-2-sirio-es',
            'aura-2-valerio-es',
            'aura-2-aurelia-de',
            'aura-2-elara-de',
            'aura-2-fabian-de',
            'aura-2-julius-de',
            'aura-2-kara-de',
            'aura-2-lara-de',
            'aura-2-viktoria-de',
            'aura-2-beatrix-nl',
            'aura-2-cornelia-nl',
            'aura-2-daphne-nl',
            'aura-2-hestia-nl',
            'aura-2-lars-nl',
            'aura-2-leda-nl',
            'aura-2-rhea-nl',
            'aura-2-roman-nl',
            'aura-2-sander-nl',
            'aura-2-agathe-fr',
            'aura-2-hector-fr',
            'aura-2-cesare-it',
            'aura-2-cinzia-it',
            'aura-2-demetra-it',
            'aura-2-dionisio-it',
            'aura-2-elio-it',
            'aura-2-flavio-it',
            'aura-2-livia-it',
            'aura-2-maia-it',
            'aura-2-melia-it',
            'aura-2-ama-ja',
            'aura-2-ebisu-ja',
            'aura-2-fujin-ja',
            'aura-2-izanami-ja',
            'aura-2-uzume-ja',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('aura-asteria-en'))),
          sample_rate: V1SpeakPostParametersSampleRateSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed(24000)),
          ),
          speed: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0.7), Schema.isLessThanOrEqualTo(1.5))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpeakV1RequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReadV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: Schema.Literals(['POST', 'PUT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
          sentiment: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          summarize: Schema.Union([
            V1ReadPostParametersSummarize0Schema,
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          ]),
          tag: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          topics: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          custom_topic: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          custom_topic_mode: Schema.Literals(['extended', 'strict']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('extended')),
          ),
          intents: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          custom_intent: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          custom_intent_mode: Schema.Literals(['extended', 'strict']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('extended')),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReadV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(GetProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(UpdateProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateProjectV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(LeaveProjectV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ListModelsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_outdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetModelV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, model_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListModelsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_outdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetModelV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ model_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectKeysV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(V1ProjectsProjectIdKeysGetParametersStatusSchema),
        }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateKeyV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateKeyV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetProjectKeyV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, key_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteProjectKeyV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, key_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectMembersV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteProjectMemberV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectMemberScopesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateProjectMemberScopesV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateProjectMemberScopesV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectInvitesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(CreateProjectInviteV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateProjectInviteV1RequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteProjectInviteV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String, email: Schema.String })),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectRequestsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          accessor: Schema.optionalKey(Schema.String),
          request_id: Schema.optionalKey(Schema.String),
          deployment: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersDeploymentSchema),
          endpoint: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersEndpointSchema),
          method: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersMethodSchema),
          status: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersStatusSchema),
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
              schema: resolver(Schema.toStandardSchemaV1(GetProjectRequestV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, request_id: Schema.String }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsageV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: true,
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          accessor: Schema.optionalKey(Schema.String),
          alternatives: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          callback_method: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          callback: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          channels: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_intent_mode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_intent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_topic_mode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_topic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          deployment: Schema.optionalKey(V1ProjectsProjectIdUsageGetParametersDeploymentSchema),
          detect_entities: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          detect_language: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          diarize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dictation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          encoding: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          endpoint: Schema.optionalKey(V1ProjectsProjectIdUsageGetParametersEndpointSchema),
          extra: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filler_words: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          intents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          keyterm: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          keywords: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          language: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          measurements: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          method: Schema.optionalKey(V1ProjectsProjectIdUsageGetParametersMethodSchema),
          model: Schema.optionalKey(Schema.String),
          multichannel: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          numerals: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          paragraphs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          profanity_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          punctuate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          redact: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          replace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sample_rate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sentiment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          smart_format: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          summarize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          tag: Schema.optionalKey(Schema.String),
          topics: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          utt_split: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          utterances: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(UsageFieldsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsageBreakdownV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          grouping: Schema.optionalKey(
            V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
          ),
          accessor: Schema.optionalKey(Schema.String),
          alternatives: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          callback_method: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          callback: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          channels: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_intent_mode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_intent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_topic_mode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_topic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          deployment: Schema.optionalKey(
            V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
          ),
          detect_entities: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          detect_language: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          diarize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dictation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          encoding: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          endpoint: Schema.optionalKey(
            V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
          ),
          extra: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filler_words: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          intents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          keyterm: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          keywords: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          language: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          measurements: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          method: Schema.optionalKey(V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema),
          model: Schema.optionalKey(Schema.String),
          multichannel: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          numerals: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          paragraphs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          profanity_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          punctuate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          redact: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          replace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sample_rate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sentiment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          smart_format: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          summarize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          tag: Schema.optionalKey(Schema.String),
          topics: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          utt_split: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          utterances: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListProjectBalancesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(GetProjectBalanceV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, balance_id: Schema.String }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(BillingBreakdownV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          accessor: Schema.optionalKey(Schema.String),
          deployment: Schema.optionalKey(
            V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
          ),
          tag: Schema.optionalKey(Schema.String),
          line_item: Schema.optionalKey(Schema.String),
          grouping: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
                ),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListBillingFieldsV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListProjectPurchasesV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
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
                Schema.toStandardSchemaV1(ListProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(CreateProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['self-hosted:products']))),
          provider: Schema.Literal('quay').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('quay')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(CreateProjectDistributionCredentialsV1RequestSchema),
    ),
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
                Schema.toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, distribution_credentials_id: Schema.String }),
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
                Schema.toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, distribution_credentials_id: Schema.String }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GrantV1ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(GrantV1RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
