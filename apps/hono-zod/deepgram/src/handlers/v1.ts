import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateAgentConfigurationV1RequestSchema,
  UpdateAgentMetadataV1RequestSchema,
  CreateAgentVariableV1RequestSchema,
  UpdateAgentVariableV1RequestSchema,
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
  V1ReadPostParametersCallbackMethodSchema,
  V1ReadPostParametersSummarize0Schema,
  V1ReadPostParametersCustomTopicModeSchema,
  V1ReadPostParametersCustomIntentModeSchema,
  ReadV1RequestSchema,
  UpdateProjectV1RequestSchema,
  V1ProjectsProjectIdKeysGetParametersStatusSchema,
  CreateKeyV1RequestSchema,
  UpdateProjectMemberScopesV1RequestSchema,
  CreateProjectInviteV1RequestSchema,
  V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
  V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
  V1ProjectsProjectIdRequestsGetParametersMethodSchema,
  V1ProjectsProjectIdRequestsGetParametersStatusSchema,
  V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageGetParametersMethodSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
  CreateProjectDistributionCredentialsV1RequestSchema,
  GrantV1RequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/agent/settings/think/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_id/agents',
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/agents',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', CreateAgentConfigurationV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agents/:agent_id',
    sValidator('param', z.object({ project_id: z.string(), agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_id/agents/:agent_id',
    sValidator('param', z.object({ project_id: z.string(), agent_id: z.string() })),
    sValidator('json', UpdateAgentMetadataV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/agents/:agent_id',
    sValidator('param', z.object({ project_id: z.string(), agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agent-variables',
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/agent-variables',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', CreateAgentVariableV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    sValidator('param', z.object({ project_id: z.string(), variable_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    sValidator('param', z.object({ project_id: z.string(), variable_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    sValidator('param', z.object({ project_id: z.string(), variable_id: z.string() })),
    sValidator('json', UpdateAgentVariableV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/listen',
    sValidator(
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
    sValidator('json', ListenV1RequestUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speak',
    sValidator(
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
    sValidator('json', SpeakV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/read',
    sValidator(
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
    sValidator('json', ReadV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/projects', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_id',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_id',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', UpdateProjectV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/leave',
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/models',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('query', z.object({ include_outdated: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/models/:model_id',
    sValidator('param', z.object({ project_id: z.string(), model_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    sValidator('query', z.object({ include_outdated: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/models/:model_id', sValidator('param', z.object({ model_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_id/keys',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
      'query',
      z.object({ status: V1ProjectsProjectIdKeysGetParametersStatusSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/keys',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', CreateKeyV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/keys/:key_id',
    sValidator('param', z.object({ project_id: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/keys/:key_id',
    sValidator('param', z.object({ project_id: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/members',
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/members/:member_id',
    sValidator('param', z.object({ project_id: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/members/:member_id/scopes',
    sValidator('param', z.object({ project_id: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_id/members/:member_id/scopes',
    sValidator('param', z.object({ project_id: z.string(), member_id: z.string() })),
    sValidator('json', UpdateProjectMemberScopesV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/invites',
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/invites',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', CreateProjectInviteV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/invites/:email',
    sValidator('param', z.object({ project_id: z.string(), email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/requests',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ project_id: z.string(), request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/usage',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
      'query',
      z.object({ start: z.iso.date().exactOptional(), end: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/usage/breakdown',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/balances/:balance_id',
    sValidator('param', z.object({ project_id: z.string(), balance_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/billing/breakdown',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
      'query',
      z.object({ start: z.iso.date().exactOptional(), end: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/purchases',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_id/self-hosted/distribution/credentials',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator(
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
    sValidator('json', CreateProjectDistributionCredentialsV1RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    sValidator(
      'param',
      z.object({ project_id: z.string(), distribution_credentials_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    sValidator(
      'param',
      z.object({ project_id: z.string(), distribution_credentials_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/auth/grant', sValidator('json', GrantV1RequestSchema), (c) => { throw new Error('Not implemented') })
