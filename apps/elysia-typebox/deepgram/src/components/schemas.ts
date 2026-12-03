import { t } from 'elysia'

export const AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema = t.UnionEnum(
  [
    'gpt-5',
    'gpt-5-mini',
    'gpt-5-nano',
    'gpt-4.1',
    'gpt-4.1-mini',
    'gpt-4.1-nano',
    'gpt-4o',
    'gpt-4o-mini',
  ],
  {
    title: 'AgentThinkModelsV1ResponseModelsItemsOneOf0Id',
    description: 'The unique identifier of the OpenAI model',
    default: undefined,
  },
)

export const AgentThinkModelsV1ResponseModelsItems0Schema = t.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema,
    name: t.String({ description: 'The display name of the model' }),
    provider: t.Unknown(),
  },
  { title: 'AgentThinkModelsV1ResponseModelsItems0', description: 'OpenAI models' },
)

export const AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema = t.UnionEnum(
  ['claude-3-5-haiku-latest', 'claude-sonnet-4-20250514'],
  {
    title: 'AgentThinkModelsV1ResponseModelsItemsOneOf1Id',
    description: 'The unique identifier of the Anthropic model',
    default: undefined,
  },
)

export const AgentThinkModelsV1ResponseModelsItems1Schema = t.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema,
    name: t.String({ description: 'The display name of the model' }),
    provider: t.Unknown(),
  },
  { title: 'AgentThinkModelsV1ResponseModelsItems1', description: 'Anthropic models' },
)

export const AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema = t.UnionEnum(
  ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-lite'],
  {
    title: 'AgentThinkModelsV1ResponseModelsItemsOneOf2Id',
    description: 'The unique identifier of the Google model',
    default: undefined,
  },
)

export const AgentThinkModelsV1ResponseModelsItems2Schema = t.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema,
    name: t.String({ description: 'The display name of the model' }),
    provider: t.Unknown(),
  },
  { title: 'AgentThinkModelsV1ResponseModelsItems2', description: 'Google models' },
)

export const AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema = t.Literal('openai/gpt-oss-20b', {
  title: 'AgentThinkModelsV1ResponseModelsItemsOneOf3Id',
  description: 'The unique identifier of the Groq model',
})

export const AgentThinkModelsV1ResponseModelsItems3Schema = t.Object(
  {
    id: AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema,
    name: t.String({ description: 'The display name of the model' }),
    provider: t.Unknown(),
  },
  { title: 'AgentThinkModelsV1ResponseModelsItems3', description: 'Groq models' },
)

export const AgentThinkModelsV1ResponseModelsItems4Schema = t.Object(
  {
    id: t.String({
      description:
        'The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs)',
    }),
    name: t.String({ description: 'The display name of the model' }),
    provider: t.Unknown(),
  },
  {
    title: 'AgentThinkModelsV1ResponseModelsItems4',
    description: 'AWS Bedrock models (custom models accepted)',
  },
)

export const AgentThinkModelsV1ResponseModelsItemsSchema = t.Union(
  [
    AgentThinkModelsV1ResponseModelsItems0Schema,
    AgentThinkModelsV1ResponseModelsItems1Schema,
    AgentThinkModelsV1ResponseModelsItems2Schema,
    AgentThinkModelsV1ResponseModelsItems3Schema,
    AgentThinkModelsV1ResponseModelsItems4Schema,
  ],
  { title: 'AgentThinkModelsV1ResponseModelsItems' },
)

export const AgentThinkModelsV1ResponseSchema = t.Object(
  { models: t.Array(AgentThinkModelsV1ResponseModelsItemsSchema) },
  { title: 'AgentThinkModelsV1Response' },
)

export const ErrorResponseTextErrorSchema = t.String({ title: 'ErrorResponseTextError' })

export const ErrorResponseLegacyErrorSchema = t.Object(
  {
    err_code: t.Optional(t.String({ description: 'The error code' })),
    err_msg: t.Optional(t.String({ description: 'The error message' })),
    request_id: t.Optional(t.String({ description: 'The request ID' })),
  },
  { title: 'ErrorResponseLegacyError' },
)

export const ErrorResponseModernErrorSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'The category of the error' })),
    message: t.Optional(t.String({ description: 'A message about the error' })),
    details: t.Optional(t.String({ description: 'A description of the error' })),
    request_id: t.Optional(t.String({ description: 'The unique identifier of the request' })),
  },
  { title: 'ErrorResponseModernError' },
)

export const ErrorResponseSchema = t.Union(
  [ErrorResponseTextErrorSchema, ErrorResponseLegacyErrorSchema, ErrorResponseModernErrorSchema],
  { title: 'ErrorResponse' },
)

export const CreateAgentConfigurationV1RequestSchema = t.Object(
  {
    config: t.String({
      description: 'A valid JSON string representing the agent block of a Settings message',
    }),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
      }),
    ),
    api_version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'API version. Defaults to 1',
        default: 1,
      }),
    ),
  },
  {
    title: 'CreateAgentConfigurationV1Request',
    description: 'Request body for creating an agent configuration',
  },
)

export const CreateAgentConfigurationV1ResponseConfigSchema = t.Object(
  {},
  {
    title: 'CreateAgentConfigurationV1ResponseConfig',
    description: 'The parsed agent configuration object',
  },
)

export const CreateAgentConfigurationV1ResponseSchema = t.Object(
  {
    agent_id: t.String({
      description: 'The unique identifier of the newly created agent configuration',
    }),
    config: CreateAgentConfigurationV1ResponseConfigSchema,
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Metadata associated with the agent configuration',
      }),
    ),
  },
  { title: 'CreateAgentConfigurationV1Response' },
)

export const AgentConfigurationV1ConfigSchema = t.Object(
  {},
  { title: 'AgentConfigurationV1Config', description: 'The agent configuration object' },
)

export const AgentConfigurationV1Schema = t.Object(
  {
    agent_id: t.String({ description: 'The unique identifier of the agent configuration' }),
    config: AgentConfigurationV1ConfigSchema,
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
      }),
    ),
    created_at: t.Optional(t.Date({ description: 'Timestamp when the configuration was created' })),
    updated_at: t.Optional(
      t.Date({ description: 'Timestamp when the configuration was last updated' }),
    ),
  },
  { title: 'AgentConfigurationV1', description: 'A reusable agent configuration' },
)

export const ListAgentConfigurationsV1ResponseSchema = t.Object(
  {
    agents: t.Optional(
      t.Array(AgentConfigurationV1Schema, {
        description: 'A list of agent configurations for the project',
      }),
    ),
  },
  { title: 'ListAgentConfigurationsV1Response' },
)

export const UpdateAgentMetadataV1RequestSchema = t.Object(
  {
    metadata: t.Record(t.String(), t.String(), {
      description: 'A map of string key-value pairs to associate with this agent configuration',
    }),
  },
  {
    title: 'UpdateAgentMetadataV1Request',
    description: 'Request body for updating agent configuration metadata',
  },
)

export const DeleteAgentConfigurationV1ResponseSchema = t.Object(
  {},
  {
    title: 'DeleteAgentConfigurationV1Response',
    description: 'Confirmation that the agent configuration was deleted',
  },
)

export const CreateAgentVariableV1RequestSchema = t.Object(
  {
    key: t.String({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
    value: t.Unknown(),
    api_version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'API version. Defaults to 1',
        default: 1,
      }),
    ),
  },
  {
    title: 'CreateAgentVariableV1Request',
    description: 'Request body for creating an agent variable',
  },
)

export const AgentVariableV1Schema = t.Object(
  {
    variable_id: t.String({ description: 'The unique identifier of the variable' }),
    key: t.String({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
    value: t.Unknown(),
    created_at: t.Optional(t.Date({ description: 'Timestamp when the variable was created' })),
    updated_at: t.Optional(t.Date({ description: 'Timestamp when the variable was last updated' })),
  },
  { title: 'AgentVariableV1', description: 'A template variable for agent configurations' },
)

export const ListAgentVariablesV1ResponseSchema = t.Object(
  {
    variables: t.Optional(
      t.Array(AgentVariableV1Schema, { description: 'A list of agent variables for the project' }),
    ),
  },
  { title: 'ListAgentVariablesV1Response' },
)

export const UpdateAgentVariableV1RequestSchema = t.Object(
  { value: t.Unknown() },
  {
    title: 'UpdateAgentVariableV1Request',
    description: 'Request body for updating an agent variable',
  },
)

export const DeleteAgentVariableV1ResponseSchema = t.Object(
  {},
  {
    title: 'DeleteAgentVariableV1Response',
    description: 'Confirmation that the agent variable was deleted',
  },
)

export const V1ListenPostParametersCallbackMethodSchema = t.UnionEnum(['POST', 'PUT'], {
  title: 'V1ListenPostParametersCallbackMethod',
  default: 'POST',
})

export const V1ListenPostParametersExtraSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersExtra',
})

export const V1ListenPostParametersSummarize0Schema = t.Literal('v2', {
  title: 'V1ListenPostParametersSummarize0',
})

export const V1ListenPostParametersSummarizeSchema = t.Union(
  [V1ListenPostParametersSummarize0Schema, t.Boolean({ default: false })],
  { title: 'V1ListenPostParametersSummarize' },
)

export const V1ListenPostParametersTagSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersTag',
})

export const V1ListenPostParametersCustomTopicSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersCustomTopic',
})

export const V1ListenPostParametersCustomTopicModeSchema = t.UnionEnum(['extended', 'strict'], {
  title: 'V1ListenPostParametersCustomTopicMode',
  default: 'extended',
})

export const V1ListenPostParametersCustomIntentSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersCustomIntent',
})

export const V1ListenPostParametersCustomIntentModeSchema = t.UnionEnum(['extended', 'strict'], {
  title: 'V1ListenPostParametersCustomIntentMode',
  default: 'extended',
})

export const V1ListenPostParametersDetectLanguageSchema = t.Union(
  [t.Boolean({ default: false }), t.Array(t.String())],
  { title: 'V1ListenPostParametersDetectLanguage' },
)

export const V1ListenPostParametersDiarizeModelSchema = t.UnionEnum(['latest', 'v1', 'v2'], {
  title: 'V1ListenPostParametersDiarizeModel',
  default: undefined,
})

export const V1ListenPostParametersEncodingSchema = t.UnionEnum(
  ['linear16', 'flac', 'mulaw', 'amr-nb', 'amr-wb', 'opus', 'speex', 'g729'],
  { title: 'V1ListenPostParametersEncoding', default: undefined },
)

export const V1ListenPostParametersKeywordsSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersKeywords',
})

export const V1ListenPostParametersLanguageHintSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersLanguageHint',
})

export const V1ListenPostParametersModel0Schema = t.UnionEnum(
  [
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
  ],
  {
    title: 'V1ListenPostParametersModel0',
    description: 'Our public models available to all accounts',
    default: undefined,
  },
)

export const V1ListenPostParametersModelSchema = t.Union(
  [V1ListenPostParametersModel0Schema, t.String()],
  { title: 'V1ListenPostParametersModel' },
)

export const V1ListenPostParametersRedactSchemaOneOf1ItemsSchema = t.UnionEnum(
  ['pci', 'pii', 'numbers'],
  { title: 'V1ListenPostParametersRedactSchemaOneOf1Items', default: undefined },
)

export const V1ListenPostParametersRedact1Schema = t.Array(
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
  { title: 'V1ListenPostParametersRedact1' },
)

export const V1ListenPostParametersRedactSchema = t.Union(
  [t.String(), V1ListenPostParametersRedact1Schema],
  { title: 'V1ListenPostParametersRedact' },
)

export const V1ListenPostParametersReplaceSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersReplace',
})

export const V1ListenPostParametersSearchSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ListenPostParametersSearch',
})

export const V1ListenPostParametersVersion0Schema = t.Literal('latest', {
  title: 'V1ListenPostParametersVersion0',
  description: 'Use the latest version of a model',
})

export const V1ListenPostParametersVersionSchema = t.Union(
  [V1ListenPostParametersVersion0Schema, t.String()],
  { title: 'V1ListenPostParametersVersion' },
)

export const ListenV1RequestUrlSchema = t.Object(
  { url: t.String({ format: 'uri' }) },
  { title: 'ListenV1RequestUrl', description: 'Audio file URL to transcribe' },
)

export const ListenV1ResponseMetadataModelInfoSchema = t.Object(
  {},
  { title: 'ListenV1ResponseMetadataModelInfo' },
)

export const ListenV1ResponseMetadataDiarizeInfoSchema = t.Object(
  {
    model_uuid: t.String({ description: 'The diarizer model UUID' }),
    arch: t.String({ description: 'The diarizer arch, such as `v1` or `v2`' }),
  },
  {
    title: 'ListenV1ResponseMetadataDiarizeInfo',
    description: 'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
  },
)

export const ListenV1ResponseMetadataSummaryInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String()),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ListenV1ResponseMetadataSummaryInfo' },
)

export const ListenV1ResponseMetadataSentimentInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String()),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ListenV1ResponseMetadataSentimentInfo' },
)

export const ListenV1ResponseMetadataTopicsInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String()),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ListenV1ResponseMetadataTopicsInfo' },
)

export const ListenV1ResponseMetadataIntentsInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String()),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ListenV1ResponseMetadataIntentsInfo' },
)

export const ListenV1ResponseMetadataSchema = t.Object(
  {
    transaction_key: t.Optional(t.String({ default: 'deprecated', deprecated: true })),
    request_id: t.String({ format: 'uuid' }),
    sha256: t.String(),
    created: t.Date(),
    duration: t.Number({ format: 'double' }),
    channels: t.Integer({ maximum: 9007199254740991 }),
    models: t.Array(t.String()),
    model_info: ListenV1ResponseMetadataModelInfoSchema,
    diarize_info: t.Optional(ListenV1ResponseMetadataDiarizeInfoSchema),
    summary_info: t.Optional(ListenV1ResponseMetadataSummaryInfoSchema),
    sentiment_info: t.Optional(ListenV1ResponseMetadataSentimentInfoSchema),
    topics_info: t.Optional(ListenV1ResponseMetadataTopicsInfoSchema),
    intents_info: t.Optional(ListenV1ResponseMetadataIntentsInfoSchema),
    tags: t.Optional(t.Array(t.String())),
  },
  { title: 'ListenV1ResponseMetadata' },
)

export const ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema = t.Object(
  {
    confidence: t.Optional(t.String({ title: 'float' })),
    start: t.Optional(t.String({ title: 'float' })),
    end: t.Optional(t.String({ title: 'float' })),
    snippet: t.Optional(t.String()),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems' },
)

export const ListenV1ResponseResultsChannelsItemsSearchItemsSchema = t.Object(
  {
    query: t.Optional(t.String()),
    hits: t.Optional(t.Array(ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema)),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsSearchItems' },
)

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema = t.Object(
  {
    word: t.Optional(t.String()),
    start: t.Optional(t.String({ title: 'float' })),
    end: t.Optional(t.String({ title: 'float' })),
    confidence: t.Optional(t.String({ title: 'float' })),
    language: t.Optional(
      t.String({
        description:
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
      }),
    ),
    speaker: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The speaker of the word, present when diarization is enabled',
      }),
    ),
    speaker_confidence: t.Optional(
      t.String({
        title: 'float',
        description:
          'Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming',
      }),
    ),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems' },
)

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  t.Object(
    {
      text: t.Optional(t.String()),
      start: t.Optional(t.String({ title: 'float' })),
      end: t.Optional(t.String({ title: 'float' })),
    },
    {
      title:
        'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems',
    },
  )

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  t.Object(
    {
      sentences: t.Optional(
        t.Array(
          ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
        ),
      ),
      speaker: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      num_words: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      start: t.Optional(t.String({ title: 'float' })),
      end: t.Optional(t.String({ title: 'float' })),
    },
    { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems' },
  )

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema = t.Object(
  {
    transcript: t.Optional(t.String()),
    paragraphs: t.Optional(
      t.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema),
    ),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs' },
)

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema = t.Object(
  {
    label: t.Optional(t.String()),
    value: t.Optional(t.String()),
    raw_value: t.Optional(t.String()),
    confidence: t.Optional(t.String({ title: 'float' })),
    start_word: t.Optional(t.String({ title: 'float' })),
    end_word: t.Optional(t.String({ title: 'float' })),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems' },
)

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema = t.Object(
  {
    summary: t.Optional(t.String()),
    start_word: t.Optional(t.String({ title: 'float' })),
    end_word: t.Optional(t.String({ title: 'float' })),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems' },
)

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema = t.Object(
  {
    text: t.Optional(t.String()),
    start_word: t.Optional(t.String({ title: 'float' })),
    end_word: t.Optional(t.String({ title: 'float' })),
    topics: t.Optional(t.Array(t.String())),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems' },
)

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema = t.Object(
  {
    transcript: t.Optional(t.String()),
    confidence: t.Optional(t.String({ title: 'float' })),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages.',
      }),
    ),
    languages_hinted: t.Optional(
      t.Array(t.String(), {
        description:
          'The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response (`model=nova-3&language=multi`); an empty array when no `language_hint` was sent.',
      }),
    ),
    words: t.Optional(
      t.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema),
    ),
    paragraphs: t.Optional(ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema),
    entities: t.Optional(
      t.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema),
    ),
    summaries: t.Optional(
      t.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema),
    ),
    topics: t.Optional(
      t.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema),
    ),
  },
  { title: 'ListenV1ResponseResultsChannelsItemsAlternativesItems' },
)

export const ListenV1ResponseResultsChannelsItemsSchema = t.Object(
  {
    search: t.Optional(t.Array(ListenV1ResponseResultsChannelsItemsSearchItemsSchema)),
    alternatives: t.Optional(t.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema)),
    detected_language: t.Optional(t.String()),
  },
  { title: 'ListenV1ResponseResultsChannelsItems' },
)

export const ListenV1ResponseResultsChannelsSchema = t.Array(
  ListenV1ResponseResultsChannelsItemsSchema,
  { title: 'ListenV1ResponseResultsChannels' },
)

export const ListenV1ResponseResultsUtterancesItemsWordsItemsSchema = t.Object(
  {
    word: t.Optional(t.String()),
    start: t.Optional(t.String({ title: 'float' })),
    end: t.Optional(t.String({ title: 'float' })),
    confidence: t.Optional(t.String({ title: 'float' })),
    language: t.Optional(
      t.String({
        description:
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
      }),
    ),
    speaker: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    speaker_confidence: t.Optional(t.String({ title: 'float' })),
    punctuated_word: t.Optional(t.String()),
  },
  { title: 'ListenV1ResponseResultsUtterancesItemsWordsItems' },
)

export const ListenV1ResponseResultsUtterancesItemsSchema = t.Object(
  {
    start: t.Optional(t.String({ title: 'float' })),
    end: t.Optional(t.String({ title: 'float' })),
    confidence: t.Optional(t.String({ title: 'float' })),
    channel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    transcript: t.Optional(t.String()),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`.',
      }),
    ),
    words: t.Optional(t.Array(ListenV1ResponseResultsUtterancesItemsWordsItemsSchema)),
    speaker: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ format: 'uuid' })),
  },
  { title: 'ListenV1ResponseResultsUtterancesItems' },
)

export const ListenV1ResponseResultsUtterancesSchema = t.Array(
  ListenV1ResponseResultsUtterancesItemsSchema,
  { title: 'ListenV1ResponseResultsUtterances' },
)

export const ListenV1ResponseResultsSummarySchema = t.Object(
  { result: t.Optional(t.String()), short: t.Optional(t.String()) },
  { title: 'ListenV1ResponseResultsSummary' },
)

export const SharedTopicsSegmentsItemsTopicsItemsSchema = t.Object(
  { topic: t.Optional(t.String()), confidence_score: t.Optional(t.String({ title: 'float' })) },
  { title: 'SharedTopicsSegmentsItemsTopicsItems' },
)

export const SharedTopicsSegmentsItemsSchema = t.Object(
  {
    text: t.Optional(t.String()),
    start_word: t.Optional(t.Number({ format: 'double' })),
    end_word: t.Optional(t.Number({ format: 'double' })),
    topics: t.Optional(t.Array(SharedTopicsSegmentsItemsTopicsItemsSchema)),
  },
  { title: 'SharedTopicsSegmentsItems' },
)

export const SharedTopicsSchema = t.Object(
  { segments: t.Optional(t.Array(SharedTopicsSegmentsItemsSchema)) },
  { title: 'SharedTopics', description: 'Output whenever `topics=true` is used' },
)

export const SharedIntentsSegmentsItemsIntentsItemsSchema = t.Object(
  { intent: t.Optional(t.String()), confidence_score: t.Optional(t.String({ title: 'float' })) },
  { title: 'SharedIntentsSegmentsItemsIntentsItems' },
)

export const SharedIntentsSegmentsItemsSchema = t.Object(
  {
    text: t.Optional(t.String()),
    start_word: t.Optional(t.Number({ format: 'double' })),
    end_word: t.Optional(t.Number({ format: 'double' })),
    intents: t.Optional(t.Array(SharedIntentsSegmentsItemsIntentsItemsSchema)),
  },
  { title: 'SharedIntentsSegmentsItems' },
)

export const SharedIntentsSchema = t.Object(
  { segments: t.Optional(t.Array(SharedIntentsSegmentsItemsSchema)) },
  { title: 'SharedIntents', description: 'Output whenever `intents=true` is used' },
)

export const SharedSentimentsSegmentsItemsSchema = t.Object(
  {
    text: t.Optional(t.String()),
    start_word: t.Optional(t.Number({ format: 'double' })),
    end_word: t.Optional(t.Number({ format: 'double' })),
    sentiment: t.Optional(t.String()),
    sentiment_score: t.Optional(t.Number({ format: 'double' })),
  },
  { title: 'SharedSentimentsSegmentsItems' },
)

export const SharedSentimentsAverageSchema = t.Object(
  {
    sentiment: t.Optional(t.String()),
    sentiment_score: t.Optional(t.Number({ format: 'double' })),
  },
  { title: 'SharedSentimentsAverage' },
)

export const SharedSentimentsSchema = t.Object(
  {
    segments: t.Optional(t.Array(SharedSentimentsSegmentsItemsSchema)),
    average: t.Optional(SharedSentimentsAverageSchema),
  },
  { title: 'SharedSentiments', description: 'Output whenever `sentiment=true` is used' },
)

export const ListenV1ResponseResultsSchema = t.Object(
  {
    channels: ListenV1ResponseResultsChannelsSchema,
    utterances: t.Optional(ListenV1ResponseResultsUtterancesSchema),
    summary: t.Optional(ListenV1ResponseResultsSummarySchema),
    topics: t.Optional(SharedTopicsSchema),
    intents: t.Optional(SharedIntentsSchema),
    sentiments: t.Optional(SharedSentimentsSchema),
  },
  { title: 'ListenV1ResponseResults' },
)

export const ListenV1ResponseSchema = t.Object(
  { metadata: ListenV1ResponseMetadataSchema, results: ListenV1ResponseResultsSchema },
  { title: 'ListenV1Response', description: 'The standard transcription response' },
)

export const ListenV1AcceptedResponseSchema = t.Object(
  {
    request_id: t.String({
      format: 'uuid',
      description: 'Unique identifier for tracking the asynchronous request',
    }),
  },
  {
    title: 'ListenV1AcceptedResponse',
    description: 'Accepted response for asynchronous transcription requests',
  },
)

export const ListenV1MediaTranscribeResponse200Schema = t.Union(
  [ListenV1ResponseSchema, ListenV1AcceptedResponseSchema],
  { title: 'listen_v1_media_transcribe_Response_200' },
)

export const V1SpeakPostParametersCallbackMethodSchema = t.UnionEnum(['POST', 'PUT'], {
  title: 'V1SpeakPostParametersCallbackMethod',
  default: 'POST',
})

export const V1SpeakPostParametersTagSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1SpeakPostParametersTag',
})

export const V1SpeakPostParametersBitRate0Schema = t.UnionEnum(['32000', '48000'], {
  title: 'V1SpeakPostParametersBitRate0',
  description: 'Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.',
  default: undefined,
})

export const V1SpeakPostParametersBitRateSchema = t.Union(
  [
    V1SpeakPostParametersBitRate0Schema,
    t.Number({ format: 'double', minimum: 4000, maximum: 650000 }),
    t.Number({ format: 'double', minimum: 4000, maximum: 192000 }),
  ],
  { title: 'V1SpeakPostParametersBitRate' },
)

export const V1SpeakPostParametersContainer0Schema = t.Literal('none', {
  title: 'V1SpeakPostParametersContainer0',
  description: 'No container.',
})

export const V1SpeakPostParametersContainer1Schema = t.Literal('wav', {
  title: 'V1SpeakPostParametersContainer1',
  description: 'Encoding - linear16. Supported container - wav (default), or no container.',
})

export const V1SpeakPostParametersContainer2Schema = t.Literal('wav', {
  title: 'V1SpeakPostParametersContainer2',
  description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
})

export const V1SpeakPostParametersContainer3Schema = t.Literal('wav', {
  title: 'V1SpeakPostParametersContainer3',
  description: 'Encoding - alaw. Supported container - wav (default), or no container.',
})

export const V1SpeakPostParametersContainer4Schema = t.Literal('ogg', {
  title: 'V1SpeakPostParametersContainer4',
  description: 'Encoding - opus. Supported container - ogg (default).',
})

export const V1SpeakPostParametersContainerSchema = t.Union(
  [
    V1SpeakPostParametersContainer0Schema,
    V1SpeakPostParametersContainer1Schema,
    V1SpeakPostParametersContainer2Schema,
    V1SpeakPostParametersContainer3Schema,
    V1SpeakPostParametersContainer4Schema,
  ],
  { title: 'V1SpeakPostParametersContainer' },
)

export const V1SpeakPostParametersEncoding0Schema = t.Literal('linear16', {
  title: 'V1SpeakPostParametersEncoding0',
  description:
    'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
})

export const V1SpeakPostParametersEncoding1Schema = t.Literal('flac', {
  title: 'V1SpeakPostParametersEncoding1',
  description: 'Encoding - flac. Lossless audio format for high-quality compression.',
})

export const V1SpeakPostParametersEncoding2Schema = t.Literal('mulaw', {
  title: 'V1SpeakPostParametersEncoding2',
  description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
})

export const V1SpeakPostParametersEncoding3Schema = t.Literal('alaw', {
  title: 'V1SpeakPostParametersEncoding3',
  description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
})

export const V1SpeakPostParametersEncoding4Schema = t.Literal('mp3', {
  title: 'V1SpeakPostParametersEncoding4',
  description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
})

export const V1SpeakPostParametersEncoding5Schema = t.Literal('opus', {
  title: 'V1SpeakPostParametersEncoding5',
  description:
    'Encoding - opus. High-compression audio format optimized for real-time communications.',
})

export const V1SpeakPostParametersEncoding6Schema = t.Literal('aac', {
  title: 'V1SpeakPostParametersEncoding6',
  description:
    'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
})

export const V1SpeakPostParametersEncodingSchema = t.Union(
  [
    V1SpeakPostParametersEncoding0Schema,
    V1SpeakPostParametersEncoding1Schema,
    V1SpeakPostParametersEncoding2Schema,
    V1SpeakPostParametersEncoding3Schema,
    V1SpeakPostParametersEncoding4Schema,
    V1SpeakPostParametersEncoding5Schema,
    V1SpeakPostParametersEncoding6Schema,
  ],
  { title: 'V1SpeakPostParametersEncoding' },
)

export const V1SpeakPostParametersModelSchema = t.UnionEnum(
  [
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
  ],
  { title: 'V1SpeakPostParametersModel', default: 'aura-asteria-en' },
)

export const V1SpeakPostParametersSampleRate0Schema = t.UnionEnum(
  ['8000', '16000', '24000', '32000', '48000'],
  {
    title: 'V1SpeakPostParametersSampleRate0',
    description:
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.',
    default: undefined,
  },
)

export const V1SpeakPostParametersSampleRate1Schema = t.UnionEnum(['8000', '16000'], {
  title: 'V1SpeakPostParametersSampleRate1',
  description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
  default: undefined,
})

export const V1SpeakPostParametersSampleRate2Schema = t.UnionEnum(['8000', '16000'], {
  title: 'V1SpeakPostParametersSampleRate2',
  description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
  default: undefined,
})

export const V1SpeakPostParametersSampleRate3Schema = t.Literal('22050', {
  title: 'V1SpeakPostParametersSampleRate3',
  description: 'Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).',
})

export const V1SpeakPostParametersSampleRate4Schema = t.Literal('48000', {
  title: 'V1SpeakPostParametersSampleRate4',
  description: 'Encoding - opus. Sample rate is fixed at 48000 Hz.',
})

export const V1SpeakPostParametersSampleRateSchema = t.Union(
  [
    V1SpeakPostParametersSampleRate0Schema,
    V1SpeakPostParametersSampleRate1Schema,
    V1SpeakPostParametersSampleRate2Schema,
    V1SpeakPostParametersSampleRate3Schema,
    V1SpeakPostParametersSampleRate4Schema,
  ],
  { title: 'V1SpeakPostParametersSampleRate' },
)

export const SpeakV1RequestSchema = t.Object(
  { text: t.String({ description: 'The text content to be converted to speech' }) },
  { title: 'SpeakV1Request', description: 'Request body for text-to-speech conversion' },
)

export const SpeakV1AudioGenerateResponse200Schema = t.Object(
  {},
  { title: 'speak_v1_audio_generate_Response_200', description: 'Empty response body' },
)

export const V1ReadPostParametersCallbackMethodSchema = t.UnionEnum(['POST', 'PUT'], {
  title: 'V1ReadPostParametersCallbackMethod',
  default: 'POST',
})

export const V1ReadPostParametersSummarize0Schema = t.Literal('v2', {
  title: 'V1ReadPostParametersSummarize0',
})

export const V1ReadPostParametersSummarizeSchema = t.Union(
  [V1ReadPostParametersSummarize0Schema, t.Boolean({ default: false })],
  { title: 'V1ReadPostParametersSummarize' },
)

export const V1ReadPostParametersTagSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ReadPostParametersTag',
})

export const V1ReadPostParametersCustomTopicSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ReadPostParametersCustomTopic',
})

export const V1ReadPostParametersCustomTopicModeSchema = t.UnionEnum(['extended', 'strict'], {
  title: 'V1ReadPostParametersCustomTopicMode',
  default: 'extended',
})

export const V1ReadPostParametersCustomIntentSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V1ReadPostParametersCustomIntent',
})

export const V1ReadPostParametersCustomIntentModeSchema = t.UnionEnum(['extended', 'strict'], {
  title: 'V1ReadPostParametersCustomIntentMode',
  default: 'extended',
})

export const ReadV1RequestUrlSchema = t.Object(
  { url: t.String({ format: 'uri', description: 'A URL pointing to the text source' }) },
  { title: 'ReadV1RequestUrl' },
)

export const ReadV1RequestTextSchema = t.Object(
  { text: t.String({ description: 'The plain text to analyze' }) },
  { title: 'ReadV1RequestText' },
)

export const ReadV1RequestSchema = t.Union([ReadV1RequestUrlSchema, ReadV1RequestTextSchema], {
  title: 'ReadV1Request',
})

export const ReadV1ResponseMetadataMetadataSummaryInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String({ format: 'uuid' })),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ReadV1ResponseMetadataMetadataSummaryInfo' },
)

export const ReadV1ResponseMetadataMetadataSentimentInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String({ format: 'uuid' })),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ReadV1ResponseMetadataMetadataSentimentInfo' },
)

export const ReadV1ResponseMetadataMetadataTopicsInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String({ format: 'uuid' })),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ReadV1ResponseMetadataMetadataTopicsInfo' },
)

export const ReadV1ResponseMetadataMetadataIntentsInfoSchema = t.Object(
  {
    model_uuid: t.Optional(t.String({ format: 'uuid' })),
    input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'ReadV1ResponseMetadataMetadataIntentsInfo' },
)

export const ReadV1ResponseMetadataMetadataSchema = t.Object(
  {
    request_id: t.Optional(t.String({ format: 'uuid' })),
    created: t.Optional(t.Date()),
    language: t.Optional(t.String()),
    summary_info: t.Optional(ReadV1ResponseMetadataMetadataSummaryInfoSchema),
    sentiment_info: t.Optional(ReadV1ResponseMetadataMetadataSentimentInfoSchema),
    topics_info: t.Optional(ReadV1ResponseMetadataMetadataTopicsInfoSchema),
    intents_info: t.Optional(ReadV1ResponseMetadataMetadataIntentsInfoSchema),
  },
  { title: 'ReadV1ResponseMetadataMetadata' },
)

export const ReadV1ResponseMetadataSchema = t.Object(
  { metadata: t.Optional(ReadV1ResponseMetadataMetadataSchema) },
  { title: 'ReadV1ResponseMetadata' },
)

export const ReadV1ResponseResultsSummaryResultsSummarySchema = t.Object(
  { text: t.Optional(t.String()) },
  { title: 'ReadV1ResponseResultsSummaryResultsSummary' },
)

export const ReadV1ResponseResultsSummaryResultsSchema = t.Object(
  { summary: t.Optional(ReadV1ResponseResultsSummaryResultsSummarySchema) },
  { title: 'ReadV1ResponseResultsSummaryResults' },
)

export const ReadV1ResponseResultsSummarySchema = t.Object(
  { results: t.Optional(ReadV1ResponseResultsSummaryResultsSchema) },
  { title: 'ReadV1ResponseResultsSummary', description: 'Output whenever `summary=true` is used' },
)

export const ReadV1ResponseResultsSchema = t.Object(
  {
    summary: t.Optional(ReadV1ResponseResultsSummarySchema),
    topics: t.Optional(SharedTopicsSchema),
    intents: t.Optional(SharedIntentsSchema),
    sentiments: t.Optional(SharedSentimentsSchema),
  },
  { title: 'ReadV1ResponseResults' },
)

export const ReadV1ResponseSchema = t.Object(
  { metadata: ReadV1ResponseMetadataSchema, results: ReadV1ResponseResultsSchema },
  { title: 'ReadV1Response', description: 'The standard text response' },
)

export const ListProjectsV1ResponseProjectsItemsSchema = t.Object(
  {
    project_id: t.Optional(t.String({ description: 'The unique identifier of the project' })),
    name: t.Optional(t.String({ description: 'The name of the project' })),
  },
  { title: 'ListProjectsV1ResponseProjectsItems' },
)

export const ListProjectsV1ResponseSchema = t.Object(
  { projects: t.Optional(t.Array(ListProjectsV1ResponseProjectsItemsSchema)) },
  { title: 'ListProjectsV1Response' },
)

export const GetProjectV1ResponseSchema = t.Object(
  {
    project_id: t.Optional(t.String({ description: 'The unique identifier of the project' })),
    mip_opt_out: t.Optional(t.Boolean({ description: 'Model Improvement Program opt-out' })),
    name: t.Optional(t.String({ description: 'The name of the project' })),
  },
  { title: 'GetProjectV1Response' },
)

export const UpdateProjectV1RequestSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the project' })) },
  { title: 'UpdateProjectV1Request' },
)

export const UpdateProjectV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'confirmation message' })) },
  { title: 'UpdateProjectV1Response' },
)

export const DeleteProjectV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'Confirmation message' })) },
  { title: 'DeleteProjectV1Response' },
)

export const LeaveProjectV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'confirmation message' })) },
  { title: 'LeaveProjectV1Response' },
)

export const ListModelsV1ResponseSttModelsSchema = t.Object(
  {
    name: t.Optional(t.String()),
    canonical_name: t.Optional(t.String()),
    architecture: t.Optional(t.String()),
    languages: t.Optional(t.Array(t.String())),
    version: t.Optional(t.String()),
    uuid: t.Optional(t.String()),
    batch: t.Optional(t.Boolean()),
    streaming: t.Optional(t.Boolean()),
    formatted_output: t.Optional(t.Boolean()),
  },
  { title: 'ListModelsV1ResponseSttModels' },
)

export const ListModelsV1ResponseTtsModelsMetadataSchema = t.Object(
  {
    accent: t.Optional(t.String()),
    age: t.Optional(t.String()),
    color: t.Optional(t.String()),
    image: t.Optional(t.String({ format: 'uri' })),
    sample: t.Optional(t.String({ format: 'uri' })),
    tags: t.Optional(t.Array(t.String())),
    use_cases: t.Optional(t.Array(t.String())),
  },
  { title: 'ListModelsV1ResponseTtsModelsMetadata' },
)

export const ListModelsV1ResponseTtsModelsSchema = t.Object(
  {
    name: t.Optional(t.String()),
    canonical_name: t.Optional(t.String()),
    architecture: t.Optional(t.String()),
    languages: t.Optional(t.Array(t.String())),
    version: t.Optional(t.String()),
    uuid: t.Optional(t.String({ format: 'uuid' })),
    metadata: t.Optional(ListModelsV1ResponseTtsModelsMetadataSchema),
  },
  { title: 'ListModelsV1ResponseTtsModels' },
)

export const ListModelsV1ResponseSchema = t.Object(
  {
    stt: t.Optional(t.Array(ListModelsV1ResponseSttModelsSchema)),
    tts: t.Optional(t.Array(ListModelsV1ResponseTtsModelsSchema)),
  },
  { title: 'ListModelsV1Response' },
)

export const GetModelV1Response0Schema = t.Object(
  {
    name: t.Optional(t.String()),
    canonical_name: t.Optional(t.String()),
    architecture: t.Optional(t.String()),
    languages: t.Optional(t.Array(t.String())),
    version: t.Optional(t.String()),
    uuid: t.Optional(t.String({ format: 'uuid' })),
    batch: t.Optional(t.Boolean()),
    streaming: t.Optional(t.Boolean()),
    formatted_output: t.Optional(t.Boolean()),
  },
  { title: 'GetModelV1Response0' },
)

export const GetModelV1ResponseOneOf1MetadataSchema = t.Object(
  {
    accent: t.Optional(t.String()),
    age: t.Optional(t.String()),
    color: t.Optional(t.String()),
    image: t.Optional(t.String({ format: 'uri' })),
    sample: t.Optional(t.String({ format: 'uri' })),
    tags: t.Optional(t.Array(t.String())),
    use_cases: t.Optional(t.Array(t.String())),
  },
  { title: 'GetModelV1ResponseOneOf1Metadata' },
)

export const GetModelV1Response1Schema = t.Object(
  {
    name: t.Optional(t.String()),
    canonical_name: t.Optional(t.String()),
    architecture: t.Optional(t.String()),
    languages: t.Optional(t.Array(t.String())),
    version: t.Optional(t.String()),
    uuid: t.Optional(t.String({ format: 'uuid' })),
    metadata: t.Optional(GetModelV1ResponseOneOf1MetadataSchema),
  },
  { title: 'GetModelV1Response1' },
)

export const GetModelV1ResponseSchema = t.Union(
  [GetModelV1Response0Schema, GetModelV1Response1Schema],
  { title: 'GetModelV1Response' },
)

export const V1ProjectsProjectIdKeysGetParametersStatusSchema = t.UnionEnum(['active', 'expired'], {
  title: 'V1ProjectsProjectIdKeysGetParametersStatus',
  default: undefined,
})

export const ListProjectKeysV1ResponseApiKeysItemsMemberSchema = t.Object(
  { member_id: t.Optional(t.String()), email: t.Optional(t.String()) },
  { title: 'ListProjectKeysV1ResponseApiKeysItemsMember' },
)

export const ListProjectKeysV1ResponseApiKeysItemsApiKeySchema = t.Object(
  {
    api_key_id: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    scopes: t.Optional(t.Array(t.String())),
    created: t.Optional(t.Date()),
  },
  { title: 'ListProjectKeysV1ResponseApiKeysItemsApiKey' },
)

export const ListProjectKeysV1ResponseApiKeysItemsSchema = t.Object(
  {
    member: t.Optional(ListProjectKeysV1ResponseApiKeysItemsMemberSchema),
    api_key: t.Optional(ListProjectKeysV1ResponseApiKeysItemsApiKeySchema),
  },
  { title: 'ListProjectKeysV1ResponseApiKeysItems' },
)

export const ListProjectKeysV1ResponseSchema = t.Object(
  { api_keys: t.Optional(t.Array(ListProjectKeysV1ResponseApiKeysItemsSchema)) },
  { title: 'ListProjectKeysV1Response' },
)

export const CreateKeyV1RequestSchema = t.Object(
  {
    comment: t.String(),
    scopes: t.Array(t.String()),
    tags: t.Optional(t.Array(t.String())),
    expiration_date: t.Optional(t.Date()),
    time_to_live_in_seconds: t.Optional(t.Number({ format: 'double' })),
  },
  { title: 'CreateKeyV1Request' },
)

export const CreateKeyV1ResponseSchema = t.Object(
  {
    api_key_id: t.Optional(t.String({ description: 'The unique identifier of the API key' })),
    key: t.Optional(t.String({ description: 'The API key' })),
    comment: t.Optional(t.String({ description: 'A comment for the API key' })),
    scopes: t.Optional(t.Array(t.String(), { description: 'The scopes for the API key' })),
    tags: t.Optional(t.Array(t.String(), { description: 'The tags for the API key' })),
    expiration_date: t.Optional(t.Date({ description: 'The expiration date of the API key' })),
  },
  { title: 'CreateKeyV1Response', description: 'API key created' },
)

export const GetProjectKeyV1ResponseItemMemberApiKeySchema = t.Object(
  {
    api_key_id: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    scopes: t.Optional(t.Array(t.String())),
    tags: t.Optional(t.Array(t.String())),
    expiration_date: t.Optional(t.Date()),
    created: t.Optional(t.Date()),
  },
  { title: 'GetProjectKeyV1ResponseItemMemberApiKey' },
)

export const GetProjectKeyV1ResponseItemMemberSchema = t.Object(
  {
    member_id: t.Optional(t.String()),
    email: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    last_name: t.Optional(t.String()),
    api_key: t.Optional(GetProjectKeyV1ResponseItemMemberApiKeySchema),
  },
  { title: 'GetProjectKeyV1ResponseItemMember' },
)

export const GetProjectKeyV1ResponseItemSchema = t.Object(
  { member: t.Optional(GetProjectKeyV1ResponseItemMemberSchema) },
  { title: 'GetProjectKeyV1ResponseItem' },
)

export const GetProjectKeyV1ResponseSchema = t.Object(
  { item: t.Optional(GetProjectKeyV1ResponseItemSchema) },
  { title: 'GetProjectKeyV1Response' },
)

export const DeleteProjectKeyV1ResponseSchema = t.Object(
  { message: t.Optional(t.String()) },
  { title: 'DeleteProjectKeyV1Response' },
)

export const ListProjectMembersV1ResponseMembersItemsSchema = t.Object(
  {
    member_id: t.Optional(t.String({ description: 'The unique identifier of the member' })),
    scopes: t.Optional(t.Array(t.String(), { description: 'The API scopes of the member' })),
    email: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    last_name: t.Optional(t.String()),
  },
  { title: 'ListProjectMembersV1ResponseMembersItems' },
)

export const ListProjectMembersV1ResponseSchema = t.Object(
  { members: t.Optional(t.Array(ListProjectMembersV1ResponseMembersItemsSchema)) },
  { title: 'ListProjectMembersV1Response' },
)

export const DeleteProjectMemberV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'confirmation message' })) },
  { title: 'DeleteProjectMemberV1Response' },
)

export const ListProjectMemberScopesV1ResponseSchema = t.Object(
  { scopes: t.Optional(t.Array(t.String(), { description: 'The API scopes of the member' })) },
  { title: 'ListProjectMemberScopesV1Response' },
)

export const UpdateProjectMemberScopesV1RequestSchema = t.Object(
  { scope: t.String({ description: 'A scope to update' }) },
  { title: 'UpdateProjectMemberScopesV1Request' },
)

export const UpdateProjectMemberScopesV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'confirmation message' })) },
  { title: 'UpdateProjectMemberScopesV1Response' },
)

export const ListProjectInvitesV1ResponseInvitesItemsSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The email address of the invitee' })),
    scope: t.Optional(t.String({ description: 'The scope of the invitee' })),
  },
  { title: 'ListProjectInvitesV1ResponseInvitesItems' },
)

export const ListProjectInvitesV1ResponseSchema = t.Object(
  { invites: t.Optional(t.Array(ListProjectInvitesV1ResponseInvitesItemsSchema)) },
  { title: 'ListProjectInvitesV1Response' },
)

export const CreateProjectInviteV1RequestSchema = t.Object(
  {
    email: t.String({ description: 'The email address of the invitee' }),
    scope: t.String({ description: 'The scope of the invitee' }),
  },
  {
    title: 'CreateProjectInviteV1Request',
    description: 'Request body for creating a project invite',
  },
)

export const CreateProjectInviteV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'confirmation message' })) },
  { title: 'CreateProjectInviteV1Response' },
)

export const DeleteProjectInviteV1ResponseSchema = t.Object(
  { message: t.Optional(t.String({ description: 'confirmation message' })) },
  { title: 'DeleteProjectInviteV1Response' },
)

export const V1ProjectsProjectIdRequestsGetParametersDeploymentSchema = t.UnionEnum(
  ['hosted', 'beta', 'self-hosted'],
  {
    title: 'V1ProjectsProjectIdRequestsGetParametersDeployment',
    description: 'Deployment type for the requests',
    default: undefined,
  },
)

export const V1ProjectsProjectIdRequestsGetParametersEndpointSchema = t.UnionEnum(
  ['listen', 'read', 'speak', 'agent'],
  { title: 'V1ProjectsProjectIdRequestsGetParametersEndpoint', default: undefined },
)

export const V1ProjectsProjectIdRequestsGetParametersMethodSchema = t.UnionEnum(
  ['sync', 'async', 'streaming'],
  {
    title: 'V1ProjectsProjectIdRequestsGetParametersMethod',
    description: 'Method type for the request',
    default: undefined,
  },
)

export const V1ProjectsProjectIdRequestsGetParametersStatusSchema = t.UnionEnum(
  ['succeeded', 'failed'],
  { title: 'V1ProjectsProjectIdRequestsGetParametersStatus', default: undefined },
)

export const ProjectRequestResponseResponseSchema = t.Object(
  {},
  { title: 'ProjectRequestResponseResponse', description: 'The response of the request' },
)

export const ProjectRequestResponseSchema = t.Object(
  {
    request_id: t.Optional(t.String({ description: 'The unique identifier of the request' })),
    project_uuid: t.Optional(t.String({ description: 'The unique identifier of the project' })),
    created: t.Optional(t.Date({ description: 'The date and time the request was created' })),
    path: t.Optional(t.String({ description: 'The API path of the request' })),
    api_key_id: t.Optional(t.String({ description: 'The unique identifier of the API key' })),
    response: t.Optional(ProjectRequestResponseResponseSchema),
    code: t.Optional(
      t.Number({ format: 'double', description: 'The response code of the request' }),
    ),
    deployment: t.Optional(t.String({ description: 'The deployment type' })),
    callback: t.Optional(t.String({ description: 'The callback URL for the request' })),
  },
  { title: 'ProjectRequestResponse', description: 'A single request' },
)

export const ListProjectRequestsV1ResponseSchema = t.Object(
  {
    page: t.Optional(
      t.Number({ format: 'double', description: 'The page number of the paginated response' }),
    ),
    limit: t.Optional(
      t.Number({ format: 'double', description: 'The number of results per page' }),
    ),
    requests: t.Optional(t.Array(ProjectRequestResponseSchema)),
  },
  { title: 'ListProjectRequestsV1Response' },
)

export const GetProjectRequestV1ResponseSchema = t.Object(
  { request: t.Optional(ProjectRequestResponseSchema) },
  { title: 'GetProjectRequestV1Response' },
)

export const V1ProjectsProjectIdUsageGetParametersDeploymentSchema = t.UnionEnum(
  ['hosted', 'beta', 'self-hosted'],
  {
    title: 'V1ProjectsProjectIdUsageGetParametersDeployment',
    description: 'Deployment type for the requests',
    default: undefined,
  },
)

export const V1ProjectsProjectIdUsageGetParametersEndpointSchema = t.UnionEnum(
  ['listen', 'read', 'speak', 'agent'],
  { title: 'V1ProjectsProjectIdUsageGetParametersEndpoint', default: undefined },
)

export const V1ProjectsProjectIdUsageGetParametersMethodSchema = t.UnionEnum(
  ['sync', 'async', 'streaming'],
  {
    title: 'V1ProjectsProjectIdUsageGetParametersMethod',
    description: 'Method type for the request',
    default: undefined,
  },
)

export const UsageV1ResponseResolutionSchema = t.Object(
  { units: t.Optional(t.String()), amount: t.Optional(t.Number({ format: 'double' })) },
  { title: 'UsageV1ResponseResolution' },
)

export const UsageV1ResponseSchema = t.Object(
  {
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    resolution: t.Optional(UsageV1ResponseResolutionSchema),
  },
  { title: 'UsageV1Response' },
)

export const UsageFieldsV1ResponseModelsItemsSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the model.' })),
    language: t.Optional(
      t.String({ description: 'The language supported by the model (IETF language tag).' }),
    ),
    version: t.Optional(
      t.String({
        description:
          'Version identifier of the model, typically with a date and a revision number.',
      }),
    ),
    model_id: t.Optional(t.String({ description: 'Unique identifier for the model.' })),
  },
  { title: 'UsageFieldsV1ResponseModelsItems' },
)

export const UsageFieldsV1ResponseSchema = t.Object(
  {
    tags: t.Optional(
      t.Array(t.String(), { description: 'List of tags associated with the project' }),
    ),
    models: t.Optional(
      t.Array(UsageFieldsV1ResponseModelsItemsSchema, {
        description: 'List of models available for the project.',
      }),
    ),
    processing_methods: t.Optional(
      t.Array(t.String(), { description: 'Processing methods supported by the API' }),
    ),
    features: t.Optional(
      t.Array(t.String(), { description: 'API features available to the project' }),
    ),
  },
  { title: 'UsageFieldsV1Response' },
)

export const V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema = t.UnionEnum(
  ['accessor', 'endpoint', 'feature_set', 'models', 'method', 'tags', 'deployment'],
  { title: 'V1ProjectsProjectIdUsageBreakdownGetParametersGrouping', default: undefined },
)

export const V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema = t.UnionEnum(
  ['hosted', 'beta', 'self-hosted'],
  {
    title: 'V1ProjectsProjectIdUsageBreakdownGetParametersDeployment',
    description: 'Deployment type for the requests',
    default: undefined,
  },
)

export const V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema = t.UnionEnum(
  ['listen', 'read', 'speak', 'agent'],
  { title: 'V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint', default: undefined },
)

export const V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema = t.UnionEnum(
  ['sync', 'async', 'streaming'],
  {
    title: 'V1ProjectsProjectIdUsageBreakdownGetParametersMethod',
    description: 'Method type for the request',
    default: undefined,
  },
)

export const UsageBreakdownV1ResponseResolutionSchema = t.Object(
  {
    units: t.String({ description: 'Time unit for the resolution' }),
    amount: t.Number({ format: 'double', description: 'Amount of units' }),
  },
  { title: 'UsageBreakdownV1ResponseResolution' },
)

export const UsageBreakdownV1ResponseResultsItemsGroupingSchema = t.Object(
  {
    start: t.Optional(t.Date({ description: 'Start date for this group' })),
    end: t.Optional(t.Date({ description: 'End date for this group' })),
    accessor: t.Optional(
      t.Union([t.String({ description: 'Optional accessor identifier' }), t.Null()]),
    ),
    endpoint: t.Optional(
      t.Union([t.String({ description: 'Optional endpoint identifier' }), t.Null()]),
    ),
    feature_set: t.Optional(
      t.Union([t.String({ description: 'Optional feature set identifier' }), t.Null()]),
    ),
    models: t.Optional(t.Array(t.String())),
    method: t.Optional(
      t.Union([t.String({ description: 'Optional method identifier' }), t.Null()]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Optional list of tags, null unless grouped by tags.' }),
        t.Null(),
      ]),
    ),
    deployment: t.Optional(
      t.Union([t.String({ description: 'Optional deployment identifier' }), t.Null()]),
    ),
  },
  { title: 'UsageBreakdownV1ResponseResultsItemsGrouping' },
)

export const UsageBreakdownV1ResponseResultsItemsSchema = t.Object(
  {
    hours: t.String({ title: 'float', description: 'Audio hours processed' }),
    total_hours: t.String({ title: 'float', description: 'Total hours including all processing' }),
    agent_hours: t.String({ title: 'float', description: 'Agent hours used' }),
    tokens_in: t.Number({ format: 'double', description: 'Number of input tokens' }),
    tokens_out: t.Number({ format: 'double', description: 'Number of output tokens' }),
    tts_characters: t.Number({
      format: 'double',
      description: 'Number of text-to-speech characters processed',
    }),
    requests: t.Number({ format: 'double', description: 'Number of requests' }),
    grouping: UsageBreakdownV1ResponseResultsItemsGroupingSchema,
  },
  { title: 'UsageBreakdownV1ResponseResultsItems' },
)

export const UsageBreakdownV1ResponseSchema = t.Object(
  {
    start: t.Date({ description: 'Start date of the usage period' }),
    end: t.Date({ description: 'End date of the usage period' }),
    resolution: UsageBreakdownV1ResponseResolutionSchema,
    results: t.Array(UsageBreakdownV1ResponseResultsItemsSchema),
  },
  { title: 'UsageBreakdownV1Response' },
)

export const ListProjectBalancesV1ResponseBalancesItemsSchema = t.Object(
  {
    balance_id: t.Optional(t.String({ description: 'The unique identifier of the balance' })),
    amount: t.Optional(
      t.Number({ format: 'double', description: 'The amount of the balance', default: 0 }),
    ),
    units: t.Optional(t.String({ description: 'The units of the balance, such as "USD"' })),
    purchase_order_id: t.Optional(
      t.String({ description: 'Description or reference of the purchase' }),
    ),
  },
  { title: 'ListProjectBalancesV1ResponseBalancesItems' },
)

export const ListProjectBalancesV1ResponseSchema = t.Object(
  { balances: t.Optional(t.Array(ListProjectBalancesV1ResponseBalancesItemsSchema)) },
  { title: 'ListProjectBalancesV1Response' },
)

export const GetProjectBalanceV1ResponseSchema = t.Object(
  {
    balance_id: t.Optional(t.String({ description: 'The unique identifier of the balance' })),
    amount: t.Optional(
      t.Number({ format: 'double', description: 'The amount of the balance', default: 0 }),
    ),
    units: t.Optional(t.String({ description: 'The units of the balance, such as "USD"' })),
    purchase_order_id: t.Optional(
      t.String({ description: 'Description or reference of the purchase' }),
    ),
  },
  { title: 'GetProjectBalanceV1Response' },
)

export const V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema = t.UnionEnum(
  ['hosted', 'beta', 'self-hosted'],
  {
    title: 'V1ProjectsProjectIdBillingBreakdownGetParametersDeployment',
    description: 'Deployment type for the requests',
    default: undefined,
  },
)

export const V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema =
  t.UnionEnum(['accessor', 'deployment', 'line_item', 'tags'], {
    title: 'V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems',
    default: undefined,
  })

export const BillingBreakdownV1ResponseResolutionSchema = t.Object(
  {
    units: t.String({ description: 'Time unit for the resolution' }),
    amount: t.Number({ format: 'double', description: 'Amount of units' }),
  },
  { title: 'BillingBreakdownV1ResponseResolution' },
)

export const BillingBreakdownV1ResponseResultsItemsGroupingSchema = t.Object(
  {
    start: t.Optional(t.Date({ description: 'Start date for this group' })),
    end: t.Optional(t.Date({ description: 'End date for this group' })),
    accessor: t.Optional(
      t.Union([
        t.String({ description: 'Optional accessor identifier, null unless grouped by accessor.' }),
        t.Null(),
      ]),
    ),
    deployment: t.Optional(
      t.Union([
        t.String({
          description: 'Optional deployment identifier, null unless grouped by deployment.',
        }),
        t.Null(),
      ]),
    ),
    line_item: t.Optional(
      t.Union([
        t.String({
          description: 'Optional line item identifier, null unless grouped by line item.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Optional list of tags, null unless grouped by tags.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'BillingBreakdownV1ResponseResultsItemsGrouping' },
)

export const BillingBreakdownV1ResponseResultsItemsSchema = t.Object(
  {
    dollars: t.String({ title: 'float', description: 'USD cost of the billing for this grouping' }),
    grouping: BillingBreakdownV1ResponseResultsItemsGroupingSchema,
  },
  { title: 'BillingBreakdownV1ResponseResultsItems' },
)

export const BillingBreakdownV1ResponseSchema = t.Object(
  {
    start: t.Date({ description: 'Start date of the billing summmary period' }),
    end: t.Date({ description: 'End date of the billing summary period' }),
    resolution: BillingBreakdownV1ResponseResolutionSchema,
    results: t.Array(BillingBreakdownV1ResponseResultsItemsSchema),
  },
  { title: 'BillingBreakdownV1Response' },
)

export const ListBillingFieldsV1ResponseDeploymentsItemsSchema = t.UnionEnum(
  ['hosted', 'beta', 'self-hosted', 'dedicated'],
  { title: 'ListBillingFieldsV1ResponseDeploymentsItems', default: undefined },
)

export const ListBillingFieldsV1ResponseSchema = t.Object(
  {
    accessors: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'List of accessor UUIDs for the time period',
      }),
    ),
    deployments: t.Optional(
      t.Array(ListBillingFieldsV1ResponseDeploymentsItemsSchema, {
        description: 'List of deployment types for the time period',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'List of tags for the time period' })),
    line_items: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Map of line item names to human-readable descriptions for the time period',
      }),
    ),
  },
  { title: 'ListBillingFieldsV1Response' },
)

export const ListProjectPurchasesV1ResponseOrdersItemsSchema = t.Object(
  {
    order_id: t.Optional(t.String({ format: 'uuid' })),
    expiration: t.Optional(t.Date()),
    created: t.Optional(t.Date()),
    amount: t.Optional(t.String({ title: 'float' })),
    units: t.Optional(t.String()),
    order_type: t.Optional(t.String()),
  },
  { title: 'ListProjectPurchasesV1ResponseOrdersItems' },
)

export const ListProjectPurchasesV1ResponseSchema = t.Object(
  { orders: t.Optional(t.Array(ListProjectPurchasesV1ResponseOrdersItemsSchema)) },
  { title: 'ListProjectPurchasesV1Response' },
)

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  t.Object(
    {
      member_id: t.String({ format: 'uuid', description: 'Unique identifier for the member' }),
      email: t.String({ format: 'email', description: 'Email address of the member' }),
    },
    { title: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember' },
  )

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  t.Object(
    {
      distribution_credentials_id: t.String({
        format: 'uuid',
        description: 'Unique identifier for the distribution credentials',
      }),
      provider: t.String({ description: 'The provider of the distribution service' }),
      comment: t.Optional(t.String({ description: 'Optional comment about the credentials' })),
      scopes: t.Array(t.String(), { description: 'List of permission scopes for the credentials' }),
      created: t.Date({ description: 'Timestamp when the credentials were created' }),
    },
    {
      title:
        'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials',
    },
  )

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema =
  t.Object(
    {
      member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
      distribution_credentials:
        ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
    },
    { title: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems' },
  )

export const ListProjectDistributionCredentialsV1ResponseSchema = t.Object(
  {
    distribution_credentials: t.Optional(
      t.Array(ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema, {
        description: 'Array of distribution credentials with associated member information',
      }),
    ),
  },
  { title: 'ListProjectDistributionCredentialsV1Response' },
)

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  t.UnionEnum(
    [
      'self-hosted:products',
      'self-hosted:product:api',
      'self-hosted:product:engine',
      'self-hosted:product:license-proxy',
      'self-hosted:product:dgtools',
      'self-hosted:product:billing',
      'self-hosted:product:hotpepper',
      'self-hosted:product:metrics-server',
    ],
    {
      title: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems',
      default: undefined,
    },
  )

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema =
  t.Literal('quay', {
    title: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider',
    default: 'quay',
  })

export const CreateProjectDistributionCredentialsV1RequestSchema = t.Object(
  { comment: t.Optional(t.String({ description: 'Optional comment about the credentials' })) },
  {
    title: 'CreateProjectDistributionCredentialsV1Request',
    description: 'Request body for creating distribution credentials',
  },
)

export const CreateProjectDistributionCredentialsV1ResponseMemberSchema = t.Object(
  {
    member_id: t.String({ format: 'uuid', description: 'Unique identifier for the member' }),
    email: t.String({ format: 'email', description: 'Email address of the member' }),
  },
  { title: 'CreateProjectDistributionCredentialsV1ResponseMember' },
)

export const CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = t.Object(
  {
    distribution_credentials_id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the distribution credentials',
    }),
    provider: t.String({ description: 'The provider of the distribution service' }),
    comment: t.Optional(t.String({ description: 'Optional comment about the credentials' })),
    scopes: t.Array(t.String(), { description: 'List of permission scopes for the credentials' }),
    created: t.Date({ description: 'Timestamp when the credentials were created' }),
  },
  { title: 'CreateProjectDistributionCredentialsV1ResponseDistributionCredentials' },
)

export const CreateProjectDistributionCredentialsV1ResponseSchema = t.Object(
  {
    member: CreateProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  },
  { title: 'CreateProjectDistributionCredentialsV1Response' },
)

export const GetProjectDistributionCredentialsV1ResponseMemberSchema = t.Object(
  {
    member_id: t.String({ format: 'uuid', description: 'Unique identifier for the member' }),
    email: t.String({ format: 'email', description: 'Email address of the member' }),
  },
  { title: 'GetProjectDistributionCredentialsV1ResponseMember' },
)

export const GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = t.Object(
  {
    distribution_credentials_id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the distribution credentials',
    }),
    provider: t.String({ description: 'The provider of the distribution service' }),
    comment: t.Optional(t.String({ description: 'Optional comment about the credentials' })),
    scopes: t.Array(t.String(), { description: 'List of permission scopes for the credentials' }),
    created: t.Date({ description: 'Timestamp when the credentials were created' }),
  },
  { title: 'GetProjectDistributionCredentialsV1ResponseDistributionCredentials' },
)

export const GetProjectDistributionCredentialsV1ResponseSchema = t.Object(
  {
    member: GetProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  },
  { title: 'GetProjectDistributionCredentialsV1Response' },
)

export const GrantV1RequestSchema = t.Object(
  {
    ttl_seconds: t.Optional(
      t.Number({
        format: 'double',
        minimum: 1,
        maximum: 3600,
        description: 'Time to live in seconds for the token. Defaults to 30 seconds.',
      }),
    ),
  },
  { title: 'GrantV1Request' },
)

export const GrantV1ResponseSchema = t.Object(
  {
    access_token: t.String({ description: 'JSON Web Token (JWT)' }),
    expires_in: t.Optional(
      t.Number({ format: 'double', description: 'Time in seconds until the JWT expires' }),
    ),
  },
  { title: 'GrantV1Response' },
)

export const V2SpeakPostParametersCallbackMethodSchema = t.UnionEnum(['POST', 'PUT'], {
  title: 'V2SpeakPostParametersCallbackMethod',
  default: 'POST',
})

export const V2SpeakPostParametersTagSchema = t.Union([t.String(), t.Array(t.String())], {
  title: 'V2SpeakPostParametersTag',
})

export const V2SpeakPostParametersBitRate0Schema = t.UnionEnum(
  ['8000', '16000', '24000', '32000', '40000', '48000'],
  {
    title: 'V2SpeakPostParametersBitRate0',
    description:
      'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
    default: undefined,
  },
)

export const V2SpeakPostParametersBitRateSchema = t.Union(
  [
    V2SpeakPostParametersBitRate0Schema,
    t.Integer({ minimum: 4000, maximum: 650000 }),
    t.Integer({ minimum: 4000, maximum: 192000 }),
  ],
  { title: 'V2SpeakPostParametersBitRate' },
)

export const V2SpeakPostParametersContainer0Schema = t.Literal('none', {
  title: 'V2SpeakPostParametersContainer0',
  description: 'No container.',
})

export const V2SpeakPostParametersContainer1Schema = t.Literal('wav', {
  title: 'V2SpeakPostParametersContainer1',
  description: 'Encoding - linear16. Supported container - wav (default), or no container.',
})

export const V2SpeakPostParametersContainer2Schema = t.Literal('wav', {
  title: 'V2SpeakPostParametersContainer2',
  description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
})

export const V2SpeakPostParametersContainer3Schema = t.Literal('wav', {
  title: 'V2SpeakPostParametersContainer3',
  description: 'Encoding - alaw. Supported container - wav (default), or no container.',
})

export const V2SpeakPostParametersContainer4Schema = t.Literal('ogg', {
  title: 'V2SpeakPostParametersContainer4',
  description: 'Encoding - opus. Supported container - ogg (default).',
})

export const V2SpeakPostParametersContainerSchema = t.Union(
  [
    V2SpeakPostParametersContainer0Schema,
    V2SpeakPostParametersContainer1Schema,
    V2SpeakPostParametersContainer2Schema,
    V2SpeakPostParametersContainer3Schema,
    V2SpeakPostParametersContainer4Schema,
  ],
  { title: 'V2SpeakPostParametersContainer' },
)

export const V2SpeakPostParametersEncoding0Schema = t.Literal('linear16', {
  title: 'V2SpeakPostParametersEncoding0',
  description:
    'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
})

export const V2SpeakPostParametersEncoding1Schema = t.Literal('flac', {
  title: 'V2SpeakPostParametersEncoding1',
  description: 'Encoding - flac. Lossless audio format for high-quality compression.',
})

export const V2SpeakPostParametersEncoding2Schema = t.Literal('mulaw', {
  title: 'V2SpeakPostParametersEncoding2',
  description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
})

export const V2SpeakPostParametersEncoding3Schema = t.Literal('alaw', {
  title: 'V2SpeakPostParametersEncoding3',
  description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
})

export const V2SpeakPostParametersEncoding4Schema = t.Literal('mp3', {
  title: 'V2SpeakPostParametersEncoding4',
  description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
})

export const V2SpeakPostParametersEncoding5Schema = t.Literal('opus', {
  title: 'V2SpeakPostParametersEncoding5',
  description:
    'Encoding - opus. High-compression audio format optimized for real-time communications.',
})

export const V2SpeakPostParametersEncoding6Schema = t.Literal('aac', {
  title: 'V2SpeakPostParametersEncoding6',
  description:
    'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
})

export const V2SpeakPostParametersEncodingSchema = t.Union(
  [
    V2SpeakPostParametersEncoding0Schema,
    V2SpeakPostParametersEncoding1Schema,
    V2SpeakPostParametersEncoding2Schema,
    V2SpeakPostParametersEncoding3Schema,
    V2SpeakPostParametersEncoding4Schema,
    V2SpeakPostParametersEncoding5Schema,
    V2SpeakPostParametersEncoding6Schema,
  ],
  { title: 'V2SpeakPostParametersEncoding' },
)

export const V2SpeakPostParametersExpressivitySchema = t.UnionEnum(['-2', '-1', '0', '1', '2'], {
  title: 'V2SpeakPostParametersExpressivity',
  default: undefined,
})

export const V2SpeakPostParametersSampleRate0Schema = t.UnionEnum(
  ['8000', '16000', '24000', '32000', '44100', '48000'],
  {
    title: 'V2SpeakPostParametersSampleRate0',
    description:
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
    default: undefined,
  },
)

export const V2SpeakPostParametersSampleRate1Schema = t.UnionEnum(['8000', '16000'], {
  title: 'V2SpeakPostParametersSampleRate1',
  description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
  default: undefined,
})

export const V2SpeakPostParametersSampleRate2Schema = t.UnionEnum(['8000', '16000'], {
  title: 'V2SpeakPostParametersSampleRate2',
  description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
  default: undefined,
})

export const V2SpeakPostParametersSampleRate3Schema = t.UnionEnum(
  ['8000', '16000', '22050', '32000', '48000'],
  {
    title: 'V2SpeakPostParametersSampleRate3',
    description: 'Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.',
    default: undefined,
  },
)

export const V2SpeakPostParametersSampleRateSchema = t.Union(
  [
    V2SpeakPostParametersSampleRate0Schema,
    V2SpeakPostParametersSampleRate1Schema,
    V2SpeakPostParametersSampleRate2Schema,
    V2SpeakPostParametersSampleRate3Schema,
  ],
  { title: 'V2SpeakPostParametersSampleRate' },
)

export const V2SpeakPostParametersPrioritySchema = t.Literal('low', {
  title: 'V2SpeakPostParametersPriority',
})

export const SpeakV2RequestSchema = t.Object(
  {
    text: t.String({
      description:
        'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
    }),
  },
  {
    title: 'SpeakV2Request',
    description:
      'Request body for Flux TTS batch (REST) text-to-speech conversion. The full block of text is synthesized in a single request and returned as one audio response.',
  },
)

export const SpeakV2AcceptedResponseSchema = t.Object(
  {
    request_id: t.String({
      format: 'uuid',
      description: 'Unique identifier for tracking the asynchronous request',
    }),
  },
  {
    title: 'SpeakV2AcceptedResponse',
    description:
      'Accepted response returned when a callback URL is supplied; the audio is delivered asynchronously to that URL.',
  },
)
