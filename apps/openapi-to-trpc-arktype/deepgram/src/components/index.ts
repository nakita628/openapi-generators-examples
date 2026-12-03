import { type } from 'arktype'

export const AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema = type(
  "'gpt-5' | 'gpt-5-mini' | 'gpt-5-nano' | 'gpt-4.1' | 'gpt-4.1-mini' | 'gpt-4.1-nano' | 'gpt-4o' | 'gpt-4o-mini'",
).describe('The unique identifier of the OpenAI model')

export type AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema =
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema.infer

export const AgentThinkModelsV1ResponseModelsItems0Schema = type({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema.describe(
    'The unique identifier of the OpenAI model',
  ),
  name: type('string').describe('The display name of the model'),
  provider: type('unknown').describe('The provider of the model'),
}).describe('OpenAI models')

export type AgentThinkModelsV1ResponseModelsItems0Schema =
  typeof AgentThinkModelsV1ResponseModelsItems0Schema.infer

export const AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema = type(
  "'claude-3-5-haiku-latest' | 'claude-sonnet-4-20250514'",
).describe('The unique identifier of the Anthropic model')

export type AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema =
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema.infer

export const AgentThinkModelsV1ResponseModelsItems1Schema = type({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema.describe(
    'The unique identifier of the Anthropic model',
  ),
  name: type('string').describe('The display name of the model'),
  provider: type('unknown').describe('The provider of the model'),
}).describe('Anthropic models')

export type AgentThinkModelsV1ResponseModelsItems1Schema =
  typeof AgentThinkModelsV1ResponseModelsItems1Schema.infer

export const AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema = type(
  "'gemini-2.5-flash' | 'gemini-2.0-flash' | 'gemini-2.0-flash-lite'",
).describe('The unique identifier of the Google model')

export type AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema =
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema.infer

export const AgentThinkModelsV1ResponseModelsItems2Schema = type({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema.describe(
    'The unique identifier of the Google model',
  ),
  name: type('string').describe('The display name of the model'),
  provider: type('unknown').describe('The provider of the model'),
}).describe('Google models')

export type AgentThinkModelsV1ResponseModelsItems2Schema =
  typeof AgentThinkModelsV1ResponseModelsItems2Schema.infer

export const AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema = type(
  "'openai/gpt-oss-20b'",
).describe('The unique identifier of the Groq model')

export type AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema =
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema.infer

export const AgentThinkModelsV1ResponseModelsItems3Schema = type({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema.describe(
    'The unique identifier of the Groq model',
  ),
  name: type('string').describe('The display name of the model'),
  provider: type('unknown').describe('The provider of the model'),
}).describe('Groq models')

export type AgentThinkModelsV1ResponseModelsItems3Schema =
  typeof AgentThinkModelsV1ResponseModelsItems3Schema.infer

export const AgentThinkModelsV1ResponseModelsItems4Schema = type({
  id: type('string').describe(
    'The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs)',
  ),
  name: type('string').describe('The display name of the model'),
  provider: type('unknown').describe('The provider of the model'),
}).describe('AWS Bedrock models (custom models accepted)')

export type AgentThinkModelsV1ResponseModelsItems4Schema =
  typeof AgentThinkModelsV1ResponseModelsItems4Schema.infer

export const AgentThinkModelsV1ResponseModelsItemsSchema = type(
  type(
    type(
      type(AgentThinkModelsV1ResponseModelsItems0Schema).or(
        AgentThinkModelsV1ResponseModelsItems1Schema,
      ),
    ).or(AgentThinkModelsV1ResponseModelsItems2Schema),
  ).or(AgentThinkModelsV1ResponseModelsItems3Schema),
).or(AgentThinkModelsV1ResponseModelsItems4Schema)

export type AgentThinkModelsV1ResponseModelsItemsSchema =
  typeof AgentThinkModelsV1ResponseModelsItemsSchema.infer

export const AgentThinkModelsV1ResponseSchema = type({
  models: type(AgentThinkModelsV1ResponseModelsItemsSchema).array(),
})

export type AgentThinkModelsV1ResponseSchema = typeof AgentThinkModelsV1ResponseSchema.infer

export const ErrorResponseTextErrorSchema = type('string')

export type ErrorResponseTextErrorSchema = typeof ErrorResponseTextErrorSchema.infer

export const ErrorResponseLegacyErrorSchema = type({
  'err_code?': type('string').describe('The error code'),
  'err_msg?': type('string').describe('The error message'),
  'request_id?': type('string').describe('The request ID'),
})

export type ErrorResponseLegacyErrorSchema = typeof ErrorResponseLegacyErrorSchema.infer

export const ErrorResponseModernErrorSchema = type({
  'category?': type('string').describe('The category of the error'),
  'message?': type('string').describe('A message about the error'),
  'details?': type('string').describe('A description of the error'),
  'request_id?': type('string').describe('The unique identifier of the request'),
})

export type ErrorResponseModernErrorSchema = typeof ErrorResponseModernErrorSchema.infer

export const ErrorResponseSchema = type(
  type(ErrorResponseTextErrorSchema).or(ErrorResponseLegacyErrorSchema),
).or(ErrorResponseModernErrorSchema)

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const CreateAgentConfigurationV1RequestSchema = type({
  config: type('string').describe(
    'A valid JSON string representing the agent block of a Settings message',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
  ),
  'api_version?': type('number.integer').describe('API version. Defaults to 1'),
}).describe('Request body for creating an agent configuration')

export type CreateAgentConfigurationV1RequestSchema =
  typeof CreateAgentConfigurationV1RequestSchema.infer

export const CreateAgentConfigurationV1ResponseConfigSchema = type({}).describe(
  'The parsed agent configuration object',
)

export type CreateAgentConfigurationV1ResponseConfigSchema =
  typeof CreateAgentConfigurationV1ResponseConfigSchema.infer

export const CreateAgentConfigurationV1ResponseSchema = type({
  agent_id: type('string').describe(
    'The unique identifier of the newly created agent configuration',
  ),
  config: CreateAgentConfigurationV1ResponseConfigSchema.describe(
    'The parsed agent configuration object',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata associated with the agent configuration',
  ),
})

export type CreateAgentConfigurationV1ResponseSchema =
  typeof CreateAgentConfigurationV1ResponseSchema.infer

export const AgentConfigurationV1ConfigSchema = type({}).describe('The agent configuration object')

export type AgentConfigurationV1ConfigSchema = typeof AgentConfigurationV1ConfigSchema.infer

export const AgentConfigurationV1Schema = type({
  agent_id: type('string').describe('The unique identifier of the agent configuration'),
  config: AgentConfigurationV1ConfigSchema.describe('The agent configuration object'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the configuration was created'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the configuration was last updated'),
}).describe('A reusable agent configuration')

export type AgentConfigurationV1Schema = typeof AgentConfigurationV1Schema.infer

export const ListAgentConfigurationsV1ResponseSchema = type({
  'agents?': type(AgentConfigurationV1Schema)
    .array()
    .describe('A list of agent configurations for the project'),
})

export type ListAgentConfigurationsV1ResponseSchema =
  typeof ListAgentConfigurationsV1ResponseSchema.infer

export const UpdateAgentMetadataV1RequestSchema = type({
  metadata: type({ '[string]': 'string' }).describe(
    'A map of string key-value pairs to associate with this agent configuration',
  ),
}).describe('Request body for updating agent configuration metadata')

export type UpdateAgentMetadataV1RequestSchema = typeof UpdateAgentMetadataV1RequestSchema.infer

export const DeleteAgentConfigurationV1ResponseSchema = type({}).describe(
  'Confirmation that the agent configuration was deleted',
)

export type DeleteAgentConfigurationV1ResponseSchema =
  typeof DeleteAgentConfigurationV1ResponseSchema.infer

export const CreateAgentVariableV1RequestSchema = type({
  key: type('string').describe('The variable name, following the DG_<VARIABLE_NAME> format'),
  value: type('unknown').describe(
    'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
  ),
  'api_version?': type('number.integer').describe('API version. Defaults to 1'),
}).describe('Request body for creating an agent variable')

export type CreateAgentVariableV1RequestSchema = typeof CreateAgentVariableV1RequestSchema.infer

export const AgentVariableV1Schema = type({
  variable_id: type('string').describe('The unique identifier of the variable'),
  key: type('string').describe('The variable name, following the DG_<VARIABLE_NAME> format'),
  value: type('unknown').describe('The value to substitute. Can be any valid JSON type'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the variable was created'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the variable was last updated'),
}).describe('A template variable for agent configurations')

export type AgentVariableV1Schema = typeof AgentVariableV1Schema.infer

export const ListAgentVariablesV1ResponseSchema = type({
  'variables?': type(AgentVariableV1Schema)
    .array()
    .describe('A list of agent variables for the project'),
})

export type ListAgentVariablesV1ResponseSchema = typeof ListAgentVariablesV1ResponseSchema.infer

export const UpdateAgentVariableV1RequestSchema = type({
  value: type('unknown').describe('The new value to substitute'),
}).describe('Request body for updating an agent variable')

export type UpdateAgentVariableV1RequestSchema = typeof UpdateAgentVariableV1RequestSchema.infer

export const DeleteAgentVariableV1ResponseSchema = type({}).describe(
  'Confirmation that the agent variable was deleted',
)

export type DeleteAgentVariableV1ResponseSchema = typeof DeleteAgentVariableV1ResponseSchema.infer

export const V1ListenPostParametersCallbackMethodSchema = type("'POST' | 'PUT'")

export type V1ListenPostParametersCallbackMethodSchema =
  typeof V1ListenPostParametersCallbackMethodSchema.infer

export const V1ListenPostParametersExtraSchema = type('string | string[]')

export type V1ListenPostParametersExtraSchema = typeof V1ListenPostParametersExtraSchema.infer

export const V1ListenPostParametersSummarize0Schema = type("'v2'")

export type V1ListenPostParametersSummarize0Schema =
  typeof V1ListenPostParametersSummarize0Schema.infer

export const V1ListenPostParametersSummarizeSchema = type(
  V1ListenPostParametersSummarize0Schema,
).or('boolean')

export type V1ListenPostParametersSummarizeSchema =
  typeof V1ListenPostParametersSummarizeSchema.infer

export const V1ListenPostParametersTagSchema = type('string | string[]')

export type V1ListenPostParametersTagSchema = typeof V1ListenPostParametersTagSchema.infer

export const V1ListenPostParametersCustomTopicSchema = type('string | string[]')

export type V1ListenPostParametersCustomTopicSchema =
  typeof V1ListenPostParametersCustomTopicSchema.infer

export const V1ListenPostParametersCustomTopicModeSchema = type("'extended' | 'strict'")

export type V1ListenPostParametersCustomTopicModeSchema =
  typeof V1ListenPostParametersCustomTopicModeSchema.infer

export const V1ListenPostParametersCustomIntentSchema = type('string | string[]')

export type V1ListenPostParametersCustomIntentSchema =
  typeof V1ListenPostParametersCustomIntentSchema.infer

export const V1ListenPostParametersCustomIntentModeSchema = type("'extended' | 'strict'")

export type V1ListenPostParametersCustomIntentModeSchema =
  typeof V1ListenPostParametersCustomIntentModeSchema.infer

export const V1ListenPostParametersDetectLanguageSchema = type('boolean | string[]')

export type V1ListenPostParametersDetectLanguageSchema =
  typeof V1ListenPostParametersDetectLanguageSchema.infer

export const V1ListenPostParametersDiarizeModelSchema = type("'latest' | 'v1' | 'v2'")

export type V1ListenPostParametersDiarizeModelSchema =
  typeof V1ListenPostParametersDiarizeModelSchema.infer

export const V1ListenPostParametersEncodingSchema = type(
  "'linear16' | 'flac' | 'mulaw' | 'amr-nb' | 'amr-wb' | 'opus' | 'speex' | 'g729'",
)

export type V1ListenPostParametersEncodingSchema = typeof V1ListenPostParametersEncodingSchema.infer

export const V1ListenPostParametersKeywordsSchema = type('string | string[]')

export type V1ListenPostParametersKeywordsSchema = typeof V1ListenPostParametersKeywordsSchema.infer

export const V1ListenPostParametersLanguageHintSchema = type('string | string[]')

export type V1ListenPostParametersLanguageHintSchema =
  typeof V1ListenPostParametersLanguageHintSchema.infer

export const V1ListenPostParametersModel0Schema = type
  .enumerated(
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
  )
  .describe('Our public models available to all accounts')

export type V1ListenPostParametersModel0Schema = typeof V1ListenPostParametersModel0Schema.infer

export const V1ListenPostParametersModelSchema = type(V1ListenPostParametersModel0Schema).or(
  'string',
)

export type V1ListenPostParametersModelSchema = typeof V1ListenPostParametersModelSchema.infer

export const V1ListenPostParametersRedactSchemaOneOf1ItemsSchema = type("'pci' | 'pii' | 'numbers'")

export type V1ListenPostParametersRedactSchemaOneOf1ItemsSchema =
  typeof V1ListenPostParametersRedactSchemaOneOf1ItemsSchema.infer

export const V1ListenPostParametersRedact1Schema = type(
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
).array()

export type V1ListenPostParametersRedact1Schema = typeof V1ListenPostParametersRedact1Schema.infer

export const V1ListenPostParametersRedactSchema = type('string').or(
  V1ListenPostParametersRedact1Schema,
)

export type V1ListenPostParametersRedactSchema = typeof V1ListenPostParametersRedactSchema.infer

export const V1ListenPostParametersReplaceSchema = type('string | string[]')

export type V1ListenPostParametersReplaceSchema = typeof V1ListenPostParametersReplaceSchema.infer

export const V1ListenPostParametersSearchSchema = type('string | string[]')

export type V1ListenPostParametersSearchSchema = typeof V1ListenPostParametersSearchSchema.infer

export const V1ListenPostParametersVersion0Schema = type("'latest'").describe(
  'Use the latest version of a model',
)

export type V1ListenPostParametersVersion0Schema = typeof V1ListenPostParametersVersion0Schema.infer

export const V1ListenPostParametersVersionSchema = type(V1ListenPostParametersVersion0Schema).or(
  'string',
)

export type V1ListenPostParametersVersionSchema = typeof V1ListenPostParametersVersionSchema.infer

export const ListenV1RequestUrlSchema = type({ url: 'string.url' }).describe(
  'Audio file URL to transcribe',
)

export type ListenV1RequestUrlSchema = typeof ListenV1RequestUrlSchema.infer

export const ListenV1ResponseMetadataModelInfoSchema = type({})

export type ListenV1ResponseMetadataModelInfoSchema =
  typeof ListenV1ResponseMetadataModelInfoSchema.infer

export const ListenV1ResponseMetadataDiarizeInfoSchema = type({
  model_uuid: type('string').describe('The diarizer model UUID'),
  arch: type('string').describe('The diarizer arch, such as `v1` or `v2`'),
}).describe('The diarizer that produced the speaker labels. Present only when a diarizer ran.')

export type ListenV1ResponseMetadataDiarizeInfoSchema =
  typeof ListenV1ResponseMetadataDiarizeInfoSchema.infer

export const ListenV1ResponseMetadataSummaryInfoSchema = type({
  'model_uuid?': 'string',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ListenV1ResponseMetadataSummaryInfoSchema =
  typeof ListenV1ResponseMetadataSummaryInfoSchema.infer

export const ListenV1ResponseMetadataSentimentInfoSchema = type({
  'model_uuid?': 'string',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ListenV1ResponseMetadataSentimentInfoSchema =
  typeof ListenV1ResponseMetadataSentimentInfoSchema.infer

export const ListenV1ResponseMetadataTopicsInfoSchema = type({
  'model_uuid?': 'string',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ListenV1ResponseMetadataTopicsInfoSchema =
  typeof ListenV1ResponseMetadataTopicsInfoSchema.infer

export const ListenV1ResponseMetadataIntentsInfoSchema = type({
  'model_uuid?': 'string',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ListenV1ResponseMetadataIntentsInfoSchema =
  typeof ListenV1ResponseMetadataIntentsInfoSchema.infer

export const ListenV1ResponseMetadataSchema = type({
  'transaction_key?': 'string',
  request_id: 'string.uuid',
  sha256: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  duration: 'number',
  channels: 'number.integer',
  models: 'string[]',
  model_info: ListenV1ResponseMetadataModelInfoSchema,
  'diarize_info?': ListenV1ResponseMetadataDiarizeInfoSchema.describe(
    'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
  ),
  'summary_info?': ListenV1ResponseMetadataSummaryInfoSchema,
  'sentiment_info?': ListenV1ResponseMetadataSentimentInfoSchema,
  'topics_info?': ListenV1ResponseMetadataTopicsInfoSchema,
  'intents_info?': ListenV1ResponseMetadataIntentsInfoSchema,
  'tags?': 'string[]',
})

export type ListenV1ResponseMetadataSchema = typeof ListenV1ResponseMetadataSchema.infer

export const ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema = type({
  'confidence?': 'string',
  'start?': 'string',
  'end?': 'string',
  'snippet?': 'string',
})

export type ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsSearchItemsSchema = type({
  'query?': 'string',
  'hits?': type(ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema).array(),
})

export type ListenV1ResponseResultsChannelsItemsSearchItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema = type({
  'word?': 'string',
  'start?': 'string',
  'end?': 'string',
  'confidence?': 'string',
  'language?': type('string').describe(
    "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
  ),
  'speaker?': type('number.integer').describe(
    'The speaker of the word, present when diarization is enabled',
  ),
  'speaker_confidence?': type('string').describe(
    'Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming',
  ),
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  type({ 'text?': 'string', 'start?': 'string', 'end?': 'string' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  type({
    'sentences?': type(
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
    ).array(),
    'speaker?': 'number.integer',
    'num_words?': 'number.integer',
    'start?': 'string',
    'end?': 'string',
  })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema = type({
  'transcript?': 'string',
  'paragraphs?': type(
    ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema,
  ).array(),
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema = type({
  'label?': 'string',
  'value?': 'string',
  'raw_value?': 'string',
  'confidence?': 'string',
  'start_word?': 'string',
  'end_word?': 'string',
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema = type({
  'summary?': 'string',
  'start_word?': 'string',
  'end_word?': 'string',
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema = type({
  'text?': 'string',
  'start_word?': 'string',
  'end_word?': 'string',
  'topics?': 'string[]',
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema = type({
  'transcript?': 'string',
  'confidence?': 'string',
  'languages?': type('string[]').describe(
    '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages.',
  ),
  'languages_hinted?': type('string[]').describe(
    'The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response (`model=nova-3&language=multi`); an empty array when no `language_hint` was sent.',
  ),
  'words?': type(ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema).array(),
  'paragraphs?': ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema,
  'entities?': type(
    ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema,
  ).array(),
  'summaries?': type(
    ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema,
  ).array(),
  'topics?': type(ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema).array(),
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema.infer

export const ListenV1ResponseResultsChannelsItemsSchema = type({
  'search?': type(ListenV1ResponseResultsChannelsItemsSearchItemsSchema).array(),
  'alternatives?': type(ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema).array(),
  'detected_language?': 'string',
})

export type ListenV1ResponseResultsChannelsItemsSchema =
  typeof ListenV1ResponseResultsChannelsItemsSchema.infer

export const ListenV1ResponseResultsChannelsSchema = type(
  ListenV1ResponseResultsChannelsItemsSchema,
).array()

export type ListenV1ResponseResultsChannelsSchema =
  typeof ListenV1ResponseResultsChannelsSchema.infer

export const ListenV1ResponseResultsUtterancesItemsWordsItemsSchema = type({
  'word?': 'string',
  'start?': 'string',
  'end?': 'string',
  'confidence?': 'string',
  'language?': type('string').describe(
    "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
  ),
  'speaker?': 'number.integer',
  'speaker_confidence?': 'string',
  'punctuated_word?': 'string',
})

export type ListenV1ResponseResultsUtterancesItemsWordsItemsSchema =
  typeof ListenV1ResponseResultsUtterancesItemsWordsItemsSchema.infer

export const ListenV1ResponseResultsUtterancesItemsSchema = type({
  'start?': 'string',
  'end?': 'string',
  'confidence?': 'string',
  'channel?': 'number.integer',
  'transcript?': 'string',
  'languages?': type('string[]').describe(
    '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`.',
  ),
  'words?': type(ListenV1ResponseResultsUtterancesItemsWordsItemsSchema).array(),
  'speaker?': 'number.integer',
  'id?': 'string.uuid',
})

export type ListenV1ResponseResultsUtterancesItemsSchema =
  typeof ListenV1ResponseResultsUtterancesItemsSchema.infer

export const ListenV1ResponseResultsUtterancesSchema = type(
  ListenV1ResponseResultsUtterancesItemsSchema,
).array()

export type ListenV1ResponseResultsUtterancesSchema =
  typeof ListenV1ResponseResultsUtterancesSchema.infer

export const ListenV1ResponseResultsSummarySchema = type({
  'result?': 'string',
  'short?': 'string',
})

export type ListenV1ResponseResultsSummarySchema = typeof ListenV1ResponseResultsSummarySchema.infer

export const SharedTopicsSegmentsItemsTopicsItemsSchema = type({
  'topic?': 'string',
  'confidence_score?': 'string',
})

export type SharedTopicsSegmentsItemsTopicsItemsSchema =
  typeof SharedTopicsSegmentsItemsTopicsItemsSchema.infer

export const SharedTopicsSegmentsItemsSchema = type({
  'text?': 'string',
  'start_word?': 'number',
  'end_word?': 'number',
  'topics?': type(SharedTopicsSegmentsItemsTopicsItemsSchema).array(),
})

export type SharedTopicsSegmentsItemsSchema = typeof SharedTopicsSegmentsItemsSchema.infer

export const SharedTopicsSchema = type({
  'segments?': type(SharedTopicsSegmentsItemsSchema).array(),
}).describe('Output whenever `topics=true` is used')

export type SharedTopicsSchema = typeof SharedTopicsSchema.infer

export const SharedIntentsSegmentsItemsIntentsItemsSchema = type({
  'intent?': 'string',
  'confidence_score?': 'string',
})

export type SharedIntentsSegmentsItemsIntentsItemsSchema =
  typeof SharedIntentsSegmentsItemsIntentsItemsSchema.infer

export const SharedIntentsSegmentsItemsSchema = type({
  'text?': 'string',
  'start_word?': 'number',
  'end_word?': 'number',
  'intents?': type(SharedIntentsSegmentsItemsIntentsItemsSchema).array(),
})

export type SharedIntentsSegmentsItemsSchema = typeof SharedIntentsSegmentsItemsSchema.infer

export const SharedIntentsSchema = type({
  'segments?': type(SharedIntentsSegmentsItemsSchema).array(),
}).describe('Output whenever `intents=true` is used')

export type SharedIntentsSchema = typeof SharedIntentsSchema.infer

export const SharedSentimentsSegmentsItemsSchema = type({
  'text?': 'string',
  'start_word?': 'number',
  'end_word?': 'number',
  'sentiment?': 'string',
  'sentiment_score?': 'number',
})

export type SharedSentimentsSegmentsItemsSchema = typeof SharedSentimentsSegmentsItemsSchema.infer

export const SharedSentimentsAverageSchema = type({
  'sentiment?': 'string',
  'sentiment_score?': 'number',
})

export type SharedSentimentsAverageSchema = typeof SharedSentimentsAverageSchema.infer

export const SharedSentimentsSchema = type({
  'segments?': type(SharedSentimentsSegmentsItemsSchema).array(),
  'average?': SharedSentimentsAverageSchema,
}).describe('Output whenever `sentiment=true` is used')

export type SharedSentimentsSchema = typeof SharedSentimentsSchema.infer

export const ListenV1ResponseResultsSchema = type({
  channels: ListenV1ResponseResultsChannelsSchema,
  'utterances?': ListenV1ResponseResultsUtterancesSchema,
  'summary?': ListenV1ResponseResultsSummarySchema,
  'topics?': SharedTopicsSchema,
  'intents?': SharedIntentsSchema,
  'sentiments?': SharedSentimentsSchema,
})

export type ListenV1ResponseResultsSchema = typeof ListenV1ResponseResultsSchema.infer

export const ListenV1ResponseSchema = type({
  metadata: ListenV1ResponseMetadataSchema,
  results: ListenV1ResponseResultsSchema,
}).describe('The standard transcription response')

export type ListenV1ResponseSchema = typeof ListenV1ResponseSchema.infer

export const ListenV1AcceptedResponseSchema = type({
  request_id: type('string.uuid').describe(
    'Unique identifier for tracking the asynchronous request',
  ),
}).describe('Accepted response for asynchronous transcription requests')

export type ListenV1AcceptedResponseSchema = typeof ListenV1AcceptedResponseSchema.infer

export const ListenV1MediaTranscribeResponse200Schema = type(ListenV1ResponseSchema).or(
  ListenV1AcceptedResponseSchema,
)

export type ListenV1MediaTranscribeResponse200Schema =
  typeof ListenV1MediaTranscribeResponse200Schema.infer

export const V1SpeakPostParametersCallbackMethodSchema = type("'POST' | 'PUT'")

export type V1SpeakPostParametersCallbackMethodSchema =
  typeof V1SpeakPostParametersCallbackMethodSchema.infer

export const V1SpeakPostParametersTagSchema = type('string | string[]')

export type V1SpeakPostParametersTagSchema = typeof V1SpeakPostParametersTagSchema.infer

export const V1SpeakPostParametersBitRate0Schema = type("'32000' | '48000'").describe(
  'Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.',
)

export type V1SpeakPostParametersBitRate0Schema = typeof V1SpeakPostParametersBitRate0Schema.infer

export const V1SpeakPostParametersBitRateSchema = type(
  type(V1SpeakPostParametersBitRate0Schema).or('number >= 4000 & number <= 650000'),
).or('number >= 4000 & number <= 192000')

export type V1SpeakPostParametersBitRateSchema = typeof V1SpeakPostParametersBitRateSchema.infer

export const V1SpeakPostParametersContainer0Schema = type("'none'").describe('No container.')

export type V1SpeakPostParametersContainer0Schema =
  typeof V1SpeakPostParametersContainer0Schema.infer

export const V1SpeakPostParametersContainer1Schema = type("'wav'").describe(
  'Encoding - linear16. Supported container - wav (default), or no container.',
)

export type V1SpeakPostParametersContainer1Schema =
  typeof V1SpeakPostParametersContainer1Schema.infer

export const V1SpeakPostParametersContainer2Schema = type("'wav'").describe(
  'Encoding - mulaw. Supported container - wav (default), or no container.',
)

export type V1SpeakPostParametersContainer2Schema =
  typeof V1SpeakPostParametersContainer2Schema.infer

export const V1SpeakPostParametersContainer3Schema = type("'wav'").describe(
  'Encoding - alaw. Supported container - wav (default), or no container.',
)

export type V1SpeakPostParametersContainer3Schema =
  typeof V1SpeakPostParametersContainer3Schema.infer

export const V1SpeakPostParametersContainer4Schema = type("'ogg'").describe(
  'Encoding - opus. Supported container - ogg (default).',
)

export type V1SpeakPostParametersContainer4Schema =
  typeof V1SpeakPostParametersContainer4Schema.infer

export const V1SpeakPostParametersContainerSchema = type(
  type(
    type(type(V1SpeakPostParametersContainer0Schema).or(V1SpeakPostParametersContainer1Schema)).or(
      V1SpeakPostParametersContainer2Schema,
    ),
  ).or(V1SpeakPostParametersContainer3Schema),
).or(V1SpeakPostParametersContainer4Schema)

export type V1SpeakPostParametersContainerSchema = typeof V1SpeakPostParametersContainerSchema.infer

export const V1SpeakPostParametersEncoding0Schema = type("'linear16'").describe(
  'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
)

export type V1SpeakPostParametersEncoding0Schema = typeof V1SpeakPostParametersEncoding0Schema.infer

export const V1SpeakPostParametersEncoding1Schema = type("'flac'").describe(
  'Encoding - flac. Lossless audio format for high-quality compression.',
)

export type V1SpeakPostParametersEncoding1Schema = typeof V1SpeakPostParametersEncoding1Schema.infer

export const V1SpeakPostParametersEncoding2Schema = type("'mulaw'").describe(
  'Encoding - mulaw. Compressed audio format commonly used in telephony.',
)

export type V1SpeakPostParametersEncoding2Schema = typeof V1SpeakPostParametersEncoding2Schema.infer

export const V1SpeakPostParametersEncoding3Schema = type("'alaw'").describe(
  'Encoding - alaw. Similar to mulaw but used in international telephony.',
)

export type V1SpeakPostParametersEncoding3Schema = typeof V1SpeakPostParametersEncoding3Schema.infer

export const V1SpeakPostParametersEncoding4Schema = type("'mp3'").describe(
  'Encoding - mp3. Popular compressed audio format for music and streaming.',
)

export type V1SpeakPostParametersEncoding4Schema = typeof V1SpeakPostParametersEncoding4Schema.infer

export const V1SpeakPostParametersEncoding5Schema = type("'opus'").describe(
  'Encoding - opus. High-compression audio format optimized for real-time communications.',
)

export type V1SpeakPostParametersEncoding5Schema = typeof V1SpeakPostParametersEncoding5Schema.infer

export const V1SpeakPostParametersEncoding6Schema = type("'aac'").describe(
  'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
)

export type V1SpeakPostParametersEncoding6Schema = typeof V1SpeakPostParametersEncoding6Schema.infer

export const V1SpeakPostParametersEncodingSchema = type(
  type(
    type(
      type(
        type(
          type(V1SpeakPostParametersEncoding0Schema).or(V1SpeakPostParametersEncoding1Schema),
        ).or(V1SpeakPostParametersEncoding2Schema),
      ).or(V1SpeakPostParametersEncoding3Schema),
    ).or(V1SpeakPostParametersEncoding4Schema),
  ).or(V1SpeakPostParametersEncoding5Schema),
).or(V1SpeakPostParametersEncoding6Schema)

export type V1SpeakPostParametersEncodingSchema = typeof V1SpeakPostParametersEncodingSchema.infer

export const V1SpeakPostParametersModelSchema = type.enumerated(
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
)

export type V1SpeakPostParametersModelSchema = typeof V1SpeakPostParametersModelSchema.infer

export const V1SpeakPostParametersSampleRate0Schema = type(
  "'8000' | '16000' | '24000' | '32000' | '48000'",
).describe('Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.')

export type V1SpeakPostParametersSampleRate0Schema =
  typeof V1SpeakPostParametersSampleRate0Schema.infer

export const V1SpeakPostParametersSampleRate1Schema = type("'8000' | '16000'").describe(
  'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
)

export type V1SpeakPostParametersSampleRate1Schema =
  typeof V1SpeakPostParametersSampleRate1Schema.infer

export const V1SpeakPostParametersSampleRate2Schema = type("'8000' | '16000'").describe(
  'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
)

export type V1SpeakPostParametersSampleRate2Schema =
  typeof V1SpeakPostParametersSampleRate2Schema.infer

export const V1SpeakPostParametersSampleRate3Schema = type("'22050'").describe(
  'Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).',
)

export type V1SpeakPostParametersSampleRate3Schema =
  typeof V1SpeakPostParametersSampleRate3Schema.infer

export const V1SpeakPostParametersSampleRate4Schema = type("'48000'").describe(
  'Encoding - opus. Sample rate is fixed at 48000 Hz.',
)

export type V1SpeakPostParametersSampleRate4Schema =
  typeof V1SpeakPostParametersSampleRate4Schema.infer

export const V1SpeakPostParametersSampleRateSchema = type(
  type(
    type(
      type(V1SpeakPostParametersSampleRate0Schema).or(V1SpeakPostParametersSampleRate1Schema),
    ).or(V1SpeakPostParametersSampleRate2Schema),
  ).or(V1SpeakPostParametersSampleRate3Schema),
).or(V1SpeakPostParametersSampleRate4Schema)

export type V1SpeakPostParametersSampleRateSchema =
  typeof V1SpeakPostParametersSampleRateSchema.infer

export const SpeakV1RequestSchema = type({
  text: type('string').describe('The text content to be converted to speech'),
}).describe('Request body for text-to-speech conversion')

export type SpeakV1RequestSchema = typeof SpeakV1RequestSchema.infer

export const SpeakV1AudioGenerateResponse200Schema = type({}).describe('Empty response body')

export type SpeakV1AudioGenerateResponse200Schema =
  typeof SpeakV1AudioGenerateResponse200Schema.infer

export const V1ReadPostParametersCallbackMethodSchema = type("'POST' | 'PUT'")

export type V1ReadPostParametersCallbackMethodSchema =
  typeof V1ReadPostParametersCallbackMethodSchema.infer

export const V1ReadPostParametersSummarize0Schema = type("'v2'")

export type V1ReadPostParametersSummarize0Schema = typeof V1ReadPostParametersSummarize0Schema.infer

export const V1ReadPostParametersSummarizeSchema = type(V1ReadPostParametersSummarize0Schema).or(
  'boolean',
)

export type V1ReadPostParametersSummarizeSchema = typeof V1ReadPostParametersSummarizeSchema.infer

export const V1ReadPostParametersTagSchema = type('string | string[]')

export type V1ReadPostParametersTagSchema = typeof V1ReadPostParametersTagSchema.infer

export const V1ReadPostParametersCustomTopicSchema = type('string | string[]')

export type V1ReadPostParametersCustomTopicSchema =
  typeof V1ReadPostParametersCustomTopicSchema.infer

export const V1ReadPostParametersCustomTopicModeSchema = type("'extended' | 'strict'")

export type V1ReadPostParametersCustomTopicModeSchema =
  typeof V1ReadPostParametersCustomTopicModeSchema.infer

export const V1ReadPostParametersCustomIntentSchema = type('string | string[]')

export type V1ReadPostParametersCustomIntentSchema =
  typeof V1ReadPostParametersCustomIntentSchema.infer

export const V1ReadPostParametersCustomIntentModeSchema = type("'extended' | 'strict'")

export type V1ReadPostParametersCustomIntentModeSchema =
  typeof V1ReadPostParametersCustomIntentModeSchema.infer

export const ReadV1RequestUrlSchema = type({
  url: type('string.url').describe('A URL pointing to the text source'),
})

export type ReadV1RequestUrlSchema = typeof ReadV1RequestUrlSchema.infer

export const ReadV1RequestTextSchema = type({
  text: type('string').describe('The plain text to analyze'),
})

export type ReadV1RequestTextSchema = typeof ReadV1RequestTextSchema.infer

export const ReadV1RequestSchema = type(ReadV1RequestUrlSchema).or(ReadV1RequestTextSchema)

export type ReadV1RequestSchema = typeof ReadV1RequestSchema.infer

export const ReadV1ResponseMetadataMetadataSummaryInfoSchema = type({
  'model_uuid?': 'string.uuid',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ReadV1ResponseMetadataMetadataSummaryInfoSchema =
  typeof ReadV1ResponseMetadataMetadataSummaryInfoSchema.infer

export const ReadV1ResponseMetadataMetadataSentimentInfoSchema = type({
  'model_uuid?': 'string.uuid',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ReadV1ResponseMetadataMetadataSentimentInfoSchema =
  typeof ReadV1ResponseMetadataMetadataSentimentInfoSchema.infer

export const ReadV1ResponseMetadataMetadataTopicsInfoSchema = type({
  'model_uuid?': 'string.uuid',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ReadV1ResponseMetadataMetadataTopicsInfoSchema =
  typeof ReadV1ResponseMetadataMetadataTopicsInfoSchema.infer

export const ReadV1ResponseMetadataMetadataIntentsInfoSchema = type({
  'model_uuid?': 'string.uuid',
  'input_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
})

export type ReadV1ResponseMetadataMetadataIntentsInfoSchema =
  typeof ReadV1ResponseMetadataMetadataIntentsInfoSchema.infer

export const ReadV1ResponseMetadataMetadataSchema = type({
  'request_id?': 'string.uuid',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'language?': 'string',
  'summary_info?': ReadV1ResponseMetadataMetadataSummaryInfoSchema,
  'sentiment_info?': ReadV1ResponseMetadataMetadataSentimentInfoSchema,
  'topics_info?': ReadV1ResponseMetadataMetadataTopicsInfoSchema,
  'intents_info?': ReadV1ResponseMetadataMetadataIntentsInfoSchema,
})

export type ReadV1ResponseMetadataMetadataSchema = typeof ReadV1ResponseMetadataMetadataSchema.infer

export const ReadV1ResponseMetadataSchema = type({
  'metadata?': ReadV1ResponseMetadataMetadataSchema,
})

export type ReadV1ResponseMetadataSchema = typeof ReadV1ResponseMetadataSchema.infer

export const ReadV1ResponseResultsSummaryResultsSummarySchema = type({ 'text?': 'string' })

export type ReadV1ResponseResultsSummaryResultsSummarySchema =
  typeof ReadV1ResponseResultsSummaryResultsSummarySchema.infer

export const ReadV1ResponseResultsSummaryResultsSchema = type({
  'summary?': ReadV1ResponseResultsSummaryResultsSummarySchema,
})

export type ReadV1ResponseResultsSummaryResultsSchema =
  typeof ReadV1ResponseResultsSummaryResultsSchema.infer

export const ReadV1ResponseResultsSummarySchema = type({
  'results?': ReadV1ResponseResultsSummaryResultsSchema,
}).describe('Output whenever `summary=true` is used')

export type ReadV1ResponseResultsSummarySchema = typeof ReadV1ResponseResultsSummarySchema.infer

export const ReadV1ResponseResultsSchema = type({
  'summary?': ReadV1ResponseResultsSummarySchema,
  'topics?': SharedTopicsSchema,
  'intents?': SharedIntentsSchema,
  'sentiments?': SharedSentimentsSchema,
})

export type ReadV1ResponseResultsSchema = typeof ReadV1ResponseResultsSchema.infer

export const ReadV1ResponseSchema = type({
  metadata: ReadV1ResponseMetadataSchema,
  results: ReadV1ResponseResultsSchema,
}).describe('The standard text response')

export type ReadV1ResponseSchema = typeof ReadV1ResponseSchema.infer

export const ListProjectsV1ResponseProjectsItemsSchema = type({
  'project_id?': type('string').describe('The unique identifier of the project'),
  'name?': type('string').describe('The name of the project'),
})

export type ListProjectsV1ResponseProjectsItemsSchema =
  typeof ListProjectsV1ResponseProjectsItemsSchema.infer

export const ListProjectsV1ResponseSchema = type({
  'projects?': type(ListProjectsV1ResponseProjectsItemsSchema).array(),
})

export type ListProjectsV1ResponseSchema = typeof ListProjectsV1ResponseSchema.infer

export const GetProjectV1ResponseSchema = type({
  'project_id?': type('string').describe('The unique identifier of the project'),
  'mip_opt_out?': type('boolean').describe('Model Improvement Program opt-out'),
  'name?': type('string').describe('The name of the project'),
})

export type GetProjectV1ResponseSchema = typeof GetProjectV1ResponseSchema.infer

export const UpdateProjectV1RequestSchema = type({
  'name?': type('string').describe('The name of the project'),
})

export type UpdateProjectV1RequestSchema = typeof UpdateProjectV1RequestSchema.infer

export const UpdateProjectV1ResponseSchema = type({
  'message?': type('string').describe('confirmation message'),
})

export type UpdateProjectV1ResponseSchema = typeof UpdateProjectV1ResponseSchema.infer

export const DeleteProjectV1ResponseSchema = type({
  'message?': type('string').describe('Confirmation message'),
})

export type DeleteProjectV1ResponseSchema = typeof DeleteProjectV1ResponseSchema.infer

export const LeaveProjectV1ResponseSchema = type({
  'message?': type('string').describe('confirmation message'),
})

export type LeaveProjectV1ResponseSchema = typeof LeaveProjectV1ResponseSchema.infer

export const ListModelsV1ResponseSttModelsSchema = type({
  'name?': 'string',
  'canonical_name?': 'string',
  'architecture?': 'string',
  'languages?': 'string[]',
  'version?': 'string',
  'uuid?': 'string',
  'batch?': 'boolean',
  'streaming?': 'boolean',
  'formatted_output?': 'boolean',
})

export type ListModelsV1ResponseSttModelsSchema = typeof ListModelsV1ResponseSttModelsSchema.infer

export const ListModelsV1ResponseTtsModelsMetadataSchema = type({
  'accent?': 'string',
  'age?': 'string',
  'color?': 'string',
  'image?': 'string.url',
  'sample?': 'string.url',
  'tags?': 'string[]',
  'use_cases?': 'string[]',
})

export type ListModelsV1ResponseTtsModelsMetadataSchema =
  typeof ListModelsV1ResponseTtsModelsMetadataSchema.infer

export const ListModelsV1ResponseTtsModelsSchema = type({
  'name?': 'string',
  'canonical_name?': 'string',
  'architecture?': 'string',
  'languages?': 'string[]',
  'version?': 'string',
  'uuid?': 'string.uuid',
  'metadata?': ListModelsV1ResponseTtsModelsMetadataSchema,
})

export type ListModelsV1ResponseTtsModelsSchema = typeof ListModelsV1ResponseTtsModelsSchema.infer

export const ListModelsV1ResponseSchema = type({
  'stt?': type(ListModelsV1ResponseSttModelsSchema).array(),
  'tts?': type(ListModelsV1ResponseTtsModelsSchema).array(),
})

export type ListModelsV1ResponseSchema = typeof ListModelsV1ResponseSchema.infer

export const GetModelV1Response0Schema = type({
  'name?': 'string',
  'canonical_name?': 'string',
  'architecture?': 'string',
  'languages?': 'string[]',
  'version?': 'string',
  'uuid?': 'string.uuid',
  'batch?': 'boolean',
  'streaming?': 'boolean',
  'formatted_output?': 'boolean',
})

export type GetModelV1Response0Schema = typeof GetModelV1Response0Schema.infer

export const GetModelV1ResponseOneOf1MetadataSchema = type({
  'accent?': 'string',
  'age?': 'string',
  'color?': 'string',
  'image?': 'string.url',
  'sample?': 'string.url',
  'tags?': 'string[]',
  'use_cases?': 'string[]',
})

export type GetModelV1ResponseOneOf1MetadataSchema =
  typeof GetModelV1ResponseOneOf1MetadataSchema.infer

export const GetModelV1Response1Schema = type({
  'name?': 'string',
  'canonical_name?': 'string',
  'architecture?': 'string',
  'languages?': 'string[]',
  'version?': 'string',
  'uuid?': 'string.uuid',
  'metadata?': GetModelV1ResponseOneOf1MetadataSchema,
})

export type GetModelV1Response1Schema = typeof GetModelV1Response1Schema.infer

export const GetModelV1ResponseSchema =
  type(GetModelV1Response0Schema).or(GetModelV1Response1Schema)

export type GetModelV1ResponseSchema = typeof GetModelV1ResponseSchema.infer

export const V1ProjectsProjectIdKeysGetParametersStatusSchema = type("'active' | 'expired'")

export type V1ProjectsProjectIdKeysGetParametersStatusSchema =
  typeof V1ProjectsProjectIdKeysGetParametersStatusSchema.infer

export const ListProjectKeysV1ResponseApiKeysItemsMemberSchema = type({
  'member_id?': 'string',
  'email?': 'string',
})

export type ListProjectKeysV1ResponseApiKeysItemsMemberSchema =
  typeof ListProjectKeysV1ResponseApiKeysItemsMemberSchema.infer

export const ListProjectKeysV1ResponseApiKeysItemsApiKeySchema = type({
  'api_key_id?': 'string',
  'comment?': 'string',
  'scopes?': 'string[]',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ListProjectKeysV1ResponseApiKeysItemsApiKeySchema =
  typeof ListProjectKeysV1ResponseApiKeysItemsApiKeySchema.infer

export const ListProjectKeysV1ResponseApiKeysItemsSchema = type({
  'member?': ListProjectKeysV1ResponseApiKeysItemsMemberSchema,
  'api_key?': ListProjectKeysV1ResponseApiKeysItemsApiKeySchema,
})

export type ListProjectKeysV1ResponseApiKeysItemsSchema =
  typeof ListProjectKeysV1ResponseApiKeysItemsSchema.infer

export const ListProjectKeysV1ResponseSchema = type({
  'api_keys?': type(ListProjectKeysV1ResponseApiKeysItemsSchema).array(),
})

export type ListProjectKeysV1ResponseSchema = typeof ListProjectKeysV1ResponseSchema.infer

export const CreateKeyV1RequestSchema = type({
  comment: 'string',
  scopes: 'string[]',
  'tags?': 'string[]',
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'time_to_live_in_seconds?': 'number',
})

export type CreateKeyV1RequestSchema = typeof CreateKeyV1RequestSchema.infer

export const CreateKeyV1ResponseSchema = type({
  'api_key_id?': type('string').describe('The unique identifier of the API key'),
  'key?': type('string').describe('The API key'),
  'comment?': type('string').describe('A comment for the API key'),
  'scopes?': type('string[]').describe('The scopes for the API key'),
  'tags?': type('string[]').describe('The tags for the API key'),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration date of the API key'),
}).describe('API key created')

export type CreateKeyV1ResponseSchema = typeof CreateKeyV1ResponseSchema.infer

export const GetProjectKeyV1ResponseItemMemberApiKeySchema = type({
  'api_key_id?': 'string',
  'comment?': 'string',
  'scopes?': 'string[]',
  'tags?': 'string[]',
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type GetProjectKeyV1ResponseItemMemberApiKeySchema =
  typeof GetProjectKeyV1ResponseItemMemberApiKeySchema.infer

export const GetProjectKeyV1ResponseItemMemberSchema = type({
  'member_id?': 'string',
  'email?': 'string',
  'first_name?': 'string',
  'last_name?': 'string',
  'api_key?': GetProjectKeyV1ResponseItemMemberApiKeySchema,
})

export type GetProjectKeyV1ResponseItemMemberSchema =
  typeof GetProjectKeyV1ResponseItemMemberSchema.infer

export const GetProjectKeyV1ResponseItemSchema = type({
  'member?': GetProjectKeyV1ResponseItemMemberSchema,
})

export type GetProjectKeyV1ResponseItemSchema = typeof GetProjectKeyV1ResponseItemSchema.infer

export const GetProjectKeyV1ResponseSchema = type({ 'item?': GetProjectKeyV1ResponseItemSchema })

export type GetProjectKeyV1ResponseSchema = typeof GetProjectKeyV1ResponseSchema.infer

export const DeleteProjectKeyV1ResponseSchema = type({ 'message?': 'string' })

export type DeleteProjectKeyV1ResponseSchema = typeof DeleteProjectKeyV1ResponseSchema.infer

export const ListProjectMembersV1ResponseMembersItemsSchema = type({
  'member_id?': type('string').describe('The unique identifier of the member'),
  'scopes?': type('string[]').describe('The API scopes of the member'),
  'email?': 'string',
  'first_name?': 'string',
  'last_name?': 'string',
})

export type ListProjectMembersV1ResponseMembersItemsSchema =
  typeof ListProjectMembersV1ResponseMembersItemsSchema.infer

export const ListProjectMembersV1ResponseSchema = type({
  'members?': type(ListProjectMembersV1ResponseMembersItemsSchema).array(),
})

export type ListProjectMembersV1ResponseSchema = typeof ListProjectMembersV1ResponseSchema.infer

export const DeleteProjectMemberV1ResponseSchema = type({
  'message?': type('string').describe('confirmation message'),
})

export type DeleteProjectMemberV1ResponseSchema = typeof DeleteProjectMemberV1ResponseSchema.infer

export const ListProjectMemberScopesV1ResponseSchema = type({
  'scopes?': type('string[]').describe('The API scopes of the member'),
})

export type ListProjectMemberScopesV1ResponseSchema =
  typeof ListProjectMemberScopesV1ResponseSchema.infer

export const UpdateProjectMemberScopesV1RequestSchema = type({
  scope: type('string').describe('A scope to update'),
})

export type UpdateProjectMemberScopesV1RequestSchema =
  typeof UpdateProjectMemberScopesV1RequestSchema.infer

export const UpdateProjectMemberScopesV1ResponseSchema = type({
  'message?': type('string').describe('confirmation message'),
})

export type UpdateProjectMemberScopesV1ResponseSchema =
  typeof UpdateProjectMemberScopesV1ResponseSchema.infer

export const ListProjectInvitesV1ResponseInvitesItemsSchema = type({
  'email?': type('string').describe('The email address of the invitee'),
  'scope?': type('string').describe('The scope of the invitee'),
})

export type ListProjectInvitesV1ResponseInvitesItemsSchema =
  typeof ListProjectInvitesV1ResponseInvitesItemsSchema.infer

export const ListProjectInvitesV1ResponseSchema = type({
  'invites?': type(ListProjectInvitesV1ResponseInvitesItemsSchema).array(),
})

export type ListProjectInvitesV1ResponseSchema = typeof ListProjectInvitesV1ResponseSchema.infer

export const CreateProjectInviteV1RequestSchema = type({
  email: type('string').describe('The email address of the invitee'),
  scope: type('string').describe('The scope of the invitee'),
}).describe('Request body for creating a project invite')

export type CreateProjectInviteV1RequestSchema = typeof CreateProjectInviteV1RequestSchema.infer

export const CreateProjectInviteV1ResponseSchema = type({
  'message?': type('string').describe('confirmation message'),
})

export type CreateProjectInviteV1ResponseSchema = typeof CreateProjectInviteV1ResponseSchema.infer

export const DeleteProjectInviteV1ResponseSchema = type({
  'message?': type('string').describe('confirmation message'),
})

export type DeleteProjectInviteV1ResponseSchema = typeof DeleteProjectInviteV1ResponseSchema.infer

export const V1ProjectsProjectIdRequestsGetParametersDeploymentSchema = type(
  "'hosted' | 'beta' | 'self-hosted'",
).describe('Deployment type for the requests')

export type V1ProjectsProjectIdRequestsGetParametersDeploymentSchema =
  typeof V1ProjectsProjectIdRequestsGetParametersDeploymentSchema.infer

export const V1ProjectsProjectIdRequestsGetParametersEndpointSchema = type(
  "'listen' | 'read' | 'speak' | 'agent'",
)

export type V1ProjectsProjectIdRequestsGetParametersEndpointSchema =
  typeof V1ProjectsProjectIdRequestsGetParametersEndpointSchema.infer

export const V1ProjectsProjectIdRequestsGetParametersMethodSchema = type(
  "'sync' | 'async' | 'streaming'",
).describe('Method type for the request')

export type V1ProjectsProjectIdRequestsGetParametersMethodSchema =
  typeof V1ProjectsProjectIdRequestsGetParametersMethodSchema.infer

export const V1ProjectsProjectIdRequestsGetParametersStatusSchema = type("'succeeded' | 'failed'")

export type V1ProjectsProjectIdRequestsGetParametersStatusSchema =
  typeof V1ProjectsProjectIdRequestsGetParametersStatusSchema.infer

export const ProjectRequestResponseResponseSchema = type({}).describe('The response of the request')

export type ProjectRequestResponseResponseSchema = typeof ProjectRequestResponseResponseSchema.infer

export const ProjectRequestResponseSchema = type({
  'request_id?': type('string').describe('The unique identifier of the request'),
  'project_uuid?': type('string').describe('The unique identifier of the project'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the request was created'),
  'path?': type('string').describe('The API path of the request'),
  'api_key_id?': type('string').describe('The unique identifier of the API key'),
  'response?': ProjectRequestResponseResponseSchema.describe('The response of the request'),
  'code?': type('number').describe('The response code of the request'),
  'deployment?': type('string').describe('The deployment type'),
  'callback?': type('string').describe('The callback URL for the request'),
}).describe('A single request')

export type ProjectRequestResponseSchema = typeof ProjectRequestResponseSchema.infer

export const ListProjectRequestsV1ResponseSchema = type({
  'page?': type('number').describe('The page number of the paginated response'),
  'limit?': type('number').describe('The number of results per page'),
  'requests?': type(ProjectRequestResponseSchema).array(),
})

export type ListProjectRequestsV1ResponseSchema = typeof ListProjectRequestsV1ResponseSchema.infer

export const GetProjectRequestV1ResponseSchema = type({ 'request?': ProjectRequestResponseSchema })

export type GetProjectRequestV1ResponseSchema = typeof GetProjectRequestV1ResponseSchema.infer

export const V1ProjectsProjectIdUsageGetParametersDeploymentSchema = type(
  "'hosted' | 'beta' | 'self-hosted'",
).describe('Deployment type for the requests')

export type V1ProjectsProjectIdUsageGetParametersDeploymentSchema =
  typeof V1ProjectsProjectIdUsageGetParametersDeploymentSchema.infer

export const V1ProjectsProjectIdUsageGetParametersEndpointSchema = type(
  "'listen' | 'read' | 'speak' | 'agent'",
)

export type V1ProjectsProjectIdUsageGetParametersEndpointSchema =
  typeof V1ProjectsProjectIdUsageGetParametersEndpointSchema.infer

export const V1ProjectsProjectIdUsageGetParametersMethodSchema = type(
  "'sync' | 'async' | 'streaming'",
).describe('Method type for the request')

export type V1ProjectsProjectIdUsageGetParametersMethodSchema =
  typeof V1ProjectsProjectIdUsageGetParametersMethodSchema.infer

export const UsageV1ResponseResolutionSchema = type({ 'units?': 'string', 'amount?': 'number' })

export type UsageV1ResponseResolutionSchema = typeof UsageV1ResponseResolutionSchema.infer

export const UsageV1ResponseSchema = type({
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'resolution?': UsageV1ResponseResolutionSchema,
})

export type UsageV1ResponseSchema = typeof UsageV1ResponseSchema.infer

export const UsageFieldsV1ResponseModelsItemsSchema = type({
  'name?': type('string').describe('Name of the model.'),
  'language?': type('string').describe('The language supported by the model (IETF language tag).'),
  'version?': type('string').describe(
    'Version identifier of the model, typically with a date and a revision number.',
  ),
  'model_id?': type('string').describe('Unique identifier for the model.'),
})

export type UsageFieldsV1ResponseModelsItemsSchema =
  typeof UsageFieldsV1ResponseModelsItemsSchema.infer

export const UsageFieldsV1ResponseSchema = type({
  'tags?': type('string[]').describe('List of tags associated with the project'),
  'models?': type(UsageFieldsV1ResponseModelsItemsSchema)
    .array()
    .describe('List of models available for the project.'),
  'processing_methods?': type('string[]').describe('Processing methods supported by the API'),
  'features?': type('string[]').describe('API features available to the project'),
})

export type UsageFieldsV1ResponseSchema = typeof UsageFieldsV1ResponseSchema.infer

export const V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema = type(
  "'accessor' | 'endpoint' | 'feature_set' | 'models' | 'method' | 'tags' | 'deployment'",
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema =
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema.infer

export const V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema = type(
  "'hosted' | 'beta' | 'self-hosted'",
).describe('Deployment type for the requests')

export type V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema =
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema.infer

export const V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema = type(
  "'listen' | 'read' | 'speak' | 'agent'",
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema =
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema.infer

export const V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema = type(
  "'sync' | 'async' | 'streaming'",
).describe('Method type for the request')

export type V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema =
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema.infer

export const UsageBreakdownV1ResponseResolutionSchema = type({
  units: type('string').describe('Time unit for the resolution'),
  amount: type('number').describe('Amount of units'),
})

export type UsageBreakdownV1ResponseResolutionSchema =
  typeof UsageBreakdownV1ResponseResolutionSchema.infer

export const UsageBreakdownV1ResponseResultsItemsGroupingSchema = type({
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date for this group'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date for this group'),
  'accessor?': type('string | null').describe('Optional accessor identifier'),
  'endpoint?': type('string | null').describe('Optional endpoint identifier'),
  'feature_set?': type('string | null').describe('Optional feature set identifier'),
  'models?': 'string[]',
  'method?': type('string | null').describe('Optional method identifier'),
  'tags?': type('string[] | null').describe('Optional list of tags, null unless grouped by tags.'),
  'deployment?': type('string | null').describe('Optional deployment identifier'),
})

export type UsageBreakdownV1ResponseResultsItemsGroupingSchema =
  typeof UsageBreakdownV1ResponseResultsItemsGroupingSchema.infer

export const UsageBreakdownV1ResponseResultsItemsSchema = type({
  hours: type('string').describe('Audio hours processed'),
  total_hours: type('string').describe('Total hours including all processing'),
  agent_hours: type('string').describe('Agent hours used'),
  tokens_in: type('number').describe('Number of input tokens'),
  tokens_out: type('number').describe('Number of output tokens'),
  tts_characters: type('number').describe('Number of text-to-speech characters processed'),
  requests: type('number').describe('Number of requests'),
  grouping: UsageBreakdownV1ResponseResultsItemsGroupingSchema,
})

export type UsageBreakdownV1ResponseResultsItemsSchema =
  typeof UsageBreakdownV1ResponseResultsItemsSchema.infer

export const UsageBreakdownV1ResponseSchema = type({
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the usage period'),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the usage period'),
  resolution: UsageBreakdownV1ResponseResolutionSchema,
  results: type(UsageBreakdownV1ResponseResultsItemsSchema).array(),
})

export type UsageBreakdownV1ResponseSchema = typeof UsageBreakdownV1ResponseSchema.infer

export const ListProjectBalancesV1ResponseBalancesItemsSchema = type({
  'balance_id?': type('string').describe('The unique identifier of the balance'),
  'amount?': type('number').describe('The amount of the balance'),
  'units?': type('string').describe('The units of the balance, such as "USD"'),
  'purchase_order_id?': type('string').describe('Description or reference of the purchase'),
})

export type ListProjectBalancesV1ResponseBalancesItemsSchema =
  typeof ListProjectBalancesV1ResponseBalancesItemsSchema.infer

export const ListProjectBalancesV1ResponseSchema = type({
  'balances?': type(ListProjectBalancesV1ResponseBalancesItemsSchema).array(),
})

export type ListProjectBalancesV1ResponseSchema = typeof ListProjectBalancesV1ResponseSchema.infer

export const GetProjectBalanceV1ResponseSchema = type({
  'balance_id?': type('string').describe('The unique identifier of the balance'),
  'amount?': type('number').describe('The amount of the balance'),
  'units?': type('string').describe('The units of the balance, such as "USD"'),
  'purchase_order_id?': type('string').describe('Description or reference of the purchase'),
})

export type GetProjectBalanceV1ResponseSchema = typeof GetProjectBalanceV1ResponseSchema.infer

export const V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema = type(
  "'hosted' | 'beta' | 'self-hosted'",
).describe('Deployment type for the requests')

export type V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema =
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema.infer

export const V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema = type(
  "'accessor' | 'deployment' | 'line_item' | 'tags'",
)

export type V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema =
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema.infer

export const BillingBreakdownV1ResponseResolutionSchema = type({
  units: type('string').describe('Time unit for the resolution'),
  amount: type('number').describe('Amount of units'),
})

export type BillingBreakdownV1ResponseResolutionSchema =
  typeof BillingBreakdownV1ResponseResolutionSchema.infer

export const BillingBreakdownV1ResponseResultsItemsGroupingSchema = type({
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date for this group'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date for this group'),
  'accessor?': type('string | null').describe(
    'Optional accessor identifier, null unless grouped by accessor.',
  ),
  'deployment?': type('string | null').describe(
    'Optional deployment identifier, null unless grouped by deployment.',
  ),
  'line_item?': type('string | null').describe(
    'Optional line item identifier, null unless grouped by line item.',
  ),
  'tags?': type('string[] | null').describe('Optional list of tags, null unless grouped by tags.'),
})

export type BillingBreakdownV1ResponseResultsItemsGroupingSchema =
  typeof BillingBreakdownV1ResponseResultsItemsGroupingSchema.infer

export const BillingBreakdownV1ResponseResultsItemsSchema = type({
  dollars: type('string').describe('USD cost of the billing for this grouping'),
  grouping: BillingBreakdownV1ResponseResultsItemsGroupingSchema,
})

export type BillingBreakdownV1ResponseResultsItemsSchema =
  typeof BillingBreakdownV1ResponseResultsItemsSchema.infer

export const BillingBreakdownV1ResponseSchema = type({
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the billing summmary period'),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the billing summary period'),
  resolution: BillingBreakdownV1ResponseResolutionSchema,
  results: type(BillingBreakdownV1ResponseResultsItemsSchema).array(),
})

export type BillingBreakdownV1ResponseSchema = typeof BillingBreakdownV1ResponseSchema.infer

export const ListBillingFieldsV1ResponseDeploymentsItemsSchema = type(
  "'hosted' | 'beta' | 'self-hosted' | 'dedicated'",
)

export type ListBillingFieldsV1ResponseDeploymentsItemsSchema =
  typeof ListBillingFieldsV1ResponseDeploymentsItemsSchema.infer

export const ListBillingFieldsV1ResponseSchema = type({
  'accessors?': type('string.uuid[]').describe('List of accessor UUIDs for the time period'),
  'deployments?': type(ListBillingFieldsV1ResponseDeploymentsItemsSchema)
    .array()
    .describe('List of deployment types for the time period'),
  'tags?': type('string[]').describe('List of tags for the time period'),
  'line_items?': type({ '[string]': 'string' }).describe(
    'Map of line item names to human-readable descriptions for the time period',
  ),
})

export type ListBillingFieldsV1ResponseSchema = typeof ListBillingFieldsV1ResponseSchema.infer

export const ListProjectPurchasesV1ResponseOrdersItemsSchema = type({
  'order_id?': 'string.uuid',
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'amount?': 'string',
  'units?': 'string',
  'order_type?': 'string',
})

export type ListProjectPurchasesV1ResponseOrdersItemsSchema =
  typeof ListProjectPurchasesV1ResponseOrdersItemsSchema.infer

export const ListProjectPurchasesV1ResponseSchema = type({
  'orders?': type(ListProjectPurchasesV1ResponseOrdersItemsSchema).array(),
})

export type ListProjectPurchasesV1ResponseSchema = typeof ListProjectPurchasesV1ResponseSchema.infer

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  type({
    member_id: type('string.uuid').describe('Unique identifier for the member'),
    email: type('string.email').describe('Email address of the member'),
  })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema.infer

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  type({
    distribution_credentials_id: type('string.uuid').describe(
      'Unique identifier for the distribution credentials',
    ),
    provider: type('string').describe('The provider of the distribution service'),
    'comment?': type('string').describe('Optional comment about the credentials'),
    scopes: type('string[]').describe('List of permission scopes for the credentials'),
    created: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp when the credentials were created'),
  })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema.infer

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema = type({
  member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
  distribution_credentials:
    ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
})

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema =
  typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema.infer

export const ListProjectDistributionCredentialsV1ResponseSchema = type({
  'distribution_credentials?': type(
    ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema,
  )
    .array()
    .describe('Array of distribution credentials with associated member information'),
})

export type ListProjectDistributionCredentialsV1ResponseSchema =
  typeof ListProjectDistributionCredentialsV1ResponseSchema.infer

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  type(
    "'self-hosted:products' | 'self-hosted:product:api' | 'self-hosted:product:engine' | 'self-hosted:product:license-proxy' | 'self-hosted:product:dgtools' | 'self-hosted:product:billing' | 'self-hosted:product:hotpepper' | 'self-hosted:product:metrics-server'",
  )

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema.infer

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema =
  type("'quay'")

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema =
  typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema.infer

export const CreateProjectDistributionCredentialsV1RequestSchema = type({
  'comment?': type('string').describe('Optional comment about the credentials'),
}).describe('Request body for creating distribution credentials')

export type CreateProjectDistributionCredentialsV1RequestSchema =
  typeof CreateProjectDistributionCredentialsV1RequestSchema.infer

export const CreateProjectDistributionCredentialsV1ResponseMemberSchema = type({
  member_id: type('string.uuid').describe('Unique identifier for the member'),
  email: type('string.email').describe('Email address of the member'),
})

export type CreateProjectDistributionCredentialsV1ResponseMemberSchema =
  typeof CreateProjectDistributionCredentialsV1ResponseMemberSchema.infer

export const CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = type({
  distribution_credentials_id: type('string.uuid').describe(
    'Unique identifier for the distribution credentials',
  ),
  provider: type('string').describe('The provider of the distribution service'),
  'comment?': type('string').describe('Optional comment about the credentials'),
  scopes: type('string[]').describe('List of permission scopes for the credentials'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the credentials were created'),
})

export type CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema =
  typeof CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema.infer

export const CreateProjectDistributionCredentialsV1ResponseSchema = type({
  member: CreateProjectDistributionCredentialsV1ResponseMemberSchema,
  distribution_credentials:
    CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
})

export type CreateProjectDistributionCredentialsV1ResponseSchema =
  typeof CreateProjectDistributionCredentialsV1ResponseSchema.infer

export const GetProjectDistributionCredentialsV1ResponseMemberSchema = type({
  member_id: type('string.uuid').describe('Unique identifier for the member'),
  email: type('string.email').describe('Email address of the member'),
})

export type GetProjectDistributionCredentialsV1ResponseMemberSchema =
  typeof GetProjectDistributionCredentialsV1ResponseMemberSchema.infer

export const GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = type({
  distribution_credentials_id: type('string.uuid').describe(
    'Unique identifier for the distribution credentials',
  ),
  provider: type('string').describe('The provider of the distribution service'),
  'comment?': type('string').describe('Optional comment about the credentials'),
  scopes: type('string[]').describe('List of permission scopes for the credentials'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the credentials were created'),
})

export type GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema =
  typeof GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema.infer

export const GetProjectDistributionCredentialsV1ResponseSchema = type({
  member: GetProjectDistributionCredentialsV1ResponseMemberSchema,
  distribution_credentials:
    GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
})

export type GetProjectDistributionCredentialsV1ResponseSchema =
  typeof GetProjectDistributionCredentialsV1ResponseSchema.infer

export const GrantV1RequestSchema = type({
  'ttl_seconds?': type('number >= 1 & number <= 3600').describe(
    'Time to live in seconds for the token. Defaults to 30 seconds.',
  ),
})

export type GrantV1RequestSchema = typeof GrantV1RequestSchema.infer

export const GrantV1ResponseSchema = type({
  access_token: type('string').describe('JSON Web Token (JWT)'),
  'expires_in?': type('number').describe('Time in seconds until the JWT expires'),
})

export type GrantV1ResponseSchema = typeof GrantV1ResponseSchema.infer

export const V2SpeakPostParametersCallbackMethodSchema = type("'POST' | 'PUT'")

export type V2SpeakPostParametersCallbackMethodSchema =
  typeof V2SpeakPostParametersCallbackMethodSchema.infer

export const V2SpeakPostParametersTagSchema = type('string | string[]')

export type V2SpeakPostParametersTagSchema = typeof V2SpeakPostParametersTagSchema.infer

export const V2SpeakPostParametersBitRate0Schema = type(
  "'8000' | '16000' | '24000' | '32000' | '40000' | '48000'",
).describe(
  'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
)

export type V2SpeakPostParametersBitRate0Schema = typeof V2SpeakPostParametersBitRate0Schema.infer

export const V2SpeakPostParametersBitRateSchema = type(
  type(V2SpeakPostParametersBitRate0Schema).or('number.integer >= 4000 & number.integer <= 650000'),
).or('number.integer >= 4000 & number.integer <= 192000')

export type V2SpeakPostParametersBitRateSchema = typeof V2SpeakPostParametersBitRateSchema.infer

export const V2SpeakPostParametersContainer0Schema = type("'none'").describe('No container.')

export type V2SpeakPostParametersContainer0Schema =
  typeof V2SpeakPostParametersContainer0Schema.infer

export const V2SpeakPostParametersContainer1Schema = type("'wav'").describe(
  'Encoding - linear16. Supported container - wav (default), or no container.',
)

export type V2SpeakPostParametersContainer1Schema =
  typeof V2SpeakPostParametersContainer1Schema.infer

export const V2SpeakPostParametersContainer2Schema = type("'wav'").describe(
  'Encoding - mulaw. Supported container - wav (default), or no container.',
)

export type V2SpeakPostParametersContainer2Schema =
  typeof V2SpeakPostParametersContainer2Schema.infer

export const V2SpeakPostParametersContainer3Schema = type("'wav'").describe(
  'Encoding - alaw. Supported container - wav (default), or no container.',
)

export type V2SpeakPostParametersContainer3Schema =
  typeof V2SpeakPostParametersContainer3Schema.infer

export const V2SpeakPostParametersContainer4Schema = type("'ogg'").describe(
  'Encoding - opus. Supported container - ogg (default).',
)

export type V2SpeakPostParametersContainer4Schema =
  typeof V2SpeakPostParametersContainer4Schema.infer

export const V2SpeakPostParametersContainerSchema = type(
  type(
    type(type(V2SpeakPostParametersContainer0Schema).or(V2SpeakPostParametersContainer1Schema)).or(
      V2SpeakPostParametersContainer2Schema,
    ),
  ).or(V2SpeakPostParametersContainer3Schema),
).or(V2SpeakPostParametersContainer4Schema)

export type V2SpeakPostParametersContainerSchema = typeof V2SpeakPostParametersContainerSchema.infer

export const V2SpeakPostParametersEncoding0Schema = type("'linear16'").describe(
  'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
)

export type V2SpeakPostParametersEncoding0Schema = typeof V2SpeakPostParametersEncoding0Schema.infer

export const V2SpeakPostParametersEncoding1Schema = type("'flac'").describe(
  'Encoding - flac. Lossless audio format for high-quality compression.',
)

export type V2SpeakPostParametersEncoding1Schema = typeof V2SpeakPostParametersEncoding1Schema.infer

export const V2SpeakPostParametersEncoding2Schema = type("'mulaw'").describe(
  'Encoding - mulaw. Compressed audio format commonly used in telephony.',
)

export type V2SpeakPostParametersEncoding2Schema = typeof V2SpeakPostParametersEncoding2Schema.infer

export const V2SpeakPostParametersEncoding3Schema = type("'alaw'").describe(
  'Encoding - alaw. Similar to mulaw but used in international telephony.',
)

export type V2SpeakPostParametersEncoding3Schema = typeof V2SpeakPostParametersEncoding3Schema.infer

export const V2SpeakPostParametersEncoding4Schema = type("'mp3'").describe(
  'Encoding - mp3. Popular compressed audio format for music and streaming.',
)

export type V2SpeakPostParametersEncoding4Schema = typeof V2SpeakPostParametersEncoding4Schema.infer

export const V2SpeakPostParametersEncoding5Schema = type("'opus'").describe(
  'Encoding - opus. High-compression audio format optimized for real-time communications.',
)

export type V2SpeakPostParametersEncoding5Schema = typeof V2SpeakPostParametersEncoding5Schema.infer

export const V2SpeakPostParametersEncoding6Schema = type("'aac'").describe(
  'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
)

export type V2SpeakPostParametersEncoding6Schema = typeof V2SpeakPostParametersEncoding6Schema.infer

export const V2SpeakPostParametersEncodingSchema = type(
  type(
    type(
      type(
        type(
          type(V2SpeakPostParametersEncoding0Schema).or(V2SpeakPostParametersEncoding1Schema),
        ).or(V2SpeakPostParametersEncoding2Schema),
      ).or(V2SpeakPostParametersEncoding3Schema),
    ).or(V2SpeakPostParametersEncoding4Schema),
  ).or(V2SpeakPostParametersEncoding5Schema),
).or(V2SpeakPostParametersEncoding6Schema)

export type V2SpeakPostParametersEncodingSchema = typeof V2SpeakPostParametersEncodingSchema.infer

export const V2SpeakPostParametersExpressivitySchema = type("'-2' | '-1' | '0' | '1' | '2'")

export type V2SpeakPostParametersExpressivitySchema =
  typeof V2SpeakPostParametersExpressivitySchema.infer

export const V2SpeakPostParametersSampleRate0Schema = type(
  "'8000' | '16000' | '24000' | '32000' | '44100' | '48000'",
).describe(
  'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
)

export type V2SpeakPostParametersSampleRate0Schema =
  typeof V2SpeakPostParametersSampleRate0Schema.infer

export const V2SpeakPostParametersSampleRate1Schema = type("'8000' | '16000'").describe(
  'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
)

export type V2SpeakPostParametersSampleRate1Schema =
  typeof V2SpeakPostParametersSampleRate1Schema.infer

export const V2SpeakPostParametersSampleRate2Schema = type("'8000' | '16000'").describe(
  'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
)

export type V2SpeakPostParametersSampleRate2Schema =
  typeof V2SpeakPostParametersSampleRate2Schema.infer

export const V2SpeakPostParametersSampleRate3Schema = type(
  "'8000' | '16000' | '22050' | '32000' | '48000'",
).describe('Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.')

export type V2SpeakPostParametersSampleRate3Schema =
  typeof V2SpeakPostParametersSampleRate3Schema.infer

export const V2SpeakPostParametersSampleRateSchema = type(
  type(type(V2SpeakPostParametersSampleRate0Schema).or(V2SpeakPostParametersSampleRate1Schema)).or(
    V2SpeakPostParametersSampleRate2Schema,
  ),
).or(V2SpeakPostParametersSampleRate3Schema)

export type V2SpeakPostParametersSampleRateSchema =
  typeof V2SpeakPostParametersSampleRateSchema.infer

export const V2SpeakPostParametersPrioritySchema = type("'low'")

export type V2SpeakPostParametersPrioritySchema = typeof V2SpeakPostParametersPrioritySchema.infer

export const SpeakV2RequestSchema = type({
  text: type('string').describe(
    'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
  ),
}).describe(
  'Request body for Flux TTS batch (REST) text-to-speech conversion. The full block of text is synthesized in a single request and returned as one audio response.',
)

export type SpeakV2RequestSchema = typeof SpeakV2RequestSchema.infer

export const SpeakV2AcceptedResponseSchema = type({
  request_id: type('string.uuid').describe(
    'Unique identifier for tracking the asynchronous request',
  ),
}).describe(
  'Accepted response returned when a callback URL is supplied; the audio is delivered asynchronously to that URL.',
)

export type SpeakV2AcceptedResponseSchema = typeof SpeakV2AcceptedResponseSchema.infer
