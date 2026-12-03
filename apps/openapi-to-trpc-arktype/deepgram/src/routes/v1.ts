import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentConfigurationV1Schema,
  AgentThinkModelsV1ResponseSchema,
  AgentVariableV1Schema,
  BillingBreakdownV1ResponseSchema,
  CreateAgentConfigurationV1ResponseSchema,
  CreateKeyV1ResponseSchema,
  CreateProjectDistributionCredentialsV1ResponseSchema,
  CreateProjectInviteV1ResponseSchema,
  DeleteAgentConfigurationV1ResponseSchema,
  DeleteAgentVariableV1ResponseSchema,
  DeleteProjectInviteV1ResponseSchema,
  DeleteProjectKeyV1ResponseSchema,
  DeleteProjectMemberV1ResponseSchema,
  DeleteProjectV1ResponseSchema,
  GetModelV1ResponseSchema,
  GetProjectBalanceV1ResponseSchema,
  GetProjectDistributionCredentialsV1ResponseSchema,
  GetProjectKeyV1ResponseSchema,
  GetProjectRequestV1ResponseSchema,
  GetProjectV1ResponseSchema,
  GrantV1RequestSchema,
  GrantV1ResponseSchema,
  LeaveProjectV1ResponseSchema,
  ListAgentConfigurationsV1ResponseSchema,
  ListAgentVariablesV1ResponseSchema,
  ListBillingFieldsV1ResponseSchema,
  ListModelsV1ResponseSchema,
  ListProjectBalancesV1ResponseSchema,
  ListProjectDistributionCredentialsV1ResponseSchema,
  ListProjectInvitesV1ResponseSchema,
  ListProjectKeysV1ResponseSchema,
  ListProjectMemberScopesV1ResponseSchema,
  ListProjectMembersV1ResponseSchema,
  ListProjectPurchasesV1ResponseSchema,
  ListProjectRequestsV1ResponseSchema,
  ListProjectsV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  ReadV1RequestSchema,
  ReadV1ResponseSchema,
  SpeakV1AudioGenerateResponse200Schema,
  UpdateProjectMemberScopesV1ResponseSchema,
  UpdateProjectV1ResponseSchema,
  UsageBreakdownV1ResponseSchema,
  UsageFieldsV1ResponseSchema,
  UsageV1ResponseSchema,
  V1ListenPostParametersCallbackMethodSchema,
  V1ListenPostParametersCustomIntentModeSchema,
  V1ListenPostParametersCustomIntentSchema,
  V1ListenPostParametersCustomTopicModeSchema,
  V1ListenPostParametersCustomTopicSchema,
  V1ListenPostParametersDetectLanguageSchema,
  V1ListenPostParametersDiarizeModelSchema,
  V1ListenPostParametersEncodingSchema,
  V1ListenPostParametersExtraSchema,
  V1ListenPostParametersKeywordsSchema,
  V1ListenPostParametersLanguageHintSchema,
  V1ListenPostParametersModelSchema,
  V1ListenPostParametersRedactSchema,
  V1ListenPostParametersReplaceSchema,
  V1ListenPostParametersSearchSchema,
  V1ListenPostParametersSummarizeSchema,
  V1ListenPostParametersTagSchema,
  V1ListenPostParametersVersionSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
  V1ProjectsProjectIdKeysGetParametersStatusSchema,
  V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
  V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
  V1ProjectsProjectIdRequestsGetParametersMethodSchema,
  V1ProjectsProjectIdRequestsGetParametersStatusSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
  V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageGetParametersMethodSchema,
  V1ReadPostParametersCallbackMethodSchema,
  V1ReadPostParametersCustomIntentModeSchema,
  V1ReadPostParametersCustomIntentSchema,
  V1ReadPostParametersCustomTopicModeSchema,
  V1ReadPostParametersCustomTopicSchema,
  V1ReadPostParametersSummarizeSchema,
  V1ReadPostParametersTagSchema,
  V1SpeakPostParametersBitRateSchema,
  V1SpeakPostParametersCallbackMethodSchema,
  V1SpeakPostParametersContainerSchema,
  V1SpeakPostParametersEncodingSchema,
  V1SpeakPostParametersModelSchema,
  V1SpeakPostParametersSampleRateSchema,
  V1SpeakPostParametersTagSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AgentSettingsThinkModels: t.procedure.output(AgentThinkModelsV1ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsProjectIdAgents: t.procedure
    .input(type({ project_id: 'string' }))
    .output(ListAgentConfigurationsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgents: t.procedure
    .input(
      type({
        project_id: 'string',
        config: type('string').describe(
          'A valid JSON string representing the agent block of a Settings message',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
        ),
        'api_version?': type('number.integer').describe('API version. Defaults to 1'),
      }),
    )
    .output(CreateAgentConfigurationV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(type({ project_id: 'string', agent_id: 'string' }))
    .output(AgentConfigurationV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(
      type({
        project_id: 'string',
        agent_id: 'string',
        metadata: type({ '[string]': 'string' }).describe(
          'A map of string key-value pairs to associate with this agent configuration',
        ),
      }),
    )
    .output(AgentConfigurationV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(type({ project_id: 'string', agent_id: 'string' }))
    .output(DeleteAgentConfigurationV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariables: t.procedure
    .input(type({ project_id: 'string' }))
    .output(ListAgentVariablesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentVariables: t.procedure
    .input(
      type({
        project_id: 'string',
        key: type('string').describe('The variable name, following the DG_<VARIABLE_NAME> format'),
        value: type('unknown').describe(
          'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
        ),
        'api_version?': type('number.integer').describe('API version. Defaults to 1'),
      }),
    )
    .output(AgentVariableV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(type({ project_id: 'string', variable_id: 'string' }))
    .output(AgentVariableV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(type({ project_id: 'string', variable_id: 'string' }))
    .output(DeleteAgentVariableV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(
      type({
        project_id: 'string',
        variable_id: 'string',
        value: type('unknown').describe('The new value to substitute'),
      }),
    )
    .output(AgentVariableV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Listen: t.procedure
    .input(
      type({
        'callback?': 'string',
        'callback_method?': V1ListenPostParametersCallbackMethodSchema,
        'extra?': V1ListenPostParametersExtraSchema,
        'sentiment?': 'boolean',
        'summarize?': V1ListenPostParametersSummarizeSchema,
        'tag?': V1ListenPostParametersTagSchema,
        'topics?': 'boolean',
        'custom_topic?': V1ListenPostParametersCustomTopicSchema,
        'custom_topic_mode?': V1ListenPostParametersCustomTopicModeSchema,
        'intents?': 'boolean',
        'custom_intent?': V1ListenPostParametersCustomIntentSchema,
        'custom_intent_mode?': V1ListenPostParametersCustomIntentModeSchema,
        'detect_entities?': 'boolean',
        'detect_language?': V1ListenPostParametersDetectLanguageSchema,
        'diarize?': 'boolean',
        'diarize_model?': V1ListenPostParametersDiarizeModelSchema,
        'dictation?': 'boolean',
        'encoding?': V1ListenPostParametersEncodingSchema,
        'filler_words?': 'boolean',
        'keyterm?': 'string[]',
        'keywords?': V1ListenPostParametersKeywordsSchema,
        'language?': 'string',
        'language_hint?': V1ListenPostParametersLanguageHintSchema,
        'measurements?': 'boolean',
        'model?': V1ListenPostParametersModelSchema,
        'multichannel?': 'boolean',
        'numerals?': 'boolean',
        'paragraphs?': 'boolean',
        'profanity_filter?': 'boolean',
        'punctuate?': 'boolean',
        'redact?': V1ListenPostParametersRedactSchema,
        'redact_usage?': 'boolean',
        'replace?': V1ListenPostParametersReplaceSchema,
        'search?': V1ListenPostParametersSearchSchema,
        'smart_format?': 'boolean',
        'utterances?': 'boolean',
        'utt_split?': 'number',
        'version?': V1ListenPostParametersVersionSchema,
        'mip_opt_out?': 'boolean',
        url: 'string.url',
      }),
    )
    .output(ListenV1MediaTranscribeResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Speak: t.procedure
    .input(
      type({
        'callback?': 'string',
        'callback_method?': V1SpeakPostParametersCallbackMethodSchema,
        'mip_opt_out?': 'boolean',
        'tag?': V1SpeakPostParametersTagSchema,
        'bit_rate?': V1SpeakPostParametersBitRateSchema,
        'container?': V1SpeakPostParametersContainerSchema,
        'encoding?': V1SpeakPostParametersEncodingSchema,
        'model?': V1SpeakPostParametersModelSchema,
        'sample_rate?': V1SpeakPostParametersSampleRateSchema,
        'speed?': 'number >= 0.7 & number <= 1.5',
        text: type('string').describe('The text content to be converted to speech'),
      }),
    )
    .output(SpeakV1AudioGenerateResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Read: t.procedure
    .input(
      type({
        'callback?': 'string',
        'callback_method?': V1ReadPostParametersCallbackMethodSchema,
        'sentiment?': 'boolean',
        'summarize?': V1ReadPostParametersSummarizeSchema,
        'tag?': V1ReadPostParametersTagSchema,
        'topics?': 'boolean',
        'custom_topic?': V1ReadPostParametersCustomTopicSchema,
        'custom_topic_mode?': V1ReadPostParametersCustomTopicModeSchema,
        'intents?': 'boolean',
        'custom_intent?': V1ReadPostParametersCustomIntentSchema,
        'custom_intent_mode?': V1ReadPostParametersCustomIntentModeSchema,
        'language?': 'string',
        body: ReadV1RequestSchema,
      }),
    )
    .output(ReadV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure.output(ListProjectsV1ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsProjectId: t.procedure
    .input(
      type({ project_id: 'string', 'limit?': 'number >= 1 & number <= 1000', 'page?': 'number' }),
    )
    .output(GetProjectV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectId: t.procedure
    .input(type({ project_id: 'string' }))
    .output(DeleteProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectId: t.procedure
    .input(
      type({ project_id: 'string', 'name?': type('string').describe('The name of the project') }),
    )
    .output(UpdateProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdLeave: t.procedure
    .input(type({ project_id: 'string' }))
    .output(LeaveProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModels: t.procedure
    .input(type({ project_id: 'string', 'include_outdated?': 'boolean' }))
    .output(ListModelsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModelsModelId: t.procedure
    .input(type({ project_id: 'string', model_id: 'string' }))
    .output(GetModelV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(type({ 'include_outdated?': 'boolean' }))
    .output(ListModelsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(type({ model_id: 'string' }))
    .output(GetModelV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeys: t.procedure
    .input(
      type({ project_id: 'string', 'status?': V1ProjectsProjectIdKeysGetParametersStatusSchema }),
    )
    .output(ListProjectKeysV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdKeys: t.procedure
    .input(
      type({
        project_id: 'string',
        comment: 'string',
        scopes: 'string[]',
        'tags?': 'string[]',
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_to_live_in_seconds?': 'number',
      }),
    )
    .output(CreateKeyV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(type({ project_id: 'string', key_id: 'string' }))
    .output(GetProjectKeyV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(type({ project_id: 'string', key_id: 'string' }))
    .output(DeleteProjectKeyV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembers: t.procedure
    .input(type({ project_id: 'string' }))
    .output(ListProjectMembersV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdMembersMemberId: t.procedure
    .input(type({ project_id: 'string', member_id: 'string' }))
    .output(DeleteProjectMemberV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(type({ project_id: 'string', member_id: 'string' }))
    .output(ListProjectMemberScopesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(
      type({
        project_id: 'string',
        member_id: 'string',
        scope: type('string').describe('A scope to update'),
      }),
    )
    .output(UpdateProjectMemberScopesV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdInvites: t.procedure
    .input(type({ project_id: 'string' }))
    .output(ListProjectInvitesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdInvites: t.procedure
    .input(
      type({
        project_id: 'string',
        email: type('string').describe('The email address of the invitee'),
        scope: type('string').describe('The scope of the invitee'),
      }),
    )
    .output(CreateProjectInviteV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdInvitesEmail: t.procedure
    .input(type({ project_id: 'string', email: 'string' }))
    .output(DeleteProjectInviteV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequests: t.procedure
    .input(
      type({
        project_id: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number >= 1 & number <= 1000',
        'page?': 'number',
        'accessor?': 'string',
        'request_id?': 'string',
        'deployment?': V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
        'endpoint?': V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
        'method?': V1ProjectsProjectIdRequestsGetParametersMethodSchema,
        'status?': V1ProjectsProjectIdRequestsGetParametersStatusSchema,
      }),
    )
    .output(ListProjectRequestsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequestsRequestId: t.procedure
    .input(type({ project_id: 'string', request_id: 'string' }))
    .output(GetProjectRequestV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsage: t.procedure
    .input(
      type({
        project_id: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accessor?': 'string',
        'alternatives?': 'boolean',
        'callback_method?': 'boolean',
        'callback?': 'boolean',
        'channels?': 'boolean',
        'custom_intent_mode?': 'boolean',
        'custom_intent?': 'boolean',
        'custom_topic_mode?': 'boolean',
        'custom_topic?': 'boolean',
        'deployment?': V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
        'detect_entities?': 'boolean',
        'detect_language?': 'boolean',
        'diarize?': 'boolean',
        'dictation?': 'boolean',
        'encoding?': 'boolean',
        'endpoint?': V1ProjectsProjectIdUsageGetParametersEndpointSchema,
        'extra?': 'boolean',
        'filler_words?': 'boolean',
        'intents?': 'boolean',
        'keyterm?': 'boolean',
        'keywords?': 'boolean',
        'language?': 'boolean',
        'measurements?': 'boolean',
        'method?': V1ProjectsProjectIdUsageGetParametersMethodSchema,
        'model?': 'string',
        'multichannel?': 'boolean',
        'numerals?': 'boolean',
        'paragraphs?': 'boolean',
        'profanity_filter?': 'boolean',
        'punctuate?': 'boolean',
        'redact?': 'boolean',
        'replace?': 'boolean',
        'sample_rate?': 'boolean',
        'search?': 'boolean',
        'sentiment?': 'boolean',
        'smart_format?': 'boolean',
        'summarize?': 'boolean',
        'tag?': 'string',
        'topics?': 'boolean',
        'utt_split?': 'boolean',
        'utterances?': 'boolean',
        'version?': 'boolean',
      }),
    )
    .output(UsageV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageFields: t.procedure
    .input(
      type({
        project_id: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(UsageFieldsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageBreakdown: t.procedure
    .input(
      type({
        project_id: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'grouping?': V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
        'accessor?': 'string',
        'alternatives?': 'boolean',
        'callback_method?': 'boolean',
        'callback?': 'boolean',
        'channels?': 'boolean',
        'custom_intent_mode?': 'boolean',
        'custom_intent?': 'boolean',
        'custom_topic_mode?': 'boolean',
        'custom_topic?': 'boolean',
        'deployment?': V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
        'detect_entities?': 'boolean',
        'detect_language?': 'boolean',
        'diarize?': 'boolean',
        'dictation?': 'boolean',
        'encoding?': 'boolean',
        'endpoint?': V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
        'extra?': 'boolean',
        'filler_words?': 'boolean',
        'intents?': 'boolean',
        'keyterm?': 'boolean',
        'keywords?': 'boolean',
        'language?': 'boolean',
        'measurements?': 'boolean',
        'method?': V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
        'model?': 'string',
        'multichannel?': 'boolean',
        'numerals?': 'boolean',
        'paragraphs?': 'boolean',
        'profanity_filter?': 'boolean',
        'punctuate?': 'boolean',
        'redact?': 'boolean',
        'replace?': 'boolean',
        'sample_rate?': 'boolean',
        'search?': 'boolean',
        'sentiment?': 'boolean',
        'smart_format?': 'boolean',
        'summarize?': 'boolean',
        'tag?': 'string',
        'topics?': 'boolean',
        'utt_split?': 'boolean',
        'utterances?': 'boolean',
        'version?': 'boolean',
      }),
    )
    .output(UsageBreakdownV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalances: t.procedure
    .input(type({ project_id: 'string' }))
    .output(ListProjectBalancesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalancesBalanceId: t.procedure
    .input(type({ project_id: 'string', balance_id: 'string' }))
    .output(GetProjectBalanceV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingBreakdown: t.procedure
    .input(
      type({
        project_id: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accessor?': 'string',
        'deployment?': V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
        'tag?': 'string',
        'line_item?': 'string',
        'grouping?': type(
          V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
        ).array(),
      }),
    )
    .output(BillingBreakdownV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingFields: t.procedure
    .input(
      type({
        project_id: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(ListBillingFieldsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdPurchases: t.procedure
    .input(type({ project_id: 'string', 'limit?': 'number >= 1 & number <= 1000' }))
    .output(ListProjectPurchasesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(type({ project_id: 'string' }))
    .output(ListProjectDistributionCredentialsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(
      type({
        project_id: 'string',
        'scopes?': type(
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
        ).array(),
        'provider?':
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
        'comment?': type('string').describe('Optional comment about the credentials'),
      }),
    )
    .output(CreateProjectDistributionCredentialsV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(type({ project_id: 'string', distribution_credentials_id: 'string' }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(type({ project_id: 'string', distribution_credentials_id: 'string' }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthGrant: t.procedure
    .input(GrantV1RequestSchema)
    .output(GrantV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
