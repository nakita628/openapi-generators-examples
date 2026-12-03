import * as v from 'valibot'

export const AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema = v.pipe(
  v.pipe(
    v.picklist([
      'gpt-5',
      'gpt-5-mini',
      'gpt-5-nano',
      'gpt-4.1',
      'gpt-4.1-mini',
      'gpt-4.1-nano',
      'gpt-4o',
      'gpt-4o-mini',
    ]),
    v.description('The unique identifier of the OpenAI model'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf0Id' }),
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf0Id = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems0Schema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema,
        v.description('The unique identifier of the OpenAI model'),
      ),
      name: v.pipe(v.string(), v.description('The display name of the model')),
      provider: v.pipe(v.any(), v.description('The provider of the model')),
    }),
    v.description('OpenAI models'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItems0' }),
)

export type AgentThinkModelsV1ResponseModelsItems0 = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItems0Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema = v.pipe(
  v.pipe(
    v.picklist(['claude-3-5-haiku-latest', 'claude-sonnet-4-20250514']),
    v.description('The unique identifier of the Anthropic model'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf1Id' }),
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf1Id = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems1Schema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema,
        v.description('The unique identifier of the Anthropic model'),
      ),
      name: v.pipe(v.string(), v.description('The display name of the model')),
      provider: v.pipe(v.any(), v.description('The provider of the model')),
    }),
    v.description('Anthropic models'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItems1' }),
)

export type AgentThinkModelsV1ResponseModelsItems1 = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItems1Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema = v.pipe(
  v.pipe(
    v.picklist(['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-lite']),
    v.description('The unique identifier of the Google model'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf2Id' }),
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf2Id = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems2Schema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema,
        v.description('The unique identifier of the Google model'),
      ),
      name: v.pipe(v.string(), v.description('The display name of the model')),
      provider: v.pipe(v.any(), v.description('The provider of the model')),
    }),
    v.description('Google models'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItems2' }),
)

export type AgentThinkModelsV1ResponseModelsItems2 = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItems2Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema = v.pipe(
  v.pipe(v.literal('openai/gpt-oss-20b'), v.description('The unique identifier of the Groq model')),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf3Id' }),
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf3Id = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems3Schema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema,
        v.description('The unique identifier of the Groq model'),
      ),
      name: v.pipe(v.string(), v.description('The display name of the model')),
      provider: v.pipe(v.any(), v.description('The provider of the model')),
    }),
    v.description('Groq models'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItems3' }),
)

export type AgentThinkModelsV1ResponseModelsItems3 = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItems3Schema
>

export const AgentThinkModelsV1ResponseModelsItems4Schema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs)',
        ),
      ),
      name: v.pipe(v.string(), v.description('The display name of the model')),
      provider: v.pipe(v.any(), v.description('The provider of the model')),
    }),
    v.description('AWS Bedrock models (custom models accepted)'),
  ),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItems4' }),
)

export type AgentThinkModelsV1ResponseModelsItems4 = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItems4Schema
>

export const AgentThinkModelsV1ResponseModelsItemsSchema = v.pipe(
  v.union([
    AgentThinkModelsV1ResponseModelsItems0Schema,
    AgentThinkModelsV1ResponseModelsItems1Schema,
    AgentThinkModelsV1ResponseModelsItems2Schema,
    AgentThinkModelsV1ResponseModelsItems3Schema,
    AgentThinkModelsV1ResponseModelsItems4Schema,
  ]),
  v.metadata({ ref: 'AgentThinkModelsV1ResponseModelsItems' }),
)

export type AgentThinkModelsV1ResponseModelsItems = v.InferOutput<
  typeof AgentThinkModelsV1ResponseModelsItemsSchema
>

export const AgentThinkModelsV1ResponseSchema = v.pipe(
  v.object({ models: v.array(AgentThinkModelsV1ResponseModelsItemsSchema) }),
  v.metadata({ ref: 'AgentThinkModelsV1Response' }),
)

export type AgentThinkModelsV1Response = v.InferOutput<typeof AgentThinkModelsV1ResponseSchema>

export const ErrorResponseTextErrorSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ErrorResponseTextError' }),
)

export type ErrorResponseTextError = v.InferOutput<typeof ErrorResponseTextErrorSchema>

export const ErrorResponseLegacyErrorSchema = v.pipe(
  v.partial(
    v.object({
      err_code: v.pipe(v.string(), v.description('The error code')),
      err_msg: v.pipe(v.string(), v.description('The error message')),
      request_id: v.pipe(v.string(), v.description('The request ID')),
    }),
  ),
  v.metadata({ ref: 'ErrorResponseLegacyError' }),
)

export type ErrorResponseLegacyError = v.InferOutput<typeof ErrorResponseLegacyErrorSchema>

export const ErrorResponseModernErrorSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(v.string(), v.description('The category of the error')),
      message: v.pipe(v.string(), v.description('A message about the error')),
      details: v.pipe(v.string(), v.description('A description of the error')),
      request_id: v.pipe(v.string(), v.description('The unique identifier of the request')),
    }),
  ),
  v.metadata({ ref: 'ErrorResponseModernError' }),
)

export type ErrorResponseModernError = v.InferOutput<typeof ErrorResponseModernErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.union([
    ErrorResponseTextErrorSchema,
    ErrorResponseLegacyErrorSchema,
    ErrorResponseModernErrorSchema,
  ]),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const CreateAgentConfigurationV1RequestSchema = v.pipe(
  v.pipe(
    v.object({
      config: v.pipe(
        v.string(),
        v.description('A valid JSON string representing the agent block of a Settings message'),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
          ),
        ),
      ),
      api_version: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('API version. Defaults to 1'),
      ),
    }),
    v.description('Request body for creating an agent configuration'),
  ),
  v.metadata({ ref: 'CreateAgentConfigurationV1Request' }),
)

export type CreateAgentConfigurationV1Request = v.InferOutput<
  typeof CreateAgentConfigurationV1RequestSchema
>

export const CreateAgentConfigurationV1ResponseConfigSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The parsed agent configuration object')),
  v.metadata({ ref: 'CreateAgentConfigurationV1ResponseConfig' }),
)

export type CreateAgentConfigurationV1ResponseConfig = v.InferOutput<
  typeof CreateAgentConfigurationV1ResponseConfigSchema
>

export const CreateAgentConfigurationV1ResponseSchema = v.pipe(
  v.object({
    agent_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the newly created agent configuration'),
    ),
    config: v.pipe(
      CreateAgentConfigurationV1ResponseConfigSchema,
      v.description('The parsed agent configuration object'),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Metadata associated with the agent configuration'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateAgentConfigurationV1Response' }),
)

export type CreateAgentConfigurationV1Response = v.InferOutput<
  typeof CreateAgentConfigurationV1ResponseSchema
>

export const AgentConfigurationV1ConfigSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The agent configuration object')),
  v.metadata({ ref: 'AgentConfigurationV1Config' }),
)

export type AgentConfigurationV1Config = v.InferOutput<typeof AgentConfigurationV1ConfigSchema>

export const AgentConfigurationV1Schema = v.pipe(
  v.pipe(
    v.object({
      agent_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the agent configuration'),
      ),
      config: v.pipe(
        AgentConfigurationV1ConfigSchema,
        v.description('The agent configuration object'),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
          ),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the configuration was created'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the configuration was last updated'),
        ),
      ),
    }),
    v.description('A reusable agent configuration'),
  ),
  v.metadata({ ref: 'AgentConfigurationV1' }),
)

export type AgentConfigurationV1 = v.InferOutput<typeof AgentConfigurationV1Schema>

export const ListAgentConfigurationsV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      agents: v.pipe(
        v.array(AgentConfigurationV1Schema),
        v.description('A list of agent configurations for the project'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListAgentConfigurationsV1Response' }),
)

export type ListAgentConfigurationsV1Response = v.InferOutput<
  typeof ListAgentConfigurationsV1ResponseSchema
>

export const UpdateAgentMetadataV1RequestSchema = v.pipe(
  v.pipe(
    v.object({
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of string key-value pairs to associate with this agent configuration'),
      ),
    }),
    v.description('Request body for updating agent configuration metadata'),
  ),
  v.metadata({ ref: 'UpdateAgentMetadataV1Request' }),
)

export type UpdateAgentMetadataV1Request = v.InferOutput<typeof UpdateAgentMetadataV1RequestSchema>

export const DeleteAgentConfigurationV1ResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Confirmation that the agent configuration was deleted'),
  ),
  v.metadata({ ref: 'DeleteAgentConfigurationV1Response' }),
)

export type DeleteAgentConfigurationV1Response = v.InferOutput<
  typeof DeleteAgentConfigurationV1ResponseSchema
>

export const CreateAgentVariableV1RequestSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The variable name, following the DG_<VARIABLE_NAME> format'),
      ),
      value: v.pipe(
        v.any(),
        v.description(
          'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
        ),
      ),
      api_version: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('API version. Defaults to 1'),
      ),
    }),
    v.description('Request body for creating an agent variable'),
  ),
  v.metadata({ ref: 'CreateAgentVariableV1Request' }),
)

export type CreateAgentVariableV1Request = v.InferOutput<typeof CreateAgentVariableV1RequestSchema>

export const AgentVariableV1Schema = v.pipe(
  v.pipe(
    v.object({
      variable_id: v.pipe(v.string(), v.description('The unique identifier of the variable')),
      key: v.pipe(
        v.string(),
        v.description('The variable name, following the DG_<VARIABLE_NAME> format'),
      ),
      value: v.pipe(v.any(), v.description('The value to substitute. Can be any valid JSON type')),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the variable was created'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the variable was last updated'),
        ),
      ),
    }),
    v.description('A template variable for agent configurations'),
  ),
  v.metadata({ ref: 'AgentVariableV1' }),
)

export type AgentVariableV1 = v.InferOutput<typeof AgentVariableV1Schema>

export const ListAgentVariablesV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      variables: v.pipe(
        v.array(AgentVariableV1Schema),
        v.description('A list of agent variables for the project'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListAgentVariablesV1Response' }),
)

export type ListAgentVariablesV1Response = v.InferOutput<typeof ListAgentVariablesV1ResponseSchema>

export const UpdateAgentVariableV1RequestSchema = v.pipe(
  v.pipe(
    v.object({ value: v.pipe(v.any(), v.description('The new value to substitute')) }),
    v.description('Request body for updating an agent variable'),
  ),
  v.metadata({ ref: 'UpdateAgentVariableV1Request' }),
)

export type UpdateAgentVariableV1Request = v.InferOutput<typeof UpdateAgentVariableV1RequestSchema>

export const DeleteAgentVariableV1ResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Confirmation that the agent variable was deleted'),
  ),
  v.metadata({ ref: 'DeleteAgentVariableV1Response' }),
)

export type DeleteAgentVariableV1Response = v.InferOutput<
  typeof DeleteAgentVariableV1ResponseSchema
>

export const V1ListenPostParametersCallbackMethodSchema = v.pipe(
  v.optional(v.picklist(['POST', 'PUT']), 'POST'),
  v.metadata({ ref: 'V1ListenPostParametersCallbackMethod' }),
)

export type V1ListenPostParametersCallbackMethod = v.InferOutput<
  typeof V1ListenPostParametersCallbackMethodSchema
>

export const V1ListenPostParametersExtraSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersExtra' }),
)

export type V1ListenPostParametersExtra = v.InferOutput<typeof V1ListenPostParametersExtraSchema>

export const V1ListenPostParametersSummarize0Schema = v.pipe(
  v.literal('v2'),
  v.metadata({ ref: 'V1ListenPostParametersSummarize0' }),
)

export type V1ListenPostParametersSummarize0 = v.InferOutput<
  typeof V1ListenPostParametersSummarize0Schema
>

export const V1ListenPostParametersSummarizeSchema = v.pipe(
  v.union([V1ListenPostParametersSummarize0Schema, v.optional(v.boolean(), false)]),
  v.metadata({ ref: 'V1ListenPostParametersSummarize' }),
)

export type V1ListenPostParametersSummarize = v.InferOutput<
  typeof V1ListenPostParametersSummarizeSchema
>

export const V1ListenPostParametersTagSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersTag' }),
)

export type V1ListenPostParametersTag = v.InferOutput<typeof V1ListenPostParametersTagSchema>

export const V1ListenPostParametersCustomTopicSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersCustomTopic' }),
)

export type V1ListenPostParametersCustomTopic = v.InferOutput<
  typeof V1ListenPostParametersCustomTopicSchema
>

export const V1ListenPostParametersCustomTopicModeSchema = v.pipe(
  v.optional(v.picklist(['extended', 'strict']), 'extended'),
  v.metadata({ ref: 'V1ListenPostParametersCustomTopicMode' }),
)

export type V1ListenPostParametersCustomTopicMode = v.InferOutput<
  typeof V1ListenPostParametersCustomTopicModeSchema
>

export const V1ListenPostParametersCustomIntentSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersCustomIntent' }),
)

export type V1ListenPostParametersCustomIntent = v.InferOutput<
  typeof V1ListenPostParametersCustomIntentSchema
>

export const V1ListenPostParametersCustomIntentModeSchema = v.pipe(
  v.optional(v.picklist(['extended', 'strict']), 'extended'),
  v.metadata({ ref: 'V1ListenPostParametersCustomIntentMode' }),
)

export type V1ListenPostParametersCustomIntentMode = v.InferOutput<
  typeof V1ListenPostParametersCustomIntentModeSchema
>

export const V1ListenPostParametersDetectLanguageSchema = v.pipe(
  v.union([v.optional(v.boolean(), false), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersDetectLanguage' }),
)

export type V1ListenPostParametersDetectLanguage = v.InferOutput<
  typeof V1ListenPostParametersDetectLanguageSchema
>

export const V1ListenPostParametersDiarizeModelSchema = v.pipe(
  v.picklist(['latest', 'v1', 'v2']),
  v.metadata({ ref: 'V1ListenPostParametersDiarizeModel' }),
)

export type V1ListenPostParametersDiarizeModel = v.InferOutput<
  typeof V1ListenPostParametersDiarizeModelSchema
>

export const V1ListenPostParametersEncodingSchema = v.pipe(
  v.picklist(['linear16', 'flac', 'mulaw', 'amr-nb', 'amr-wb', 'opus', 'speex', 'g729']),
  v.metadata({ ref: 'V1ListenPostParametersEncoding' }),
)

export type V1ListenPostParametersEncoding = v.InferOutput<
  typeof V1ListenPostParametersEncodingSchema
>

export const V1ListenPostParametersKeywordsSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersKeywords' }),
)

export type V1ListenPostParametersKeywords = v.InferOutput<
  typeof V1ListenPostParametersKeywordsSchema
>

export const V1ListenPostParametersLanguageHintSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersLanguageHint' }),
)

export type V1ListenPostParametersLanguageHint = v.InferOutput<
  typeof V1ListenPostParametersLanguageHintSchema
>

export const V1ListenPostParametersModel0Schema = v.pipe(
  v.pipe(
    v.picklist([
      'nova-3',
      'nova-3-general',
      'nova-3-medical',
      'nova-2',
      'nova-2-general',
      'nova-2-meeting',
      'nova-2-finance',
      'nova-2-conversationalai',
      'nova-2-voicemail',
      'nova-2-video',
      'nova-2-medical',
      'nova-2-drivethru',
      'nova-2-automotive',
      'nova',
      'nova-general',
      'nova-phonecall',
      'nova-medical',
      'enhanced',
      'enhanced-general',
      'enhanced-meeting',
      'enhanced-phonecall',
      'enhanced-finance',
      'base',
      'meeting',
      'phonecall',
      'finance',
      'conversationalai',
      'voicemail',
      'video',
    ]),
    v.description('Our public models available to all accounts'),
  ),
  v.metadata({ ref: 'V1ListenPostParametersModel0' }),
)

export type V1ListenPostParametersModel0 = v.InferOutput<typeof V1ListenPostParametersModel0Schema>

export const V1ListenPostParametersModelSchema = v.pipe(
  v.union([V1ListenPostParametersModel0Schema, v.string()]),
  v.metadata({ ref: 'V1ListenPostParametersModel' }),
)

export type V1ListenPostParametersModel = v.InferOutput<typeof V1ListenPostParametersModelSchema>

export const V1ListenPostParametersRedactSchemaOneOf1ItemsSchema = v.pipe(
  v.picklist(['pci', 'pii', 'numbers']),
  v.metadata({ ref: 'V1ListenPostParametersRedactSchemaOneOf1Items' }),
)

export type V1ListenPostParametersRedactSchemaOneOf1Items = v.InferOutput<
  typeof V1ListenPostParametersRedactSchemaOneOf1ItemsSchema
>

export const V1ListenPostParametersRedact1Schema = v.pipe(
  v.array(V1ListenPostParametersRedactSchemaOneOf1ItemsSchema),
  v.metadata({ ref: 'V1ListenPostParametersRedact1' }),
)

export type V1ListenPostParametersRedact1 = v.InferOutput<
  typeof V1ListenPostParametersRedact1Schema
>

export const V1ListenPostParametersRedactSchema = v.pipe(
  v.union([v.string(), V1ListenPostParametersRedact1Schema]),
  v.metadata({ ref: 'V1ListenPostParametersRedact' }),
)

export type V1ListenPostParametersRedact = v.InferOutput<typeof V1ListenPostParametersRedactSchema>

export const V1ListenPostParametersReplaceSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersReplace' }),
)

export type V1ListenPostParametersReplace = v.InferOutput<
  typeof V1ListenPostParametersReplaceSchema
>

export const V1ListenPostParametersSearchSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ListenPostParametersSearch' }),
)

export type V1ListenPostParametersSearch = v.InferOutput<typeof V1ListenPostParametersSearchSchema>

export const V1ListenPostParametersVersion0Schema = v.pipe(
  v.pipe(v.literal('latest'), v.description('Use the latest version of a model')),
  v.metadata({ ref: 'V1ListenPostParametersVersion0' }),
)

export type V1ListenPostParametersVersion0 = v.InferOutput<
  typeof V1ListenPostParametersVersion0Schema
>

export const V1ListenPostParametersVersionSchema = v.pipe(
  v.union([V1ListenPostParametersVersion0Schema, v.string()]),
  v.metadata({ ref: 'V1ListenPostParametersVersion' }),
)

export type V1ListenPostParametersVersion = v.InferOutput<
  typeof V1ListenPostParametersVersionSchema
>

export const ListenV1RequestUrlSchema = v.pipe(
  v.pipe(
    v.object({ url: v.pipe(v.string(), v.url()) }),
    v.description('Audio file URL to transcribe'),
  ),
  v.metadata({ ref: 'ListenV1RequestUrl' }),
)

export type ListenV1RequestUrl = v.InferOutput<typeof ListenV1RequestUrlSchema>

export const ListenV1ResponseMetadataModelInfoSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListenV1ResponseMetadataModelInfo' }),
)

export type ListenV1ResponseMetadataModelInfo = v.InferOutput<
  typeof ListenV1ResponseMetadataModelInfoSchema
>

export const ListenV1ResponseMetadataDiarizeInfoSchema = v.pipe(
  v.pipe(
    v.object({
      model_uuid: v.pipe(v.string(), v.description('The diarizer model UUID')),
      arch: v.pipe(v.string(), v.description('The diarizer arch, such as `v1` or `v2`')),
    }),
    v.description(
      'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
    ),
  ),
  v.metadata({ ref: 'ListenV1ResponseMetadataDiarizeInfo' }),
)

export type ListenV1ResponseMetadataDiarizeInfo = v.InferOutput<
  typeof ListenV1ResponseMetadataDiarizeInfoSchema
>

export const ListenV1ResponseMetadataSummaryInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.string(),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseMetadataSummaryInfo' }),
)

export type ListenV1ResponseMetadataSummaryInfo = v.InferOutput<
  typeof ListenV1ResponseMetadataSummaryInfoSchema
>

export const ListenV1ResponseMetadataSentimentInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.string(),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseMetadataSentimentInfo' }),
)

export type ListenV1ResponseMetadataSentimentInfo = v.InferOutput<
  typeof ListenV1ResponseMetadataSentimentInfoSchema
>

export const ListenV1ResponseMetadataTopicsInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.string(),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseMetadataTopicsInfo' }),
)

export type ListenV1ResponseMetadataTopicsInfo = v.InferOutput<
  typeof ListenV1ResponseMetadataTopicsInfoSchema
>

export const ListenV1ResponseMetadataIntentsInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.string(),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseMetadataIntentsInfo' }),
)

export type ListenV1ResponseMetadataIntentsInfo = v.InferOutput<
  typeof ListenV1ResponseMetadataIntentsInfoSchema
>

export const ListenV1ResponseMetadataSchema = v.pipe(
  v.object({
    transaction_key: v.pipe(v.optional(v.string(), 'deprecated'), v.metadata({ deprecated: true })),
    request_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sha256: v.string(),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration: v.number(),
    channels: v.pipe(v.number(), v.integer()),
    models: v.array(v.string()),
    model_info: ListenV1ResponseMetadataModelInfoSchema,
    diarize_info: v.optional(
      v.pipe(
        ListenV1ResponseMetadataDiarizeInfoSchema,
        v.description(
          'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
        ),
      ),
    ),
    summary_info: v.optional(ListenV1ResponseMetadataSummaryInfoSchema),
    sentiment_info: v.optional(ListenV1ResponseMetadataSentimentInfoSchema),
    topics_info: v.optional(ListenV1ResponseMetadataTopicsInfoSchema),
    intents_info: v.optional(ListenV1ResponseMetadataIntentsInfoSchema),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'ListenV1ResponseMetadata' }),
)

export type ListenV1ResponseMetadata = v.InferOutput<typeof ListenV1ResponseMetadataSchema>

export const ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema = v.pipe(
  v.partial(
    v.object({ confidence: v.string(), start: v.string(), end: v.string(), snippet: v.string() }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems' }),
)

export type ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSearchItemsSchema = v.pipe(
  v.partial(
    v.object({
      query: v.string(),
      hits: v.array(ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsSearchItems' }),
)

export type ListenV1ResponseResultsChannelsItemsSearchItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema = v.pipe(
  v.partial(
    v.object({
      word: v.string(),
      start: v.string(),
      end: v.string(),
      confidence: v.string(),
      language: v.pipe(
        v.string(),
        v.description(
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
        ),
      ),
      speaker: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The speaker of the word, present when diarization is enabled'),
      ),
      speaker_confidence: v.pipe(
        v.string(),
        v.description(
          'Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems' }),
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  v.pipe(
    v.partial(v.object({ text: v.string(), start: v.string(), end: v.string() })),
    v.metadata({
      ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems',
    }),
  )

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems =
  v.InferOutput<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  v.pipe(
    v.partial(
      v.object({
        sentences: v.array(
          ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
        ),
        speaker: v.pipe(v.number(), v.integer()),
        num_words: v.pipe(v.number(), v.integer()),
        start: v.string(),
        end: v.string(),
      }),
    ),
    v.metadata({
      ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems',
    }),
  )

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems =
  v.InferOutput<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema = v.pipe(
  v.partial(
    v.object({
      transcript: v.string(),
      paragraphs: v.array(
        ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema,
      ),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs' }),
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema = v.pipe(
  v.partial(
    v.object({
      label: v.string(),
      value: v.string(),
      raw_value: v.string(),
      confidence: v.string(),
      start_word: v.string(),
      end_word: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems' }),
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema = v.pipe(
  v.partial(v.object({ summary: v.string(), start_word: v.string(), end_word: v.string() })),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems' }),
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema = v.pipe(
  v.partial(
    v.object({
      text: v.string(),
      start_word: v.string(),
      end_word: v.string(),
      topics: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems' }),
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema = v.pipe(
  v.partial(
    v.object({
      transcript: v.string(),
      confidence: v.string(),
      languages: v.pipe(
        v.array(v.string()),
        v.description(
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages.',
        ),
      ),
      languages_hinted: v.pipe(
        v.array(v.string()),
        v.description(
          'The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response (`model=nova-3&language=multi`); an empty array when no `language_hint` was sent.',
        ),
      ),
      words: v.array(ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema),
      paragraphs: ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema,
      entities: v.array(ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema),
      summaries: v.array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema),
      topics: v.array(ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItems' }),
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSchema = v.pipe(
  v.partial(
    v.object({
      search: v.array(ListenV1ResponseResultsChannelsItemsSearchItemsSchema),
      alternatives: v.array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema),
      detected_language: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsChannelsItems' }),
)

export type ListenV1ResponseResultsChannelsItems = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsItemsSchema
>

export const ListenV1ResponseResultsChannelsSchema = v.pipe(
  v.array(ListenV1ResponseResultsChannelsItemsSchema),
  v.metadata({ ref: 'ListenV1ResponseResultsChannels' }),
)

export type ListenV1ResponseResultsChannels = v.InferOutput<
  typeof ListenV1ResponseResultsChannelsSchema
>

export const ListenV1ResponseResultsUtterancesItemsWordsItemsSchema = v.pipe(
  v.partial(
    v.object({
      word: v.string(),
      start: v.string(),
      end: v.string(),
      confidence: v.string(),
      language: v.pipe(
        v.string(),
        v.description(
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
        ),
      ),
      speaker: v.pipe(v.number(), v.integer()),
      speaker_confidence: v.string(),
      punctuated_word: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsUtterancesItemsWordsItems' }),
)

export type ListenV1ResponseResultsUtterancesItemsWordsItems = v.InferOutput<
  typeof ListenV1ResponseResultsUtterancesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsUtterancesItemsSchema = v.pipe(
  v.partial(
    v.object({
      start: v.string(),
      end: v.string(),
      confidence: v.string(),
      channel: v.pipe(v.number(), v.integer()),
      transcript: v.string(),
      languages: v.pipe(
        v.array(v.string()),
        v.description(
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`.',
        ),
      ),
      words: v.array(ListenV1ResponseResultsUtterancesItemsWordsItemsSchema),
      speaker: v.pipe(v.number(), v.integer()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListenV1ResponseResultsUtterancesItems' }),
)

export type ListenV1ResponseResultsUtterancesItems = v.InferOutput<
  typeof ListenV1ResponseResultsUtterancesItemsSchema
>

export const ListenV1ResponseResultsUtterancesSchema = v.pipe(
  v.array(ListenV1ResponseResultsUtterancesItemsSchema),
  v.metadata({ ref: 'ListenV1ResponseResultsUtterances' }),
)

export type ListenV1ResponseResultsUtterances = v.InferOutput<
  typeof ListenV1ResponseResultsUtterancesSchema
>

export const ListenV1ResponseResultsSummarySchema = v.pipe(
  v.partial(v.object({ result: v.string(), short: v.string() })),
  v.metadata({ ref: 'ListenV1ResponseResultsSummary' }),
)

export type ListenV1ResponseResultsSummary = v.InferOutput<
  typeof ListenV1ResponseResultsSummarySchema
>

export const SharedTopicsSegmentsItemsTopicsItemsSchema = v.pipe(
  v.partial(v.object({ topic: v.string(), confidence_score: v.string() })),
  v.metadata({ ref: 'SharedTopicsSegmentsItemsTopicsItems' }),
)

export type SharedTopicsSegmentsItemsTopicsItems = v.InferOutput<
  typeof SharedTopicsSegmentsItemsTopicsItemsSchema
>

export const SharedTopicsSegmentsItemsSchema = v.pipe(
  v.partial(
    v.object({
      text: v.string(),
      start_word: v.number(),
      end_word: v.number(),
      topics: v.array(SharedTopicsSegmentsItemsTopicsItemsSchema),
    }),
  ),
  v.metadata({ ref: 'SharedTopicsSegmentsItems' }),
)

export type SharedTopicsSegmentsItems = v.InferOutput<typeof SharedTopicsSegmentsItemsSchema>

export const SharedTopicsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ segments: v.array(SharedTopicsSegmentsItemsSchema) })),
    v.description('Output whenever `topics=true` is used'),
  ),
  v.metadata({ ref: 'SharedTopics' }),
)

export type SharedTopics = v.InferOutput<typeof SharedTopicsSchema>

export const SharedIntentsSegmentsItemsIntentsItemsSchema = v.pipe(
  v.partial(v.object({ intent: v.string(), confidence_score: v.string() })),
  v.metadata({ ref: 'SharedIntentsSegmentsItemsIntentsItems' }),
)

export type SharedIntentsSegmentsItemsIntentsItems = v.InferOutput<
  typeof SharedIntentsSegmentsItemsIntentsItemsSchema
>

export const SharedIntentsSegmentsItemsSchema = v.pipe(
  v.partial(
    v.object({
      text: v.string(),
      start_word: v.number(),
      end_word: v.number(),
      intents: v.array(SharedIntentsSegmentsItemsIntentsItemsSchema),
    }),
  ),
  v.metadata({ ref: 'SharedIntentsSegmentsItems' }),
)

export type SharedIntentsSegmentsItems = v.InferOutput<typeof SharedIntentsSegmentsItemsSchema>

export const SharedIntentsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ segments: v.array(SharedIntentsSegmentsItemsSchema) })),
    v.description('Output whenever `intents=true` is used'),
  ),
  v.metadata({ ref: 'SharedIntents' }),
)

export type SharedIntents = v.InferOutput<typeof SharedIntentsSchema>

export const SharedSentimentsSegmentsItemsSchema = v.pipe(
  v.partial(
    v.object({
      text: v.string(),
      start_word: v.number(),
      end_word: v.number(),
      sentiment: v.string(),
      sentiment_score: v.number(),
    }),
  ),
  v.metadata({ ref: 'SharedSentimentsSegmentsItems' }),
)

export type SharedSentimentsSegmentsItems = v.InferOutput<
  typeof SharedSentimentsSegmentsItemsSchema
>

export const SharedSentimentsAverageSchema = v.pipe(
  v.partial(v.object({ sentiment: v.string(), sentiment_score: v.number() })),
  v.metadata({ ref: 'SharedSentimentsAverage' }),
)

export type SharedSentimentsAverage = v.InferOutput<typeof SharedSentimentsAverageSchema>

export const SharedSentimentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.array(SharedSentimentsSegmentsItemsSchema),
        average: SharedSentimentsAverageSchema,
      }),
    ),
    v.description('Output whenever `sentiment=true` is used'),
  ),
  v.metadata({ ref: 'SharedSentiments' }),
)

export type SharedSentiments = v.InferOutput<typeof SharedSentimentsSchema>

export const ListenV1ResponseResultsSchema = v.pipe(
  v.object({
    channels: ListenV1ResponseResultsChannelsSchema,
    utterances: v.optional(ListenV1ResponseResultsUtterancesSchema),
    summary: v.optional(ListenV1ResponseResultsSummarySchema),
    topics: v.optional(SharedTopicsSchema),
    intents: v.optional(SharedIntentsSchema),
    sentiments: v.optional(SharedSentimentsSchema),
  }),
  v.metadata({ ref: 'ListenV1ResponseResults' }),
)

export type ListenV1ResponseResults = v.InferOutput<typeof ListenV1ResponseResultsSchema>

export const ListenV1ResponseSchema = v.pipe(
  v.pipe(
    v.object({ metadata: ListenV1ResponseMetadataSchema, results: ListenV1ResponseResultsSchema }),
    v.description('The standard transcription response'),
  ),
  v.metadata({ ref: 'ListenV1Response' }),
)

export type ListenV1Response = v.InferOutput<typeof ListenV1ResponseSchema>

export const ListenV1AcceptedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      request_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for tracking the asynchronous request'),
      ),
    }),
    v.description('Accepted response for asynchronous transcription requests'),
  ),
  v.metadata({ ref: 'ListenV1AcceptedResponse' }),
)

export type ListenV1AcceptedResponse = v.InferOutput<typeof ListenV1AcceptedResponseSchema>

export const ListenV1MediaTranscribeResponse200Schema = v.pipe(
  v.union([ListenV1ResponseSchema, ListenV1AcceptedResponseSchema]),
  v.metadata({ ref: 'listen_v1_media_transcribe_Response_200' }),
)

export type ListenV1MediaTranscribeResponse200 = v.InferOutput<
  typeof ListenV1MediaTranscribeResponse200Schema
>

export const V1SpeakPostParametersCallbackMethodSchema = v.pipe(
  v.optional(v.picklist(['POST', 'PUT']), 'POST'),
  v.metadata({ ref: 'V1SpeakPostParametersCallbackMethod' }),
)

export type V1SpeakPostParametersCallbackMethod = v.InferOutput<
  typeof V1SpeakPostParametersCallbackMethodSchema
>

export const V1SpeakPostParametersTagSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1SpeakPostParametersTag' }),
)

export type V1SpeakPostParametersTag = v.InferOutput<typeof V1SpeakPostParametersTagSchema>

export const V1SpeakPostParametersBitRate0Schema = v.pipe(
  v.pipe(
    v.picklist(['32000', '48000']),
    v.description('Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersBitRate0' }),
)

export type V1SpeakPostParametersBitRate0 = v.InferOutput<
  typeof V1SpeakPostParametersBitRate0Schema
>

export const V1SpeakPostParametersBitRateSchema = v.pipe(
  v.union([
    V1SpeakPostParametersBitRate0Schema,
    v.pipe(v.number(), v.minValue(4000), v.maxValue(650000)),
    v.pipe(v.number(), v.minValue(4000), v.maxValue(192000)),
  ]),
  v.metadata({ ref: 'V1SpeakPostParametersBitRate' }),
)

export type V1SpeakPostParametersBitRate = v.InferOutput<typeof V1SpeakPostParametersBitRateSchema>

export const V1SpeakPostParametersContainer0Schema = v.pipe(
  v.pipe(v.literal('none'), v.description('No container.')),
  v.metadata({ ref: 'V1SpeakPostParametersContainer0' }),
)

export type V1SpeakPostParametersContainer0 = v.InferOutput<
  typeof V1SpeakPostParametersContainer0Schema
>

export const V1SpeakPostParametersContainer1Schema = v.pipe(
  v.pipe(
    v.literal('wav'),
    v.description('Encoding - linear16. Supported container - wav (default), or no container.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersContainer1' }),
)

export type V1SpeakPostParametersContainer1 = v.InferOutput<
  typeof V1SpeakPostParametersContainer1Schema
>

export const V1SpeakPostParametersContainer2Schema = v.pipe(
  v.pipe(
    v.literal('wav'),
    v.description('Encoding - mulaw. Supported container - wav (default), or no container.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersContainer2' }),
)

export type V1SpeakPostParametersContainer2 = v.InferOutput<
  typeof V1SpeakPostParametersContainer2Schema
>

export const V1SpeakPostParametersContainer3Schema = v.pipe(
  v.pipe(
    v.literal('wav'),
    v.description('Encoding - alaw. Supported container - wav (default), or no container.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersContainer3' }),
)

export type V1SpeakPostParametersContainer3 = v.InferOutput<
  typeof V1SpeakPostParametersContainer3Schema
>

export const V1SpeakPostParametersContainer4Schema = v.pipe(
  v.pipe(v.literal('ogg'), v.description('Encoding - opus. Supported container - ogg (default).')),
  v.metadata({ ref: 'V1SpeakPostParametersContainer4' }),
)

export type V1SpeakPostParametersContainer4 = v.InferOutput<
  typeof V1SpeakPostParametersContainer4Schema
>

export const V1SpeakPostParametersContainerSchema = v.pipe(
  v.union([
    V1SpeakPostParametersContainer0Schema,
    V1SpeakPostParametersContainer1Schema,
    V1SpeakPostParametersContainer2Schema,
    V1SpeakPostParametersContainer3Schema,
    V1SpeakPostParametersContainer4Schema,
  ]),
  v.metadata({ ref: 'V1SpeakPostParametersContainer' }),
)

export type V1SpeakPostParametersContainer = v.InferOutput<
  typeof V1SpeakPostParametersContainerSchema
>

export const V1SpeakPostParametersEncoding0Schema = v.pipe(
  v.pipe(
    v.literal('linear16'),
    v.description(
      'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
    ),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding0' }),
)

export type V1SpeakPostParametersEncoding0 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding0Schema
>

export const V1SpeakPostParametersEncoding1Schema = v.pipe(
  v.pipe(
    v.literal('flac'),
    v.description('Encoding - flac. Lossless audio format for high-quality compression.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding1' }),
)

export type V1SpeakPostParametersEncoding1 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding1Schema
>

export const V1SpeakPostParametersEncoding2Schema = v.pipe(
  v.pipe(
    v.literal('mulaw'),
    v.description('Encoding - mulaw. Compressed audio format commonly used in telephony.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding2' }),
)

export type V1SpeakPostParametersEncoding2 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding2Schema
>

export const V1SpeakPostParametersEncoding3Schema = v.pipe(
  v.pipe(
    v.literal('alaw'),
    v.description('Encoding - alaw. Similar to mulaw but used in international telephony.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding3' }),
)

export type V1SpeakPostParametersEncoding3 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding3Schema
>

export const V1SpeakPostParametersEncoding4Schema = v.pipe(
  v.pipe(
    v.literal('mp3'),
    v.description('Encoding - mp3. Popular compressed audio format for music and streaming.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding4' }),
)

export type V1SpeakPostParametersEncoding4 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding4Schema
>

export const V1SpeakPostParametersEncoding5Schema = v.pipe(
  v.pipe(
    v.literal('opus'),
    v.description(
      'Encoding - opus. High-compression audio format optimized for real-time communications.',
    ),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding5' }),
)

export type V1SpeakPostParametersEncoding5 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding5Schema
>

export const V1SpeakPostParametersEncoding6Schema = v.pipe(
  v.pipe(
    v.literal('aac'),
    v.description(
      'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
    ),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding6' }),
)

export type V1SpeakPostParametersEncoding6 = v.InferOutput<
  typeof V1SpeakPostParametersEncoding6Schema
>

export const V1SpeakPostParametersEncodingSchema = v.pipe(
  v.union([
    V1SpeakPostParametersEncoding0Schema,
    V1SpeakPostParametersEncoding1Schema,
    V1SpeakPostParametersEncoding2Schema,
    V1SpeakPostParametersEncoding3Schema,
    V1SpeakPostParametersEncoding4Schema,
    V1SpeakPostParametersEncoding5Schema,
    V1SpeakPostParametersEncoding6Schema,
  ]),
  v.metadata({ ref: 'V1SpeakPostParametersEncoding' }),
)

export type V1SpeakPostParametersEncoding = v.InferOutput<
  typeof V1SpeakPostParametersEncodingSchema
>

export const V1SpeakPostParametersModelSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'aura-asteria-en',
  ),
  v.metadata({ ref: 'V1SpeakPostParametersModel' }),
)

export type V1SpeakPostParametersModel = v.InferOutput<typeof V1SpeakPostParametersModelSchema>

export const V1SpeakPostParametersSampleRate0Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000', '24000', '32000', '48000']),
    v.description(
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.',
    ),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersSampleRate0' }),
)

export type V1SpeakPostParametersSampleRate0 = v.InferOutput<
  typeof V1SpeakPostParametersSampleRate0Schema
>

export const V1SpeakPostParametersSampleRate1Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000']),
    v.description('Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersSampleRate1' }),
)

export type V1SpeakPostParametersSampleRate1 = v.InferOutput<
  typeof V1SpeakPostParametersSampleRate1Schema
>

export const V1SpeakPostParametersSampleRate2Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000']),
    v.description('Encoding - alaw. Supported sample rates - 8000, 16000 Hz.'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersSampleRate2' }),
)

export type V1SpeakPostParametersSampleRate2 = v.InferOutput<
  typeof V1SpeakPostParametersSampleRate2Schema
>

export const V1SpeakPostParametersSampleRate3Schema = v.pipe(
  v.pipe(
    v.literal('22050'),
    v.description('Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).'),
  ),
  v.metadata({ ref: 'V1SpeakPostParametersSampleRate3' }),
)

export type V1SpeakPostParametersSampleRate3 = v.InferOutput<
  typeof V1SpeakPostParametersSampleRate3Schema
>

export const V1SpeakPostParametersSampleRate4Schema = v.pipe(
  v.pipe(v.literal('48000'), v.description('Encoding - opus. Sample rate is fixed at 48000 Hz.')),
  v.metadata({ ref: 'V1SpeakPostParametersSampleRate4' }),
)

export type V1SpeakPostParametersSampleRate4 = v.InferOutput<
  typeof V1SpeakPostParametersSampleRate4Schema
>

export const V1SpeakPostParametersSampleRateSchema = v.pipe(
  v.union([
    V1SpeakPostParametersSampleRate0Schema,
    V1SpeakPostParametersSampleRate1Schema,
    V1SpeakPostParametersSampleRate2Schema,
    V1SpeakPostParametersSampleRate3Schema,
    V1SpeakPostParametersSampleRate4Schema,
  ]),
  v.metadata({ ref: 'V1SpeakPostParametersSampleRate' }),
)

export type V1SpeakPostParametersSampleRate = v.InferOutput<
  typeof V1SpeakPostParametersSampleRateSchema
>

export const SpeakV1RequestSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.pipe(v.string(), v.description('The text content to be converted to speech')),
    }),
    v.description('Request body for text-to-speech conversion'),
  ),
  v.metadata({ ref: 'SpeakV1Request' }),
)

export type SpeakV1Request = v.InferOutput<typeof SpeakV1RequestSchema>

export const SpeakV1AudioGenerateResponse200Schema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Empty response body')),
  v.metadata({ ref: 'speak_v1_audio_generate_Response_200' }),
)

export type SpeakV1AudioGenerateResponse200 = v.InferOutput<
  typeof SpeakV1AudioGenerateResponse200Schema
>

export const V1ReadPostParametersCallbackMethodSchema = v.pipe(
  v.optional(v.picklist(['POST', 'PUT']), 'POST'),
  v.metadata({ ref: 'V1ReadPostParametersCallbackMethod' }),
)

export type V1ReadPostParametersCallbackMethod = v.InferOutput<
  typeof V1ReadPostParametersCallbackMethodSchema
>

export const V1ReadPostParametersSummarize0Schema = v.pipe(
  v.literal('v2'),
  v.metadata({ ref: 'V1ReadPostParametersSummarize0' }),
)

export type V1ReadPostParametersSummarize0 = v.InferOutput<
  typeof V1ReadPostParametersSummarize0Schema
>

export const V1ReadPostParametersSummarizeSchema = v.pipe(
  v.union([V1ReadPostParametersSummarize0Schema, v.optional(v.boolean(), false)]),
  v.metadata({ ref: 'V1ReadPostParametersSummarize' }),
)

export type V1ReadPostParametersSummarize = v.InferOutput<
  typeof V1ReadPostParametersSummarizeSchema
>

export const V1ReadPostParametersTagSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ReadPostParametersTag' }),
)

export type V1ReadPostParametersTag = v.InferOutput<typeof V1ReadPostParametersTagSchema>

export const V1ReadPostParametersCustomTopicSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ReadPostParametersCustomTopic' }),
)

export type V1ReadPostParametersCustomTopic = v.InferOutput<
  typeof V1ReadPostParametersCustomTopicSchema
>

export const V1ReadPostParametersCustomTopicModeSchema = v.pipe(
  v.optional(v.picklist(['extended', 'strict']), 'extended'),
  v.metadata({ ref: 'V1ReadPostParametersCustomTopicMode' }),
)

export type V1ReadPostParametersCustomTopicMode = v.InferOutput<
  typeof V1ReadPostParametersCustomTopicModeSchema
>

export const V1ReadPostParametersCustomIntentSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V1ReadPostParametersCustomIntent' }),
)

export type V1ReadPostParametersCustomIntent = v.InferOutput<
  typeof V1ReadPostParametersCustomIntentSchema
>

export const V1ReadPostParametersCustomIntentModeSchema = v.pipe(
  v.optional(v.picklist(['extended', 'strict']), 'extended'),
  v.metadata({ ref: 'V1ReadPostParametersCustomIntentMode' }),
)

export type V1ReadPostParametersCustomIntentMode = v.InferOutput<
  typeof V1ReadPostParametersCustomIntentModeSchema
>

export const ReadV1RequestUrlSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('A URL pointing to the text source')),
  }),
  v.metadata({ ref: 'ReadV1RequestUrl' }),
)

export type ReadV1RequestUrl = v.InferOutput<typeof ReadV1RequestUrlSchema>

export const ReadV1RequestTextSchema = v.pipe(
  v.object({ text: v.pipe(v.string(), v.description('The plain text to analyze')) }),
  v.metadata({ ref: 'ReadV1RequestText' }),
)

export type ReadV1RequestText = v.InferOutput<typeof ReadV1RequestTextSchema>

export const ReadV1RequestSchema = v.pipe(
  v.union([ReadV1RequestUrlSchema, ReadV1RequestTextSchema]),
  v.metadata({ ref: 'ReadV1Request' }),
)

export type ReadV1Request = v.InferOutput<typeof ReadV1RequestSchema>

export const ReadV1ResponseMetadataMetadataSummaryInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ReadV1ResponseMetadataMetadataSummaryInfo' }),
)

export type ReadV1ResponseMetadataMetadataSummaryInfo = v.InferOutput<
  typeof ReadV1ResponseMetadataMetadataSummaryInfoSchema
>

export const ReadV1ResponseMetadataMetadataSentimentInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ReadV1ResponseMetadataMetadataSentimentInfo' }),
)

export type ReadV1ResponseMetadataMetadataSentimentInfo = v.InferOutput<
  typeof ReadV1ResponseMetadataMetadataSentimentInfoSchema
>

export const ReadV1ResponseMetadataMetadataTopicsInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ReadV1ResponseMetadataMetadataTopicsInfo' }),
)

export type ReadV1ResponseMetadataMetadataTopicsInfo = v.InferOutput<
  typeof ReadV1ResponseMetadataMetadataTopicsInfoSchema
>

export const ReadV1ResponseMetadataMetadataIntentsInfoSchema = v.pipe(
  v.partial(
    v.object({
      model_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      input_tokens: v.pipe(v.number(), v.integer()),
      output_tokens: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ReadV1ResponseMetadataMetadataIntentsInfo' }),
)

export type ReadV1ResponseMetadataMetadataIntentsInfo = v.InferOutput<
  typeof ReadV1ResponseMetadataMetadataIntentsInfoSchema
>

export const ReadV1ResponseMetadataMetadataSchema = v.pipe(
  v.partial(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      language: v.string(),
      summary_info: ReadV1ResponseMetadataMetadataSummaryInfoSchema,
      sentiment_info: ReadV1ResponseMetadataMetadataSentimentInfoSchema,
      topics_info: ReadV1ResponseMetadataMetadataTopicsInfoSchema,
      intents_info: ReadV1ResponseMetadataMetadataIntentsInfoSchema,
    }),
  ),
  v.metadata({ ref: 'ReadV1ResponseMetadataMetadata' }),
)

export type ReadV1ResponseMetadataMetadata = v.InferOutput<
  typeof ReadV1ResponseMetadataMetadataSchema
>

export const ReadV1ResponseMetadataSchema = v.pipe(
  v.partial(v.object({ metadata: ReadV1ResponseMetadataMetadataSchema })),
  v.metadata({ ref: 'ReadV1ResponseMetadata' }),
)

export type ReadV1ResponseMetadata = v.InferOutput<typeof ReadV1ResponseMetadataSchema>

export const ReadV1ResponseResultsSummaryResultsSummarySchema = v.pipe(
  v.partial(v.object({ text: v.string() })),
  v.metadata({ ref: 'ReadV1ResponseResultsSummaryResultsSummary' }),
)

export type ReadV1ResponseResultsSummaryResultsSummary = v.InferOutput<
  typeof ReadV1ResponseResultsSummaryResultsSummarySchema
>

export const ReadV1ResponseResultsSummaryResultsSchema = v.pipe(
  v.partial(v.object({ summary: ReadV1ResponseResultsSummaryResultsSummarySchema })),
  v.metadata({ ref: 'ReadV1ResponseResultsSummaryResults' }),
)

export type ReadV1ResponseResultsSummaryResults = v.InferOutput<
  typeof ReadV1ResponseResultsSummaryResultsSchema
>

export const ReadV1ResponseResultsSummarySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ results: ReadV1ResponseResultsSummaryResultsSchema })),
    v.description('Output whenever `summary=true` is used'),
  ),
  v.metadata({ ref: 'ReadV1ResponseResultsSummary' }),
)

export type ReadV1ResponseResultsSummary = v.InferOutput<typeof ReadV1ResponseResultsSummarySchema>

export const ReadV1ResponseResultsSchema = v.pipe(
  v.partial(
    v.object({
      summary: ReadV1ResponseResultsSummarySchema,
      topics: SharedTopicsSchema,
      intents: SharedIntentsSchema,
      sentiments: SharedSentimentsSchema,
    }),
  ),
  v.metadata({ ref: 'ReadV1ResponseResults' }),
)

export type ReadV1ResponseResults = v.InferOutput<typeof ReadV1ResponseResultsSchema>

export const ReadV1ResponseSchema = v.pipe(
  v.pipe(
    v.object({ metadata: ReadV1ResponseMetadataSchema, results: ReadV1ResponseResultsSchema }),
    v.description('The standard text response'),
  ),
  v.metadata({ ref: 'ReadV1Response' }),
)

export type ReadV1Response = v.InferOutput<typeof ReadV1ResponseSchema>

export const ListProjectsV1ResponseProjectsItemsSchema = v.pipe(
  v.partial(
    v.object({
      project_id: v.pipe(v.string(), v.description('The unique identifier of the project')),
      name: v.pipe(v.string(), v.description('The name of the project')),
    }),
  ),
  v.metadata({ ref: 'ListProjectsV1ResponseProjectsItems' }),
)

export type ListProjectsV1ResponseProjectsItems = v.InferOutput<
  typeof ListProjectsV1ResponseProjectsItemsSchema
>

export const ListProjectsV1ResponseSchema = v.pipe(
  v.partial(v.object({ projects: v.array(ListProjectsV1ResponseProjectsItemsSchema) })),
  v.metadata({ ref: 'ListProjectsV1Response' }),
)

export type ListProjectsV1Response = v.InferOutput<typeof ListProjectsV1ResponseSchema>

export const GetProjectV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      project_id: v.pipe(v.string(), v.description('The unique identifier of the project')),
      mip_opt_out: v.pipe(v.boolean(), v.description('Model Improvement Program opt-out')),
      name: v.pipe(v.string(), v.description('The name of the project')),
    }),
  ),
  v.metadata({ ref: 'GetProjectV1Response' }),
)

export type GetProjectV1Response = v.InferOutput<typeof GetProjectV1ResponseSchema>

export const UpdateProjectV1RequestSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the project')) })),
  v.metadata({ ref: 'UpdateProjectV1Request' }),
)

export type UpdateProjectV1Request = v.InferOutput<typeof UpdateProjectV1RequestSchema>

export const UpdateProjectV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('confirmation message')) })),
  v.metadata({ ref: 'UpdateProjectV1Response' }),
)

export type UpdateProjectV1Response = v.InferOutput<typeof UpdateProjectV1ResponseSchema>

export const DeleteProjectV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('Confirmation message')) })),
  v.metadata({ ref: 'DeleteProjectV1Response' }),
)

export type DeleteProjectV1Response = v.InferOutput<typeof DeleteProjectV1ResponseSchema>

export const LeaveProjectV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('confirmation message')) })),
  v.metadata({ ref: 'LeaveProjectV1Response' }),
)

export type LeaveProjectV1Response = v.InferOutput<typeof LeaveProjectV1ResponseSchema>

export const ListModelsV1ResponseSttModelsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      canonical_name: v.string(),
      architecture: v.string(),
      languages: v.array(v.string()),
      version: v.string(),
      uuid: v.string(),
      batch: v.boolean(),
      streaming: v.boolean(),
      formatted_output: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ListModelsV1ResponseSttModels' }),
)

export type ListModelsV1ResponseSttModels = v.InferOutput<
  typeof ListModelsV1ResponseSttModelsSchema
>

export const ListModelsV1ResponseTtsModelsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      accent: v.string(),
      age: v.string(),
      color: v.string(),
      image: v.pipe(v.string(), v.url()),
      sample: v.pipe(v.string(), v.url()),
      tags: v.array(v.string()),
      use_cases: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ListModelsV1ResponseTtsModelsMetadata' }),
)

export type ListModelsV1ResponseTtsModelsMetadata = v.InferOutput<
  typeof ListModelsV1ResponseTtsModelsMetadataSchema
>

export const ListModelsV1ResponseTtsModelsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      canonical_name: v.string(),
      architecture: v.string(),
      languages: v.array(v.string()),
      version: v.string(),
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      metadata: ListModelsV1ResponseTtsModelsMetadataSchema,
    }),
  ),
  v.metadata({ ref: 'ListModelsV1ResponseTtsModels' }),
)

export type ListModelsV1ResponseTtsModels = v.InferOutput<
  typeof ListModelsV1ResponseTtsModelsSchema
>

export const ListModelsV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      stt: v.array(ListModelsV1ResponseSttModelsSchema),
      tts: v.array(ListModelsV1ResponseTtsModelsSchema),
    }),
  ),
  v.metadata({ ref: 'ListModelsV1Response' }),
)

export type ListModelsV1Response = v.InferOutput<typeof ListModelsV1ResponseSchema>

export const GetModelV1Response0Schema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      canonical_name: v.string(),
      architecture: v.string(),
      languages: v.array(v.string()),
      version: v.string(),
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      batch: v.boolean(),
      streaming: v.boolean(),
      formatted_output: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'GetModelV1Response0' }),
)

export type GetModelV1Response0 = v.InferOutput<typeof GetModelV1Response0Schema>

export const GetModelV1ResponseOneOf1MetadataSchema = v.pipe(
  v.partial(
    v.object({
      accent: v.string(),
      age: v.string(),
      color: v.string(),
      image: v.pipe(v.string(), v.url()),
      sample: v.pipe(v.string(), v.url()),
      tags: v.array(v.string()),
      use_cases: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'GetModelV1ResponseOneOf1Metadata' }),
)

export type GetModelV1ResponseOneOf1Metadata = v.InferOutput<
  typeof GetModelV1ResponseOneOf1MetadataSchema
>

export const GetModelV1Response1Schema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      canonical_name: v.string(),
      architecture: v.string(),
      languages: v.array(v.string()),
      version: v.string(),
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      metadata: GetModelV1ResponseOneOf1MetadataSchema,
    }),
  ),
  v.metadata({ ref: 'GetModelV1Response1' }),
)

export type GetModelV1Response1 = v.InferOutput<typeof GetModelV1Response1Schema>

export const GetModelV1ResponseSchema = v.pipe(
  v.union([GetModelV1Response0Schema, GetModelV1Response1Schema]),
  v.metadata({ ref: 'GetModelV1Response' }),
)

export type GetModelV1Response = v.InferOutput<typeof GetModelV1ResponseSchema>

export const V1ProjectsProjectIdKeysGetParametersStatusSchema = v.pipe(
  v.picklist(['active', 'expired']),
  v.metadata({ ref: 'V1ProjectsProjectIdKeysGetParametersStatus' }),
)

export type V1ProjectsProjectIdKeysGetParametersStatus = v.InferOutput<
  typeof V1ProjectsProjectIdKeysGetParametersStatusSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsMemberSchema = v.pipe(
  v.partial(v.object({ member_id: v.string(), email: v.string() })),
  v.metadata({ ref: 'ListProjectKeysV1ResponseApiKeysItemsMember' }),
)

export type ListProjectKeysV1ResponseApiKeysItemsMember = v.InferOutput<
  typeof ListProjectKeysV1ResponseApiKeysItemsMemberSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsApiKeySchema = v.pipe(
  v.partial(
    v.object({
      api_key_id: v.string(),
      comment: v.string(),
      scopes: v.array(v.string()),
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListProjectKeysV1ResponseApiKeysItemsApiKey' }),
)

export type ListProjectKeysV1ResponseApiKeysItemsApiKey = v.InferOutput<
  typeof ListProjectKeysV1ResponseApiKeysItemsApiKeySchema
>

export const ListProjectKeysV1ResponseApiKeysItemsSchema = v.pipe(
  v.partial(
    v.object({
      member: ListProjectKeysV1ResponseApiKeysItemsMemberSchema,
      api_key: ListProjectKeysV1ResponseApiKeysItemsApiKeySchema,
    }),
  ),
  v.metadata({ ref: 'ListProjectKeysV1ResponseApiKeysItems' }),
)

export type ListProjectKeysV1ResponseApiKeysItems = v.InferOutput<
  typeof ListProjectKeysV1ResponseApiKeysItemsSchema
>

export const ListProjectKeysV1ResponseSchema = v.pipe(
  v.partial(v.object({ api_keys: v.array(ListProjectKeysV1ResponseApiKeysItemsSchema) })),
  v.metadata({ ref: 'ListProjectKeysV1Response' }),
)

export type ListProjectKeysV1Response = v.InferOutput<typeof ListProjectKeysV1ResponseSchema>

export const CreateKeyV1RequestSchema = v.pipe(
  v.object({
    comment: v.string(),
    scopes: v.array(v.string()),
    tags: v.optional(v.array(v.string())),
    expiration_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    time_to_live_in_seconds: v.optional(v.number()),
  }),
  v.metadata({ ref: 'CreateKeyV1Request' }),
)

export type CreateKeyV1Request = v.InferOutput<typeof CreateKeyV1RequestSchema>

export const CreateKeyV1ResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        api_key_id: v.pipe(v.string(), v.description('The unique identifier of the API key')),
        key: v.pipe(v.string(), v.description('The API key')),
        comment: v.pipe(v.string(), v.description('A comment for the API key')),
        scopes: v.pipe(v.array(v.string()), v.description('The scopes for the API key')),
        tags: v.pipe(v.array(v.string()), v.description('The tags for the API key')),
        expiration_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The expiration date of the API key'),
        ),
      }),
    ),
    v.description('API key created'),
  ),
  v.metadata({ ref: 'CreateKeyV1Response' }),
)

export type CreateKeyV1Response = v.InferOutput<typeof CreateKeyV1ResponseSchema>

export const GetProjectKeyV1ResponseItemMemberApiKeySchema = v.pipe(
  v.partial(
    v.object({
      api_key_id: v.string(),
      comment: v.string(),
      scopes: v.array(v.string()),
      tags: v.array(v.string()),
      expiration_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetProjectKeyV1ResponseItemMemberApiKey' }),
)

export type GetProjectKeyV1ResponseItemMemberApiKey = v.InferOutput<
  typeof GetProjectKeyV1ResponseItemMemberApiKeySchema
>

export const GetProjectKeyV1ResponseItemMemberSchema = v.pipe(
  v.partial(
    v.object({
      member_id: v.string(),
      email: v.string(),
      first_name: v.string(),
      last_name: v.string(),
      api_key: GetProjectKeyV1ResponseItemMemberApiKeySchema,
    }),
  ),
  v.metadata({ ref: 'GetProjectKeyV1ResponseItemMember' }),
)

export type GetProjectKeyV1ResponseItemMember = v.InferOutput<
  typeof GetProjectKeyV1ResponseItemMemberSchema
>

export const GetProjectKeyV1ResponseItemSchema = v.pipe(
  v.partial(v.object({ member: GetProjectKeyV1ResponseItemMemberSchema })),
  v.metadata({ ref: 'GetProjectKeyV1ResponseItem' }),
)

export type GetProjectKeyV1ResponseItem = v.InferOutput<typeof GetProjectKeyV1ResponseItemSchema>

export const GetProjectKeyV1ResponseSchema = v.pipe(
  v.partial(v.object({ item: GetProjectKeyV1ResponseItemSchema })),
  v.metadata({ ref: 'GetProjectKeyV1Response' }),
)

export type GetProjectKeyV1Response = v.InferOutput<typeof GetProjectKeyV1ResponseSchema>

export const DeleteProjectKeyV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.string() })),
  v.metadata({ ref: 'DeleteProjectKeyV1Response' }),
)

export type DeleteProjectKeyV1Response = v.InferOutput<typeof DeleteProjectKeyV1ResponseSchema>

export const ListProjectMembersV1ResponseMembersItemsSchema = v.pipe(
  v.partial(
    v.object({
      member_id: v.pipe(v.string(), v.description('The unique identifier of the member')),
      scopes: v.pipe(v.array(v.string()), v.description('The API scopes of the member')),
      email: v.string(),
      first_name: v.string(),
      last_name: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListProjectMembersV1ResponseMembersItems' }),
)

export type ListProjectMembersV1ResponseMembersItems = v.InferOutput<
  typeof ListProjectMembersV1ResponseMembersItemsSchema
>

export const ListProjectMembersV1ResponseSchema = v.pipe(
  v.partial(v.object({ members: v.array(ListProjectMembersV1ResponseMembersItemsSchema) })),
  v.metadata({ ref: 'ListProjectMembersV1Response' }),
)

export type ListProjectMembersV1Response = v.InferOutput<typeof ListProjectMembersV1ResponseSchema>

export const DeleteProjectMemberV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('confirmation message')) })),
  v.metadata({ ref: 'DeleteProjectMemberV1Response' }),
)

export type DeleteProjectMemberV1Response = v.InferOutput<
  typeof DeleteProjectMemberV1ResponseSchema
>

export const ListProjectMemberScopesV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      scopes: v.pipe(v.array(v.string()), v.description('The API scopes of the member')),
    }),
  ),
  v.metadata({ ref: 'ListProjectMemberScopesV1Response' }),
)

export type ListProjectMemberScopesV1Response = v.InferOutput<
  typeof ListProjectMemberScopesV1ResponseSchema
>

export const UpdateProjectMemberScopesV1RequestSchema = v.pipe(
  v.object({ scope: v.pipe(v.string(), v.description('A scope to update')) }),
  v.metadata({ ref: 'UpdateProjectMemberScopesV1Request' }),
)

export type UpdateProjectMemberScopesV1Request = v.InferOutput<
  typeof UpdateProjectMemberScopesV1RequestSchema
>

export const UpdateProjectMemberScopesV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('confirmation message')) })),
  v.metadata({ ref: 'UpdateProjectMemberScopesV1Response' }),
)

export type UpdateProjectMemberScopesV1Response = v.InferOutput<
  typeof UpdateProjectMemberScopesV1ResponseSchema
>

export const ListProjectInvitesV1ResponseInvitesItemsSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email address of the invitee')),
      scope: v.pipe(v.string(), v.description('The scope of the invitee')),
    }),
  ),
  v.metadata({ ref: 'ListProjectInvitesV1ResponseInvitesItems' }),
)

export type ListProjectInvitesV1ResponseInvitesItems = v.InferOutput<
  typeof ListProjectInvitesV1ResponseInvitesItemsSchema
>

export const ListProjectInvitesV1ResponseSchema = v.pipe(
  v.partial(v.object({ invites: v.array(ListProjectInvitesV1ResponseInvitesItemsSchema) })),
  v.metadata({ ref: 'ListProjectInvitesV1Response' }),
)

export type ListProjectInvitesV1Response = v.InferOutput<typeof ListProjectInvitesV1ResponseSchema>

export const CreateProjectInviteV1RequestSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(v.string(), v.description('The email address of the invitee')),
      scope: v.pipe(v.string(), v.description('The scope of the invitee')),
    }),
    v.description('Request body for creating a project invite'),
  ),
  v.metadata({ ref: 'CreateProjectInviteV1Request' }),
)

export type CreateProjectInviteV1Request = v.InferOutput<typeof CreateProjectInviteV1RequestSchema>

export const CreateProjectInviteV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('confirmation message')) })),
  v.metadata({ ref: 'CreateProjectInviteV1Response' }),
)

export type CreateProjectInviteV1Response = v.InferOutput<
  typeof CreateProjectInviteV1ResponseSchema
>

export const DeleteProjectInviteV1ResponseSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('confirmation message')) })),
  v.metadata({ ref: 'DeleteProjectInviteV1Response' }),
)

export type DeleteProjectInviteV1Response = v.InferOutput<
  typeof DeleteProjectInviteV1ResponseSchema
>

export const V1ProjectsProjectIdRequestsGetParametersDeploymentSchema = v.pipe(
  v.pipe(
    v.picklist(['hosted', 'beta', 'self-hosted']),
    v.description('Deployment type for the requests'),
  ),
  v.metadata({ ref: 'V1ProjectsProjectIdRequestsGetParametersDeployment' }),
)

export type V1ProjectsProjectIdRequestsGetParametersDeployment = v.InferOutput<
  typeof V1ProjectsProjectIdRequestsGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdRequestsGetParametersEndpointSchema = v.pipe(
  v.picklist(['listen', 'read', 'speak', 'agent']),
  v.metadata({ ref: 'V1ProjectsProjectIdRequestsGetParametersEndpoint' }),
)

export type V1ProjectsProjectIdRequestsGetParametersEndpoint = v.InferOutput<
  typeof V1ProjectsProjectIdRequestsGetParametersEndpointSchema
>

export const V1ProjectsProjectIdRequestsGetParametersMethodSchema = v.pipe(
  v.pipe(v.picklist(['sync', 'async', 'streaming']), v.description('Method type for the request')),
  v.metadata({ ref: 'V1ProjectsProjectIdRequestsGetParametersMethod' }),
)

export type V1ProjectsProjectIdRequestsGetParametersMethod = v.InferOutput<
  typeof V1ProjectsProjectIdRequestsGetParametersMethodSchema
>

export const V1ProjectsProjectIdRequestsGetParametersStatusSchema = v.pipe(
  v.picklist(['succeeded', 'failed']),
  v.metadata({ ref: 'V1ProjectsProjectIdRequestsGetParametersStatus' }),
)

export type V1ProjectsProjectIdRequestsGetParametersStatus = v.InferOutput<
  typeof V1ProjectsProjectIdRequestsGetParametersStatusSchema
>

export const ProjectRequestResponseResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response of the request')),
  v.metadata({ ref: 'ProjectRequestResponseResponse' }),
)

export type ProjectRequestResponseResponse = v.InferOutput<
  typeof ProjectRequestResponseResponseSchema
>

export const ProjectRequestResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        request_id: v.pipe(v.string(), v.description('The unique identifier of the request')),
        project_uuid: v.pipe(v.string(), v.description('The unique identifier of the project')),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the request was created'),
        ),
        path: v.pipe(v.string(), v.description('The API path of the request')),
        api_key_id: v.pipe(v.string(), v.description('The unique identifier of the API key')),
        response: v.pipe(
          ProjectRequestResponseResponseSchema,
          v.description('The response of the request'),
        ),
        code: v.pipe(v.number(), v.description('The response code of the request')),
        deployment: v.pipe(v.string(), v.description('The deployment type')),
        callback: v.pipe(v.string(), v.description('The callback URL for the request')),
      }),
    ),
    v.description('A single request'),
  ),
  v.metadata({ ref: 'ProjectRequestResponse' }),
)

export type ProjectRequestResponse = v.InferOutput<typeof ProjectRequestResponseSchema>

export const ListProjectRequestsV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(v.number(), v.description('The page number of the paginated response')),
      limit: v.pipe(v.number(), v.description('The number of results per page')),
      requests: v.array(ProjectRequestResponseSchema),
    }),
  ),
  v.metadata({ ref: 'ListProjectRequestsV1Response' }),
)

export type ListProjectRequestsV1Response = v.InferOutput<
  typeof ListProjectRequestsV1ResponseSchema
>

export const GetProjectRequestV1ResponseSchema = v.pipe(
  v.partial(v.object({ request: ProjectRequestResponseSchema })),
  v.metadata({ ref: 'GetProjectRequestV1Response' }),
)

export type GetProjectRequestV1Response = v.InferOutput<typeof GetProjectRequestV1ResponseSchema>

export const V1ProjectsProjectIdUsageGetParametersDeploymentSchema = v.pipe(
  v.pipe(
    v.picklist(['hosted', 'beta', 'self-hosted']),
    v.description('Deployment type for the requests'),
  ),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageGetParametersDeployment' }),
)

export type V1ProjectsProjectIdUsageGetParametersDeployment = v.InferOutput<
  typeof V1ProjectsProjectIdUsageGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageGetParametersEndpointSchema = v.pipe(
  v.picklist(['listen', 'read', 'speak', 'agent']),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageGetParametersEndpoint' }),
)

export type V1ProjectsProjectIdUsageGetParametersEndpoint = v.InferOutput<
  typeof V1ProjectsProjectIdUsageGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageGetParametersMethodSchema = v.pipe(
  v.pipe(v.picklist(['sync', 'async', 'streaming']), v.description('Method type for the request')),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageGetParametersMethod' }),
)

export type V1ProjectsProjectIdUsageGetParametersMethod = v.InferOutput<
  typeof V1ProjectsProjectIdUsageGetParametersMethodSchema
>

export const UsageV1ResponseResolutionSchema = v.pipe(
  v.partial(v.object({ units: v.string(), amount: v.number() })),
  v.metadata({ ref: 'UsageV1ResponseResolution' }),
)

export type UsageV1ResponseResolution = v.InferOutput<typeof UsageV1ResponseResolutionSchema>

export const UsageV1ResponseSchema = v.pipe(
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
      resolution: UsageV1ResponseResolutionSchema,
    }),
  ),
  v.metadata({ ref: 'UsageV1Response' }),
)

export type UsageV1Response = v.InferOutput<typeof UsageV1ResponseSchema>

export const UsageFieldsV1ResponseModelsItemsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the model.')),
      language: v.pipe(
        v.string(),
        v.description('The language supported by the model (IETF language tag).'),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'Version identifier of the model, typically with a date and a revision number.',
        ),
      ),
      model_id: v.pipe(v.string(), v.description('Unique identifier for the model.')),
    }),
  ),
  v.metadata({ ref: 'UsageFieldsV1ResponseModelsItems' }),
)

export type UsageFieldsV1ResponseModelsItems = v.InferOutput<
  typeof UsageFieldsV1ResponseModelsItemsSchema
>

export const UsageFieldsV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(v.array(v.string()), v.description('List of tags associated with the project')),
      models: v.pipe(
        v.array(UsageFieldsV1ResponseModelsItemsSchema),
        v.description('List of models available for the project.'),
      ),
      processing_methods: v.pipe(
        v.array(v.string()),
        v.description('Processing methods supported by the API'),
      ),
      features: v.pipe(v.array(v.string()), v.description('API features available to the project')),
    }),
  ),
  v.metadata({ ref: 'UsageFieldsV1Response' }),
)

export type UsageFieldsV1Response = v.InferOutput<typeof UsageFieldsV1ResponseSchema>

export const V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema = v.pipe(
  v.picklist(['accessor', 'endpoint', 'feature_set', 'models', 'method', 'tags', 'deployment']),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersGrouping' }),
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersGrouping = v.InferOutput<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema = v.pipe(
  v.pipe(
    v.picklist(['hosted', 'beta', 'self-hosted']),
    v.description('Deployment type for the requests'),
  ),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersDeployment' }),
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersDeployment = v.InferOutput<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema = v.pipe(
  v.picklist(['listen', 'read', 'speak', 'agent']),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint' }),
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint = v.InferOutput<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema = v.pipe(
  v.pipe(v.picklist(['sync', 'async', 'streaming']), v.description('Method type for the request')),
  v.metadata({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersMethod' }),
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersMethod = v.InferOutput<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema
>

export const UsageBreakdownV1ResponseResolutionSchema = v.pipe(
  v.object({
    units: v.pipe(v.string(), v.description('Time unit for the resolution')),
    amount: v.pipe(v.number(), v.description('Amount of units')),
  }),
  v.metadata({ ref: 'UsageBreakdownV1ResponseResolution' }),
)

export type UsageBreakdownV1ResponseResolution = v.InferOutput<
  typeof UsageBreakdownV1ResponseResolutionSchema
>

export const UsageBreakdownV1ResponseResultsItemsGroupingSchema = v.pipe(
  v.partial(
    v.object({
      start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Start date for this group'),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('End date for this group'),
      ),
      accessor: v.pipe(v.nullable(v.string()), v.description('Optional accessor identifier')),
      endpoint: v.pipe(v.nullable(v.string()), v.description('Optional endpoint identifier')),
      feature_set: v.pipe(v.nullable(v.string()), v.description('Optional feature set identifier')),
      models: v.array(v.string()),
      method: v.pipe(v.nullable(v.string()), v.description('Optional method identifier')),
      tags: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Optional list of tags, null unless grouped by tags.'),
      ),
      deployment: v.pipe(v.nullable(v.string()), v.description('Optional deployment identifier')),
    }),
  ),
  v.metadata({ ref: 'UsageBreakdownV1ResponseResultsItemsGrouping' }),
)

export type UsageBreakdownV1ResponseResultsItemsGrouping = v.InferOutput<
  typeof UsageBreakdownV1ResponseResultsItemsGroupingSchema
>

export const UsageBreakdownV1ResponseResultsItemsSchema = v.pipe(
  v.object({
    hours: v.pipe(v.string(), v.description('Audio hours processed')),
    total_hours: v.pipe(v.string(), v.description('Total hours including all processing')),
    agent_hours: v.pipe(v.string(), v.description('Agent hours used')),
    tokens_in: v.pipe(v.number(), v.description('Number of input tokens')),
    tokens_out: v.pipe(v.number(), v.description('Number of output tokens')),
    tts_characters: v.pipe(
      v.number(),
      v.description('Number of text-to-speech characters processed'),
    ),
    requests: v.pipe(v.number(), v.description('Number of requests')),
    grouping: UsageBreakdownV1ResponseResultsItemsGroupingSchema,
  }),
  v.metadata({ ref: 'UsageBreakdownV1ResponseResultsItems' }),
)

export type UsageBreakdownV1ResponseResultsItems = v.InferOutput<
  typeof UsageBreakdownV1ResponseResultsItemsSchema
>

export const UsageBreakdownV1ResponseSchema = v.pipe(
  v.object({
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the usage period'),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the usage period'),
    ),
    resolution: UsageBreakdownV1ResponseResolutionSchema,
    results: v.array(UsageBreakdownV1ResponseResultsItemsSchema),
  }),
  v.metadata({ ref: 'UsageBreakdownV1Response' }),
)

export type UsageBreakdownV1Response = v.InferOutput<typeof UsageBreakdownV1ResponseSchema>

export const ListProjectBalancesV1ResponseBalancesItemsSchema = v.pipe(
  v.object({
    balance_id: v.optional(
      v.pipe(v.string(), v.description('The unique identifier of the balance')),
    ),
    amount: v.pipe(v.optional(v.number(), 0), v.description('The amount of the balance')),
    units: v.optional(v.pipe(v.string(), v.description('The units of the balance, such as "USD"'))),
    purchase_order_id: v.optional(
      v.pipe(v.string(), v.description('Description or reference of the purchase')),
    ),
  }),
  v.metadata({ ref: 'ListProjectBalancesV1ResponseBalancesItems' }),
)

export type ListProjectBalancesV1ResponseBalancesItems = v.InferOutput<
  typeof ListProjectBalancesV1ResponseBalancesItemsSchema
>

export const ListProjectBalancesV1ResponseSchema = v.pipe(
  v.partial(v.object({ balances: v.array(ListProjectBalancesV1ResponseBalancesItemsSchema) })),
  v.metadata({ ref: 'ListProjectBalancesV1Response' }),
)

export type ListProjectBalancesV1Response = v.InferOutput<
  typeof ListProjectBalancesV1ResponseSchema
>

export const GetProjectBalanceV1ResponseSchema = v.pipe(
  v.object({
    balance_id: v.optional(
      v.pipe(v.string(), v.description('The unique identifier of the balance')),
    ),
    amount: v.pipe(v.optional(v.number(), 0), v.description('The amount of the balance')),
    units: v.optional(v.pipe(v.string(), v.description('The units of the balance, such as "USD"'))),
    purchase_order_id: v.optional(
      v.pipe(v.string(), v.description('Description or reference of the purchase')),
    ),
  }),
  v.metadata({ ref: 'GetProjectBalanceV1Response' }),
)

export type GetProjectBalanceV1Response = v.InferOutput<typeof GetProjectBalanceV1ResponseSchema>

export const V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema = v.pipe(
  v.pipe(
    v.picklist(['hosted', 'beta', 'self-hosted']),
    v.description('Deployment type for the requests'),
  ),
  v.metadata({ ref: 'V1ProjectsProjectIdBillingBreakdownGetParametersDeployment' }),
)

export type V1ProjectsProjectIdBillingBreakdownGetParametersDeployment = v.InferOutput<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema = v.pipe(
  v.picklist(['accessor', 'deployment', 'line_item', 'tags']),
  v.metadata({ ref: 'V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems' }),
)

export type V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems = v.InferOutput<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema
>

export const BillingBreakdownV1ResponseResolutionSchema = v.pipe(
  v.object({
    units: v.pipe(v.string(), v.description('Time unit for the resolution')),
    amount: v.pipe(v.number(), v.description('Amount of units')),
  }),
  v.metadata({ ref: 'BillingBreakdownV1ResponseResolution' }),
)

export type BillingBreakdownV1ResponseResolution = v.InferOutput<
  typeof BillingBreakdownV1ResponseResolutionSchema
>

export const BillingBreakdownV1ResponseResultsItemsGroupingSchema = v.pipe(
  v.partial(
    v.object({
      start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Start date for this group'),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('End date for this group'),
      ),
      accessor: v.pipe(
        v.nullable(v.string()),
        v.description('Optional accessor identifier, null unless grouped by accessor.'),
      ),
      deployment: v.pipe(
        v.nullable(v.string()),
        v.description('Optional deployment identifier, null unless grouped by deployment.'),
      ),
      line_item: v.pipe(
        v.nullable(v.string()),
        v.description('Optional line item identifier, null unless grouped by line item.'),
      ),
      tags: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Optional list of tags, null unless grouped by tags.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BillingBreakdownV1ResponseResultsItemsGrouping' }),
)

export type BillingBreakdownV1ResponseResultsItemsGrouping = v.InferOutput<
  typeof BillingBreakdownV1ResponseResultsItemsGroupingSchema
>

export const BillingBreakdownV1ResponseResultsItemsSchema = v.pipe(
  v.object({
    dollars: v.pipe(v.string(), v.description('USD cost of the billing for this grouping')),
    grouping: BillingBreakdownV1ResponseResultsItemsGroupingSchema,
  }),
  v.metadata({ ref: 'BillingBreakdownV1ResponseResultsItems' }),
)

export type BillingBreakdownV1ResponseResultsItems = v.InferOutput<
  typeof BillingBreakdownV1ResponseResultsItemsSchema
>

export const BillingBreakdownV1ResponseSchema = v.pipe(
  v.object({
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the billing summmary period'),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the billing summary period'),
    ),
    resolution: BillingBreakdownV1ResponseResolutionSchema,
    results: v.array(BillingBreakdownV1ResponseResultsItemsSchema),
  }),
  v.metadata({ ref: 'BillingBreakdownV1Response' }),
)

export type BillingBreakdownV1Response = v.InferOutput<typeof BillingBreakdownV1ResponseSchema>

export const ListBillingFieldsV1ResponseDeploymentsItemsSchema = v.pipe(
  v.picklist(['hosted', 'beta', 'self-hosted', 'dedicated']),
  v.metadata({ ref: 'ListBillingFieldsV1ResponseDeploymentsItems' }),
)

export type ListBillingFieldsV1ResponseDeploymentsItems = v.InferOutput<
  typeof ListBillingFieldsV1ResponseDeploymentsItemsSchema
>

export const ListBillingFieldsV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      accessors: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('List of accessor UUIDs for the time period'),
      ),
      deployments: v.pipe(
        v.array(ListBillingFieldsV1ResponseDeploymentsItemsSchema),
        v.description('List of deployment types for the time period'),
      ),
      tags: v.pipe(v.array(v.string()), v.description('List of tags for the time period')),
      line_items: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Map of line item names to human-readable descriptions for the time period'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListBillingFieldsV1Response' }),
)

export type ListBillingFieldsV1Response = v.InferOutput<typeof ListBillingFieldsV1ResponseSchema>

export const ListProjectPurchasesV1ResponseOrdersItemsSchema = v.pipe(
  v.partial(
    v.object({
      order_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      expiration: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      amount: v.string(),
      units: v.string(),
      order_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListProjectPurchasesV1ResponseOrdersItems' }),
)

export type ListProjectPurchasesV1ResponseOrdersItems = v.InferOutput<
  typeof ListProjectPurchasesV1ResponseOrdersItemsSchema
>

export const ListProjectPurchasesV1ResponseSchema = v.pipe(
  v.partial(v.object({ orders: v.array(ListProjectPurchasesV1ResponseOrdersItemsSchema) })),
  v.metadata({ ref: 'ListProjectPurchasesV1Response' }),
)

export type ListProjectPurchasesV1Response = v.InferOutput<
  typeof ListProjectPurchasesV1ResponseSchema
>

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  v.pipe(
    v.object({
      member_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the member'),
      ),
      email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email address of the member')),
    }),
    v.metadata({
      ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember',
    }),
  )

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember =
  v.InferOutput<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  v.pipe(
    v.object({
      distribution_credentials_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the distribution credentials'),
      ),
      provider: v.pipe(v.string(), v.description('The provider of the distribution service')),
      comment: v.optional(
        v.pipe(v.string(), v.description('Optional comment about the credentials')),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('List of permission scopes for the credentials'),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the credentials were created'),
      ),
    }),
    v.metadata({
      ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials',
    }),
  )

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials =
  v.InferOutput<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema =
  v.pipe(
    v.object({
      member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
      distribution_credentials:
        ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
    }),
    v.metadata({ ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems' }),
  )

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems =
  v.InferOutput<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema
  >

export const ListProjectDistributionCredentialsV1ResponseSchema = v.pipe(
  v.partial(
    v.object({
      distribution_credentials: v.pipe(
        v.array(ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema),
        v.description('Array of distribution credentials with associated member information'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListProjectDistributionCredentialsV1Response' }),
)

export type ListProjectDistributionCredentialsV1Response = v.InferOutput<
  typeof ListProjectDistributionCredentialsV1ResponseSchema
>

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  v.pipe(
    v.picklist([
      'self-hosted:products',
      'self-hosted:product:api',
      'self-hosted:product:engine',
      'self-hosted:product:license-proxy',
      'self-hosted:product:dgtools',
      'self-hosted:product:billing',
      'self-hosted:product:hotpepper',
      'self-hosted:product:metrics-server',
    ]),
    v.metadata({
      ref: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems',
    }),
  )

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems =
  v.InferOutput<
    typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema
  >

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema =
  v.pipe(
    v.optional(v.literal('quay'), 'quay'),
    v.metadata({
      ref: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider',
    }),
  )

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider =
  v.InferOutput<
    typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema
  >

export const CreateProjectDistributionCredentialsV1RequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comment: v.pipe(v.string(), v.description('Optional comment about the credentials')),
      }),
    ),
    v.description('Request body for creating distribution credentials'),
  ),
  v.metadata({ ref: 'CreateProjectDistributionCredentialsV1Request' }),
)

export type CreateProjectDistributionCredentialsV1Request = v.InferOutput<
  typeof CreateProjectDistributionCredentialsV1RequestSchema
>

export const CreateProjectDistributionCredentialsV1ResponseMemberSchema = v.pipe(
  v.object({
    member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the member'),
    ),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email address of the member')),
  }),
  v.metadata({ ref: 'CreateProjectDistributionCredentialsV1ResponseMember' }),
)

export type CreateProjectDistributionCredentialsV1ResponseMember = v.InferOutput<
  typeof CreateProjectDistributionCredentialsV1ResponseMemberSchema
>

export const CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = v.pipe(
  v.object({
    distribution_credentials_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the distribution credentials'),
    ),
    provider: v.pipe(v.string(), v.description('The provider of the distribution service')),
    comment: v.optional(
      v.pipe(v.string(), v.description('Optional comment about the credentials')),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.description('List of permission scopes for the credentials'),
    ),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the credentials were created'),
    ),
  }),
  v.metadata({ ref: 'CreateProjectDistributionCredentialsV1ResponseDistributionCredentials' }),
)

export type CreateProjectDistributionCredentialsV1ResponseDistributionCredentials = v.InferOutput<
  typeof CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const CreateProjectDistributionCredentialsV1ResponseSchema = v.pipe(
  v.object({
    member: CreateProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  }),
  v.metadata({ ref: 'CreateProjectDistributionCredentialsV1Response' }),
)

export type CreateProjectDistributionCredentialsV1Response = v.InferOutput<
  typeof CreateProjectDistributionCredentialsV1ResponseSchema
>

export const GetProjectDistributionCredentialsV1ResponseMemberSchema = v.pipe(
  v.object({
    member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the member'),
    ),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email address of the member')),
  }),
  v.metadata({ ref: 'GetProjectDistributionCredentialsV1ResponseMember' }),
)

export type GetProjectDistributionCredentialsV1ResponseMember = v.InferOutput<
  typeof GetProjectDistributionCredentialsV1ResponseMemberSchema
>

export const GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = v.pipe(
  v.object({
    distribution_credentials_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the distribution credentials'),
    ),
    provider: v.pipe(v.string(), v.description('The provider of the distribution service')),
    comment: v.optional(
      v.pipe(v.string(), v.description('Optional comment about the credentials')),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.description('List of permission scopes for the credentials'),
    ),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the credentials were created'),
    ),
  }),
  v.metadata({ ref: 'GetProjectDistributionCredentialsV1ResponseDistributionCredentials' }),
)

export type GetProjectDistributionCredentialsV1ResponseDistributionCredentials = v.InferOutput<
  typeof GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const GetProjectDistributionCredentialsV1ResponseSchema = v.pipe(
  v.object({
    member: GetProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  }),
  v.metadata({ ref: 'GetProjectDistributionCredentialsV1Response' }),
)

export type GetProjectDistributionCredentialsV1Response = v.InferOutput<
  typeof GetProjectDistributionCredentialsV1ResponseSchema
>

export const GrantV1RequestSchema = v.pipe(
  v.partial(
    v.object({
      ttl_seconds: v.pipe(
        v.pipe(v.number(), v.minValue(1), v.maxValue(3600)),
        v.description('Time to live in seconds for the token. Defaults to 30 seconds.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GrantV1Request' }),
)

export type GrantV1Request = v.InferOutput<typeof GrantV1RequestSchema>

export const GrantV1ResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(v.string(), v.description('JSON Web Token (JWT)')),
    expires_in: v.optional(
      v.pipe(v.number(), v.description('Time in seconds until the JWT expires')),
    ),
  }),
  v.metadata({ ref: 'GrantV1Response' }),
)

export type GrantV1Response = v.InferOutput<typeof GrantV1ResponseSchema>

export const V2SpeakPostParametersCallbackMethodSchema = v.pipe(
  v.optional(v.picklist(['POST', 'PUT']), 'POST'),
  v.metadata({ ref: 'V2SpeakPostParametersCallbackMethod' }),
)

export type V2SpeakPostParametersCallbackMethod = v.InferOutput<
  typeof V2SpeakPostParametersCallbackMethodSchema
>

export const V2SpeakPostParametersTagSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'V2SpeakPostParametersTag' }),
)

export type V2SpeakPostParametersTag = v.InferOutput<typeof V2SpeakPostParametersTagSchema>

export const V2SpeakPostParametersBitRate0Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000', '24000', '32000', '40000', '48000']),
    v.description(
      'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
    ),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersBitRate0' }),
)

export type V2SpeakPostParametersBitRate0 = v.InferOutput<
  typeof V2SpeakPostParametersBitRate0Schema
>

export const V2SpeakPostParametersBitRateSchema = v.pipe(
  v.union([
    V2SpeakPostParametersBitRate0Schema,
    v.pipe(v.number(), v.integer(), v.minValue(4000), v.maxValue(650000)),
    v.pipe(v.number(), v.integer(), v.minValue(4000), v.maxValue(192000)),
  ]),
  v.metadata({ ref: 'V2SpeakPostParametersBitRate' }),
)

export type V2SpeakPostParametersBitRate = v.InferOutput<typeof V2SpeakPostParametersBitRateSchema>

export const V2SpeakPostParametersContainer0Schema = v.pipe(
  v.pipe(v.literal('none'), v.description('No container.')),
  v.metadata({ ref: 'V2SpeakPostParametersContainer0' }),
)

export type V2SpeakPostParametersContainer0 = v.InferOutput<
  typeof V2SpeakPostParametersContainer0Schema
>

export const V2SpeakPostParametersContainer1Schema = v.pipe(
  v.pipe(
    v.literal('wav'),
    v.description('Encoding - linear16. Supported container - wav (default), or no container.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersContainer1' }),
)

export type V2SpeakPostParametersContainer1 = v.InferOutput<
  typeof V2SpeakPostParametersContainer1Schema
>

export const V2SpeakPostParametersContainer2Schema = v.pipe(
  v.pipe(
    v.literal('wav'),
    v.description('Encoding - mulaw. Supported container - wav (default), or no container.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersContainer2' }),
)

export type V2SpeakPostParametersContainer2 = v.InferOutput<
  typeof V2SpeakPostParametersContainer2Schema
>

export const V2SpeakPostParametersContainer3Schema = v.pipe(
  v.pipe(
    v.literal('wav'),
    v.description('Encoding - alaw. Supported container - wav (default), or no container.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersContainer3' }),
)

export type V2SpeakPostParametersContainer3 = v.InferOutput<
  typeof V2SpeakPostParametersContainer3Schema
>

export const V2SpeakPostParametersContainer4Schema = v.pipe(
  v.pipe(v.literal('ogg'), v.description('Encoding - opus. Supported container - ogg (default).')),
  v.metadata({ ref: 'V2SpeakPostParametersContainer4' }),
)

export type V2SpeakPostParametersContainer4 = v.InferOutput<
  typeof V2SpeakPostParametersContainer4Schema
>

export const V2SpeakPostParametersContainerSchema = v.pipe(
  v.union([
    V2SpeakPostParametersContainer0Schema,
    V2SpeakPostParametersContainer1Schema,
    V2SpeakPostParametersContainer2Schema,
    V2SpeakPostParametersContainer3Schema,
    V2SpeakPostParametersContainer4Schema,
  ]),
  v.metadata({ ref: 'V2SpeakPostParametersContainer' }),
)

export type V2SpeakPostParametersContainer = v.InferOutput<
  typeof V2SpeakPostParametersContainerSchema
>

export const V2SpeakPostParametersEncoding0Schema = v.pipe(
  v.pipe(
    v.literal('linear16'),
    v.description(
      'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
    ),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding0' }),
)

export type V2SpeakPostParametersEncoding0 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding0Schema
>

export const V2SpeakPostParametersEncoding1Schema = v.pipe(
  v.pipe(
    v.literal('flac'),
    v.description('Encoding - flac. Lossless audio format for high-quality compression.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding1' }),
)

export type V2SpeakPostParametersEncoding1 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding1Schema
>

export const V2SpeakPostParametersEncoding2Schema = v.pipe(
  v.pipe(
    v.literal('mulaw'),
    v.description('Encoding - mulaw. Compressed audio format commonly used in telephony.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding2' }),
)

export type V2SpeakPostParametersEncoding2 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding2Schema
>

export const V2SpeakPostParametersEncoding3Schema = v.pipe(
  v.pipe(
    v.literal('alaw'),
    v.description('Encoding - alaw. Similar to mulaw but used in international telephony.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding3' }),
)

export type V2SpeakPostParametersEncoding3 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding3Schema
>

export const V2SpeakPostParametersEncoding4Schema = v.pipe(
  v.pipe(
    v.literal('mp3'),
    v.description('Encoding - mp3. Popular compressed audio format for music and streaming.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding4' }),
)

export type V2SpeakPostParametersEncoding4 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding4Schema
>

export const V2SpeakPostParametersEncoding5Schema = v.pipe(
  v.pipe(
    v.literal('opus'),
    v.description(
      'Encoding - opus. High-compression audio format optimized for real-time communications.',
    ),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding5' }),
)

export type V2SpeakPostParametersEncoding5 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding5Schema
>

export const V2SpeakPostParametersEncoding6Schema = v.pipe(
  v.pipe(
    v.literal('aac'),
    v.description(
      'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
    ),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding6' }),
)

export type V2SpeakPostParametersEncoding6 = v.InferOutput<
  typeof V2SpeakPostParametersEncoding6Schema
>

export const V2SpeakPostParametersEncodingSchema = v.pipe(
  v.union([
    V2SpeakPostParametersEncoding0Schema,
    V2SpeakPostParametersEncoding1Schema,
    V2SpeakPostParametersEncoding2Schema,
    V2SpeakPostParametersEncoding3Schema,
    V2SpeakPostParametersEncoding4Schema,
    V2SpeakPostParametersEncoding5Schema,
    V2SpeakPostParametersEncoding6Schema,
  ]),
  v.metadata({ ref: 'V2SpeakPostParametersEncoding' }),
)

export type V2SpeakPostParametersEncoding = v.InferOutput<
  typeof V2SpeakPostParametersEncodingSchema
>

export const V2SpeakPostParametersExpressivitySchema = v.pipe(
  v.picklist(['-2', '-1', '0', '1', '2']),
  v.metadata({ ref: 'V2SpeakPostParametersExpressivity' }),
)

export type V2SpeakPostParametersExpressivity = v.InferOutput<
  typeof V2SpeakPostParametersExpressivitySchema
>

export const V2SpeakPostParametersSampleRate0Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000', '24000', '32000', '44100', '48000']),
    v.description(
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
    ),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersSampleRate0' }),
)

export type V2SpeakPostParametersSampleRate0 = v.InferOutput<
  typeof V2SpeakPostParametersSampleRate0Schema
>

export const V2SpeakPostParametersSampleRate1Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000']),
    v.description('Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersSampleRate1' }),
)

export type V2SpeakPostParametersSampleRate1 = v.InferOutput<
  typeof V2SpeakPostParametersSampleRate1Schema
>

export const V2SpeakPostParametersSampleRate2Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000']),
    v.description('Encoding - alaw. Supported sample rates - 8000, 16000 Hz.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersSampleRate2' }),
)

export type V2SpeakPostParametersSampleRate2 = v.InferOutput<
  typeof V2SpeakPostParametersSampleRate2Schema
>

export const V2SpeakPostParametersSampleRate3Schema = v.pipe(
  v.pipe(
    v.picklist(['8000', '16000', '22050', '32000', '48000']),
    v.description('Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.'),
  ),
  v.metadata({ ref: 'V2SpeakPostParametersSampleRate3' }),
)

export type V2SpeakPostParametersSampleRate3 = v.InferOutput<
  typeof V2SpeakPostParametersSampleRate3Schema
>

export const V2SpeakPostParametersSampleRateSchema = v.pipe(
  v.union([
    V2SpeakPostParametersSampleRate0Schema,
    V2SpeakPostParametersSampleRate1Schema,
    V2SpeakPostParametersSampleRate2Schema,
    V2SpeakPostParametersSampleRate3Schema,
  ]),
  v.metadata({ ref: 'V2SpeakPostParametersSampleRate' }),
)

export type V2SpeakPostParametersSampleRate = v.InferOutput<
  typeof V2SpeakPostParametersSampleRateSchema
>

export const V2SpeakPostParametersPrioritySchema = v.pipe(
  v.literal('low'),
  v.metadata({ ref: 'V2SpeakPostParametersPriority' }),
)

export type V2SpeakPostParametersPriority = v.InferOutput<
  typeof V2SpeakPostParametersPrioritySchema
>

export const SpeakV2RequestSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.pipe(
        v.string(),
        v.description(
          'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        ),
      ),
    }),
    v.description(
      'Request body for Flux TTS batch (REST) text-to-speech conversion. The full block of text is synthesized in a single request and returned as one audio response.',
    ),
  ),
  v.metadata({ ref: 'SpeakV2Request' }),
)

export type SpeakV2Request = v.InferOutput<typeof SpeakV2RequestSchema>

export const SpeakV2AcceptedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      request_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for tracking the asynchronous request'),
      ),
    }),
    v.description(
      'Accepted response returned when a callback URL is supplied; the audio is delivered asynchronously to that URL.',
    ),
  ),
  v.metadata({ ref: 'SpeakV2AcceptedResponse' }),
)

export type SpeakV2AcceptedResponse = v.InferOutput<typeof SpeakV2AcceptedResponseSchema>

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description:
    'Use `Authorization: Token <API_KEY>`\nExample: `Authorization: Token 12345abcdef`\n',
}
export const JwtAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Use `Authorization: Bearer <JWT>`\nExample: `Authorization: Bearer eyJhbGciOiJ...`\n',
}
