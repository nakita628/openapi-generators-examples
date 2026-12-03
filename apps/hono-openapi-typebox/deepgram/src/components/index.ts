import { Type, type Static } from 'typebox'

export const AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema = Type.Union(
  [
    Type.Literal('gpt-5'),
    Type.Literal('gpt-5-mini'),
    Type.Literal('gpt-5-nano'),
    Type.Literal('gpt-4.1'),
    Type.Literal('gpt-4.1-mini'),
    Type.Literal('gpt-4.1-nano'),
    Type.Literal('gpt-4o'),
    Type.Literal('gpt-4o-mini'),
  ],
  {
    ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf0Id',
    description: 'The unique identifier of the OpenAI model',
  },
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf0Id = Static<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems0Schema = Type.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema,
    name: Type.String({ description: 'The display name of the model' }),
    provider: Type.Any({ description: 'The provider of the model' }),
  },
  { ref: 'AgentThinkModelsV1ResponseModelsItems0', description: 'OpenAI models' },
)

export type AgentThinkModelsV1ResponseModelsItems0 = Static<
  typeof AgentThinkModelsV1ResponseModelsItems0Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema = Type.Union(
  [Type.Literal('claude-3-5-haiku-latest'), Type.Literal('claude-sonnet-4-20250514')],
  {
    ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf1Id',
    description: 'The unique identifier of the Anthropic model',
  },
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf1Id = Static<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems1Schema = Type.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema,
    name: Type.String({ description: 'The display name of the model' }),
    provider: Type.Any({ description: 'The provider of the model' }),
  },
  { ref: 'AgentThinkModelsV1ResponseModelsItems1', description: 'Anthropic models' },
)

export type AgentThinkModelsV1ResponseModelsItems1 = Static<
  typeof AgentThinkModelsV1ResponseModelsItems1Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema = Type.Union(
  [
    Type.Literal('gemini-2.5-flash'),
    Type.Literal('gemini-2.0-flash'),
    Type.Literal('gemini-2.0-flash-lite'),
  ],
  {
    ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf2Id',
    description: 'The unique identifier of the Google model',
  },
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf2Id = Static<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems2Schema = Type.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema,
    name: Type.String({ description: 'The display name of the model' }),
    provider: Type.Any({ description: 'The provider of the model' }),
  },
  { ref: 'AgentThinkModelsV1ResponseModelsItems2', description: 'Google models' },
)

export type AgentThinkModelsV1ResponseModelsItems2 = Static<
  typeof AgentThinkModelsV1ResponseModelsItems2Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema = Type.Literal(
  'openai/gpt-oss-20b',
  {
    ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf3Id',
    description: 'The unique identifier of the Groq model',
  },
)

export type AgentThinkModelsV1ResponseModelsItemsOneOf3Id = Static<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems3Schema = Type.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema,
    name: Type.String({ description: 'The display name of the model' }),
    provider: Type.Any({ description: 'The provider of the model' }),
  },
  { ref: 'AgentThinkModelsV1ResponseModelsItems3', description: 'Groq models' },
)

export type AgentThinkModelsV1ResponseModelsItems3 = Static<
  typeof AgentThinkModelsV1ResponseModelsItems3Schema
>

export const AgentThinkModelsV1ResponseModelsItems4Schema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs)',
    }),
    name: Type.String({ description: 'The display name of the model' }),
    provider: Type.Any({ description: 'The provider of the model' }),
  },
  {
    ref: 'AgentThinkModelsV1ResponseModelsItems4',
    description: 'AWS Bedrock models (custom models accepted)',
  },
)

export type AgentThinkModelsV1ResponseModelsItems4 = Static<
  typeof AgentThinkModelsV1ResponseModelsItems4Schema
>

export const AgentThinkModelsV1ResponseModelsItemsSchema = Type.Union(
  [
    AgentThinkModelsV1ResponseModelsItems0Schema,
    AgentThinkModelsV1ResponseModelsItems1Schema,
    AgentThinkModelsV1ResponseModelsItems2Schema,
    AgentThinkModelsV1ResponseModelsItems3Schema,
    AgentThinkModelsV1ResponseModelsItems4Schema,
  ],
  { ref: 'AgentThinkModelsV1ResponseModelsItems' },
)

export type AgentThinkModelsV1ResponseModelsItems = Static<
  typeof AgentThinkModelsV1ResponseModelsItemsSchema
>

export const AgentThinkModelsV1ResponseSchema = Type.Object(
  { models: Type.Array(AgentThinkModelsV1ResponseModelsItemsSchema) },
  { ref: 'AgentThinkModelsV1Response' },
)

export type AgentThinkModelsV1Response = Static<typeof AgentThinkModelsV1ResponseSchema>

export const ErrorResponseTextErrorSchema = Type.String({ ref: 'ErrorResponseTextError' })

export type ErrorResponseTextError = Static<typeof ErrorResponseTextErrorSchema>

export const ErrorResponseLegacyErrorSchema = Type.Object(
  {
    err_code: Type.Optional(Type.String({ description: 'The error code' })),
    err_msg: Type.Optional(Type.String({ description: 'The error message' })),
    request_id: Type.Optional(Type.String({ description: 'The request ID' })),
  },
  { ref: 'ErrorResponseLegacyError' },
)

export type ErrorResponseLegacyError = Static<typeof ErrorResponseLegacyErrorSchema>

export const ErrorResponseModernErrorSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'The category of the error' })),
    message: Type.Optional(Type.String({ description: 'A message about the error' })),
    details: Type.Optional(Type.String({ description: 'A description of the error' })),
    request_id: Type.Optional(Type.String({ description: 'The unique identifier of the request' })),
  },
  { ref: 'ErrorResponseModernError' },
)

export type ErrorResponseModernError = Static<typeof ErrorResponseModernErrorSchema>

export const ErrorResponseSchema = Type.Union(
  [ErrorResponseTextErrorSchema, ErrorResponseLegacyErrorSchema, ErrorResponseModernErrorSchema],
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const CreateAgentConfigurationV1RequestSchema = Type.Object(
  {
    config: Type.String({
      description: 'A valid JSON string representing the agent block of a Settings message',
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
      }),
    ),
    api_version: Type.Optional(
      Type.Integer({ description: 'API version. Defaults to 1', default: 1 }),
    ),
  },
  {
    ref: 'CreateAgentConfigurationV1Request',
    description: 'Request body for creating an agent configuration',
  },
)

export type CreateAgentConfigurationV1Request = Static<
  typeof CreateAgentConfigurationV1RequestSchema
>

export const CreateAgentConfigurationV1ResponseConfigSchema = Type.Object(
  {},
  {
    ref: 'CreateAgentConfigurationV1ResponseConfig',
    description: 'The parsed agent configuration object',
  },
)

export type CreateAgentConfigurationV1ResponseConfig = Static<
  typeof CreateAgentConfigurationV1ResponseConfigSchema
>

export const CreateAgentConfigurationV1ResponseSchema = Type.Object(
  {
    agent_id: Type.String({
      description: 'The unique identifier of the newly created agent configuration',
    }),
    config: CreateAgentConfigurationV1ResponseConfigSchema,
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Metadata associated with the agent configuration',
      }),
    ),
  },
  { ref: 'CreateAgentConfigurationV1Response' },
)

export type CreateAgentConfigurationV1Response = Static<
  typeof CreateAgentConfigurationV1ResponseSchema
>

export const AgentConfigurationV1ConfigSchema = Type.Object(
  {},
  { ref: 'AgentConfigurationV1Config', description: 'The agent configuration object' },
)

export type AgentConfigurationV1Config = Static<typeof AgentConfigurationV1ConfigSchema>

export const AgentConfigurationV1Schema = Type.Object(
  {
    agent_id: Type.String({ description: 'The unique identifier of the agent configuration' }),
    config: AgentConfigurationV1ConfigSchema,
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the configuration was created',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the configuration was last updated',
      }),
    ),
  },
  { ref: 'AgentConfigurationV1', description: 'A reusable agent configuration' },
)

export type AgentConfigurationV1 = Static<typeof AgentConfigurationV1Schema>

export const ListAgentConfigurationsV1ResponseSchema = Type.Object(
  {
    agents: Type.Optional(
      Type.Array(AgentConfigurationV1Schema, {
        description: 'A list of agent configurations for the project',
      }),
    ),
  },
  { ref: 'ListAgentConfigurationsV1Response' },
)

export type ListAgentConfigurationsV1Response = Static<
  typeof ListAgentConfigurationsV1ResponseSchema
>

export const UpdateAgentMetadataV1RequestSchema = Type.Object(
  {
    metadata: Type.Record(Type.String(), Type.String(), {
      description: 'A map of string key-value pairs to associate with this agent configuration',
    }),
  },
  {
    ref: 'UpdateAgentMetadataV1Request',
    description: 'Request body for updating agent configuration metadata',
  },
)

export type UpdateAgentMetadataV1Request = Static<typeof UpdateAgentMetadataV1RequestSchema>

export const DeleteAgentConfigurationV1ResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteAgentConfigurationV1Response',
    description: 'Confirmation that the agent configuration was deleted',
  },
)

export type DeleteAgentConfigurationV1Response = Static<
  typeof DeleteAgentConfigurationV1ResponseSchema
>

export const CreateAgentVariableV1RequestSchema = Type.Object(
  {
    key: Type.String({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
    value: Type.Any({
      description:
        'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
    }),
    api_version: Type.Optional(
      Type.Integer({ description: 'API version. Defaults to 1', default: 1 }),
    ),
  },
  {
    ref: 'CreateAgentVariableV1Request',
    description: 'Request body for creating an agent variable',
  },
)

export type CreateAgentVariableV1Request = Static<typeof CreateAgentVariableV1RequestSchema>

export const AgentVariableV1Schema = Type.Object(
  {
    variable_id: Type.String({ description: 'The unique identifier of the variable' }),
    key: Type.String({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
    value: Type.Any({ description: 'The value to substitute. Can be any valid JSON type' }),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when the variable was created' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the variable was last updated',
      }),
    ),
  },
  { ref: 'AgentVariableV1', description: 'A template variable for agent configurations' },
)

export type AgentVariableV1 = Static<typeof AgentVariableV1Schema>

export const ListAgentVariablesV1ResponseSchema = Type.Object(
  {
    variables: Type.Optional(
      Type.Array(AgentVariableV1Schema, {
        description: 'A list of agent variables for the project',
      }),
    ),
  },
  { ref: 'ListAgentVariablesV1Response' },
)

export type ListAgentVariablesV1Response = Static<typeof ListAgentVariablesV1ResponseSchema>

export const UpdateAgentVariableV1RequestSchema = Type.Object(
  { value: Type.Any({ description: 'The new value to substitute' }) },
  {
    ref: 'UpdateAgentVariableV1Request',
    description: 'Request body for updating an agent variable',
  },
)

export type UpdateAgentVariableV1Request = Static<typeof UpdateAgentVariableV1RequestSchema>

export const DeleteAgentVariableV1ResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteAgentVariableV1Response',
    description: 'Confirmation that the agent variable was deleted',
  },
)

export type DeleteAgentVariableV1Response = Static<typeof DeleteAgentVariableV1ResponseSchema>

export const V1ListenPostParametersCallbackMethodSchema = Type.Optional(
  Type.Union([Type.Literal('POST'), Type.Literal('PUT')], {
    ref: 'V1ListenPostParametersCallbackMethod',
    default: 'POST',
  }),
)

export type V1ListenPostParametersCallbackMethod = Static<
  typeof V1ListenPostParametersCallbackMethodSchema
>

export const V1ListenPostParametersExtraSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersExtra' },
)

export type V1ListenPostParametersExtra = Static<typeof V1ListenPostParametersExtraSchema>

export const V1ListenPostParametersSummarize0Schema = Type.Literal('v2', {
  ref: 'V1ListenPostParametersSummarize0',
})

export type V1ListenPostParametersSummarize0 = Static<typeof V1ListenPostParametersSummarize0Schema>

export const V1ListenPostParametersSummarizeSchema = Type.Union(
  [V1ListenPostParametersSummarize0Schema, Type.Optional(Type.Boolean({ default: false }))],
  { ref: 'V1ListenPostParametersSummarize' },
)

export type V1ListenPostParametersSummarize = Static<typeof V1ListenPostParametersSummarizeSchema>

export const V1ListenPostParametersTagSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersTag' },
)

export type V1ListenPostParametersTag = Static<typeof V1ListenPostParametersTagSchema>

export const V1ListenPostParametersCustomTopicSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersCustomTopic' },
)

export type V1ListenPostParametersCustomTopic = Static<
  typeof V1ListenPostParametersCustomTopicSchema
>

export const V1ListenPostParametersCustomTopicModeSchema = Type.Optional(
  Type.Union([Type.Literal('extended'), Type.Literal('strict')], {
    ref: 'V1ListenPostParametersCustomTopicMode',
    default: 'extended',
  }),
)

export type V1ListenPostParametersCustomTopicMode = Static<
  typeof V1ListenPostParametersCustomTopicModeSchema
>

export const V1ListenPostParametersCustomIntentSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersCustomIntent' },
)

export type V1ListenPostParametersCustomIntent = Static<
  typeof V1ListenPostParametersCustomIntentSchema
>

export const V1ListenPostParametersCustomIntentModeSchema = Type.Optional(
  Type.Union([Type.Literal('extended'), Type.Literal('strict')], {
    ref: 'V1ListenPostParametersCustomIntentMode',
    default: 'extended',
  }),
)

export type V1ListenPostParametersCustomIntentMode = Static<
  typeof V1ListenPostParametersCustomIntentModeSchema
>

export const V1ListenPostParametersDetectLanguageSchema = Type.Union(
  [Type.Optional(Type.Boolean({ default: false })), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersDetectLanguage' },
)

export type V1ListenPostParametersDetectLanguage = Static<
  typeof V1ListenPostParametersDetectLanguageSchema
>

export const V1ListenPostParametersDiarizeModelSchema = Type.Union(
  [Type.Literal('latest'), Type.Literal('v1'), Type.Literal('v2')],
  { ref: 'V1ListenPostParametersDiarizeModel' },
)

export type V1ListenPostParametersDiarizeModel = Static<
  typeof V1ListenPostParametersDiarizeModelSchema
>

export const V1ListenPostParametersEncodingSchema = Type.Union(
  [
    Type.Literal('linear16'),
    Type.Literal('flac'),
    Type.Literal('mulaw'),
    Type.Literal('amr-nb'),
    Type.Literal('amr-wb'),
    Type.Literal('opus'),
    Type.Literal('speex'),
    Type.Literal('g729'),
  ],
  { ref: 'V1ListenPostParametersEncoding' },
)

export type V1ListenPostParametersEncoding = Static<typeof V1ListenPostParametersEncodingSchema>

export const V1ListenPostParametersKeywordsSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersKeywords' },
)

export type V1ListenPostParametersKeywords = Static<typeof V1ListenPostParametersKeywordsSchema>

export const V1ListenPostParametersLanguageHintSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersLanguageHint' },
)

export type V1ListenPostParametersLanguageHint = Static<
  typeof V1ListenPostParametersLanguageHintSchema
>

export const V1ListenPostParametersModel0Schema = Type.Union(
  [
    Type.Literal('nova-3'),
    Type.Literal('nova-3-general'),
    Type.Literal('nova-3-medical'),
    Type.Literal('nova-2'),
    Type.Literal('nova-2-general'),
    Type.Literal('nova-2-meeting'),
    Type.Literal('nova-2-finance'),
    Type.Literal('nova-2-conversationalai'),
    Type.Literal('nova-2-voicemail'),
    Type.Literal('nova-2-video'),
    Type.Literal('nova-2-medical'),
    Type.Literal('nova-2-drivethru'),
    Type.Literal('nova-2-automotive'),
    Type.Literal('nova'),
    Type.Literal('nova-general'),
    Type.Literal('nova-phonecall'),
    Type.Literal('nova-medical'),
    Type.Literal('enhanced'),
    Type.Literal('enhanced-general'),
    Type.Literal('enhanced-meeting'),
    Type.Literal('enhanced-phonecall'),
    Type.Literal('enhanced-finance'),
    Type.Literal('base'),
    Type.Literal('meeting'),
    Type.Literal('phonecall'),
    Type.Literal('finance'),
    Type.Literal('conversationalai'),
    Type.Literal('voicemail'),
    Type.Literal('video'),
  ],
  {
    ref: 'V1ListenPostParametersModel0',
    description: 'Our public models available to all accounts',
  },
)

export type V1ListenPostParametersModel0 = Static<typeof V1ListenPostParametersModel0Schema>

export const V1ListenPostParametersModelSchema = Type.Union(
  [V1ListenPostParametersModel0Schema, Type.String()],
  { ref: 'V1ListenPostParametersModel' },
)

export type V1ListenPostParametersModel = Static<typeof V1ListenPostParametersModelSchema>

export const V1ListenPostParametersRedactSchemaOneOf1ItemsSchema = Type.Union(
  [Type.Literal('pci'), Type.Literal('pii'), Type.Literal('numbers')],
  { ref: 'V1ListenPostParametersRedactSchemaOneOf1Items' },
)

export type V1ListenPostParametersRedactSchemaOneOf1Items = Static<
  typeof V1ListenPostParametersRedactSchemaOneOf1ItemsSchema
>

export const V1ListenPostParametersRedact1Schema = Type.Array(
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
  { ref: 'V1ListenPostParametersRedact1' },
)

export type V1ListenPostParametersRedact1 = Static<typeof V1ListenPostParametersRedact1Schema>

export const V1ListenPostParametersRedactSchema = Type.Union(
  [Type.String(), V1ListenPostParametersRedact1Schema],
  { ref: 'V1ListenPostParametersRedact' },
)

export type V1ListenPostParametersRedact = Static<typeof V1ListenPostParametersRedactSchema>

export const V1ListenPostParametersReplaceSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersReplace' },
)

export type V1ListenPostParametersReplace = Static<typeof V1ListenPostParametersReplaceSchema>

export const V1ListenPostParametersSearchSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ListenPostParametersSearch' },
)

export type V1ListenPostParametersSearch = Static<typeof V1ListenPostParametersSearchSchema>

export const V1ListenPostParametersVersion0Schema = Type.Literal('latest', {
  ref: 'V1ListenPostParametersVersion0',
  description: 'Use the latest version of a model',
})

export type V1ListenPostParametersVersion0 = Static<typeof V1ListenPostParametersVersion0Schema>

export const V1ListenPostParametersVersionSchema = Type.Union(
  [V1ListenPostParametersVersion0Schema, Type.String()],
  { ref: 'V1ListenPostParametersVersion' },
)

export type V1ListenPostParametersVersion = Static<typeof V1ListenPostParametersVersionSchema>

export const ListenV1RequestUrlSchema = Type.Object(
  { url: Type.String({ format: 'uri' }) },
  { ref: 'ListenV1RequestUrl', description: 'Audio file URL to transcribe' },
)

export type ListenV1RequestUrl = Static<typeof ListenV1RequestUrlSchema>

export const ListenV1ResponseMetadataModelInfoSchema = Type.Object(
  {},
  { ref: 'ListenV1ResponseMetadataModelInfo' },
)

export type ListenV1ResponseMetadataModelInfo = Static<
  typeof ListenV1ResponseMetadataModelInfoSchema
>

export const ListenV1ResponseMetadataDiarizeInfoSchema = Type.Object(
  {
    model_uuid: Type.String({ description: 'The diarizer model UUID' }),
    arch: Type.String({ description: 'The diarizer arch, such as `v1` or `v2`' }),
  },
  {
    ref: 'ListenV1ResponseMetadataDiarizeInfo',
    description: 'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
  },
)

export type ListenV1ResponseMetadataDiarizeInfo = Static<
  typeof ListenV1ResponseMetadataDiarizeInfoSchema
>

export const ListenV1ResponseMetadataSummaryInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String()),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ListenV1ResponseMetadataSummaryInfo' },
)

export type ListenV1ResponseMetadataSummaryInfo = Static<
  typeof ListenV1ResponseMetadataSummaryInfoSchema
>

export const ListenV1ResponseMetadataSentimentInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String()),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ListenV1ResponseMetadataSentimentInfo' },
)

export type ListenV1ResponseMetadataSentimentInfo = Static<
  typeof ListenV1ResponseMetadataSentimentInfoSchema
>

export const ListenV1ResponseMetadataTopicsInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String()),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ListenV1ResponseMetadataTopicsInfo' },
)

export type ListenV1ResponseMetadataTopicsInfo = Static<
  typeof ListenV1ResponseMetadataTopicsInfoSchema
>

export const ListenV1ResponseMetadataIntentsInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String()),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ListenV1ResponseMetadataIntentsInfo' },
)

export type ListenV1ResponseMetadataIntentsInfo = Static<
  typeof ListenV1ResponseMetadataIntentsInfoSchema
>

export const ListenV1ResponseMetadataSchema = Type.Object(
  {
    transaction_key: Type.Optional(Type.String({ deprecated: true, default: 'deprecated' })),
    request_id: Type.String({ format: 'uuid' }),
    sha256: Type.String(),
    created: Type.String({ format: 'date-time' }),
    duration: Type.Number(),
    channels: Type.Integer(),
    models: Type.Array(Type.String()),
    model_info: ListenV1ResponseMetadataModelInfoSchema,
    diarize_info: Type.Optional(ListenV1ResponseMetadataDiarizeInfoSchema),
    summary_info: Type.Optional(ListenV1ResponseMetadataSummaryInfoSchema),
    sentiment_info: Type.Optional(ListenV1ResponseMetadataSentimentInfoSchema),
    topics_info: Type.Optional(ListenV1ResponseMetadataTopicsInfoSchema),
    intents_info: Type.Optional(ListenV1ResponseMetadataIntentsInfoSchema),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ListenV1ResponseMetadata' },
)

export type ListenV1ResponseMetadata = Static<typeof ListenV1ResponseMetadataSchema>

export const ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema = Type.Object(
  {
    confidence: Type.Optional(Type.String()),
    start: Type.Optional(Type.String()),
    end: Type.Optional(Type.String()),
    snippet: Type.Optional(Type.String()),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems' },
)

export type ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSearchItemsSchema = Type.Object(
  {
    query: Type.Optional(Type.String()),
    hits: Type.Optional(Type.Array(ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema)),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsSearchItems' },
)

export type ListenV1ResponseResultsChannelsItemsSearchItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema = Type.Object(
  {
    word: Type.Optional(Type.String()),
    start: Type.Optional(Type.String()),
    end: Type.Optional(Type.String()),
    confidence: Type.Optional(Type.String()),
    language: Type.Optional(
      Type.String({
        description:
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
      }),
    ),
    speaker: Type.Optional(
      Type.Integer({ description: 'The speaker of the word, present when diarization is enabled' }),
    ),
    speaker_confidence: Type.Optional(
      Type.String({
        description:
          'Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming',
      }),
    ),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems' },
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  Type.Object(
    {
      text: Type.Optional(Type.String()),
      start: Type.Optional(Type.String()),
      end: Type.Optional(Type.String()),
    },
    {
      ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems',
    },
  )

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems =
  Static<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  Type.Object(
    {
      sentences: Type.Optional(
        Type.Array(
          ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
        ),
      ),
      speaker: Type.Optional(Type.Integer()),
      num_words: Type.Optional(Type.Integer()),
      start: Type.Optional(Type.String()),
      end: Type.Optional(Type.String()),
    },
    { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems' },
  )

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema = Type.Object(
  {
    transcript: Type.Optional(Type.String()),
    paragraphs: Type.Optional(
      Type.Array(
        ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema,
      ),
    ),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs' },
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    raw_value: Type.Optional(Type.String()),
    confidence: Type.Optional(Type.String()),
    start_word: Type.Optional(Type.String()),
    end_word: Type.Optional(Type.String()),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems' },
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema =
  Type.Object(
    {
      summary: Type.Optional(Type.String()),
      start_word: Type.Optional(Type.String()),
      end_word: Type.Optional(Type.String()),
    },
    { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems' },
  )

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema = Type.Object(
  {
    text: Type.Optional(Type.String()),
    start_word: Type.Optional(Type.String()),
    end_word: Type.Optional(Type.String()),
    topics: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems' },
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema = Type.Object(
  {
    transcript: Type.Optional(Type.String()),
    confidence: Type.Optional(Type.String()),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages.',
      }),
    ),
    languages_hinted: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response (`model=nova-3&language=multi`); an empty array when no `language_hint` was sent.',
      }),
    ),
    words: Type.Optional(
      Type.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema),
    ),
    paragraphs: Type.Optional(
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema,
    ),
    entities: Type.Optional(
      Type.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema),
    ),
    summaries: Type.Optional(
      Type.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema),
    ),
    topics: Type.Optional(
      Type.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema),
    ),
  },
  { ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItems' },
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSchema = Type.Object(
  {
    search: Type.Optional(Type.Array(ListenV1ResponseResultsChannelsItemsSearchItemsSchema)),
    alternatives: Type.Optional(
      Type.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema),
    ),
    detected_language: Type.Optional(Type.String()),
  },
  { ref: 'ListenV1ResponseResultsChannelsItems' },
)

export type ListenV1ResponseResultsChannelsItems = Static<
  typeof ListenV1ResponseResultsChannelsItemsSchema
>

export const ListenV1ResponseResultsChannelsSchema = Type.Array(
  ListenV1ResponseResultsChannelsItemsSchema,
  { ref: 'ListenV1ResponseResultsChannels' },
)

export type ListenV1ResponseResultsChannels = Static<typeof ListenV1ResponseResultsChannelsSchema>

export const ListenV1ResponseResultsUtterancesItemsWordsItemsSchema = Type.Object(
  {
    word: Type.Optional(Type.String()),
    start: Type.Optional(Type.String()),
    end: Type.Optional(Type.String()),
    confidence: Type.Optional(Type.String()),
    language: Type.Optional(
      Type.String({
        description:
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
      }),
    ),
    speaker: Type.Optional(Type.Integer()),
    speaker_confidence: Type.Optional(Type.String()),
    punctuated_word: Type.Optional(Type.String()),
  },
  { ref: 'ListenV1ResponseResultsUtterancesItemsWordsItems' },
)

export type ListenV1ResponseResultsUtterancesItemsWordsItems = Static<
  typeof ListenV1ResponseResultsUtterancesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsUtterancesItemsSchema = Type.Object(
  {
    start: Type.Optional(Type.String()),
    end: Type.Optional(Type.String()),
    confidence: Type.Optional(Type.String()),
    channel: Type.Optional(Type.Integer()),
    transcript: Type.Optional(Type.String()),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`.',
      }),
    ),
    words: Type.Optional(Type.Array(ListenV1ResponseResultsUtterancesItemsWordsItemsSchema)),
    speaker: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ListenV1ResponseResultsUtterancesItems' },
)

export type ListenV1ResponseResultsUtterancesItems = Static<
  typeof ListenV1ResponseResultsUtterancesItemsSchema
>

export const ListenV1ResponseResultsUtterancesSchema = Type.Array(
  ListenV1ResponseResultsUtterancesItemsSchema,
  { ref: 'ListenV1ResponseResultsUtterances' },
)

export type ListenV1ResponseResultsUtterances = Static<
  typeof ListenV1ResponseResultsUtterancesSchema
>

export const ListenV1ResponseResultsSummarySchema = Type.Object(
  { result: Type.Optional(Type.String()), short: Type.Optional(Type.String()) },
  { ref: 'ListenV1ResponseResultsSummary' },
)

export type ListenV1ResponseResultsSummary = Static<typeof ListenV1ResponseResultsSummarySchema>

export const SharedTopicsSegmentsItemsTopicsItemsSchema = Type.Object(
  { topic: Type.Optional(Type.String()), confidence_score: Type.Optional(Type.String()) },
  { ref: 'SharedTopicsSegmentsItemsTopicsItems' },
)

export type SharedTopicsSegmentsItemsTopicsItems = Static<
  typeof SharedTopicsSegmentsItemsTopicsItemsSchema
>

export const SharedTopicsSegmentsItemsSchema = Type.Object(
  {
    text: Type.Optional(Type.String()),
    start_word: Type.Optional(Type.Number()),
    end_word: Type.Optional(Type.Number()),
    topics: Type.Optional(Type.Array(SharedTopicsSegmentsItemsTopicsItemsSchema)),
  },
  { ref: 'SharedTopicsSegmentsItems' },
)

export type SharedTopicsSegmentsItems = Static<typeof SharedTopicsSegmentsItemsSchema>

export const SharedTopicsSchema = Type.Object(
  { segments: Type.Optional(Type.Array(SharedTopicsSegmentsItemsSchema)) },
  { ref: 'SharedTopics', description: 'Output whenever `topics=true` is used' },
)

export type SharedTopics = Static<typeof SharedTopicsSchema>

export const SharedIntentsSegmentsItemsIntentsItemsSchema = Type.Object(
  { intent: Type.Optional(Type.String()), confidence_score: Type.Optional(Type.String()) },
  { ref: 'SharedIntentsSegmentsItemsIntentsItems' },
)

export type SharedIntentsSegmentsItemsIntentsItems = Static<
  typeof SharedIntentsSegmentsItemsIntentsItemsSchema
>

export const SharedIntentsSegmentsItemsSchema = Type.Object(
  {
    text: Type.Optional(Type.String()),
    start_word: Type.Optional(Type.Number()),
    end_word: Type.Optional(Type.Number()),
    intents: Type.Optional(Type.Array(SharedIntentsSegmentsItemsIntentsItemsSchema)),
  },
  { ref: 'SharedIntentsSegmentsItems' },
)

export type SharedIntentsSegmentsItems = Static<typeof SharedIntentsSegmentsItemsSchema>

export const SharedIntentsSchema = Type.Object(
  { segments: Type.Optional(Type.Array(SharedIntentsSegmentsItemsSchema)) },
  { ref: 'SharedIntents', description: 'Output whenever `intents=true` is used' },
)

export type SharedIntents = Static<typeof SharedIntentsSchema>

export const SharedSentimentsSegmentsItemsSchema = Type.Object(
  {
    text: Type.Optional(Type.String()),
    start_word: Type.Optional(Type.Number()),
    end_word: Type.Optional(Type.Number()),
    sentiment: Type.Optional(Type.String()),
    sentiment_score: Type.Optional(Type.Number()),
  },
  { ref: 'SharedSentimentsSegmentsItems' },
)

export type SharedSentimentsSegmentsItems = Static<typeof SharedSentimentsSegmentsItemsSchema>

export const SharedSentimentsAverageSchema = Type.Object(
  { sentiment: Type.Optional(Type.String()), sentiment_score: Type.Optional(Type.Number()) },
  { ref: 'SharedSentimentsAverage' },
)

export type SharedSentimentsAverage = Static<typeof SharedSentimentsAverageSchema>

export const SharedSentimentsSchema = Type.Object(
  {
    segments: Type.Optional(Type.Array(SharedSentimentsSegmentsItemsSchema)),
    average: Type.Optional(SharedSentimentsAverageSchema),
  },
  { ref: 'SharedSentiments', description: 'Output whenever `sentiment=true` is used' },
)

export type SharedSentiments = Static<typeof SharedSentimentsSchema>

export const ListenV1ResponseResultsSchema = Type.Object(
  {
    channels: ListenV1ResponseResultsChannelsSchema,
    utterances: Type.Optional(ListenV1ResponseResultsUtterancesSchema),
    summary: Type.Optional(ListenV1ResponseResultsSummarySchema),
    topics: Type.Optional(SharedTopicsSchema),
    intents: Type.Optional(SharedIntentsSchema),
    sentiments: Type.Optional(SharedSentimentsSchema),
  },
  { ref: 'ListenV1ResponseResults' },
)

export type ListenV1ResponseResults = Static<typeof ListenV1ResponseResultsSchema>

export const ListenV1ResponseSchema = Type.Object(
  { metadata: ListenV1ResponseMetadataSchema, results: ListenV1ResponseResultsSchema },
  { ref: 'ListenV1Response', description: 'The standard transcription response' },
)

export type ListenV1Response = Static<typeof ListenV1ResponseSchema>

export const ListenV1AcceptedResponseSchema = Type.Object(
  {
    request_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for tracking the asynchronous request',
    }),
  },
  {
    ref: 'ListenV1AcceptedResponse',
    description: 'Accepted response for asynchronous transcription requests',
  },
)

export type ListenV1AcceptedResponse = Static<typeof ListenV1AcceptedResponseSchema>

export const ListenV1MediaTranscribeResponse200Schema = Type.Union(
  [ListenV1ResponseSchema, ListenV1AcceptedResponseSchema],
  { ref: 'listen_v1_media_transcribe_Response_200' },
)

export type ListenV1MediaTranscribeResponse200 = Static<
  typeof ListenV1MediaTranscribeResponse200Schema
>

export const V1SpeakPostParametersCallbackMethodSchema = Type.Optional(
  Type.Union([Type.Literal('POST'), Type.Literal('PUT')], {
    ref: 'V1SpeakPostParametersCallbackMethod',
    default: 'POST',
  }),
)

export type V1SpeakPostParametersCallbackMethod = Static<
  typeof V1SpeakPostParametersCallbackMethodSchema
>

export const V1SpeakPostParametersTagSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1SpeakPostParametersTag' },
)

export type V1SpeakPostParametersTag = Static<typeof V1SpeakPostParametersTagSchema>

export const V1SpeakPostParametersBitRate0Schema = Type.Union(
  [Type.Literal('32000'), Type.Literal('48000')],
  {
    ref: 'V1SpeakPostParametersBitRate0',
    description: 'Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.',
  },
)

export type V1SpeakPostParametersBitRate0 = Static<typeof V1SpeakPostParametersBitRate0Schema>

export const V1SpeakPostParametersBitRateSchema = Type.Union(
  [
    V1SpeakPostParametersBitRate0Schema,
    Type.Number({ minimum: 4000, maximum: 650000 }),
    Type.Number({ minimum: 4000, maximum: 192000 }),
  ],
  { ref: 'V1SpeakPostParametersBitRate' },
)

export type V1SpeakPostParametersBitRate = Static<typeof V1SpeakPostParametersBitRateSchema>

export const V1SpeakPostParametersContainer0Schema = Type.Literal('none', {
  ref: 'V1SpeakPostParametersContainer0',
  description: 'No container.',
})

export type V1SpeakPostParametersContainer0 = Static<typeof V1SpeakPostParametersContainer0Schema>

export const V1SpeakPostParametersContainer1Schema = Type.Literal('wav', {
  ref: 'V1SpeakPostParametersContainer1',
  description: 'Encoding - linear16. Supported container - wav (default), or no container.',
})

export type V1SpeakPostParametersContainer1 = Static<typeof V1SpeakPostParametersContainer1Schema>

export const V1SpeakPostParametersContainer2Schema = Type.Literal('wav', {
  ref: 'V1SpeakPostParametersContainer2',
  description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
})

export type V1SpeakPostParametersContainer2 = Static<typeof V1SpeakPostParametersContainer2Schema>

export const V1SpeakPostParametersContainer3Schema = Type.Literal('wav', {
  ref: 'V1SpeakPostParametersContainer3',
  description: 'Encoding - alaw. Supported container - wav (default), or no container.',
})

export type V1SpeakPostParametersContainer3 = Static<typeof V1SpeakPostParametersContainer3Schema>

export const V1SpeakPostParametersContainer4Schema = Type.Literal('ogg', {
  ref: 'V1SpeakPostParametersContainer4',
  description: 'Encoding - opus. Supported container - ogg (default).',
})

export type V1SpeakPostParametersContainer4 = Static<typeof V1SpeakPostParametersContainer4Schema>

export const V1SpeakPostParametersContainerSchema = Type.Union(
  [
    V1SpeakPostParametersContainer0Schema,
    V1SpeakPostParametersContainer1Schema,
    V1SpeakPostParametersContainer2Schema,
    V1SpeakPostParametersContainer3Schema,
    V1SpeakPostParametersContainer4Schema,
  ],
  { ref: 'V1SpeakPostParametersContainer' },
)

export type V1SpeakPostParametersContainer = Static<typeof V1SpeakPostParametersContainerSchema>

export const V1SpeakPostParametersEncoding0Schema = Type.Literal('linear16', {
  ref: 'V1SpeakPostParametersEncoding0',
  description:
    'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
})

export type V1SpeakPostParametersEncoding0 = Static<typeof V1SpeakPostParametersEncoding0Schema>

export const V1SpeakPostParametersEncoding1Schema = Type.Literal('flac', {
  ref: 'V1SpeakPostParametersEncoding1',
  description: 'Encoding - flac. Lossless audio format for high-quality compression.',
})

export type V1SpeakPostParametersEncoding1 = Static<typeof V1SpeakPostParametersEncoding1Schema>

export const V1SpeakPostParametersEncoding2Schema = Type.Literal('mulaw', {
  ref: 'V1SpeakPostParametersEncoding2',
  description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
})

export type V1SpeakPostParametersEncoding2 = Static<typeof V1SpeakPostParametersEncoding2Schema>

export const V1SpeakPostParametersEncoding3Schema = Type.Literal('alaw', {
  ref: 'V1SpeakPostParametersEncoding3',
  description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
})

export type V1SpeakPostParametersEncoding3 = Static<typeof V1SpeakPostParametersEncoding3Schema>

export const V1SpeakPostParametersEncoding4Schema = Type.Literal('mp3', {
  ref: 'V1SpeakPostParametersEncoding4',
  description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
})

export type V1SpeakPostParametersEncoding4 = Static<typeof V1SpeakPostParametersEncoding4Schema>

export const V1SpeakPostParametersEncoding5Schema = Type.Literal('opus', {
  ref: 'V1SpeakPostParametersEncoding5',
  description:
    'Encoding - opus. High-compression audio format optimized for real-time communications.',
})

export type V1SpeakPostParametersEncoding5 = Static<typeof V1SpeakPostParametersEncoding5Schema>

export const V1SpeakPostParametersEncoding6Schema = Type.Literal('aac', {
  ref: 'V1SpeakPostParametersEncoding6',
  description:
    'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
})

export type V1SpeakPostParametersEncoding6 = Static<typeof V1SpeakPostParametersEncoding6Schema>

export const V1SpeakPostParametersEncodingSchema = Type.Union(
  [
    V1SpeakPostParametersEncoding0Schema,
    V1SpeakPostParametersEncoding1Schema,
    V1SpeakPostParametersEncoding2Schema,
    V1SpeakPostParametersEncoding3Schema,
    V1SpeakPostParametersEncoding4Schema,
    V1SpeakPostParametersEncoding5Schema,
    V1SpeakPostParametersEncoding6Schema,
  ],
  { ref: 'V1SpeakPostParametersEncoding' },
)

export type V1SpeakPostParametersEncoding = Static<typeof V1SpeakPostParametersEncodingSchema>

export const V1SpeakPostParametersModelSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('aura-angus-en'),
      Type.Literal('aura-arcas-en'),
      Type.Literal('aura-asteria-en'),
      Type.Literal('aura-athena-en'),
      Type.Literal('aura-helios-en'),
      Type.Literal('aura-hera-en'),
      Type.Literal('aura-luna-en'),
      Type.Literal('aura-orion-en'),
      Type.Literal('aura-orpheus-en'),
      Type.Literal('aura-perseus-en'),
      Type.Literal('aura-stella-en'),
      Type.Literal('aura-zeus-en'),
      Type.Literal('aura-2-amalthea-en'),
      Type.Literal('aura-2-andromeda-en'),
      Type.Literal('aura-2-apollo-en'),
      Type.Literal('aura-2-arcas-en'),
      Type.Literal('aura-2-aries-en'),
      Type.Literal('aura-2-asteria-en'),
      Type.Literal('aura-2-athena-en'),
      Type.Literal('aura-2-atlas-en'),
      Type.Literal('aura-2-aurora-en'),
      Type.Literal('aura-2-callista-en'),
      Type.Literal('aura-2-cora-en'),
      Type.Literal('aura-2-cordelia-en'),
      Type.Literal('aura-2-delia-en'),
      Type.Literal('aura-2-draco-en'),
      Type.Literal('aura-2-electra-en'),
      Type.Literal('aura-2-harmonia-en'),
      Type.Literal('aura-2-helena-en'),
      Type.Literal('aura-2-hera-en'),
      Type.Literal('aura-2-hermes-en'),
      Type.Literal('aura-2-hyperion-en'),
      Type.Literal('aura-2-iris-en'),
      Type.Literal('aura-2-janus-en'),
      Type.Literal('aura-2-juno-en'),
      Type.Literal('aura-2-jupiter-en'),
      Type.Literal('aura-2-luna-en'),
      Type.Literal('aura-2-mars-en'),
      Type.Literal('aura-2-minerva-en'),
      Type.Literal('aura-2-neptune-en'),
      Type.Literal('aura-2-odysseus-en'),
      Type.Literal('aura-2-ophelia-en'),
      Type.Literal('aura-2-orion-en'),
      Type.Literal('aura-2-orpheus-en'),
      Type.Literal('aura-2-pandora-en'),
      Type.Literal('aura-2-phoebe-en'),
      Type.Literal('aura-2-pluto-en'),
      Type.Literal('aura-2-saturn-en'),
      Type.Literal('aura-2-selene-en'),
      Type.Literal('aura-2-thalia-en'),
      Type.Literal('aura-2-theia-en'),
      Type.Literal('aura-2-vesta-en'),
      Type.Literal('aura-2-zeus-en'),
      Type.Literal('aura-2-agustina-es'),
      Type.Literal('aura-2-alvaro-es'),
      Type.Literal('aura-2-antonia-es'),
      Type.Literal('aura-2-aquila-es'),
      Type.Literal('aura-2-carina-es'),
      Type.Literal('aura-2-celeste-es'),
      Type.Literal('aura-2-diana-es'),
      Type.Literal('aura-2-estrella-es'),
      Type.Literal('aura-2-gloria-es'),
      Type.Literal('aura-2-javier-es'),
      Type.Literal('aura-2-luciano-es'),
      Type.Literal('aura-2-nestor-es'),
      Type.Literal('aura-2-olivia-es'),
      Type.Literal('aura-2-selena-es'),
      Type.Literal('aura-2-silvia-es'),
      Type.Literal('aura-2-sirio-es'),
      Type.Literal('aura-2-valerio-es'),
      Type.Literal('aura-2-aurelia-de'),
      Type.Literal('aura-2-elara-de'),
      Type.Literal('aura-2-fabian-de'),
      Type.Literal('aura-2-julius-de'),
      Type.Literal('aura-2-kara-de'),
      Type.Literal('aura-2-lara-de'),
      Type.Literal('aura-2-viktoria-de'),
      Type.Literal('aura-2-beatrix-nl'),
      Type.Literal('aura-2-cornelia-nl'),
      Type.Literal('aura-2-daphne-nl'),
      Type.Literal('aura-2-hestia-nl'),
      Type.Literal('aura-2-lars-nl'),
      Type.Literal('aura-2-leda-nl'),
      Type.Literal('aura-2-rhea-nl'),
      Type.Literal('aura-2-roman-nl'),
      Type.Literal('aura-2-sander-nl'),
      Type.Literal('aura-2-agathe-fr'),
      Type.Literal('aura-2-hector-fr'),
      Type.Literal('aura-2-cesare-it'),
      Type.Literal('aura-2-cinzia-it'),
      Type.Literal('aura-2-demetra-it'),
      Type.Literal('aura-2-dionisio-it'),
      Type.Literal('aura-2-elio-it'),
      Type.Literal('aura-2-flavio-it'),
      Type.Literal('aura-2-livia-it'),
      Type.Literal('aura-2-maia-it'),
      Type.Literal('aura-2-melia-it'),
      Type.Literal('aura-2-ama-ja'),
      Type.Literal('aura-2-ebisu-ja'),
      Type.Literal('aura-2-fujin-ja'),
      Type.Literal('aura-2-izanami-ja'),
      Type.Literal('aura-2-uzume-ja'),
    ],
    { ref: 'V1SpeakPostParametersModel', default: 'aura-asteria-en' },
  ),
)

export type V1SpeakPostParametersModel = Static<typeof V1SpeakPostParametersModelSchema>

export const V1SpeakPostParametersSampleRate0Schema = Type.Union(
  [
    Type.Literal('8000'),
    Type.Literal('16000'),
    Type.Literal('24000'),
    Type.Literal('32000'),
    Type.Literal('48000'),
  ],
  {
    ref: 'V1SpeakPostParametersSampleRate0',
    description:
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.',
  },
)

export type V1SpeakPostParametersSampleRate0 = Static<typeof V1SpeakPostParametersSampleRate0Schema>

export const V1SpeakPostParametersSampleRate1Schema = Type.Union(
  [Type.Literal('8000'), Type.Literal('16000')],
  {
    ref: 'V1SpeakPostParametersSampleRate1',
    description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
  },
)

export type V1SpeakPostParametersSampleRate1 = Static<typeof V1SpeakPostParametersSampleRate1Schema>

export const V1SpeakPostParametersSampleRate2Schema = Type.Union(
  [Type.Literal('8000'), Type.Literal('16000')],
  {
    ref: 'V1SpeakPostParametersSampleRate2',
    description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
  },
)

export type V1SpeakPostParametersSampleRate2 = Static<typeof V1SpeakPostParametersSampleRate2Schema>

export const V1SpeakPostParametersSampleRate3Schema = Type.Literal('22050', {
  ref: 'V1SpeakPostParametersSampleRate3',
  description: 'Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).',
})

export type V1SpeakPostParametersSampleRate3 = Static<typeof V1SpeakPostParametersSampleRate3Schema>

export const V1SpeakPostParametersSampleRate4Schema = Type.Literal('48000', {
  ref: 'V1SpeakPostParametersSampleRate4',
  description: 'Encoding - opus. Sample rate is fixed at 48000 Hz.',
})

export type V1SpeakPostParametersSampleRate4 = Static<typeof V1SpeakPostParametersSampleRate4Schema>

export const V1SpeakPostParametersSampleRateSchema = Type.Union(
  [
    V1SpeakPostParametersSampleRate0Schema,
    V1SpeakPostParametersSampleRate1Schema,
    V1SpeakPostParametersSampleRate2Schema,
    V1SpeakPostParametersSampleRate3Schema,
    V1SpeakPostParametersSampleRate4Schema,
  ],
  { ref: 'V1SpeakPostParametersSampleRate' },
)

export type V1SpeakPostParametersSampleRate = Static<typeof V1SpeakPostParametersSampleRateSchema>

export const SpeakV1RequestSchema = Type.Object(
  { text: Type.String({ description: 'The text content to be converted to speech' }) },
  { ref: 'SpeakV1Request', description: 'Request body for text-to-speech conversion' },
)

export type SpeakV1Request = Static<typeof SpeakV1RequestSchema>

export const SpeakV1AudioGenerateResponse200Schema = Type.Object(
  {},
  { ref: 'speak_v1_audio_generate_Response_200', description: 'Empty response body' },
)

export type SpeakV1AudioGenerateResponse200 = Static<typeof SpeakV1AudioGenerateResponse200Schema>

export const V1ReadPostParametersCallbackMethodSchema = Type.Optional(
  Type.Union([Type.Literal('POST'), Type.Literal('PUT')], {
    ref: 'V1ReadPostParametersCallbackMethod',
    default: 'POST',
  }),
)

export type V1ReadPostParametersCallbackMethod = Static<
  typeof V1ReadPostParametersCallbackMethodSchema
>

export const V1ReadPostParametersSummarize0Schema = Type.Literal('v2', {
  ref: 'V1ReadPostParametersSummarize0',
})

export type V1ReadPostParametersSummarize0 = Static<typeof V1ReadPostParametersSummarize0Schema>

export const V1ReadPostParametersSummarizeSchema = Type.Union(
  [V1ReadPostParametersSummarize0Schema, Type.Optional(Type.Boolean({ default: false }))],
  { ref: 'V1ReadPostParametersSummarize' },
)

export type V1ReadPostParametersSummarize = Static<typeof V1ReadPostParametersSummarizeSchema>

export const V1ReadPostParametersTagSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ReadPostParametersTag' },
)

export type V1ReadPostParametersTag = Static<typeof V1ReadPostParametersTagSchema>

export const V1ReadPostParametersCustomTopicSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ReadPostParametersCustomTopic' },
)

export type V1ReadPostParametersCustomTopic = Static<typeof V1ReadPostParametersCustomTopicSchema>

export const V1ReadPostParametersCustomTopicModeSchema = Type.Optional(
  Type.Union([Type.Literal('extended'), Type.Literal('strict')], {
    ref: 'V1ReadPostParametersCustomTopicMode',
    default: 'extended',
  }),
)

export type V1ReadPostParametersCustomTopicMode = Static<
  typeof V1ReadPostParametersCustomTopicModeSchema
>

export const V1ReadPostParametersCustomIntentSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V1ReadPostParametersCustomIntent' },
)

export type V1ReadPostParametersCustomIntent = Static<typeof V1ReadPostParametersCustomIntentSchema>

export const V1ReadPostParametersCustomIntentModeSchema = Type.Optional(
  Type.Union([Type.Literal('extended'), Type.Literal('strict')], {
    ref: 'V1ReadPostParametersCustomIntentMode',
    default: 'extended',
  }),
)

export type V1ReadPostParametersCustomIntentMode = Static<
  typeof V1ReadPostParametersCustomIntentModeSchema
>

export const ReadV1RequestUrlSchema = Type.Object(
  { url: Type.String({ format: 'uri', description: 'A URL pointing to the text source' }) },
  { ref: 'ReadV1RequestUrl' },
)

export type ReadV1RequestUrl = Static<typeof ReadV1RequestUrlSchema>

export const ReadV1RequestTextSchema = Type.Object(
  { text: Type.String({ description: 'The plain text to analyze' }) },
  { ref: 'ReadV1RequestText' },
)

export type ReadV1RequestText = Static<typeof ReadV1RequestTextSchema>

export const ReadV1RequestSchema = Type.Union([ReadV1RequestUrlSchema, ReadV1RequestTextSchema], {
  ref: 'ReadV1Request',
})

export type ReadV1Request = Static<typeof ReadV1RequestSchema>

export const ReadV1ResponseMetadataMetadataSummaryInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadV1ResponseMetadataMetadataSummaryInfo' },
)

export type ReadV1ResponseMetadataMetadataSummaryInfo = Static<
  typeof ReadV1ResponseMetadataMetadataSummaryInfoSchema
>

export const ReadV1ResponseMetadataMetadataSentimentInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadV1ResponseMetadataMetadataSentimentInfo' },
)

export type ReadV1ResponseMetadataMetadataSentimentInfo = Static<
  typeof ReadV1ResponseMetadataMetadataSentimentInfoSchema
>

export const ReadV1ResponseMetadataMetadataTopicsInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadV1ResponseMetadataMetadataTopicsInfo' },
)

export type ReadV1ResponseMetadataMetadataTopicsInfo = Static<
  typeof ReadV1ResponseMetadataMetadataTopicsInfoSchema
>

export const ReadV1ResponseMetadataMetadataIntentsInfoSchema = Type.Object(
  {
    model_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    input_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadV1ResponseMetadataMetadataIntentsInfo' },
)

export type ReadV1ResponseMetadataMetadataIntentsInfo = Static<
  typeof ReadV1ResponseMetadataMetadataIntentsInfoSchema
>

export const ReadV1ResponseMetadataMetadataSchema = Type.Object(
  {
    request_id: Type.Optional(Type.String({ format: 'uuid' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    language: Type.Optional(Type.String()),
    summary_info: Type.Optional(ReadV1ResponseMetadataMetadataSummaryInfoSchema),
    sentiment_info: Type.Optional(ReadV1ResponseMetadataMetadataSentimentInfoSchema),
    topics_info: Type.Optional(ReadV1ResponseMetadataMetadataTopicsInfoSchema),
    intents_info: Type.Optional(ReadV1ResponseMetadataMetadataIntentsInfoSchema),
  },
  { ref: 'ReadV1ResponseMetadataMetadata' },
)

export type ReadV1ResponseMetadataMetadata = Static<typeof ReadV1ResponseMetadataMetadataSchema>

export const ReadV1ResponseMetadataSchema = Type.Object(
  { metadata: Type.Optional(ReadV1ResponseMetadataMetadataSchema) },
  { ref: 'ReadV1ResponseMetadata' },
)

export type ReadV1ResponseMetadata = Static<typeof ReadV1ResponseMetadataSchema>

export const ReadV1ResponseResultsSummaryResultsSummarySchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  { ref: 'ReadV1ResponseResultsSummaryResultsSummary' },
)

export type ReadV1ResponseResultsSummaryResultsSummary = Static<
  typeof ReadV1ResponseResultsSummaryResultsSummarySchema
>

export const ReadV1ResponseResultsSummaryResultsSchema = Type.Object(
  { summary: Type.Optional(ReadV1ResponseResultsSummaryResultsSummarySchema) },
  { ref: 'ReadV1ResponseResultsSummaryResults' },
)

export type ReadV1ResponseResultsSummaryResults = Static<
  typeof ReadV1ResponseResultsSummaryResultsSchema
>

export const ReadV1ResponseResultsSummarySchema = Type.Object(
  { results: Type.Optional(ReadV1ResponseResultsSummaryResultsSchema) },
  { ref: 'ReadV1ResponseResultsSummary', description: 'Output whenever `summary=true` is used' },
)

export type ReadV1ResponseResultsSummary = Static<typeof ReadV1ResponseResultsSummarySchema>

export const ReadV1ResponseResultsSchema = Type.Object(
  {
    summary: Type.Optional(ReadV1ResponseResultsSummarySchema),
    topics: Type.Optional(SharedTopicsSchema),
    intents: Type.Optional(SharedIntentsSchema),
    sentiments: Type.Optional(SharedSentimentsSchema),
  },
  { ref: 'ReadV1ResponseResults' },
)

export type ReadV1ResponseResults = Static<typeof ReadV1ResponseResultsSchema>

export const ReadV1ResponseSchema = Type.Object(
  { metadata: ReadV1ResponseMetadataSchema, results: ReadV1ResponseResultsSchema },
  { ref: 'ReadV1Response', description: 'The standard text response' },
)

export type ReadV1Response = Static<typeof ReadV1ResponseSchema>

export const ListProjectsV1ResponseProjectsItemsSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String({ description: 'The unique identifier of the project' })),
    name: Type.Optional(Type.String({ description: 'The name of the project' })),
  },
  { ref: 'ListProjectsV1ResponseProjectsItems' },
)

export type ListProjectsV1ResponseProjectsItems = Static<
  typeof ListProjectsV1ResponseProjectsItemsSchema
>

export const ListProjectsV1ResponseSchema = Type.Object(
  { projects: Type.Optional(Type.Array(ListProjectsV1ResponseProjectsItemsSchema)) },
  { ref: 'ListProjectsV1Response' },
)

export type ListProjectsV1Response = Static<typeof ListProjectsV1ResponseSchema>

export const GetProjectV1ResponseSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String({ description: 'The unique identifier of the project' })),
    mip_opt_out: Type.Optional(Type.Boolean({ description: 'Model Improvement Program opt-out' })),
    name: Type.Optional(Type.String({ description: 'The name of the project' })),
  },
  { ref: 'GetProjectV1Response' },
)

export type GetProjectV1Response = Static<typeof GetProjectV1ResponseSchema>

export const UpdateProjectV1RequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the project' })) },
  { ref: 'UpdateProjectV1Request' },
)

export type UpdateProjectV1Request = Static<typeof UpdateProjectV1RequestSchema>

export const UpdateProjectV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'confirmation message' })) },
  { ref: 'UpdateProjectV1Response' },
)

export type UpdateProjectV1Response = Static<typeof UpdateProjectV1ResponseSchema>

export const DeleteProjectV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Confirmation message' })) },
  { ref: 'DeleteProjectV1Response' },
)

export type DeleteProjectV1Response = Static<typeof DeleteProjectV1ResponseSchema>

export const LeaveProjectV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'confirmation message' })) },
  { ref: 'LeaveProjectV1Response' },
)

export type LeaveProjectV1Response = Static<typeof LeaveProjectV1ResponseSchema>

export const ListModelsV1ResponseSttModelsSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    canonical_name: Type.Optional(Type.String()),
    architecture: Type.Optional(Type.String()),
    languages: Type.Optional(Type.Array(Type.String())),
    version: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String()),
    batch: Type.Optional(Type.Boolean()),
    streaming: Type.Optional(Type.Boolean()),
    formatted_output: Type.Optional(Type.Boolean()),
  },
  { ref: 'ListModelsV1ResponseSttModels' },
)

export type ListModelsV1ResponseSttModels = Static<typeof ListModelsV1ResponseSttModelsSchema>

export const ListModelsV1ResponseTtsModelsMetadataSchema = Type.Object(
  {
    accent: Type.Optional(Type.String()),
    age: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    image: Type.Optional(Type.String({ format: 'uri' })),
    sample: Type.Optional(Type.String({ format: 'uri' })),
    tags: Type.Optional(Type.Array(Type.String())),
    use_cases: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ListModelsV1ResponseTtsModelsMetadata' },
)

export type ListModelsV1ResponseTtsModelsMetadata = Static<
  typeof ListModelsV1ResponseTtsModelsMetadataSchema
>

export const ListModelsV1ResponseTtsModelsSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    canonical_name: Type.Optional(Type.String()),
    architecture: Type.Optional(Type.String()),
    languages: Type.Optional(Type.Array(Type.String())),
    version: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    metadata: Type.Optional(ListModelsV1ResponseTtsModelsMetadataSchema),
  },
  { ref: 'ListModelsV1ResponseTtsModels' },
)

export type ListModelsV1ResponseTtsModels = Static<typeof ListModelsV1ResponseTtsModelsSchema>

export const ListModelsV1ResponseSchema = Type.Object(
  {
    stt: Type.Optional(Type.Array(ListModelsV1ResponseSttModelsSchema)),
    tts: Type.Optional(Type.Array(ListModelsV1ResponseTtsModelsSchema)),
  },
  { ref: 'ListModelsV1Response' },
)

export type ListModelsV1Response = Static<typeof ListModelsV1ResponseSchema>

export const GetModelV1Response0Schema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    canonical_name: Type.Optional(Type.String()),
    architecture: Type.Optional(Type.String()),
    languages: Type.Optional(Type.Array(Type.String())),
    version: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    batch: Type.Optional(Type.Boolean()),
    streaming: Type.Optional(Type.Boolean()),
    formatted_output: Type.Optional(Type.Boolean()),
  },
  { ref: 'GetModelV1Response0' },
)

export type GetModelV1Response0 = Static<typeof GetModelV1Response0Schema>

export const GetModelV1ResponseOneOf1MetadataSchema = Type.Object(
  {
    accent: Type.Optional(Type.String()),
    age: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    image: Type.Optional(Type.String({ format: 'uri' })),
    sample: Type.Optional(Type.String({ format: 'uri' })),
    tags: Type.Optional(Type.Array(Type.String())),
    use_cases: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'GetModelV1ResponseOneOf1Metadata' },
)

export type GetModelV1ResponseOneOf1Metadata = Static<typeof GetModelV1ResponseOneOf1MetadataSchema>

export const GetModelV1Response1Schema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    canonical_name: Type.Optional(Type.String()),
    architecture: Type.Optional(Type.String()),
    languages: Type.Optional(Type.Array(Type.String())),
    version: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    metadata: Type.Optional(GetModelV1ResponseOneOf1MetadataSchema),
  },
  { ref: 'GetModelV1Response1' },
)

export type GetModelV1Response1 = Static<typeof GetModelV1Response1Schema>

export const GetModelV1ResponseSchema = Type.Union(
  [GetModelV1Response0Schema, GetModelV1Response1Schema],
  { ref: 'GetModelV1Response' },
)

export type GetModelV1Response = Static<typeof GetModelV1ResponseSchema>

export const V1ProjectsProjectIdKeysGetParametersStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('expired')],
  { ref: 'V1ProjectsProjectIdKeysGetParametersStatus' },
)

export type V1ProjectsProjectIdKeysGetParametersStatus = Static<
  typeof V1ProjectsProjectIdKeysGetParametersStatusSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsMemberSchema = Type.Object(
  { member_id: Type.Optional(Type.String()), email: Type.Optional(Type.String()) },
  { ref: 'ListProjectKeysV1ResponseApiKeysItemsMember' },
)

export type ListProjectKeysV1ResponseApiKeysItemsMember = Static<
  typeof ListProjectKeysV1ResponseApiKeysItemsMemberSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsApiKeySchema = Type.Object(
  {
    api_key_id: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    created: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ListProjectKeysV1ResponseApiKeysItemsApiKey' },
)

export type ListProjectKeysV1ResponseApiKeysItemsApiKey = Static<
  typeof ListProjectKeysV1ResponseApiKeysItemsApiKeySchema
>

export const ListProjectKeysV1ResponseApiKeysItemsSchema = Type.Object(
  {
    member: Type.Optional(ListProjectKeysV1ResponseApiKeysItemsMemberSchema),
    api_key: Type.Optional(ListProjectKeysV1ResponseApiKeysItemsApiKeySchema),
  },
  { ref: 'ListProjectKeysV1ResponseApiKeysItems' },
)

export type ListProjectKeysV1ResponseApiKeysItems = Static<
  typeof ListProjectKeysV1ResponseApiKeysItemsSchema
>

export const ListProjectKeysV1ResponseSchema = Type.Object(
  { api_keys: Type.Optional(Type.Array(ListProjectKeysV1ResponseApiKeysItemsSchema)) },
  { ref: 'ListProjectKeysV1Response' },
)

export type ListProjectKeysV1Response = Static<typeof ListProjectKeysV1ResponseSchema>

export const CreateKeyV1RequestSchema = Type.Object(
  {
    comment: Type.String(),
    scopes: Type.Array(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    expiration_date: Type.Optional(Type.String({ format: 'date-time' })),
    time_to_live_in_seconds: Type.Optional(Type.Number()),
  },
  { ref: 'CreateKeyV1Request' },
)

export type CreateKeyV1Request = Static<typeof CreateKeyV1RequestSchema>

export const CreateKeyV1ResponseSchema = Type.Object(
  {
    api_key_id: Type.Optional(Type.String({ description: 'The unique identifier of the API key' })),
    key: Type.Optional(Type.String({ description: 'The API key' })),
    comment: Type.Optional(Type.String({ description: 'A comment for the API key' })),
    scopes: Type.Optional(Type.Array(Type.String(), { description: 'The scopes for the API key' })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'The tags for the API key' })),
    expiration_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The expiration date of the API key' }),
    ),
  },
  { ref: 'CreateKeyV1Response', description: 'API key created' },
)

export type CreateKeyV1Response = Static<typeof CreateKeyV1ResponseSchema>

export const GetProjectKeyV1ResponseItemMemberApiKeySchema = Type.Object(
  {
    api_key_id: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    tags: Type.Optional(Type.Array(Type.String())),
    expiration_date: Type.Optional(Type.String({ format: 'date-time' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'GetProjectKeyV1ResponseItemMemberApiKey' },
)

export type GetProjectKeyV1ResponseItemMemberApiKey = Static<
  typeof GetProjectKeyV1ResponseItemMemberApiKeySchema
>

export const GetProjectKeyV1ResponseItemMemberSchema = Type.Object(
  {
    member_id: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    api_key: Type.Optional(GetProjectKeyV1ResponseItemMemberApiKeySchema),
  },
  { ref: 'GetProjectKeyV1ResponseItemMember' },
)

export type GetProjectKeyV1ResponseItemMember = Static<
  typeof GetProjectKeyV1ResponseItemMemberSchema
>

export const GetProjectKeyV1ResponseItemSchema = Type.Object(
  { member: Type.Optional(GetProjectKeyV1ResponseItemMemberSchema) },
  { ref: 'GetProjectKeyV1ResponseItem' },
)

export type GetProjectKeyV1ResponseItem = Static<typeof GetProjectKeyV1ResponseItemSchema>

export const GetProjectKeyV1ResponseSchema = Type.Object(
  { item: Type.Optional(GetProjectKeyV1ResponseItemSchema) },
  { ref: 'GetProjectKeyV1Response' },
)

export type GetProjectKeyV1Response = Static<typeof GetProjectKeyV1ResponseSchema>

export const DeleteProjectKeyV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String()) },
  { ref: 'DeleteProjectKeyV1Response' },
)

export type DeleteProjectKeyV1Response = Static<typeof DeleteProjectKeyV1ResponseSchema>

export const ListProjectMembersV1ResponseMembersItemsSchema = Type.Object(
  {
    member_id: Type.Optional(Type.String({ description: 'The unique identifier of the member' })),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'The API scopes of the member' }),
    ),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
  },
  { ref: 'ListProjectMembersV1ResponseMembersItems' },
)

export type ListProjectMembersV1ResponseMembersItems = Static<
  typeof ListProjectMembersV1ResponseMembersItemsSchema
>

export const ListProjectMembersV1ResponseSchema = Type.Object(
  { members: Type.Optional(Type.Array(ListProjectMembersV1ResponseMembersItemsSchema)) },
  { ref: 'ListProjectMembersV1Response' },
)

export type ListProjectMembersV1Response = Static<typeof ListProjectMembersV1ResponseSchema>

export const DeleteProjectMemberV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'confirmation message' })) },
  { ref: 'DeleteProjectMemberV1Response' },
)

export type DeleteProjectMemberV1Response = Static<typeof DeleteProjectMemberV1ResponseSchema>

export const ListProjectMemberScopesV1ResponseSchema = Type.Object(
  {
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'The API scopes of the member' }),
    ),
  },
  { ref: 'ListProjectMemberScopesV1Response' },
)

export type ListProjectMemberScopesV1Response = Static<
  typeof ListProjectMemberScopesV1ResponseSchema
>

export const UpdateProjectMemberScopesV1RequestSchema = Type.Object(
  { scope: Type.String({ description: 'A scope to update' }) },
  { ref: 'UpdateProjectMemberScopesV1Request' },
)

export type UpdateProjectMemberScopesV1Request = Static<
  typeof UpdateProjectMemberScopesV1RequestSchema
>

export const UpdateProjectMemberScopesV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'confirmation message' })) },
  { ref: 'UpdateProjectMemberScopesV1Response' },
)

export type UpdateProjectMemberScopesV1Response = Static<
  typeof UpdateProjectMemberScopesV1ResponseSchema
>

export const ListProjectInvitesV1ResponseInvitesItemsSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'The email address of the invitee' })),
    scope: Type.Optional(Type.String({ description: 'The scope of the invitee' })),
  },
  { ref: 'ListProjectInvitesV1ResponseInvitesItems' },
)

export type ListProjectInvitesV1ResponseInvitesItems = Static<
  typeof ListProjectInvitesV1ResponseInvitesItemsSchema
>

export const ListProjectInvitesV1ResponseSchema = Type.Object(
  { invites: Type.Optional(Type.Array(ListProjectInvitesV1ResponseInvitesItemsSchema)) },
  { ref: 'ListProjectInvitesV1Response' },
)

export type ListProjectInvitesV1Response = Static<typeof ListProjectInvitesV1ResponseSchema>

export const CreateProjectInviteV1RequestSchema = Type.Object(
  {
    email: Type.String({ description: 'The email address of the invitee' }),
    scope: Type.String({ description: 'The scope of the invitee' }),
  },
  {
    ref: 'CreateProjectInviteV1Request',
    description: 'Request body for creating a project invite',
  },
)

export type CreateProjectInviteV1Request = Static<typeof CreateProjectInviteV1RequestSchema>

export const CreateProjectInviteV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'confirmation message' })) },
  { ref: 'CreateProjectInviteV1Response' },
)

export type CreateProjectInviteV1Response = Static<typeof CreateProjectInviteV1ResponseSchema>

export const DeleteProjectInviteV1ResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'confirmation message' })) },
  { ref: 'DeleteProjectInviteV1Response' },
)

export type DeleteProjectInviteV1Response = Static<typeof DeleteProjectInviteV1ResponseSchema>

export const V1ProjectsProjectIdRequestsGetParametersDeploymentSchema = Type.Union(
  [Type.Literal('hosted'), Type.Literal('beta'), Type.Literal('self-hosted')],
  {
    ref: 'V1ProjectsProjectIdRequestsGetParametersDeployment',
    description: 'Deployment type for the requests',
  },
)

export type V1ProjectsProjectIdRequestsGetParametersDeployment = Static<
  typeof V1ProjectsProjectIdRequestsGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdRequestsGetParametersEndpointSchema = Type.Union(
  [Type.Literal('listen'), Type.Literal('read'), Type.Literal('speak'), Type.Literal('agent')],
  { ref: 'V1ProjectsProjectIdRequestsGetParametersEndpoint' },
)

export type V1ProjectsProjectIdRequestsGetParametersEndpoint = Static<
  typeof V1ProjectsProjectIdRequestsGetParametersEndpointSchema
>

export const V1ProjectsProjectIdRequestsGetParametersMethodSchema = Type.Union(
  [Type.Literal('sync'), Type.Literal('async'), Type.Literal('streaming')],
  {
    ref: 'V1ProjectsProjectIdRequestsGetParametersMethod',
    description: 'Method type for the request',
  },
)

export type V1ProjectsProjectIdRequestsGetParametersMethod = Static<
  typeof V1ProjectsProjectIdRequestsGetParametersMethodSchema
>

export const V1ProjectsProjectIdRequestsGetParametersStatusSchema = Type.Union(
  [Type.Literal('succeeded'), Type.Literal('failed')],
  { ref: 'V1ProjectsProjectIdRequestsGetParametersStatus' },
)

export type V1ProjectsProjectIdRequestsGetParametersStatus = Static<
  typeof V1ProjectsProjectIdRequestsGetParametersStatusSchema
>

export const ProjectRequestResponseResponseSchema = Type.Object(
  {},
  { ref: 'ProjectRequestResponseResponse', description: 'The response of the request' },
)

export type ProjectRequestResponseResponse = Static<typeof ProjectRequestResponseResponseSchema>

export const ProjectRequestResponseSchema = Type.Object(
  {
    request_id: Type.Optional(Type.String({ description: 'The unique identifier of the request' })),
    project_uuid: Type.Optional(
      Type.String({ description: 'The unique identifier of the project' }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the request was created',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'The API path of the request' })),
    api_key_id: Type.Optional(Type.String({ description: 'The unique identifier of the API key' })),
    response: Type.Optional(ProjectRequestResponseResponseSchema),
    code: Type.Optional(Type.Number({ description: 'The response code of the request' })),
    deployment: Type.Optional(Type.String({ description: 'The deployment type' })),
    callback: Type.Optional(Type.String({ description: 'The callback URL for the request' })),
  },
  { ref: 'ProjectRequestResponse', description: 'A single request' },
)

export type ProjectRequestResponse = Static<typeof ProjectRequestResponseSchema>

export const ListProjectRequestsV1ResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Number({ description: 'The page number of the paginated response' })),
    limit: Type.Optional(Type.Number({ description: 'The number of results per page' })),
    requests: Type.Optional(Type.Array(ProjectRequestResponseSchema)),
  },
  { ref: 'ListProjectRequestsV1Response' },
)

export type ListProjectRequestsV1Response = Static<typeof ListProjectRequestsV1ResponseSchema>

export const GetProjectRequestV1ResponseSchema = Type.Object(
  { request: Type.Optional(ProjectRequestResponseSchema) },
  { ref: 'GetProjectRequestV1Response' },
)

export type GetProjectRequestV1Response = Static<typeof GetProjectRequestV1ResponseSchema>

export const V1ProjectsProjectIdUsageGetParametersDeploymentSchema = Type.Union(
  [Type.Literal('hosted'), Type.Literal('beta'), Type.Literal('self-hosted')],
  {
    ref: 'V1ProjectsProjectIdUsageGetParametersDeployment',
    description: 'Deployment type for the requests',
  },
)

export type V1ProjectsProjectIdUsageGetParametersDeployment = Static<
  typeof V1ProjectsProjectIdUsageGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageGetParametersEndpointSchema = Type.Union(
  [Type.Literal('listen'), Type.Literal('read'), Type.Literal('speak'), Type.Literal('agent')],
  { ref: 'V1ProjectsProjectIdUsageGetParametersEndpoint' },
)

export type V1ProjectsProjectIdUsageGetParametersEndpoint = Static<
  typeof V1ProjectsProjectIdUsageGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageGetParametersMethodSchema = Type.Union(
  [Type.Literal('sync'), Type.Literal('async'), Type.Literal('streaming')],
  {
    ref: 'V1ProjectsProjectIdUsageGetParametersMethod',
    description: 'Method type for the request',
  },
)

export type V1ProjectsProjectIdUsageGetParametersMethod = Static<
  typeof V1ProjectsProjectIdUsageGetParametersMethodSchema
>

export const UsageV1ResponseResolutionSchema = Type.Object(
  { units: Type.Optional(Type.String()), amount: Type.Optional(Type.Number()) },
  { ref: 'UsageV1ResponseResolution' },
)

export type UsageV1ResponseResolution = Static<typeof UsageV1ResponseResolutionSchema>

export const UsageV1ResponseSchema = Type.Object(
  {
    start: Type.Optional(Type.String({ format: 'date' })),
    end: Type.Optional(Type.String({ format: 'date' })),
    resolution: Type.Optional(UsageV1ResponseResolutionSchema),
  },
  { ref: 'UsageV1Response' },
)

export type UsageV1Response = Static<typeof UsageV1ResponseSchema>

export const UsageFieldsV1ResponseModelsItemsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the model.' })),
    language: Type.Optional(
      Type.String({ description: 'The language supported by the model (IETF language tag).' }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Version identifier of the model, typically with a date and a revision number.',
      }),
    ),
    model_id: Type.Optional(Type.String({ description: 'Unique identifier for the model.' })),
  },
  { ref: 'UsageFieldsV1ResponseModelsItems' },
)

export type UsageFieldsV1ResponseModelsItems = Static<typeof UsageFieldsV1ResponseModelsItemsSchema>

export const UsageFieldsV1ResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'List of tags associated with the project' }),
    ),
    models: Type.Optional(
      Type.Array(UsageFieldsV1ResponseModelsItemsSchema, {
        description: 'List of models available for the project.',
      }),
    ),
    processing_methods: Type.Optional(
      Type.Array(Type.String(), { description: 'Processing methods supported by the API' }),
    ),
    features: Type.Optional(
      Type.Array(Type.String(), { description: 'API features available to the project' }),
    ),
  },
  { ref: 'UsageFieldsV1Response' },
)

export type UsageFieldsV1Response = Static<typeof UsageFieldsV1ResponseSchema>

export const V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema = Type.Union(
  [
    Type.Literal('accessor'),
    Type.Literal('endpoint'),
    Type.Literal('feature_set'),
    Type.Literal('models'),
    Type.Literal('method'),
    Type.Literal('tags'),
    Type.Literal('deployment'),
  ],
  { ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersGrouping' },
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersGrouping = Static<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema = Type.Union(
  [Type.Literal('hosted'), Type.Literal('beta'), Type.Literal('self-hosted')],
  {
    ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersDeployment',
    description: 'Deployment type for the requests',
  },
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersDeployment = Static<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema = Type.Union(
  [Type.Literal('listen'), Type.Literal('read'), Type.Literal('speak'), Type.Literal('agent')],
  { ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint' },
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint = Static<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema = Type.Union(
  [Type.Literal('sync'), Type.Literal('async'), Type.Literal('streaming')],
  {
    ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersMethod',
    description: 'Method type for the request',
  },
)

export type V1ProjectsProjectIdUsageBreakdownGetParametersMethod = Static<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema
>

export const UsageBreakdownV1ResponseResolutionSchema = Type.Object(
  {
    units: Type.String({ description: 'Time unit for the resolution' }),
    amount: Type.Number({ description: 'Amount of units' }),
  },
  { ref: 'UsageBreakdownV1ResponseResolution' },
)

export type UsageBreakdownV1ResponseResolution = Static<
  typeof UsageBreakdownV1ResponseResolutionSchema
>

export const UsageBreakdownV1ResponseResultsItemsGroupingSchema = Type.Object(
  {
    start: Type.Optional(Type.String({ format: 'date', description: 'Start date for this group' })),
    end: Type.Optional(Type.String({ format: 'date', description: 'End date for this group' })),
    accessor: Type.Optional(
      Type.Union([Type.String({ description: 'Optional accessor identifier' }), Type.Null()]),
    ),
    endpoint: Type.Optional(
      Type.Union([Type.String({ description: 'Optional endpoint identifier' }), Type.Null()]),
    ),
    feature_set: Type.Optional(
      Type.Union([Type.String({ description: 'Optional feature set identifier' }), Type.Null()]),
    ),
    models: Type.Optional(Type.Array(Type.String())),
    method: Type.Optional(
      Type.Union([Type.String({ description: 'Optional method identifier' }), Type.Null()]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Optional list of tags, null unless grouped by tags.',
        }),
        Type.Null(),
      ]),
    ),
    deployment: Type.Optional(
      Type.Union([Type.String({ description: 'Optional deployment identifier' }), Type.Null()]),
    ),
  },
  { ref: 'UsageBreakdownV1ResponseResultsItemsGrouping' },
)

export type UsageBreakdownV1ResponseResultsItemsGrouping = Static<
  typeof UsageBreakdownV1ResponseResultsItemsGroupingSchema
>

export const UsageBreakdownV1ResponseResultsItemsSchema = Type.Object(
  {
    hours: Type.String({ description: 'Audio hours processed' }),
    total_hours: Type.String({ description: 'Total hours including all processing' }),
    agent_hours: Type.String({ description: 'Agent hours used' }),
    tokens_in: Type.Number({ description: 'Number of input tokens' }),
    tokens_out: Type.Number({ description: 'Number of output tokens' }),
    tts_characters: Type.Number({ description: 'Number of text-to-speech characters processed' }),
    requests: Type.Number({ description: 'Number of requests' }),
    grouping: UsageBreakdownV1ResponseResultsItemsGroupingSchema,
  },
  { ref: 'UsageBreakdownV1ResponseResultsItems' },
)

export type UsageBreakdownV1ResponseResultsItems = Static<
  typeof UsageBreakdownV1ResponseResultsItemsSchema
>

export const UsageBreakdownV1ResponseSchema = Type.Object(
  {
    start: Type.String({ format: 'date', description: 'Start date of the usage period' }),
    end: Type.String({ format: 'date', description: 'End date of the usage period' }),
    resolution: UsageBreakdownV1ResponseResolutionSchema,
    results: Type.Array(UsageBreakdownV1ResponseResultsItemsSchema),
  },
  { ref: 'UsageBreakdownV1Response' },
)

export type UsageBreakdownV1Response = Static<typeof UsageBreakdownV1ResponseSchema>

export const ListProjectBalancesV1ResponseBalancesItemsSchema = Type.Object(
  {
    balance_id: Type.Optional(Type.String({ description: 'The unique identifier of the balance' })),
    amount: Type.Optional(Type.Number({ description: 'The amount of the balance', default: 0 })),
    units: Type.Optional(Type.String({ description: 'The units of the balance, such as "USD"' })),
    purchase_order_id: Type.Optional(
      Type.String({ description: 'Description or reference of the purchase' }),
    ),
  },
  { ref: 'ListProjectBalancesV1ResponseBalancesItems' },
)

export type ListProjectBalancesV1ResponseBalancesItems = Static<
  typeof ListProjectBalancesV1ResponseBalancesItemsSchema
>

export const ListProjectBalancesV1ResponseSchema = Type.Object(
  { balances: Type.Optional(Type.Array(ListProjectBalancesV1ResponseBalancesItemsSchema)) },
  { ref: 'ListProjectBalancesV1Response' },
)

export type ListProjectBalancesV1Response = Static<typeof ListProjectBalancesV1ResponseSchema>

export const GetProjectBalanceV1ResponseSchema = Type.Object(
  {
    balance_id: Type.Optional(Type.String({ description: 'The unique identifier of the balance' })),
    amount: Type.Optional(Type.Number({ description: 'The amount of the balance', default: 0 })),
    units: Type.Optional(Type.String({ description: 'The units of the balance, such as "USD"' })),
    purchase_order_id: Type.Optional(
      Type.String({ description: 'Description or reference of the purchase' }),
    ),
  },
  { ref: 'GetProjectBalanceV1Response' },
)

export type GetProjectBalanceV1Response = Static<typeof GetProjectBalanceV1ResponseSchema>

export const V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema = Type.Union(
  [Type.Literal('hosted'), Type.Literal('beta'), Type.Literal('self-hosted')],
  {
    ref: 'V1ProjectsProjectIdBillingBreakdownGetParametersDeployment',
    description: 'Deployment type for the requests',
  },
)

export type V1ProjectsProjectIdBillingBreakdownGetParametersDeployment = Static<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema = Type.Union(
  [
    Type.Literal('accessor'),
    Type.Literal('deployment'),
    Type.Literal('line_item'),
    Type.Literal('tags'),
  ],
  { ref: 'V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems' },
)

export type V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems = Static<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema
>

export const BillingBreakdownV1ResponseResolutionSchema = Type.Object(
  {
    units: Type.String({ description: 'Time unit for the resolution' }),
    amount: Type.Number({ description: 'Amount of units' }),
  },
  { ref: 'BillingBreakdownV1ResponseResolution' },
)

export type BillingBreakdownV1ResponseResolution = Static<
  typeof BillingBreakdownV1ResponseResolutionSchema
>

export const BillingBreakdownV1ResponseResultsItemsGroupingSchema = Type.Object(
  {
    start: Type.Optional(Type.String({ format: 'date', description: 'Start date for this group' })),
    end: Type.Optional(Type.String({ format: 'date', description: 'End date for this group' })),
    accessor: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional accessor identifier, null unless grouped by accessor.',
        }),
        Type.Null(),
      ]),
    ),
    deployment: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional deployment identifier, null unless grouped by deployment.',
        }),
        Type.Null(),
      ]),
    ),
    line_item: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional line item identifier, null unless grouped by line item.',
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Optional list of tags, null unless grouped by tags.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BillingBreakdownV1ResponseResultsItemsGrouping' },
)

export type BillingBreakdownV1ResponseResultsItemsGrouping = Static<
  typeof BillingBreakdownV1ResponseResultsItemsGroupingSchema
>

export const BillingBreakdownV1ResponseResultsItemsSchema = Type.Object(
  {
    dollars: Type.String({ description: 'USD cost of the billing for this grouping' }),
    grouping: BillingBreakdownV1ResponseResultsItemsGroupingSchema,
  },
  { ref: 'BillingBreakdownV1ResponseResultsItems' },
)

export type BillingBreakdownV1ResponseResultsItems = Static<
  typeof BillingBreakdownV1ResponseResultsItemsSchema
>

export const BillingBreakdownV1ResponseSchema = Type.Object(
  {
    start: Type.String({
      format: 'date',
      description: 'Start date of the billing summmary period',
    }),
    end: Type.String({ format: 'date', description: 'End date of the billing summary period' }),
    resolution: BillingBreakdownV1ResponseResolutionSchema,
    results: Type.Array(BillingBreakdownV1ResponseResultsItemsSchema),
  },
  { ref: 'BillingBreakdownV1Response' },
)

export type BillingBreakdownV1Response = Static<typeof BillingBreakdownV1ResponseSchema>

export const ListBillingFieldsV1ResponseDeploymentsItemsSchema = Type.Union(
  [
    Type.Literal('hosted'),
    Type.Literal('beta'),
    Type.Literal('self-hosted'),
    Type.Literal('dedicated'),
  ],
  { ref: 'ListBillingFieldsV1ResponseDeploymentsItems' },
)

export type ListBillingFieldsV1ResponseDeploymentsItems = Static<
  typeof ListBillingFieldsV1ResponseDeploymentsItemsSchema
>

export const ListBillingFieldsV1ResponseSchema = Type.Object(
  {
    accessors: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'List of accessor UUIDs for the time period',
      }),
    ),
    deployments: Type.Optional(
      Type.Array(ListBillingFieldsV1ResponseDeploymentsItemsSchema, {
        description: 'List of deployment types for the time period',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'List of tags for the time period' }),
    ),
    line_items: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Map of line item names to human-readable descriptions for the time period',
      }),
    ),
  },
  { ref: 'ListBillingFieldsV1Response' },
)

export type ListBillingFieldsV1Response = Static<typeof ListBillingFieldsV1ResponseSchema>

export const ListProjectPurchasesV1ResponseOrdersItemsSchema = Type.Object(
  {
    order_id: Type.Optional(Type.String({ format: 'uuid' })),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    amount: Type.Optional(Type.String()),
    units: Type.Optional(Type.String()),
    order_type: Type.Optional(Type.String()),
  },
  { ref: 'ListProjectPurchasesV1ResponseOrdersItems' },
)

export type ListProjectPurchasesV1ResponseOrdersItems = Static<
  typeof ListProjectPurchasesV1ResponseOrdersItemsSchema
>

export const ListProjectPurchasesV1ResponseSchema = Type.Object(
  { orders: Type.Optional(Type.Array(ListProjectPurchasesV1ResponseOrdersItemsSchema)) },
  { ref: 'ListProjectPurchasesV1Response' },
)

export type ListProjectPurchasesV1Response = Static<typeof ListProjectPurchasesV1ResponseSchema>

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  Type.Object(
    {
      member_id: Type.String({ format: 'uuid', description: 'Unique identifier for the member' }),
      email: Type.String({ format: 'email', description: 'Email address of the member' }),
    },
    { ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember' },
  )

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember = Static<
  typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema
>

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  Type.Object(
    {
      distribution_credentials_id: Type.String({
        format: 'uuid',
        description: 'Unique identifier for the distribution credentials',
      }),
      provider: Type.String({ description: 'The provider of the distribution service' }),
      comment: Type.Optional(
        Type.String({ description: 'Optional comment about the credentials' }),
      ),
      scopes: Type.Array(Type.String(), {
        description: 'List of permission scopes for the credentials',
      }),
      created: Type.String({
        format: 'date-time',
        description: 'Timestamp when the credentials were created',
      }),
    },
    {
      ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials',
    },
  )

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials =
  Static<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema =
  Type.Object(
    {
      member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
      distribution_credentials:
        ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
    },
    { ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems' },
  )

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems = Static<
  typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema
>

export const ListProjectDistributionCredentialsV1ResponseSchema = Type.Object(
  {
    distribution_credentials: Type.Optional(
      Type.Array(ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema, {
        description: 'Array of distribution credentials with associated member information',
      }),
    ),
  },
  { ref: 'ListProjectDistributionCredentialsV1Response' },
)

export type ListProjectDistributionCredentialsV1Response = Static<
  typeof ListProjectDistributionCredentialsV1ResponseSchema
>

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  Type.Union(
    [
      Type.Literal('self-hosted:products'),
      Type.Literal('self-hosted:product:api'),
      Type.Literal('self-hosted:product:engine'),
      Type.Literal('self-hosted:product:license-proxy'),
      Type.Literal('self-hosted:product:dgtools'),
      Type.Literal('self-hosted:product:billing'),
      Type.Literal('self-hosted:product:hotpepper'),
      Type.Literal('self-hosted:product:metrics-server'),
    ],
    { ref: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems' },
  )

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems =
  Static<
    typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema
  >

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema =
  Type.Optional(
    Type.Literal('quay', {
      ref: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider',
      default: 'quay',
    }),
  )

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider = Static<
  typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema
>

export const CreateProjectDistributionCredentialsV1RequestSchema = Type.Object(
  {
    comment: Type.Optional(Type.String({ description: 'Optional comment about the credentials' })),
  },
  {
    ref: 'CreateProjectDistributionCredentialsV1Request',
    description: 'Request body for creating distribution credentials',
  },
)

export type CreateProjectDistributionCredentialsV1Request = Static<
  typeof CreateProjectDistributionCredentialsV1RequestSchema
>

export const CreateProjectDistributionCredentialsV1ResponseMemberSchema = Type.Object(
  {
    member_id: Type.String({ format: 'uuid', description: 'Unique identifier for the member' }),
    email: Type.String({ format: 'email', description: 'Email address of the member' }),
  },
  { ref: 'CreateProjectDistributionCredentialsV1ResponseMember' },
)

export type CreateProjectDistributionCredentialsV1ResponseMember = Static<
  typeof CreateProjectDistributionCredentialsV1ResponseMemberSchema
>

export const CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema =
  Type.Object(
    {
      distribution_credentials_id: Type.String({
        format: 'uuid',
        description: 'Unique identifier for the distribution credentials',
      }),
      provider: Type.String({ description: 'The provider of the distribution service' }),
      comment: Type.Optional(
        Type.String({ description: 'Optional comment about the credentials' }),
      ),
      scopes: Type.Array(Type.String(), {
        description: 'List of permission scopes for the credentials',
      }),
      created: Type.String({
        format: 'date-time',
        description: 'Timestamp when the credentials were created',
      }),
    },
    { ref: 'CreateProjectDistributionCredentialsV1ResponseDistributionCredentials' },
  )

export type CreateProjectDistributionCredentialsV1ResponseDistributionCredentials = Static<
  typeof CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const CreateProjectDistributionCredentialsV1ResponseSchema = Type.Object(
  {
    member: CreateProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  },
  { ref: 'CreateProjectDistributionCredentialsV1Response' },
)

export type CreateProjectDistributionCredentialsV1Response = Static<
  typeof CreateProjectDistributionCredentialsV1ResponseSchema
>

export const GetProjectDistributionCredentialsV1ResponseMemberSchema = Type.Object(
  {
    member_id: Type.String({ format: 'uuid', description: 'Unique identifier for the member' }),
    email: Type.String({ format: 'email', description: 'Email address of the member' }),
  },
  { ref: 'GetProjectDistributionCredentialsV1ResponseMember' },
)

export type GetProjectDistributionCredentialsV1ResponseMember = Static<
  typeof GetProjectDistributionCredentialsV1ResponseMemberSchema
>

export const GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = Type.Object(
  {
    distribution_credentials_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the distribution credentials',
    }),
    provider: Type.String({ description: 'The provider of the distribution service' }),
    comment: Type.Optional(Type.String({ description: 'Optional comment about the credentials' })),
    scopes: Type.Array(Type.String(), {
      description: 'List of permission scopes for the credentials',
    }),
    created: Type.String({
      format: 'date-time',
      description: 'Timestamp when the credentials were created',
    }),
  },
  { ref: 'GetProjectDistributionCredentialsV1ResponseDistributionCredentials' },
)

export type GetProjectDistributionCredentialsV1ResponseDistributionCredentials = Static<
  typeof GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const GetProjectDistributionCredentialsV1ResponseSchema = Type.Object(
  {
    member: GetProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  },
  { ref: 'GetProjectDistributionCredentialsV1Response' },
)

export type GetProjectDistributionCredentialsV1Response = Static<
  typeof GetProjectDistributionCredentialsV1ResponseSchema
>

export const GrantV1RequestSchema = Type.Object(
  {
    ttl_seconds: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 3600,
        description: 'Time to live in seconds for the token. Defaults to 30 seconds.',
      }),
    ),
  },
  { ref: 'GrantV1Request' },
)

export type GrantV1Request = Static<typeof GrantV1RequestSchema>

export const GrantV1ResponseSchema = Type.Object(
  {
    access_token: Type.String({ description: 'JSON Web Token (JWT)' }),
    expires_in: Type.Optional(
      Type.Number({ description: 'Time in seconds until the JWT expires' }),
    ),
  },
  { ref: 'GrantV1Response' },
)

export type GrantV1Response = Static<typeof GrantV1ResponseSchema>

export const V2SpeakPostParametersCallbackMethodSchema = Type.Optional(
  Type.Union([Type.Literal('POST'), Type.Literal('PUT')], {
    ref: 'V2SpeakPostParametersCallbackMethod',
    default: 'POST',
  }),
)

export type V2SpeakPostParametersCallbackMethod = Static<
  typeof V2SpeakPostParametersCallbackMethodSchema
>

export const V2SpeakPostParametersTagSchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'V2SpeakPostParametersTag' },
)

export type V2SpeakPostParametersTag = Static<typeof V2SpeakPostParametersTagSchema>

export const V2SpeakPostParametersBitRate0Schema = Type.Union(
  [
    Type.Literal('8000'),
    Type.Literal('16000'),
    Type.Literal('24000'),
    Type.Literal('32000'),
    Type.Literal('40000'),
    Type.Literal('48000'),
  ],
  {
    ref: 'V2SpeakPostParametersBitRate0',
    description:
      'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
  },
)

export type V2SpeakPostParametersBitRate0 = Static<typeof V2SpeakPostParametersBitRate0Schema>

export const V2SpeakPostParametersBitRateSchema = Type.Union(
  [
    V2SpeakPostParametersBitRate0Schema,
    Type.Integer({ minimum: 4000, maximum: 650000 }),
    Type.Integer({ minimum: 4000, maximum: 192000 }),
  ],
  { ref: 'V2SpeakPostParametersBitRate' },
)

export type V2SpeakPostParametersBitRate = Static<typeof V2SpeakPostParametersBitRateSchema>

export const V2SpeakPostParametersContainer0Schema = Type.Literal('none', {
  ref: 'V2SpeakPostParametersContainer0',
  description: 'No container.',
})

export type V2SpeakPostParametersContainer0 = Static<typeof V2SpeakPostParametersContainer0Schema>

export const V2SpeakPostParametersContainer1Schema = Type.Literal('wav', {
  ref: 'V2SpeakPostParametersContainer1',
  description: 'Encoding - linear16. Supported container - wav (default), or no container.',
})

export type V2SpeakPostParametersContainer1 = Static<typeof V2SpeakPostParametersContainer1Schema>

export const V2SpeakPostParametersContainer2Schema = Type.Literal('wav', {
  ref: 'V2SpeakPostParametersContainer2',
  description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
})

export type V2SpeakPostParametersContainer2 = Static<typeof V2SpeakPostParametersContainer2Schema>

export const V2SpeakPostParametersContainer3Schema = Type.Literal('wav', {
  ref: 'V2SpeakPostParametersContainer3',
  description: 'Encoding - alaw. Supported container - wav (default), or no container.',
})

export type V2SpeakPostParametersContainer3 = Static<typeof V2SpeakPostParametersContainer3Schema>

export const V2SpeakPostParametersContainer4Schema = Type.Literal('ogg', {
  ref: 'V2SpeakPostParametersContainer4',
  description: 'Encoding - opus. Supported container - ogg (default).',
})

export type V2SpeakPostParametersContainer4 = Static<typeof V2SpeakPostParametersContainer4Schema>

export const V2SpeakPostParametersContainerSchema = Type.Union(
  [
    V2SpeakPostParametersContainer0Schema,
    V2SpeakPostParametersContainer1Schema,
    V2SpeakPostParametersContainer2Schema,
    V2SpeakPostParametersContainer3Schema,
    V2SpeakPostParametersContainer4Schema,
  ],
  { ref: 'V2SpeakPostParametersContainer' },
)

export type V2SpeakPostParametersContainer = Static<typeof V2SpeakPostParametersContainerSchema>

export const V2SpeakPostParametersEncoding0Schema = Type.Literal('linear16', {
  ref: 'V2SpeakPostParametersEncoding0',
  description:
    'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
})

export type V2SpeakPostParametersEncoding0 = Static<typeof V2SpeakPostParametersEncoding0Schema>

export const V2SpeakPostParametersEncoding1Schema = Type.Literal('flac', {
  ref: 'V2SpeakPostParametersEncoding1',
  description: 'Encoding - flac. Lossless audio format for high-quality compression.',
})

export type V2SpeakPostParametersEncoding1 = Static<typeof V2SpeakPostParametersEncoding1Schema>

export const V2SpeakPostParametersEncoding2Schema = Type.Literal('mulaw', {
  ref: 'V2SpeakPostParametersEncoding2',
  description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
})

export type V2SpeakPostParametersEncoding2 = Static<typeof V2SpeakPostParametersEncoding2Schema>

export const V2SpeakPostParametersEncoding3Schema = Type.Literal('alaw', {
  ref: 'V2SpeakPostParametersEncoding3',
  description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
})

export type V2SpeakPostParametersEncoding3 = Static<typeof V2SpeakPostParametersEncoding3Schema>

export const V2SpeakPostParametersEncoding4Schema = Type.Literal('mp3', {
  ref: 'V2SpeakPostParametersEncoding4',
  description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
})

export type V2SpeakPostParametersEncoding4 = Static<typeof V2SpeakPostParametersEncoding4Schema>

export const V2SpeakPostParametersEncoding5Schema = Type.Literal('opus', {
  ref: 'V2SpeakPostParametersEncoding5',
  description:
    'Encoding - opus. High-compression audio format optimized for real-time communications.',
})

export type V2SpeakPostParametersEncoding5 = Static<typeof V2SpeakPostParametersEncoding5Schema>

export const V2SpeakPostParametersEncoding6Schema = Type.Literal('aac', {
  ref: 'V2SpeakPostParametersEncoding6',
  description:
    'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
})

export type V2SpeakPostParametersEncoding6 = Static<typeof V2SpeakPostParametersEncoding6Schema>

export const V2SpeakPostParametersEncodingSchema = Type.Union(
  [
    V2SpeakPostParametersEncoding0Schema,
    V2SpeakPostParametersEncoding1Schema,
    V2SpeakPostParametersEncoding2Schema,
    V2SpeakPostParametersEncoding3Schema,
    V2SpeakPostParametersEncoding4Schema,
    V2SpeakPostParametersEncoding5Schema,
    V2SpeakPostParametersEncoding6Schema,
  ],
  { ref: 'V2SpeakPostParametersEncoding' },
)

export type V2SpeakPostParametersEncoding = Static<typeof V2SpeakPostParametersEncodingSchema>

export const V2SpeakPostParametersExpressivitySchema = Type.Union(
  [Type.Literal('-2'), Type.Literal('-1'), Type.Literal('0'), Type.Literal('1'), Type.Literal('2')],
  { ref: 'V2SpeakPostParametersExpressivity' },
)

export type V2SpeakPostParametersExpressivity = Static<
  typeof V2SpeakPostParametersExpressivitySchema
>

export const V2SpeakPostParametersSampleRate0Schema = Type.Union(
  [
    Type.Literal('8000'),
    Type.Literal('16000'),
    Type.Literal('24000'),
    Type.Literal('32000'),
    Type.Literal('44100'),
    Type.Literal('48000'),
  ],
  {
    ref: 'V2SpeakPostParametersSampleRate0',
    description:
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
  },
)

export type V2SpeakPostParametersSampleRate0 = Static<typeof V2SpeakPostParametersSampleRate0Schema>

export const V2SpeakPostParametersSampleRate1Schema = Type.Union(
  [Type.Literal('8000'), Type.Literal('16000')],
  {
    ref: 'V2SpeakPostParametersSampleRate1',
    description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
  },
)

export type V2SpeakPostParametersSampleRate1 = Static<typeof V2SpeakPostParametersSampleRate1Schema>

export const V2SpeakPostParametersSampleRate2Schema = Type.Union(
  [Type.Literal('8000'), Type.Literal('16000')],
  {
    ref: 'V2SpeakPostParametersSampleRate2',
    description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
  },
)

export type V2SpeakPostParametersSampleRate2 = Static<typeof V2SpeakPostParametersSampleRate2Schema>

export const V2SpeakPostParametersSampleRate3Schema = Type.Union(
  [
    Type.Literal('8000'),
    Type.Literal('16000'),
    Type.Literal('22050'),
    Type.Literal('32000'),
    Type.Literal('48000'),
  ],
  {
    ref: 'V2SpeakPostParametersSampleRate3',
    description: 'Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.',
  },
)

export type V2SpeakPostParametersSampleRate3 = Static<typeof V2SpeakPostParametersSampleRate3Schema>

export const V2SpeakPostParametersSampleRateSchema = Type.Union(
  [
    V2SpeakPostParametersSampleRate0Schema,
    V2SpeakPostParametersSampleRate1Schema,
    V2SpeakPostParametersSampleRate2Schema,
    V2SpeakPostParametersSampleRate3Schema,
  ],
  { ref: 'V2SpeakPostParametersSampleRate' },
)

export type V2SpeakPostParametersSampleRate = Static<typeof V2SpeakPostParametersSampleRateSchema>

export const V2SpeakPostParametersPrioritySchema = Type.Literal('low', {
  ref: 'V2SpeakPostParametersPriority',
})

export type V2SpeakPostParametersPriority = Static<typeof V2SpeakPostParametersPrioritySchema>

export const SpeakV2RequestSchema = Type.Object(
  {
    text: Type.String({
      description:
        'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
    }),
  },
  {
    ref: 'SpeakV2Request',
    description:
      'Request body for Flux TTS batch (REST) text-to-speech conversion. The full block of text is synthesized in a single request and returned as one audio response.',
  },
)

export type SpeakV2Request = Static<typeof SpeakV2RequestSchema>

export const SpeakV2AcceptedResponseSchema = Type.Object(
  {
    request_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for tracking the asynchronous request',
    }),
  },
  {
    ref: 'SpeakV2AcceptedResponse',
    description:
      'Accepted response returned when a callback URL is supplied; the audio is delivered asynchronously to that URL.',
  },
)

export type SpeakV2AcceptedResponse = Static<typeof SpeakV2AcceptedResponseSchema>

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
