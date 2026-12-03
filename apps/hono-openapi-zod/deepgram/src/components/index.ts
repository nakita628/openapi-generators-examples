import * as z from 'zod'

export const AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema = z
  .enum([
    'gpt-5',
    'gpt-5-mini',
    'gpt-5-nano',
    'gpt-4.1',
    'gpt-4.1-mini',
    'gpt-4.1-nano',
    'gpt-4o',
    'gpt-4o-mini',
  ])
  .meta({ description: 'The unique identifier of the OpenAI model' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf0Id' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf0Id = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems0Schema = z
  .object({
    id: AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema.meta({
      description: 'The unique identifier of the OpenAI model',
    }),
    name: z.string().meta({ description: 'The display name of the model' }),
    provider: z.any().meta({ description: 'The provider of the model' }),
  })
  .meta({ description: 'OpenAI models' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItems0' })

export type AgentThinkModelsV1ResponseModelsItems0 = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItems0Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema = z
  .enum(['claude-3-5-haiku-latest', 'claude-sonnet-4-20250514'])
  .meta({ description: 'The unique identifier of the Anthropic model' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf1Id' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf1Id = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems1Schema = z
  .object({
    id: AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema.meta({
      description: 'The unique identifier of the Anthropic model',
    }),
    name: z.string().meta({ description: 'The display name of the model' }),
    provider: z.any().meta({ description: 'The provider of the model' }),
  })
  .meta({ description: 'Anthropic models' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItems1' })

export type AgentThinkModelsV1ResponseModelsItems1 = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItems1Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema = z
  .enum(['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-lite'])
  .meta({ description: 'The unique identifier of the Google model' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf2Id' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf2Id = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems2Schema = z
  .object({
    id: AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema.meta({
      description: 'The unique identifier of the Google model',
    }),
    name: z.string().meta({ description: 'The display name of the model' }),
    provider: z.any().meta({ description: 'The provider of the model' }),
  })
  .meta({ description: 'Google models' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItems2' })

export type AgentThinkModelsV1ResponseModelsItems2 = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItems2Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema = z
  .literal('openai/gpt-oss-20b')
  .meta({ description: 'The unique identifier of the Groq model' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItemsOneOf3Id' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf3Id = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems3Schema = z
  .object({
    id: AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema.meta({
      description: 'The unique identifier of the Groq model',
    }),
    name: z.string().meta({ description: 'The display name of the model' }),
    provider: z.any().meta({ description: 'The provider of the model' }),
  })
  .meta({ description: 'Groq models' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItems3' })

export type AgentThinkModelsV1ResponseModelsItems3 = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItems3Schema
>

export const AgentThinkModelsV1ResponseModelsItems4Schema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs)',
      }),
    name: z.string().meta({ description: 'The display name of the model' }),
    provider: z.any().meta({ description: 'The provider of the model' }),
  })
  .meta({ description: 'AWS Bedrock models (custom models accepted)' })
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItems4' })

export type AgentThinkModelsV1ResponseModelsItems4 = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItems4Schema
>

export const AgentThinkModelsV1ResponseModelsItemsSchema = z
  .xor([
    AgentThinkModelsV1ResponseModelsItems0Schema,
    AgentThinkModelsV1ResponseModelsItems1Schema,
    AgentThinkModelsV1ResponseModelsItems2Schema,
    AgentThinkModelsV1ResponseModelsItems3Schema,
    AgentThinkModelsV1ResponseModelsItems4Schema,
  ])
  .meta({ ref: 'AgentThinkModelsV1ResponseModelsItems' })

export type AgentThinkModelsV1ResponseModelsItems = z.infer<
  typeof AgentThinkModelsV1ResponseModelsItemsSchema
>

export const AgentThinkModelsV1ResponseSchema = z
  .object({ models: z.array(AgentThinkModelsV1ResponseModelsItemsSchema) })
  .meta({ ref: 'AgentThinkModelsV1Response' })

export type AgentThinkModelsV1Response = z.infer<typeof AgentThinkModelsV1ResponseSchema>

export const ErrorResponseTextErrorSchema = z.string().meta({ ref: 'ErrorResponseTextError' })

export type ErrorResponseTextError = z.infer<typeof ErrorResponseTextErrorSchema>

export const ErrorResponseLegacyErrorSchema = z
  .object({
    err_code: z.string().meta({ description: 'The error code' }).exactOptional(),
    err_msg: z.string().meta({ description: 'The error message' }).exactOptional(),
    request_id: z.string().meta({ description: 'The request ID' }).exactOptional(),
  })
  .meta({ ref: 'ErrorResponseLegacyError' })

export type ErrorResponseLegacyError = z.infer<typeof ErrorResponseLegacyErrorSchema>

export const ErrorResponseModernErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The category of the error' }).exactOptional(),
    message: z.string().meta({ description: 'A message about the error' }).exactOptional(),
    details: z.string().meta({ description: 'A description of the error' }).exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'The unique identifier of the request' })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorResponseModernError' })

export type ErrorResponseModernError = z.infer<typeof ErrorResponseModernErrorSchema>

export const ErrorResponseSchema = z
  .xor([
    ErrorResponseTextErrorSchema,
    ErrorResponseLegacyErrorSchema,
    ErrorResponseModernErrorSchema,
  ])
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const CreateAgentConfigurationV1RequestSchema = z
  .object({
    config: z
      .string()
      .meta({
        description: 'A valid JSON string representing the agent block of a Settings message',
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
      })
      .exactOptional(),
    api_version: z
      .int()
      .default(1)
      .meta({ description: 'API version. Defaults to 1' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating an agent configuration' })
  .meta({ ref: 'CreateAgentConfigurationV1Request' })

export type CreateAgentConfigurationV1Request = z.infer<
  typeof CreateAgentConfigurationV1RequestSchema
>

export const CreateAgentConfigurationV1ResponseConfigSchema = z
  .object({})
  .meta({ description: 'The parsed agent configuration object' })
  .meta({ ref: 'CreateAgentConfigurationV1ResponseConfig' })

export type CreateAgentConfigurationV1ResponseConfig = z.infer<
  typeof CreateAgentConfigurationV1ResponseConfigSchema
>

export const CreateAgentConfigurationV1ResponseSchema = z
  .object({
    agent_id: z
      .string()
      .meta({ description: 'The unique identifier of the newly created agent configuration' }),
    config: CreateAgentConfigurationV1ResponseConfigSchema.meta({
      description: 'The parsed agent configuration object',
    }),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata associated with the agent configuration' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAgentConfigurationV1Response' })

export type CreateAgentConfigurationV1Response = z.infer<
  typeof CreateAgentConfigurationV1ResponseSchema
>

export const AgentConfigurationV1ConfigSchema = z
  .object({})
  .meta({ description: 'The agent configuration object' })
  .meta({ ref: 'AgentConfigurationV1Config' })

export type AgentConfigurationV1Config = z.infer<typeof AgentConfigurationV1ConfigSchema>

export const AgentConfigurationV1Schema = z
  .object({
    agent_id: z.string().meta({ description: 'The unique identifier of the agent configuration' }),
    config: AgentConfigurationV1ConfigSchema.meta({
      description: 'The agent configuration object',
    }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the configuration was created' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the configuration was last updated' })
      .exactOptional(),
  })
  .meta({ description: 'A reusable agent configuration' })
  .meta({ ref: 'AgentConfigurationV1' })

export type AgentConfigurationV1 = z.infer<typeof AgentConfigurationV1Schema>

export const ListAgentConfigurationsV1ResponseSchema = z
  .object({
    agents: z
      .array(AgentConfigurationV1Schema)
      .meta({ description: 'A list of agent configurations for the project' })
      .exactOptional(),
  })
  .meta({ ref: 'ListAgentConfigurationsV1Response' })

export type ListAgentConfigurationsV1Response = z.infer<
  typeof ListAgentConfigurationsV1ResponseSchema
>

export const UpdateAgentMetadataV1RequestSchema = z
  .object({
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description: 'A map of string key-value pairs to associate with this agent configuration',
      }),
  })
  .meta({ description: 'Request body for updating agent configuration metadata' })
  .meta({ ref: 'UpdateAgentMetadataV1Request' })

export type UpdateAgentMetadataV1Request = z.infer<typeof UpdateAgentMetadataV1RequestSchema>

export const DeleteAgentConfigurationV1ResponseSchema = z
  .object({})
  .meta({ description: 'Confirmation that the agent configuration was deleted' })
  .meta({ ref: 'DeleteAgentConfigurationV1Response' })

export type DeleteAgentConfigurationV1Response = z.infer<
  typeof DeleteAgentConfigurationV1ResponseSchema
>

export const CreateAgentVariableV1RequestSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
    value: z
      .any()
      .meta({
        description:
          'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
      }),
    api_version: z
      .int()
      .default(1)
      .meta({ description: 'API version. Defaults to 1' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating an agent variable' })
  .meta({ ref: 'CreateAgentVariableV1Request' })

export type CreateAgentVariableV1Request = z.infer<typeof CreateAgentVariableV1RequestSchema>

export const AgentVariableV1Schema = z
  .object({
    variable_id: z.string().meta({ description: 'The unique identifier of the variable' }),
    key: z
      .string()
      .meta({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
    value: z.any().meta({ description: 'The value to substitute. Can be any valid JSON type' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the variable was created' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the variable was last updated' })
      .exactOptional(),
  })
  .meta({ description: 'A template variable for agent configurations' })
  .meta({ ref: 'AgentVariableV1' })

export type AgentVariableV1 = z.infer<typeof AgentVariableV1Schema>

export const ListAgentVariablesV1ResponseSchema = z
  .object({
    variables: z
      .array(AgentVariableV1Schema)
      .meta({ description: 'A list of agent variables for the project' })
      .exactOptional(),
  })
  .meta({ ref: 'ListAgentVariablesV1Response' })

export type ListAgentVariablesV1Response = z.infer<typeof ListAgentVariablesV1ResponseSchema>

export const UpdateAgentVariableV1RequestSchema = z
  .object({ value: z.any().meta({ description: 'The new value to substitute' }) })
  .meta({ description: 'Request body for updating an agent variable' })
  .meta({ ref: 'UpdateAgentVariableV1Request' })

export type UpdateAgentVariableV1Request = z.infer<typeof UpdateAgentVariableV1RequestSchema>

export const DeleteAgentVariableV1ResponseSchema = z
  .object({})
  .meta({ description: 'Confirmation that the agent variable was deleted' })
  .meta({ ref: 'DeleteAgentVariableV1Response' })

export type DeleteAgentVariableV1Response = z.infer<typeof DeleteAgentVariableV1ResponseSchema>

export const V1ListenPostParametersCallbackMethodSchema = z
  .enum(['POST', 'PUT'])
  .default('POST')
  .meta({ ref: 'V1ListenPostParametersCallbackMethod' })

export type V1ListenPostParametersCallbackMethod = z.infer<
  typeof V1ListenPostParametersCallbackMethodSchema
>

export const V1ListenPostParametersExtraSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersExtra' })

export type V1ListenPostParametersExtra = z.infer<typeof V1ListenPostParametersExtraSchema>

export const V1ListenPostParametersSummarize0Schema = z
  .literal('v2')
  .meta({ ref: 'V1ListenPostParametersSummarize0' })

export type V1ListenPostParametersSummarize0 = z.infer<
  typeof V1ListenPostParametersSummarize0Schema
>

export const V1ListenPostParametersSummarizeSchema = z
  .xor([V1ListenPostParametersSummarize0Schema, z.boolean().default(false)])
  .meta({ ref: 'V1ListenPostParametersSummarize' })

export type V1ListenPostParametersSummarize = z.infer<typeof V1ListenPostParametersSummarizeSchema>

export const V1ListenPostParametersTagSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersTag' })

export type V1ListenPostParametersTag = z.infer<typeof V1ListenPostParametersTagSchema>

export const V1ListenPostParametersCustomTopicSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersCustomTopic' })

export type V1ListenPostParametersCustomTopic = z.infer<
  typeof V1ListenPostParametersCustomTopicSchema
>

export const V1ListenPostParametersCustomTopicModeSchema = z
  .enum(['extended', 'strict'])
  .default('extended')
  .meta({ ref: 'V1ListenPostParametersCustomTopicMode' })

export type V1ListenPostParametersCustomTopicMode = z.infer<
  typeof V1ListenPostParametersCustomTopicModeSchema
>

export const V1ListenPostParametersCustomIntentSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersCustomIntent' })

export type V1ListenPostParametersCustomIntent = z.infer<
  typeof V1ListenPostParametersCustomIntentSchema
>

export const V1ListenPostParametersCustomIntentModeSchema = z
  .enum(['extended', 'strict'])
  .default('extended')
  .meta({ ref: 'V1ListenPostParametersCustomIntentMode' })

export type V1ListenPostParametersCustomIntentMode = z.infer<
  typeof V1ListenPostParametersCustomIntentModeSchema
>

export const V1ListenPostParametersDetectLanguageSchema = z
  .xor([z.boolean().default(false), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersDetectLanguage' })

export type V1ListenPostParametersDetectLanguage = z.infer<
  typeof V1ListenPostParametersDetectLanguageSchema
>

export const V1ListenPostParametersDiarizeModelSchema = z
  .enum(['latest', 'v1', 'v2'])
  .meta({ ref: 'V1ListenPostParametersDiarizeModel' })

export type V1ListenPostParametersDiarizeModel = z.infer<
  typeof V1ListenPostParametersDiarizeModelSchema
>

export const V1ListenPostParametersEncodingSchema = z
  .enum(['linear16', 'flac', 'mulaw', 'amr-nb', 'amr-wb', 'opus', 'speex', 'g729'])
  .meta({ ref: 'V1ListenPostParametersEncoding' })

export type V1ListenPostParametersEncoding = z.infer<typeof V1ListenPostParametersEncodingSchema>

export const V1ListenPostParametersKeywordsSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersKeywords' })

export type V1ListenPostParametersKeywords = z.infer<typeof V1ListenPostParametersKeywordsSchema>

export const V1ListenPostParametersLanguageHintSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersLanguageHint' })

export type V1ListenPostParametersLanguageHint = z.infer<
  typeof V1ListenPostParametersLanguageHintSchema
>

export const V1ListenPostParametersModel0Schema = z
  .enum([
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
  ])
  .meta({ description: 'Our public models available to all accounts' })
  .meta({ ref: 'V1ListenPostParametersModel0' })

export type V1ListenPostParametersModel0 = z.infer<typeof V1ListenPostParametersModel0Schema>

export const V1ListenPostParametersModelSchema = z
  .xor([V1ListenPostParametersModel0Schema, z.string()])
  .meta({ ref: 'V1ListenPostParametersModel' })

export type V1ListenPostParametersModel = z.infer<typeof V1ListenPostParametersModelSchema>

export const V1ListenPostParametersRedactSchemaOneOf1ItemsSchema = z
  .enum(['pci', 'pii', 'numbers'])
  .meta({ ref: 'V1ListenPostParametersRedactSchemaOneOf1Items' })

export type V1ListenPostParametersRedactSchemaOneOf1Items = z.infer<
  typeof V1ListenPostParametersRedactSchemaOneOf1ItemsSchema
>

export const V1ListenPostParametersRedact1Schema = z
  .array(V1ListenPostParametersRedactSchemaOneOf1ItemsSchema)
  .meta({ ref: 'V1ListenPostParametersRedact1' })

export type V1ListenPostParametersRedact1 = z.infer<typeof V1ListenPostParametersRedact1Schema>

export const V1ListenPostParametersRedactSchema = z
  .xor([z.string(), V1ListenPostParametersRedact1Schema])
  .meta({ ref: 'V1ListenPostParametersRedact' })

export type V1ListenPostParametersRedact = z.infer<typeof V1ListenPostParametersRedactSchema>

export const V1ListenPostParametersReplaceSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersReplace' })

export type V1ListenPostParametersReplace = z.infer<typeof V1ListenPostParametersReplaceSchema>

export const V1ListenPostParametersSearchSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ListenPostParametersSearch' })

export type V1ListenPostParametersSearch = z.infer<typeof V1ListenPostParametersSearchSchema>

export const V1ListenPostParametersVersion0Schema = z
  .literal('latest')
  .meta({ description: 'Use the latest version of a model' })
  .meta({ ref: 'V1ListenPostParametersVersion0' })

export type V1ListenPostParametersVersion0 = z.infer<typeof V1ListenPostParametersVersion0Schema>

export const V1ListenPostParametersVersionSchema = z
  .xor([V1ListenPostParametersVersion0Schema, z.string()])
  .meta({ ref: 'V1ListenPostParametersVersion' })

export type V1ListenPostParametersVersion = z.infer<typeof V1ListenPostParametersVersionSchema>

export const ListenV1RequestUrlSchema = z
  .object({ url: z.url() })
  .meta({ description: 'Audio file URL to transcribe' })
  .meta({ ref: 'ListenV1RequestUrl' })

export type ListenV1RequestUrl = z.infer<typeof ListenV1RequestUrlSchema>

export const ListenV1ResponseMetadataModelInfoSchema = z
  .object({})
  .meta({ ref: 'ListenV1ResponseMetadataModelInfo' })

export type ListenV1ResponseMetadataModelInfo = z.infer<
  typeof ListenV1ResponseMetadataModelInfoSchema
>

export const ListenV1ResponseMetadataDiarizeInfoSchema = z
  .object({
    model_uuid: z.string().meta({ description: 'The diarizer model UUID' }),
    arch: z.string().meta({ description: 'The diarizer arch, such as `v1` or `v2`' }),
  })
  .meta({
    description: 'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
  })
  .meta({ ref: 'ListenV1ResponseMetadataDiarizeInfo' })

export type ListenV1ResponseMetadataDiarizeInfo = z.infer<
  typeof ListenV1ResponseMetadataDiarizeInfoSchema
>

export const ListenV1ResponseMetadataSummaryInfoSchema = z
  .object({
    model_uuid: z.string().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseMetadataSummaryInfo' })

export type ListenV1ResponseMetadataSummaryInfo = z.infer<
  typeof ListenV1ResponseMetadataSummaryInfoSchema
>

export const ListenV1ResponseMetadataSentimentInfoSchema = z
  .object({
    model_uuid: z.string().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseMetadataSentimentInfo' })

export type ListenV1ResponseMetadataSentimentInfo = z.infer<
  typeof ListenV1ResponseMetadataSentimentInfoSchema
>

export const ListenV1ResponseMetadataTopicsInfoSchema = z
  .object({
    model_uuid: z.string().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseMetadataTopicsInfo' })

export type ListenV1ResponseMetadataTopicsInfo = z.infer<
  typeof ListenV1ResponseMetadataTopicsInfoSchema
>

export const ListenV1ResponseMetadataIntentsInfoSchema = z
  .object({
    model_uuid: z.string().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseMetadataIntentsInfo' })

export type ListenV1ResponseMetadataIntentsInfo = z.infer<
  typeof ListenV1ResponseMetadataIntentsInfoSchema
>

export const ListenV1ResponseMetadataSchema = z
  .object({
    transaction_key: z.string().default('deprecated').meta({ deprecated: true }).exactOptional(),
    request_id: z.uuid(),
    sha256: z.string(),
    created: z.iso.datetime({ offset: true }),
    duration: z.number(),
    channels: z.int(),
    models: z.array(z.string()),
    model_info: ListenV1ResponseMetadataModelInfoSchema,
    diarize_info: ListenV1ResponseMetadataDiarizeInfoSchema.meta({
      description:
        'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
    }).exactOptional(),
    summary_info: ListenV1ResponseMetadataSummaryInfoSchema.exactOptional(),
    sentiment_info: ListenV1ResponseMetadataSentimentInfoSchema.exactOptional(),
    topics_info: ListenV1ResponseMetadataTopicsInfoSchema.exactOptional(),
    intents_info: ListenV1ResponseMetadataIntentsInfoSchema.exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseMetadata' })

export type ListenV1ResponseMetadata = z.infer<typeof ListenV1ResponseMetadataSchema>

export const ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema = z
  .object({
    confidence: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    snippet: z.string().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems' })

export type ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSearchItemsSchema = z
  .object({
    query: z.string().exactOptional(),
    hits: z.array(ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema).exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsSearchItems' })

export type ListenV1ResponseResultsChannelsItemsSearchItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema = z
  .object({
    word: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    confidence: z.string().exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
      })
      .exactOptional(),
    speaker: z
      .int()
      .meta({ description: 'The speaker of the word, present when diarization is enabled' })
      .exactOptional(),
    speaker_confidence: z
      .string()
      .meta({
        description:
          'Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  z
    .object({
      text: z.string().exactOptional(),
      start: z.string().exactOptional(),
      end: z.string().exactOptional(),
    })
    .meta({
      ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems',
    })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems =
  z.infer<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  z
    .object({
      sentences: z
        .array(
          ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
        )
        .exactOptional(),
      speaker: z.int().exactOptional(),
      num_words: z.int().exactOptional(),
      start: z.string().exactOptional(),
      end: z.string().exactOptional(),
    })
    .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems =
  z.infer<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema = z
  .object({
    transcript: z.string().exactOptional(),
    paragraphs: z
      .array(ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema)
      .exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema = z
  .object({
    label: z.string().exactOptional(),
    value: z.string().exactOptional(),
    raw_value: z.string().exactOptional(),
    confidence: z.string().exactOptional(),
    start_word: z.string().exactOptional(),
    end_word: z.string().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema = z
  .object({
    summary: z.string().exactOptional(),
    start_word: z.string().exactOptional(),
    end_word: z.string().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema = z
  .object({
    text: z.string().exactOptional(),
    start_word: z.string().exactOptional(),
    end_word: z.string().exactOptional(),
    topics: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema = z
  .object({
    transcript: z.string().exactOptional(),
    confidence: z.string().exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages.',
      })
      .exactOptional(),
    languages_hinted: z
      .array(z.string())
      .meta({
        description:
          'The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response (`model=nova-3&language=multi`); an empty array when no `language_hint` was sent.',
      })
      .exactOptional(),
    words: z
      .array(ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema)
      .exactOptional(),
    paragraphs:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema.exactOptional(),
    entities: z
      .array(ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema)
      .exactOptional(),
    summaries: z
      .array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema)
      .exactOptional(),
    topics: z
      .array(ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema)
      .exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItemsAlternativesItems' })

export type ListenV1ResponseResultsChannelsItemsAlternativesItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSchema = z
  .object({
    search: z.array(ListenV1ResponseResultsChannelsItemsSearchItemsSchema).exactOptional(),
    alternatives: z
      .array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema)
      .exactOptional(),
    detected_language: z.string().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsChannelsItems' })

export type ListenV1ResponseResultsChannelsItems = z.infer<
  typeof ListenV1ResponseResultsChannelsItemsSchema
>

export const ListenV1ResponseResultsChannelsSchema = z
  .array(ListenV1ResponseResultsChannelsItemsSchema)
  .meta({ ref: 'ListenV1ResponseResultsChannels' })

export type ListenV1ResponseResultsChannels = z.infer<typeof ListenV1ResponseResultsChannelsSchema>

export const ListenV1ResponseResultsUtterancesItemsWordsItemsSchema = z
  .object({
    word: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    confidence: z.string().exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
      })
      .exactOptional(),
    speaker: z.int().exactOptional(),
    speaker_confidence: z.string().exactOptional(),
    punctuated_word: z.string().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsUtterancesItemsWordsItems' })

export type ListenV1ResponseResultsUtterancesItemsWordsItems = z.infer<
  typeof ListenV1ResponseResultsUtterancesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsUtterancesItemsSchema = z
  .object({
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    confidence: z.string().exactOptional(),
    channel: z.int().exactOptional(),
    transcript: z.string().exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`.',
      })
      .exactOptional(),
    words: z.array(ListenV1ResponseResultsUtterancesItemsWordsItemsSchema).exactOptional(),
    speaker: z.int().exactOptional(),
    id: z.uuid().exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResultsUtterancesItems' })

export type ListenV1ResponseResultsUtterancesItems = z.infer<
  typeof ListenV1ResponseResultsUtterancesItemsSchema
>

export const ListenV1ResponseResultsUtterancesSchema = z
  .array(ListenV1ResponseResultsUtterancesItemsSchema)
  .meta({ ref: 'ListenV1ResponseResultsUtterances' })

export type ListenV1ResponseResultsUtterances = z.infer<
  typeof ListenV1ResponseResultsUtterancesSchema
>

export const ListenV1ResponseResultsSummarySchema = z
  .object({ result: z.string().exactOptional(), short: z.string().exactOptional() })
  .meta({ ref: 'ListenV1ResponseResultsSummary' })

export type ListenV1ResponseResultsSummary = z.infer<typeof ListenV1ResponseResultsSummarySchema>

export const SharedTopicsSegmentsItemsTopicsItemsSchema = z
  .object({ topic: z.string().exactOptional(), confidence_score: z.string().exactOptional() })
  .meta({ ref: 'SharedTopicsSegmentsItemsTopicsItems' })

export type SharedTopicsSegmentsItemsTopicsItems = z.infer<
  typeof SharedTopicsSegmentsItemsTopicsItemsSchema
>

export const SharedTopicsSegmentsItemsSchema = z
  .object({
    text: z.string().exactOptional(),
    start_word: z.number().exactOptional(),
    end_word: z.number().exactOptional(),
    topics: z.array(SharedTopicsSegmentsItemsTopicsItemsSchema).exactOptional(),
  })
  .meta({ ref: 'SharedTopicsSegmentsItems' })

export type SharedTopicsSegmentsItems = z.infer<typeof SharedTopicsSegmentsItemsSchema>

export const SharedTopicsSchema = z
  .object({ segments: z.array(SharedTopicsSegmentsItemsSchema).exactOptional() })
  .meta({ description: 'Output whenever `topics=true` is used' })
  .meta({ ref: 'SharedTopics' })

export type SharedTopics = z.infer<typeof SharedTopicsSchema>

export const SharedIntentsSegmentsItemsIntentsItemsSchema = z
  .object({ intent: z.string().exactOptional(), confidence_score: z.string().exactOptional() })
  .meta({ ref: 'SharedIntentsSegmentsItemsIntentsItems' })

export type SharedIntentsSegmentsItemsIntentsItems = z.infer<
  typeof SharedIntentsSegmentsItemsIntentsItemsSchema
>

export const SharedIntentsSegmentsItemsSchema = z
  .object({
    text: z.string().exactOptional(),
    start_word: z.number().exactOptional(),
    end_word: z.number().exactOptional(),
    intents: z.array(SharedIntentsSegmentsItemsIntentsItemsSchema).exactOptional(),
  })
  .meta({ ref: 'SharedIntentsSegmentsItems' })

export type SharedIntentsSegmentsItems = z.infer<typeof SharedIntentsSegmentsItemsSchema>

export const SharedIntentsSchema = z
  .object({ segments: z.array(SharedIntentsSegmentsItemsSchema).exactOptional() })
  .meta({ description: 'Output whenever `intents=true` is used' })
  .meta({ ref: 'SharedIntents' })

export type SharedIntents = z.infer<typeof SharedIntentsSchema>

export const SharedSentimentsSegmentsItemsSchema = z
  .object({
    text: z.string().exactOptional(),
    start_word: z.number().exactOptional(),
    end_word: z.number().exactOptional(),
    sentiment: z.string().exactOptional(),
    sentiment_score: z.number().exactOptional(),
  })
  .meta({ ref: 'SharedSentimentsSegmentsItems' })

export type SharedSentimentsSegmentsItems = z.infer<typeof SharedSentimentsSegmentsItemsSchema>

export const SharedSentimentsAverageSchema = z
  .object({ sentiment: z.string().exactOptional(), sentiment_score: z.number().exactOptional() })
  .meta({ ref: 'SharedSentimentsAverage' })

export type SharedSentimentsAverage = z.infer<typeof SharedSentimentsAverageSchema>

export const SharedSentimentsSchema = z
  .object({
    segments: z.array(SharedSentimentsSegmentsItemsSchema).exactOptional(),
    average: SharedSentimentsAverageSchema.exactOptional(),
  })
  .meta({ description: 'Output whenever `sentiment=true` is used' })
  .meta({ ref: 'SharedSentiments' })

export type SharedSentiments = z.infer<typeof SharedSentimentsSchema>

export const ListenV1ResponseResultsSchema = z
  .object({
    channels: ListenV1ResponseResultsChannelsSchema,
    utterances: ListenV1ResponseResultsUtterancesSchema.exactOptional(),
    summary: ListenV1ResponseResultsSummarySchema.exactOptional(),
    topics: SharedTopicsSchema.exactOptional(),
    intents: SharedIntentsSchema.exactOptional(),
    sentiments: SharedSentimentsSchema.exactOptional(),
  })
  .meta({ ref: 'ListenV1ResponseResults' })

export type ListenV1ResponseResults = z.infer<typeof ListenV1ResponseResultsSchema>

export const ListenV1ResponseSchema = z
  .object({ metadata: ListenV1ResponseMetadataSchema, results: ListenV1ResponseResultsSchema })
  .meta({ description: 'The standard transcription response' })
  .meta({ ref: 'ListenV1Response' })

export type ListenV1Response = z.infer<typeof ListenV1ResponseSchema>

export const ListenV1AcceptedResponseSchema = z
  .object({
    request_id: z
      .uuid()
      .meta({ description: 'Unique identifier for tracking the asynchronous request' }),
  })
  .meta({ description: 'Accepted response for asynchronous transcription requests' })
  .meta({ ref: 'ListenV1AcceptedResponse' })

export type ListenV1AcceptedResponse = z.infer<typeof ListenV1AcceptedResponseSchema>

export const ListenV1MediaTranscribeResponse200Schema = z
  .xor([ListenV1ResponseSchema, ListenV1AcceptedResponseSchema])
  .meta({ ref: 'listen_v1_media_transcribe_Response_200' })

export type ListenV1MediaTranscribeResponse200 = z.infer<
  typeof ListenV1MediaTranscribeResponse200Schema
>

export const V1SpeakPostParametersCallbackMethodSchema = z
  .enum(['POST', 'PUT'])
  .default('POST')
  .meta({ ref: 'V1SpeakPostParametersCallbackMethod' })

export type V1SpeakPostParametersCallbackMethod = z.infer<
  typeof V1SpeakPostParametersCallbackMethodSchema
>

export const V1SpeakPostParametersTagSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1SpeakPostParametersTag' })

export type V1SpeakPostParametersTag = z.infer<typeof V1SpeakPostParametersTagSchema>

export const V1SpeakPostParametersBitRate0Schema = z
  .enum(['32000', '48000'])
  .meta({ description: 'Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.' })
  .meta({ ref: 'V1SpeakPostParametersBitRate0' })

export type V1SpeakPostParametersBitRate0 = z.infer<typeof V1SpeakPostParametersBitRate0Schema>

export const V1SpeakPostParametersBitRateSchema = z
  .xor([
    V1SpeakPostParametersBitRate0Schema,
    z.number().min(4000).max(650000),
    z.number().min(4000).max(192000),
  ])
  .meta({ ref: 'V1SpeakPostParametersBitRate' })

export type V1SpeakPostParametersBitRate = z.infer<typeof V1SpeakPostParametersBitRateSchema>

export const V1SpeakPostParametersContainer0Schema = z
  .literal('none')
  .meta({ description: 'No container.' })
  .meta({ ref: 'V1SpeakPostParametersContainer0' })

export type V1SpeakPostParametersContainer0 = z.infer<typeof V1SpeakPostParametersContainer0Schema>

export const V1SpeakPostParametersContainer1Schema = z
  .literal('wav')
  .meta({
    description: 'Encoding - linear16. Supported container - wav (default), or no container.',
  })
  .meta({ ref: 'V1SpeakPostParametersContainer1' })

export type V1SpeakPostParametersContainer1 = z.infer<typeof V1SpeakPostParametersContainer1Schema>

export const V1SpeakPostParametersContainer2Schema = z
  .literal('wav')
  .meta({ description: 'Encoding - mulaw. Supported container - wav (default), or no container.' })
  .meta({ ref: 'V1SpeakPostParametersContainer2' })

export type V1SpeakPostParametersContainer2 = z.infer<typeof V1SpeakPostParametersContainer2Schema>

export const V1SpeakPostParametersContainer3Schema = z
  .literal('wav')
  .meta({ description: 'Encoding - alaw. Supported container - wav (default), or no container.' })
  .meta({ ref: 'V1SpeakPostParametersContainer3' })

export type V1SpeakPostParametersContainer3 = z.infer<typeof V1SpeakPostParametersContainer3Schema>

export const V1SpeakPostParametersContainer4Schema = z
  .literal('ogg')
  .meta({ description: 'Encoding - opus. Supported container - ogg (default).' })
  .meta({ ref: 'V1SpeakPostParametersContainer4' })

export type V1SpeakPostParametersContainer4 = z.infer<typeof V1SpeakPostParametersContainer4Schema>

export const V1SpeakPostParametersContainerSchema = z
  .xor([
    V1SpeakPostParametersContainer0Schema,
    V1SpeakPostParametersContainer1Schema,
    V1SpeakPostParametersContainer2Schema,
    V1SpeakPostParametersContainer3Schema,
    V1SpeakPostParametersContainer4Schema,
  ])
  .meta({ ref: 'V1SpeakPostParametersContainer' })

export type V1SpeakPostParametersContainer = z.infer<typeof V1SpeakPostParametersContainerSchema>

export const V1SpeakPostParametersEncoding0Schema = z
  .literal('linear16')
  .meta({
    description:
      'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
  })
  .meta({ ref: 'V1SpeakPostParametersEncoding0' })

export type V1SpeakPostParametersEncoding0 = z.infer<typeof V1SpeakPostParametersEncoding0Schema>

export const V1SpeakPostParametersEncoding1Schema = z
  .literal('flac')
  .meta({ description: 'Encoding - flac. Lossless audio format for high-quality compression.' })
  .meta({ ref: 'V1SpeakPostParametersEncoding1' })

export type V1SpeakPostParametersEncoding1 = z.infer<typeof V1SpeakPostParametersEncoding1Schema>

export const V1SpeakPostParametersEncoding2Schema = z
  .literal('mulaw')
  .meta({ description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.' })
  .meta({ ref: 'V1SpeakPostParametersEncoding2' })

export type V1SpeakPostParametersEncoding2 = z.infer<typeof V1SpeakPostParametersEncoding2Schema>

export const V1SpeakPostParametersEncoding3Schema = z
  .literal('alaw')
  .meta({ description: 'Encoding - alaw. Similar to mulaw but used in international telephony.' })
  .meta({ ref: 'V1SpeakPostParametersEncoding3' })

export type V1SpeakPostParametersEncoding3 = z.infer<typeof V1SpeakPostParametersEncoding3Schema>

export const V1SpeakPostParametersEncoding4Schema = z
  .literal('mp3')
  .meta({ description: 'Encoding - mp3. Popular compressed audio format for music and streaming.' })
  .meta({ ref: 'V1SpeakPostParametersEncoding4' })

export type V1SpeakPostParametersEncoding4 = z.infer<typeof V1SpeakPostParametersEncoding4Schema>

export const V1SpeakPostParametersEncoding5Schema = z
  .literal('opus')
  .meta({
    description:
      'Encoding - opus. High-compression audio format optimized for real-time communications.',
  })
  .meta({ ref: 'V1SpeakPostParametersEncoding5' })

export type V1SpeakPostParametersEncoding5 = z.infer<typeof V1SpeakPostParametersEncoding5Schema>

export const V1SpeakPostParametersEncoding6Schema = z
  .literal('aac')
  .meta({
    description:
      'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
  })
  .meta({ ref: 'V1SpeakPostParametersEncoding6' })

export type V1SpeakPostParametersEncoding6 = z.infer<typeof V1SpeakPostParametersEncoding6Schema>

export const V1SpeakPostParametersEncodingSchema = z
  .xor([
    V1SpeakPostParametersEncoding0Schema,
    V1SpeakPostParametersEncoding1Schema,
    V1SpeakPostParametersEncoding2Schema,
    V1SpeakPostParametersEncoding3Schema,
    V1SpeakPostParametersEncoding4Schema,
    V1SpeakPostParametersEncoding5Schema,
    V1SpeakPostParametersEncoding6Schema,
  ])
  .meta({ ref: 'V1SpeakPostParametersEncoding' })

export type V1SpeakPostParametersEncoding = z.infer<typeof V1SpeakPostParametersEncodingSchema>

export const V1SpeakPostParametersModelSchema = z
  .enum([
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
  ])
  .default('aura-asteria-en')
  .meta({ ref: 'V1SpeakPostParametersModel' })

export type V1SpeakPostParametersModel = z.infer<typeof V1SpeakPostParametersModelSchema>

export const V1SpeakPostParametersSampleRate0Schema = z
  .enum(['8000', '16000', '24000', '32000', '48000'])
  .meta({
    description:
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.',
  })
  .meta({ ref: 'V1SpeakPostParametersSampleRate0' })

export type V1SpeakPostParametersSampleRate0 = z.infer<
  typeof V1SpeakPostParametersSampleRate0Schema
>

export const V1SpeakPostParametersSampleRate1Schema = z
  .enum(['8000', '16000'])
  .meta({ description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.' })
  .meta({ ref: 'V1SpeakPostParametersSampleRate1' })

export type V1SpeakPostParametersSampleRate1 = z.infer<
  typeof V1SpeakPostParametersSampleRate1Schema
>

export const V1SpeakPostParametersSampleRate2Schema = z
  .enum(['8000', '16000'])
  .meta({ description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.' })
  .meta({ ref: 'V1SpeakPostParametersSampleRate2' })

export type V1SpeakPostParametersSampleRate2 = z.infer<
  typeof V1SpeakPostParametersSampleRate2Schema
>

export const V1SpeakPostParametersSampleRate3Schema = z
  .literal('22050')
  .meta({ description: 'Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).' })
  .meta({ ref: 'V1SpeakPostParametersSampleRate3' })

export type V1SpeakPostParametersSampleRate3 = z.infer<
  typeof V1SpeakPostParametersSampleRate3Schema
>

export const V1SpeakPostParametersSampleRate4Schema = z
  .literal('48000')
  .meta({ description: 'Encoding - opus. Sample rate is fixed at 48000 Hz.' })
  .meta({ ref: 'V1SpeakPostParametersSampleRate4' })

export type V1SpeakPostParametersSampleRate4 = z.infer<
  typeof V1SpeakPostParametersSampleRate4Schema
>

export const V1SpeakPostParametersSampleRateSchema = z
  .xor([
    V1SpeakPostParametersSampleRate0Schema,
    V1SpeakPostParametersSampleRate1Schema,
    V1SpeakPostParametersSampleRate2Schema,
    V1SpeakPostParametersSampleRate3Schema,
    V1SpeakPostParametersSampleRate4Schema,
  ])
  .meta({ ref: 'V1SpeakPostParametersSampleRate' })

export type V1SpeakPostParametersSampleRate = z.infer<typeof V1SpeakPostParametersSampleRateSchema>

export const SpeakV1RequestSchema = z
  .object({ text: z.string().meta({ description: 'The text content to be converted to speech' }) })
  .meta({ description: 'Request body for text-to-speech conversion' })
  .meta({ ref: 'SpeakV1Request' })

export type SpeakV1Request = z.infer<typeof SpeakV1RequestSchema>

export const SpeakV1AudioGenerateResponse200Schema = z
  .object({})
  .meta({ description: 'Empty response body' })
  .meta({ ref: 'speak_v1_audio_generate_Response_200' })

export type SpeakV1AudioGenerateResponse200 = z.infer<typeof SpeakV1AudioGenerateResponse200Schema>

export const V1ReadPostParametersCallbackMethodSchema = z
  .enum(['POST', 'PUT'])
  .default('POST')
  .meta({ ref: 'V1ReadPostParametersCallbackMethod' })

export type V1ReadPostParametersCallbackMethod = z.infer<
  typeof V1ReadPostParametersCallbackMethodSchema
>

export const V1ReadPostParametersSummarize0Schema = z
  .literal('v2')
  .meta({ ref: 'V1ReadPostParametersSummarize0' })

export type V1ReadPostParametersSummarize0 = z.infer<typeof V1ReadPostParametersSummarize0Schema>

export const V1ReadPostParametersSummarizeSchema = z
  .xor([V1ReadPostParametersSummarize0Schema, z.boolean().default(false)])
  .meta({ ref: 'V1ReadPostParametersSummarize' })

export type V1ReadPostParametersSummarize = z.infer<typeof V1ReadPostParametersSummarizeSchema>

export const V1ReadPostParametersTagSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ReadPostParametersTag' })

export type V1ReadPostParametersTag = z.infer<typeof V1ReadPostParametersTagSchema>

export const V1ReadPostParametersCustomTopicSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ReadPostParametersCustomTopic' })

export type V1ReadPostParametersCustomTopic = z.infer<typeof V1ReadPostParametersCustomTopicSchema>

export const V1ReadPostParametersCustomTopicModeSchema = z
  .enum(['extended', 'strict'])
  .default('extended')
  .meta({ ref: 'V1ReadPostParametersCustomTopicMode' })

export type V1ReadPostParametersCustomTopicMode = z.infer<
  typeof V1ReadPostParametersCustomTopicModeSchema
>

export const V1ReadPostParametersCustomIntentSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V1ReadPostParametersCustomIntent' })

export type V1ReadPostParametersCustomIntent = z.infer<
  typeof V1ReadPostParametersCustomIntentSchema
>

export const V1ReadPostParametersCustomIntentModeSchema = z
  .enum(['extended', 'strict'])
  .default('extended')
  .meta({ ref: 'V1ReadPostParametersCustomIntentMode' })

export type V1ReadPostParametersCustomIntentMode = z.infer<
  typeof V1ReadPostParametersCustomIntentModeSchema
>

export const ReadV1RequestUrlSchema = z
  .object({ url: z.url().meta({ description: 'A URL pointing to the text source' }) })
  .meta({ ref: 'ReadV1RequestUrl' })

export type ReadV1RequestUrl = z.infer<typeof ReadV1RequestUrlSchema>

export const ReadV1RequestTextSchema = z
  .object({ text: z.string().meta({ description: 'The plain text to analyze' }) })
  .meta({ ref: 'ReadV1RequestText' })

export type ReadV1RequestText = z.infer<typeof ReadV1RequestTextSchema>

export const ReadV1RequestSchema = z
  .xor([ReadV1RequestUrlSchema, ReadV1RequestTextSchema])
  .meta({ ref: 'ReadV1Request' })

export type ReadV1Request = z.infer<typeof ReadV1RequestSchema>

export const ReadV1ResponseMetadataMetadataSummaryInfoSchema = z
  .object({
    model_uuid: z.uuid().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ReadV1ResponseMetadataMetadataSummaryInfo' })

export type ReadV1ResponseMetadataMetadataSummaryInfo = z.infer<
  typeof ReadV1ResponseMetadataMetadataSummaryInfoSchema
>

export const ReadV1ResponseMetadataMetadataSentimentInfoSchema = z
  .object({
    model_uuid: z.uuid().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ReadV1ResponseMetadataMetadataSentimentInfo' })

export type ReadV1ResponseMetadataMetadataSentimentInfo = z.infer<
  typeof ReadV1ResponseMetadataMetadataSentimentInfoSchema
>

export const ReadV1ResponseMetadataMetadataTopicsInfoSchema = z
  .object({
    model_uuid: z.uuid().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ReadV1ResponseMetadataMetadataTopicsInfo' })

export type ReadV1ResponseMetadataMetadataTopicsInfo = z.infer<
  typeof ReadV1ResponseMetadataMetadataTopicsInfoSchema
>

export const ReadV1ResponseMetadataMetadataIntentsInfoSchema = z
  .object({
    model_uuid: z.uuid().exactOptional(),
    input_tokens: z.int().exactOptional(),
    output_tokens: z.int().exactOptional(),
  })
  .meta({ ref: 'ReadV1ResponseMetadataMetadataIntentsInfo' })

export type ReadV1ResponseMetadataMetadataIntentsInfo = z.infer<
  typeof ReadV1ResponseMetadataMetadataIntentsInfoSchema
>

export const ReadV1ResponseMetadataMetadataSchema = z
  .object({
    request_id: z.uuid().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    language: z.string().exactOptional(),
    summary_info: ReadV1ResponseMetadataMetadataSummaryInfoSchema.exactOptional(),
    sentiment_info: ReadV1ResponseMetadataMetadataSentimentInfoSchema.exactOptional(),
    topics_info: ReadV1ResponseMetadataMetadataTopicsInfoSchema.exactOptional(),
    intents_info: ReadV1ResponseMetadataMetadataIntentsInfoSchema.exactOptional(),
  })
  .meta({ ref: 'ReadV1ResponseMetadataMetadata' })

export type ReadV1ResponseMetadataMetadata = z.infer<typeof ReadV1ResponseMetadataMetadataSchema>

export const ReadV1ResponseMetadataSchema = z
  .object({ metadata: ReadV1ResponseMetadataMetadataSchema.exactOptional() })
  .meta({ ref: 'ReadV1ResponseMetadata' })

export type ReadV1ResponseMetadata = z.infer<typeof ReadV1ResponseMetadataSchema>

export const ReadV1ResponseResultsSummaryResultsSummarySchema = z
  .object({ text: z.string().exactOptional() })
  .meta({ ref: 'ReadV1ResponseResultsSummaryResultsSummary' })

export type ReadV1ResponseResultsSummaryResultsSummary = z.infer<
  typeof ReadV1ResponseResultsSummaryResultsSummarySchema
>

export const ReadV1ResponseResultsSummaryResultsSchema = z
  .object({ summary: ReadV1ResponseResultsSummaryResultsSummarySchema.exactOptional() })
  .meta({ ref: 'ReadV1ResponseResultsSummaryResults' })

export type ReadV1ResponseResultsSummaryResults = z.infer<
  typeof ReadV1ResponseResultsSummaryResultsSchema
>

export const ReadV1ResponseResultsSummarySchema = z
  .object({ results: ReadV1ResponseResultsSummaryResultsSchema.exactOptional() })
  .meta({ description: 'Output whenever `summary=true` is used' })
  .meta({ ref: 'ReadV1ResponseResultsSummary' })

export type ReadV1ResponseResultsSummary = z.infer<typeof ReadV1ResponseResultsSummarySchema>

export const ReadV1ResponseResultsSchema = z
  .object({
    summary: ReadV1ResponseResultsSummarySchema.exactOptional(),
    topics: SharedTopicsSchema.exactOptional(),
    intents: SharedIntentsSchema.exactOptional(),
    sentiments: SharedSentimentsSchema.exactOptional(),
  })
  .meta({ ref: 'ReadV1ResponseResults' })

export type ReadV1ResponseResults = z.infer<typeof ReadV1ResponseResultsSchema>

export const ReadV1ResponseSchema = z
  .object({ metadata: ReadV1ResponseMetadataSchema, results: ReadV1ResponseResultsSchema })
  .meta({ description: 'The standard text response' })
  .meta({ ref: 'ReadV1Response' })

export type ReadV1Response = z.infer<typeof ReadV1ResponseSchema>

export const ListProjectsV1ResponseProjectsItemsSchema = z
  .object({
    project_id: z
      .string()
      .meta({ description: 'The unique identifier of the project' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the project' }).exactOptional(),
  })
  .meta({ ref: 'ListProjectsV1ResponseProjectsItems' })

export type ListProjectsV1ResponseProjectsItems = z.infer<
  typeof ListProjectsV1ResponseProjectsItemsSchema
>

export const ListProjectsV1ResponseSchema = z
  .object({ projects: z.array(ListProjectsV1ResponseProjectsItemsSchema).exactOptional() })
  .meta({ ref: 'ListProjectsV1Response' })

export type ListProjectsV1Response = z.infer<typeof ListProjectsV1ResponseSchema>

export const GetProjectV1ResponseSchema = z
  .object({
    project_id: z
      .string()
      .meta({ description: 'The unique identifier of the project' })
      .exactOptional(),
    mip_opt_out: z
      .boolean()
      .meta({ description: 'Model Improvement Program opt-out' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the project' }).exactOptional(),
  })
  .meta({ ref: 'GetProjectV1Response' })

export type GetProjectV1Response = z.infer<typeof GetProjectV1ResponseSchema>

export const UpdateProjectV1RequestSchema = z
  .object({ name: z.string().meta({ description: 'The name of the project' }).exactOptional() })
  .meta({ ref: 'UpdateProjectV1Request' })

export type UpdateProjectV1Request = z.infer<typeof UpdateProjectV1RequestSchema>

export const UpdateProjectV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'confirmation message' }).exactOptional() })
  .meta({ ref: 'UpdateProjectV1Response' })

export type UpdateProjectV1Response = z.infer<typeof UpdateProjectV1ResponseSchema>

export const DeleteProjectV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'Confirmation message' }).exactOptional() })
  .meta({ ref: 'DeleteProjectV1Response' })

export type DeleteProjectV1Response = z.infer<typeof DeleteProjectV1ResponseSchema>

export const LeaveProjectV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'confirmation message' }).exactOptional() })
  .meta({ ref: 'LeaveProjectV1Response' })

export type LeaveProjectV1Response = z.infer<typeof LeaveProjectV1ResponseSchema>

export const ListModelsV1ResponseSttModelsSchema = z
  .object({
    name: z.string().exactOptional(),
    canonical_name: z.string().exactOptional(),
    architecture: z.string().exactOptional(),
    languages: z.array(z.string()).exactOptional(),
    version: z.string().exactOptional(),
    uuid: z.string().exactOptional(),
    batch: z.boolean().exactOptional(),
    streaming: z.boolean().exactOptional(),
    formatted_output: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ListModelsV1ResponseSttModels' })

export type ListModelsV1ResponseSttModels = z.infer<typeof ListModelsV1ResponseSttModelsSchema>

export const ListModelsV1ResponseTtsModelsMetadataSchema = z
  .object({
    accent: z.string().exactOptional(),
    age: z.string().exactOptional(),
    color: z.string().exactOptional(),
    image: z.url().exactOptional(),
    sample: z.url().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    use_cases: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ListModelsV1ResponseTtsModelsMetadata' })

export type ListModelsV1ResponseTtsModelsMetadata = z.infer<
  typeof ListModelsV1ResponseTtsModelsMetadataSchema
>

export const ListModelsV1ResponseTtsModelsSchema = z
  .object({
    name: z.string().exactOptional(),
    canonical_name: z.string().exactOptional(),
    architecture: z.string().exactOptional(),
    languages: z.array(z.string()).exactOptional(),
    version: z.string().exactOptional(),
    uuid: z.uuid().exactOptional(),
    metadata: ListModelsV1ResponseTtsModelsMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'ListModelsV1ResponseTtsModels' })

export type ListModelsV1ResponseTtsModels = z.infer<typeof ListModelsV1ResponseTtsModelsSchema>

export const ListModelsV1ResponseSchema = z
  .object({
    stt: z.array(ListModelsV1ResponseSttModelsSchema).exactOptional(),
    tts: z.array(ListModelsV1ResponseTtsModelsSchema).exactOptional(),
  })
  .meta({ ref: 'ListModelsV1Response' })

export type ListModelsV1Response = z.infer<typeof ListModelsV1ResponseSchema>

export const GetModelV1Response0Schema = z
  .object({
    name: z.string().exactOptional(),
    canonical_name: z.string().exactOptional(),
    architecture: z.string().exactOptional(),
    languages: z.array(z.string()).exactOptional(),
    version: z.string().exactOptional(),
    uuid: z.uuid().exactOptional(),
    batch: z.boolean().exactOptional(),
    streaming: z.boolean().exactOptional(),
    formatted_output: z.boolean().exactOptional(),
  })
  .meta({ ref: 'GetModelV1Response0' })

export type GetModelV1Response0 = z.infer<typeof GetModelV1Response0Schema>

export const GetModelV1ResponseOneOf1MetadataSchema = z
  .object({
    accent: z.string().exactOptional(),
    age: z.string().exactOptional(),
    color: z.string().exactOptional(),
    image: z.url().exactOptional(),
    sample: z.url().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    use_cases: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'GetModelV1ResponseOneOf1Metadata' })

export type GetModelV1ResponseOneOf1Metadata = z.infer<
  typeof GetModelV1ResponseOneOf1MetadataSchema
>

export const GetModelV1Response1Schema = z
  .object({
    name: z.string().exactOptional(),
    canonical_name: z.string().exactOptional(),
    architecture: z.string().exactOptional(),
    languages: z.array(z.string()).exactOptional(),
    version: z.string().exactOptional(),
    uuid: z.uuid().exactOptional(),
    metadata: GetModelV1ResponseOneOf1MetadataSchema.exactOptional(),
  })
  .meta({ ref: 'GetModelV1Response1' })

export type GetModelV1Response1 = z.infer<typeof GetModelV1Response1Schema>

export const GetModelV1ResponseSchema = z
  .xor([GetModelV1Response0Schema, GetModelV1Response1Schema])
  .meta({ ref: 'GetModelV1Response' })

export type GetModelV1Response = z.infer<typeof GetModelV1ResponseSchema>

export const V1ProjectsProjectIdKeysGetParametersStatusSchema = z
  .enum(['active', 'expired'])
  .meta({ ref: 'V1ProjectsProjectIdKeysGetParametersStatus' })

export type V1ProjectsProjectIdKeysGetParametersStatus = z.infer<
  typeof V1ProjectsProjectIdKeysGetParametersStatusSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsMemberSchema = z
  .object({ member_id: z.string().exactOptional(), email: z.string().exactOptional() })
  .meta({ ref: 'ListProjectKeysV1ResponseApiKeysItemsMember' })

export type ListProjectKeysV1ResponseApiKeysItemsMember = z.infer<
  typeof ListProjectKeysV1ResponseApiKeysItemsMemberSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsApiKeySchema = z
  .object({
    api_key_id: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ListProjectKeysV1ResponseApiKeysItemsApiKey' })

export type ListProjectKeysV1ResponseApiKeysItemsApiKey = z.infer<
  typeof ListProjectKeysV1ResponseApiKeysItemsApiKeySchema
>

export const ListProjectKeysV1ResponseApiKeysItemsSchema = z
  .object({
    member: ListProjectKeysV1ResponseApiKeysItemsMemberSchema.exactOptional(),
    api_key: ListProjectKeysV1ResponseApiKeysItemsApiKeySchema.exactOptional(),
  })
  .meta({ ref: 'ListProjectKeysV1ResponseApiKeysItems' })

export type ListProjectKeysV1ResponseApiKeysItems = z.infer<
  typeof ListProjectKeysV1ResponseApiKeysItemsSchema
>

export const ListProjectKeysV1ResponseSchema = z
  .object({ api_keys: z.array(ListProjectKeysV1ResponseApiKeysItemsSchema).exactOptional() })
  .meta({ ref: 'ListProjectKeysV1Response' })

export type ListProjectKeysV1Response = z.infer<typeof ListProjectKeysV1ResponseSchema>

export const CreateKeyV1RequestSchema = z
  .object({
    comment: z.string(),
    scopes: z.array(z.string()),
    tags: z.array(z.string()).exactOptional(),
    expiration_date: z.iso.datetime({ offset: true }).exactOptional(),
    time_to_live_in_seconds: z.number().exactOptional(),
  })
  .meta({ ref: 'CreateKeyV1Request' })

export type CreateKeyV1Request = z.infer<typeof CreateKeyV1RequestSchema>

export const CreateKeyV1ResponseSchema = z
  .object({
    api_key_id: z
      .string()
      .meta({ description: 'The unique identifier of the API key' })
      .exactOptional(),
    key: z.string().meta({ description: 'The API key' }).exactOptional(),
    comment: z.string().meta({ description: 'A comment for the API key' }).exactOptional(),
    scopes: z.array(z.string()).meta({ description: 'The scopes for the API key' }).exactOptional(),
    tags: z.array(z.string()).meta({ description: 'The tags for the API key' }).exactOptional(),
    expiration_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiration date of the API key' })
      .exactOptional(),
  })
  .meta({ description: 'API key created' })
  .meta({ ref: 'CreateKeyV1Response' })

export type CreateKeyV1Response = z.infer<typeof CreateKeyV1ResponseSchema>

export const GetProjectKeyV1ResponseItemMemberApiKeySchema = z
  .object({
    api_key_id: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    expiration_date: z.iso.datetime({ offset: true }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'GetProjectKeyV1ResponseItemMemberApiKey' })

export type GetProjectKeyV1ResponseItemMemberApiKey = z.infer<
  typeof GetProjectKeyV1ResponseItemMemberApiKeySchema
>

export const GetProjectKeyV1ResponseItemMemberSchema = z
  .object({
    member_id: z.string().exactOptional(),
    email: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    api_key: GetProjectKeyV1ResponseItemMemberApiKeySchema.exactOptional(),
  })
  .meta({ ref: 'GetProjectKeyV1ResponseItemMember' })

export type GetProjectKeyV1ResponseItemMember = z.infer<
  typeof GetProjectKeyV1ResponseItemMemberSchema
>

export const GetProjectKeyV1ResponseItemSchema = z
  .object({ member: GetProjectKeyV1ResponseItemMemberSchema.exactOptional() })
  .meta({ ref: 'GetProjectKeyV1ResponseItem' })

export type GetProjectKeyV1ResponseItem = z.infer<typeof GetProjectKeyV1ResponseItemSchema>

export const GetProjectKeyV1ResponseSchema = z
  .object({ item: GetProjectKeyV1ResponseItemSchema.exactOptional() })
  .meta({ ref: 'GetProjectKeyV1Response' })

export type GetProjectKeyV1Response = z.infer<typeof GetProjectKeyV1ResponseSchema>

export const DeleteProjectKeyV1ResponseSchema = z
  .object({ message: z.string().exactOptional() })
  .meta({ ref: 'DeleteProjectKeyV1Response' })

export type DeleteProjectKeyV1Response = z.infer<typeof DeleteProjectKeyV1ResponseSchema>

export const ListProjectMembersV1ResponseMembersItemsSchema = z
  .object({
    member_id: z
      .string()
      .meta({ description: 'The unique identifier of the member' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'The API scopes of the member' })
      .exactOptional(),
    email: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
  })
  .meta({ ref: 'ListProjectMembersV1ResponseMembersItems' })

export type ListProjectMembersV1ResponseMembersItems = z.infer<
  typeof ListProjectMembersV1ResponseMembersItemsSchema
>

export const ListProjectMembersV1ResponseSchema = z
  .object({ members: z.array(ListProjectMembersV1ResponseMembersItemsSchema).exactOptional() })
  .meta({ ref: 'ListProjectMembersV1Response' })

export type ListProjectMembersV1Response = z.infer<typeof ListProjectMembersV1ResponseSchema>

export const DeleteProjectMemberV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'confirmation message' }).exactOptional() })
  .meta({ ref: 'DeleteProjectMemberV1Response' })

export type DeleteProjectMemberV1Response = z.infer<typeof DeleteProjectMemberV1ResponseSchema>

export const ListProjectMemberScopesV1ResponseSchema = z
  .object({
    scopes: z
      .array(z.string())
      .meta({ description: 'The API scopes of the member' })
      .exactOptional(),
  })
  .meta({ ref: 'ListProjectMemberScopesV1Response' })

export type ListProjectMemberScopesV1Response = z.infer<
  typeof ListProjectMemberScopesV1ResponseSchema
>

export const UpdateProjectMemberScopesV1RequestSchema = z
  .object({ scope: z.string().meta({ description: 'A scope to update' }) })
  .meta({ ref: 'UpdateProjectMemberScopesV1Request' })

export type UpdateProjectMemberScopesV1Request = z.infer<
  typeof UpdateProjectMemberScopesV1RequestSchema
>

export const UpdateProjectMemberScopesV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'confirmation message' }).exactOptional() })
  .meta({ ref: 'UpdateProjectMemberScopesV1Response' })

export type UpdateProjectMemberScopesV1Response = z.infer<
  typeof UpdateProjectMemberScopesV1ResponseSchema
>

export const ListProjectInvitesV1ResponseInvitesItemsSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the invitee' }).exactOptional(),
    scope: z.string().meta({ description: 'The scope of the invitee' }).exactOptional(),
  })
  .meta({ ref: 'ListProjectInvitesV1ResponseInvitesItems' })

export type ListProjectInvitesV1ResponseInvitesItems = z.infer<
  typeof ListProjectInvitesV1ResponseInvitesItemsSchema
>

export const ListProjectInvitesV1ResponseSchema = z
  .object({ invites: z.array(ListProjectInvitesV1ResponseInvitesItemsSchema).exactOptional() })
  .meta({ ref: 'ListProjectInvitesV1Response' })

export type ListProjectInvitesV1Response = z.infer<typeof ListProjectInvitesV1ResponseSchema>

export const CreateProjectInviteV1RequestSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the invitee' }),
    scope: z.string().meta({ description: 'The scope of the invitee' }),
  })
  .meta({ description: 'Request body for creating a project invite' })
  .meta({ ref: 'CreateProjectInviteV1Request' })

export type CreateProjectInviteV1Request = z.infer<typeof CreateProjectInviteV1RequestSchema>

export const CreateProjectInviteV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'confirmation message' }).exactOptional() })
  .meta({ ref: 'CreateProjectInviteV1Response' })

export type CreateProjectInviteV1Response = z.infer<typeof CreateProjectInviteV1ResponseSchema>

export const DeleteProjectInviteV1ResponseSchema = z
  .object({ message: z.string().meta({ description: 'confirmation message' }).exactOptional() })
  .meta({ ref: 'DeleteProjectInviteV1Response' })

export type DeleteProjectInviteV1Response = z.infer<typeof DeleteProjectInviteV1ResponseSchema>

export const V1ProjectsProjectIdRequestsGetParametersDeploymentSchema = z
  .enum(['hosted', 'beta', 'self-hosted'])
  .meta({ description: 'Deployment type for the requests' })
  .meta({ ref: 'V1ProjectsProjectIdRequestsGetParametersDeployment' })

export type V1ProjectsProjectIdRequestsGetParametersDeployment = z.infer<
  typeof V1ProjectsProjectIdRequestsGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdRequestsGetParametersEndpointSchema = z
  .enum(['listen', 'read', 'speak', 'agent'])
  .meta({ ref: 'V1ProjectsProjectIdRequestsGetParametersEndpoint' })

export type V1ProjectsProjectIdRequestsGetParametersEndpoint = z.infer<
  typeof V1ProjectsProjectIdRequestsGetParametersEndpointSchema
>

export const V1ProjectsProjectIdRequestsGetParametersMethodSchema = z
  .enum(['sync', 'async', 'streaming'])
  .meta({ description: 'Method type for the request' })
  .meta({ ref: 'V1ProjectsProjectIdRequestsGetParametersMethod' })

export type V1ProjectsProjectIdRequestsGetParametersMethod = z.infer<
  typeof V1ProjectsProjectIdRequestsGetParametersMethodSchema
>

export const V1ProjectsProjectIdRequestsGetParametersStatusSchema = z
  .enum(['succeeded', 'failed'])
  .meta({ ref: 'V1ProjectsProjectIdRequestsGetParametersStatus' })

export type V1ProjectsProjectIdRequestsGetParametersStatus = z.infer<
  typeof V1ProjectsProjectIdRequestsGetParametersStatusSchema
>

export const ProjectRequestResponseResponseSchema = z
  .object({})
  .meta({ description: 'The response of the request' })
  .meta({ ref: 'ProjectRequestResponseResponse' })

export type ProjectRequestResponseResponse = z.infer<typeof ProjectRequestResponseResponseSchema>

export const ProjectRequestResponseSchema = z
  .object({
    request_id: z
      .string()
      .meta({ description: 'The unique identifier of the request' })
      .exactOptional(),
    project_uuid: z
      .string()
      .meta({ description: 'The unique identifier of the project' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the request was created' })
      .exactOptional(),
    path: z.string().meta({ description: 'The API path of the request' }).exactOptional(),
    api_key_id: z
      .string()
      .meta({ description: 'The unique identifier of the API key' })
      .exactOptional(),
    response: ProjectRequestResponseResponseSchema.meta({
      description: 'The response of the request',
    }).exactOptional(),
    code: z.number().meta({ description: 'The response code of the request' }).exactOptional(),
    deployment: z.string().meta({ description: 'The deployment type' }).exactOptional(),
    callback: z.string().meta({ description: 'The callback URL for the request' }).exactOptional(),
  })
  .meta({ description: 'A single request' })
  .meta({ ref: 'ProjectRequestResponse' })

export type ProjectRequestResponse = z.infer<typeof ProjectRequestResponseSchema>

export const ListProjectRequestsV1ResponseSchema = z
  .object({
    page: z
      .number()
      .meta({ description: 'The page number of the paginated response' })
      .exactOptional(),
    limit: z.number().meta({ description: 'The number of results per page' }).exactOptional(),
    requests: z.array(ProjectRequestResponseSchema).exactOptional(),
  })
  .meta({ ref: 'ListProjectRequestsV1Response' })

export type ListProjectRequestsV1Response = z.infer<typeof ListProjectRequestsV1ResponseSchema>

export const GetProjectRequestV1ResponseSchema = z
  .object({ request: ProjectRequestResponseSchema.exactOptional() })
  .meta({ ref: 'GetProjectRequestV1Response' })

export type GetProjectRequestV1Response = z.infer<typeof GetProjectRequestV1ResponseSchema>

export const V1ProjectsProjectIdUsageGetParametersDeploymentSchema = z
  .enum(['hosted', 'beta', 'self-hosted'])
  .meta({ description: 'Deployment type for the requests' })
  .meta({ ref: 'V1ProjectsProjectIdUsageGetParametersDeployment' })

export type V1ProjectsProjectIdUsageGetParametersDeployment = z.infer<
  typeof V1ProjectsProjectIdUsageGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageGetParametersEndpointSchema = z
  .enum(['listen', 'read', 'speak', 'agent'])
  .meta({ ref: 'V1ProjectsProjectIdUsageGetParametersEndpoint' })

export type V1ProjectsProjectIdUsageGetParametersEndpoint = z.infer<
  typeof V1ProjectsProjectIdUsageGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageGetParametersMethodSchema = z
  .enum(['sync', 'async', 'streaming'])
  .meta({ description: 'Method type for the request' })
  .meta({ ref: 'V1ProjectsProjectIdUsageGetParametersMethod' })

export type V1ProjectsProjectIdUsageGetParametersMethod = z.infer<
  typeof V1ProjectsProjectIdUsageGetParametersMethodSchema
>

export const UsageV1ResponseResolutionSchema = z
  .object({ units: z.string().exactOptional(), amount: z.number().exactOptional() })
  .meta({ ref: 'UsageV1ResponseResolution' })

export type UsageV1ResponseResolution = z.infer<typeof UsageV1ResponseResolutionSchema>

export const UsageV1ResponseSchema = z
  .object({
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
    resolution: UsageV1ResponseResolutionSchema.exactOptional(),
  })
  .meta({ ref: 'UsageV1Response' })

export type UsageV1Response = z.infer<typeof UsageV1ResponseSchema>

export const UsageFieldsV1ResponseModelsItemsSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the model.' }).exactOptional(),
    language: z
      .string()
      .meta({ description: 'The language supported by the model (IETF language tag).' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Version identifier of the model, typically with a date and a revision number.',
      })
      .exactOptional(),
    model_id: z.string().meta({ description: 'Unique identifier for the model.' }).exactOptional(),
  })
  .meta({ ref: 'UsageFieldsV1ResponseModelsItems' })

export type UsageFieldsV1ResponseModelsItems = z.infer<
  typeof UsageFieldsV1ResponseModelsItemsSchema
>

export const UsageFieldsV1ResponseSchema = z
  .object({
    tags: z
      .array(z.string())
      .meta({ description: 'List of tags associated with the project' })
      .exactOptional(),
    models: z
      .array(UsageFieldsV1ResponseModelsItemsSchema)
      .meta({ description: 'List of models available for the project.' })
      .exactOptional(),
    processing_methods: z
      .array(z.string())
      .meta({ description: 'Processing methods supported by the API' })
      .exactOptional(),
    features: z
      .array(z.string())
      .meta({ description: 'API features available to the project' })
      .exactOptional(),
  })
  .meta({ ref: 'UsageFieldsV1Response' })

export type UsageFieldsV1Response = z.infer<typeof UsageFieldsV1ResponseSchema>

export const V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema = z
  .enum(['accessor', 'endpoint', 'feature_set', 'models', 'method', 'tags', 'deployment'])
  .meta({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersGrouping' })

export type V1ProjectsProjectIdUsageBreakdownGetParametersGrouping = z.infer<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema = z
  .enum(['hosted', 'beta', 'self-hosted'])
  .meta({ description: 'Deployment type for the requests' })
  .meta({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersDeployment' })

export type V1ProjectsProjectIdUsageBreakdownGetParametersDeployment = z.infer<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema = z
  .enum(['listen', 'read', 'speak', 'agent'])
  .meta({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint' })

export type V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint = z.infer<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema = z
  .enum(['sync', 'async', 'streaming'])
  .meta({ description: 'Method type for the request' })
  .meta({ ref: 'V1ProjectsProjectIdUsageBreakdownGetParametersMethod' })

export type V1ProjectsProjectIdUsageBreakdownGetParametersMethod = z.infer<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema
>

export const UsageBreakdownV1ResponseResolutionSchema = z
  .object({
    units: z.string().meta({ description: 'Time unit for the resolution' }),
    amount: z.number().meta({ description: 'Amount of units' }),
  })
  .meta({ ref: 'UsageBreakdownV1ResponseResolution' })

export type UsageBreakdownV1ResponseResolution = z.infer<
  typeof UsageBreakdownV1ResponseResolutionSchema
>

export const UsageBreakdownV1ResponseResultsItemsGroupingSchema = z
  .object({
    start: z.iso.date().meta({ description: 'Start date for this group' }).exactOptional(),
    end: z.iso.date().meta({ description: 'End date for this group' }).exactOptional(),
    accessor: z
      .string()
      .nullable()
      .meta({ description: 'Optional accessor identifier' })
      .exactOptional(),
    endpoint: z
      .string()
      .nullable()
      .meta({ description: 'Optional endpoint identifier' })
      .exactOptional(),
    feature_set: z
      .string()
      .nullable()
      .meta({ description: 'Optional feature set identifier' })
      .exactOptional(),
    models: z.array(z.string()).exactOptional(),
    method: z
      .string()
      .nullable()
      .meta({ description: 'Optional method identifier' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Optional list of tags, null unless grouped by tags.' })
      .exactOptional(),
    deployment: z
      .string()
      .nullable()
      .meta({ description: 'Optional deployment identifier' })
      .exactOptional(),
  })
  .meta({ ref: 'UsageBreakdownV1ResponseResultsItemsGrouping' })

export type UsageBreakdownV1ResponseResultsItemsGrouping = z.infer<
  typeof UsageBreakdownV1ResponseResultsItemsGroupingSchema
>

export const UsageBreakdownV1ResponseResultsItemsSchema = z
  .object({
    hours: z.string().meta({ description: 'Audio hours processed' }),
    total_hours: z.string().meta({ description: 'Total hours including all processing' }),
    agent_hours: z.string().meta({ description: 'Agent hours used' }),
    tokens_in: z.number().meta({ description: 'Number of input tokens' }),
    tokens_out: z.number().meta({ description: 'Number of output tokens' }),
    tts_characters: z
      .number()
      .meta({ description: 'Number of text-to-speech characters processed' }),
    requests: z.number().meta({ description: 'Number of requests' }),
    grouping: UsageBreakdownV1ResponseResultsItemsGroupingSchema,
  })
  .meta({ ref: 'UsageBreakdownV1ResponseResultsItems' })

export type UsageBreakdownV1ResponseResultsItems = z.infer<
  typeof UsageBreakdownV1ResponseResultsItemsSchema
>

export const UsageBreakdownV1ResponseSchema = z
  .object({
    start: z.iso.date().meta({ description: 'Start date of the usage period' }),
    end: z.iso.date().meta({ description: 'End date of the usage period' }),
    resolution: UsageBreakdownV1ResponseResolutionSchema,
    results: z.array(UsageBreakdownV1ResponseResultsItemsSchema),
  })
  .meta({ ref: 'UsageBreakdownV1Response' })

export type UsageBreakdownV1Response = z.infer<typeof UsageBreakdownV1ResponseSchema>

export const ListProjectBalancesV1ResponseBalancesItemsSchema = z
  .object({
    balance_id: z
      .string()
      .meta({ description: 'The unique identifier of the balance' })
      .exactOptional(),
    amount: z
      .number()
      .default(0)
      .meta({ description: 'The amount of the balance' })
      .exactOptional(),
    units: z
      .string()
      .meta({ description: 'The units of the balance, such as "USD"' })
      .exactOptional(),
    purchase_order_id: z
      .string()
      .meta({ description: 'Description or reference of the purchase' })
      .exactOptional(),
  })
  .meta({ ref: 'ListProjectBalancesV1ResponseBalancesItems' })

export type ListProjectBalancesV1ResponseBalancesItems = z.infer<
  typeof ListProjectBalancesV1ResponseBalancesItemsSchema
>

export const ListProjectBalancesV1ResponseSchema = z
  .object({ balances: z.array(ListProjectBalancesV1ResponseBalancesItemsSchema).exactOptional() })
  .meta({ ref: 'ListProjectBalancesV1Response' })

export type ListProjectBalancesV1Response = z.infer<typeof ListProjectBalancesV1ResponseSchema>

export const GetProjectBalanceV1ResponseSchema = z
  .object({
    balance_id: z
      .string()
      .meta({ description: 'The unique identifier of the balance' })
      .exactOptional(),
    amount: z
      .number()
      .default(0)
      .meta({ description: 'The amount of the balance' })
      .exactOptional(),
    units: z
      .string()
      .meta({ description: 'The units of the balance, such as "USD"' })
      .exactOptional(),
    purchase_order_id: z
      .string()
      .meta({ description: 'Description or reference of the purchase' })
      .exactOptional(),
  })
  .meta({ ref: 'GetProjectBalanceV1Response' })

export type GetProjectBalanceV1Response = z.infer<typeof GetProjectBalanceV1ResponseSchema>

export const V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema = z
  .enum(['hosted', 'beta', 'self-hosted'])
  .meta({ description: 'Deployment type for the requests' })
  .meta({ ref: 'V1ProjectsProjectIdBillingBreakdownGetParametersDeployment' })

export type V1ProjectsProjectIdBillingBreakdownGetParametersDeployment = z.infer<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema = z
  .enum(['accessor', 'deployment', 'line_item', 'tags'])
  .meta({ ref: 'V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems' })

export type V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems = z.infer<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema
>

export const BillingBreakdownV1ResponseResolutionSchema = z
  .object({
    units: z.string().meta({ description: 'Time unit for the resolution' }),
    amount: z.number().meta({ description: 'Amount of units' }),
  })
  .meta({ ref: 'BillingBreakdownV1ResponseResolution' })

export type BillingBreakdownV1ResponseResolution = z.infer<
  typeof BillingBreakdownV1ResponseResolutionSchema
>

export const BillingBreakdownV1ResponseResultsItemsGroupingSchema = z
  .object({
    start: z.iso.date().meta({ description: 'Start date for this group' }).exactOptional(),
    end: z.iso.date().meta({ description: 'End date for this group' }).exactOptional(),
    accessor: z
      .string()
      .nullable()
      .meta({ description: 'Optional accessor identifier, null unless grouped by accessor.' })
      .exactOptional(),
    deployment: z
      .string()
      .nullable()
      .meta({ description: 'Optional deployment identifier, null unless grouped by deployment.' })
      .exactOptional(),
    line_item: z
      .string()
      .nullable()
      .meta({ description: 'Optional line item identifier, null unless grouped by line item.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Optional list of tags, null unless grouped by tags.' })
      .exactOptional(),
  })
  .meta({ ref: 'BillingBreakdownV1ResponseResultsItemsGrouping' })

export type BillingBreakdownV1ResponseResultsItemsGrouping = z.infer<
  typeof BillingBreakdownV1ResponseResultsItemsGroupingSchema
>

export const BillingBreakdownV1ResponseResultsItemsSchema = z
  .object({
    dollars: z.string().meta({ description: 'USD cost of the billing for this grouping' }),
    grouping: BillingBreakdownV1ResponseResultsItemsGroupingSchema,
  })
  .meta({ ref: 'BillingBreakdownV1ResponseResultsItems' })

export type BillingBreakdownV1ResponseResultsItems = z.infer<
  typeof BillingBreakdownV1ResponseResultsItemsSchema
>

export const BillingBreakdownV1ResponseSchema = z
  .object({
    start: z.iso.date().meta({ description: 'Start date of the billing summmary period' }),
    end: z.iso.date().meta({ description: 'End date of the billing summary period' }),
    resolution: BillingBreakdownV1ResponseResolutionSchema,
    results: z.array(BillingBreakdownV1ResponseResultsItemsSchema),
  })
  .meta({ ref: 'BillingBreakdownV1Response' })

export type BillingBreakdownV1Response = z.infer<typeof BillingBreakdownV1ResponseSchema>

export const ListBillingFieldsV1ResponseDeploymentsItemsSchema = z
  .enum(['hosted', 'beta', 'self-hosted', 'dedicated'])
  .meta({ ref: 'ListBillingFieldsV1ResponseDeploymentsItems' })

export type ListBillingFieldsV1ResponseDeploymentsItems = z.infer<
  typeof ListBillingFieldsV1ResponseDeploymentsItemsSchema
>

export const ListBillingFieldsV1ResponseSchema = z
  .object({
    accessors: z
      .array(z.uuid())
      .meta({ description: 'List of accessor UUIDs for the time period' })
      .exactOptional(),
    deployments: z
      .array(ListBillingFieldsV1ResponseDeploymentsItemsSchema)
      .meta({ description: 'List of deployment types for the time period' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'List of tags for the time period' })
      .exactOptional(),
    line_items: z
      .record(z.string(), z.string())
      .meta({
        description: 'Map of line item names to human-readable descriptions for the time period',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ListBillingFieldsV1Response' })

export type ListBillingFieldsV1Response = z.infer<typeof ListBillingFieldsV1ResponseSchema>

export const ListProjectPurchasesV1ResponseOrdersItemsSchema = z
  .object({
    order_id: z.uuid().exactOptional(),
    expiration: z.iso.datetime({ offset: true }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    amount: z.string().exactOptional(),
    units: z.string().exactOptional(),
    order_type: z.string().exactOptional(),
  })
  .meta({ ref: 'ListProjectPurchasesV1ResponseOrdersItems' })

export type ListProjectPurchasesV1ResponseOrdersItems = z.infer<
  typeof ListProjectPurchasesV1ResponseOrdersItemsSchema
>

export const ListProjectPurchasesV1ResponseSchema = z
  .object({ orders: z.array(ListProjectPurchasesV1ResponseOrdersItemsSchema).exactOptional() })
  .meta({ ref: 'ListProjectPurchasesV1Response' })

export type ListProjectPurchasesV1Response = z.infer<typeof ListProjectPurchasesV1ResponseSchema>

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  z
    .object({
      member_id: z.uuid().meta({ description: 'Unique identifier for the member' }),
      email: z.email().meta({ description: 'Email address of the member' }),
    })
    .meta({ ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember' })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember =
  z.infer<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  z
    .object({
      distribution_credentials_id: z
        .uuid()
        .meta({ description: 'Unique identifier for the distribution credentials' }),
      provider: z.string().meta({ description: 'The provider of the distribution service' }),
      comment: z
        .string()
        .meta({ description: 'Optional comment about the credentials' })
        .exactOptional(),
      scopes: z
        .array(z.string())
        .meta({ description: 'List of permission scopes for the credentials' }),
      created: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Timestamp when the credentials were created' }),
    })
    .meta({
      ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials',
    })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials =
  z.infer<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema = z
  .object({
    member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
    distribution_credentials:
      ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
  })
  .meta({ ref: 'ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems' })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems = z.infer<
  typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema
>

export const ListProjectDistributionCredentialsV1ResponseSchema = z
  .object({
    distribution_credentials: z
      .array(ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema)
      .meta({ description: 'Array of distribution credentials with associated member information' })
      .exactOptional(),
  })
  .meta({ ref: 'ListProjectDistributionCredentialsV1Response' })

export type ListProjectDistributionCredentialsV1Response = z.infer<
  typeof ListProjectDistributionCredentialsV1ResponseSchema
>

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  z
    .enum([
      'self-hosted:products',
      'self-hosted:product:api',
      'self-hosted:product:engine',
      'self-hosted:product:license-proxy',
      'self-hosted:product:dgtools',
      'self-hosted:product:billing',
      'self-hosted:product:hotpepper',
      'self-hosted:product:metrics-server',
    ])
    .meta({
      ref: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems',
    })

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems =
  z.infer<
    typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema
  >

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema = z
  .literal('quay')
  .default('quay')
  .meta({ ref: 'V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider' })

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider = z.infer<
  typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema
>

export const CreateProjectDistributionCredentialsV1RequestSchema = z
  .object({
    comment: z
      .string()
      .meta({ description: 'Optional comment about the credentials' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating distribution credentials' })
  .meta({ ref: 'CreateProjectDistributionCredentialsV1Request' })

export type CreateProjectDistributionCredentialsV1Request = z.infer<
  typeof CreateProjectDistributionCredentialsV1RequestSchema
>

export const CreateProjectDistributionCredentialsV1ResponseMemberSchema = z
  .object({
    member_id: z.uuid().meta({ description: 'Unique identifier for the member' }),
    email: z.email().meta({ description: 'Email address of the member' }),
  })
  .meta({ ref: 'CreateProjectDistributionCredentialsV1ResponseMember' })

export type CreateProjectDistributionCredentialsV1ResponseMember = z.infer<
  typeof CreateProjectDistributionCredentialsV1ResponseMemberSchema
>

export const CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = z
  .object({
    distribution_credentials_id: z
      .uuid()
      .meta({ description: 'Unique identifier for the distribution credentials' }),
    provider: z.string().meta({ description: 'The provider of the distribution service' }),
    comment: z
      .string()
      .meta({ description: 'Optional comment about the credentials' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'List of permission scopes for the credentials' }),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the credentials were created' }),
  })
  .meta({ ref: 'CreateProjectDistributionCredentialsV1ResponseDistributionCredentials' })

export type CreateProjectDistributionCredentialsV1ResponseDistributionCredentials = z.infer<
  typeof CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const CreateProjectDistributionCredentialsV1ResponseSchema = z
  .object({
    member: CreateProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  })
  .meta({ ref: 'CreateProjectDistributionCredentialsV1Response' })

export type CreateProjectDistributionCredentialsV1Response = z.infer<
  typeof CreateProjectDistributionCredentialsV1ResponseSchema
>

export const GetProjectDistributionCredentialsV1ResponseMemberSchema = z
  .object({
    member_id: z.uuid().meta({ description: 'Unique identifier for the member' }),
    email: z.email().meta({ description: 'Email address of the member' }),
  })
  .meta({ ref: 'GetProjectDistributionCredentialsV1ResponseMember' })

export type GetProjectDistributionCredentialsV1ResponseMember = z.infer<
  typeof GetProjectDistributionCredentialsV1ResponseMemberSchema
>

export const GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema = z
  .object({
    distribution_credentials_id: z
      .uuid()
      .meta({ description: 'Unique identifier for the distribution credentials' }),
    provider: z.string().meta({ description: 'The provider of the distribution service' }),
    comment: z
      .string()
      .meta({ description: 'Optional comment about the credentials' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'List of permission scopes for the credentials' }),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the credentials were created' }),
  })
  .meta({ ref: 'GetProjectDistributionCredentialsV1ResponseDistributionCredentials' })

export type GetProjectDistributionCredentialsV1ResponseDistributionCredentials = z.infer<
  typeof GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const GetProjectDistributionCredentialsV1ResponseSchema = z
  .object({
    member: GetProjectDistributionCredentialsV1ResponseMemberSchema,
    distribution_credentials:
      GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  })
  .meta({ ref: 'GetProjectDistributionCredentialsV1Response' })

export type GetProjectDistributionCredentialsV1Response = z.infer<
  typeof GetProjectDistributionCredentialsV1ResponseSchema
>

export const GrantV1RequestSchema = z
  .object({
    ttl_seconds: z
      .number()
      .min(1)
      .max(3600)
      .meta({ description: 'Time to live in seconds for the token. Defaults to 30 seconds.' })
      .exactOptional(),
  })
  .meta({ ref: 'GrantV1Request' })

export type GrantV1Request = z.infer<typeof GrantV1RequestSchema>

export const GrantV1ResponseSchema = z
  .object({
    access_token: z.string().meta({ description: 'JSON Web Token (JWT)' }),
    expires_in: z
      .number()
      .meta({ description: 'Time in seconds until the JWT expires' })
      .exactOptional(),
  })
  .meta({ ref: 'GrantV1Response' })

export type GrantV1Response = z.infer<typeof GrantV1ResponseSchema>

export const V2SpeakPostParametersCallbackMethodSchema = z
  .enum(['POST', 'PUT'])
  .default('POST')
  .meta({ ref: 'V2SpeakPostParametersCallbackMethod' })

export type V2SpeakPostParametersCallbackMethod = z.infer<
  typeof V2SpeakPostParametersCallbackMethodSchema
>

export const V2SpeakPostParametersTagSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ ref: 'V2SpeakPostParametersTag' })

export type V2SpeakPostParametersTag = z.infer<typeof V2SpeakPostParametersTagSchema>

export const V2SpeakPostParametersBitRate0Schema = z
  .enum(['8000', '16000', '24000', '32000', '40000', '48000'])
  .meta({
    description:
      'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
  })
  .meta({ ref: 'V2SpeakPostParametersBitRate0' })

export type V2SpeakPostParametersBitRate0 = z.infer<typeof V2SpeakPostParametersBitRate0Schema>

export const V2SpeakPostParametersBitRateSchema = z
  .xor([
    V2SpeakPostParametersBitRate0Schema,
    z.int().min(4000).max(650000),
    z.int().min(4000).max(192000),
  ])
  .meta({ ref: 'V2SpeakPostParametersBitRate' })

export type V2SpeakPostParametersBitRate = z.infer<typeof V2SpeakPostParametersBitRateSchema>

export const V2SpeakPostParametersContainer0Schema = z
  .literal('none')
  .meta({ description: 'No container.' })
  .meta({ ref: 'V2SpeakPostParametersContainer0' })

export type V2SpeakPostParametersContainer0 = z.infer<typeof V2SpeakPostParametersContainer0Schema>

export const V2SpeakPostParametersContainer1Schema = z
  .literal('wav')
  .meta({
    description: 'Encoding - linear16. Supported container - wav (default), or no container.',
  })
  .meta({ ref: 'V2SpeakPostParametersContainer1' })

export type V2SpeakPostParametersContainer1 = z.infer<typeof V2SpeakPostParametersContainer1Schema>

export const V2SpeakPostParametersContainer2Schema = z
  .literal('wav')
  .meta({ description: 'Encoding - mulaw. Supported container - wav (default), or no container.' })
  .meta({ ref: 'V2SpeakPostParametersContainer2' })

export type V2SpeakPostParametersContainer2 = z.infer<typeof V2SpeakPostParametersContainer2Schema>

export const V2SpeakPostParametersContainer3Schema = z
  .literal('wav')
  .meta({ description: 'Encoding - alaw. Supported container - wav (default), or no container.' })
  .meta({ ref: 'V2SpeakPostParametersContainer3' })

export type V2SpeakPostParametersContainer3 = z.infer<typeof V2SpeakPostParametersContainer3Schema>

export const V2SpeakPostParametersContainer4Schema = z
  .literal('ogg')
  .meta({ description: 'Encoding - opus. Supported container - ogg (default).' })
  .meta({ ref: 'V2SpeakPostParametersContainer4' })

export type V2SpeakPostParametersContainer4 = z.infer<typeof V2SpeakPostParametersContainer4Schema>

export const V2SpeakPostParametersContainerSchema = z
  .xor([
    V2SpeakPostParametersContainer0Schema,
    V2SpeakPostParametersContainer1Schema,
    V2SpeakPostParametersContainer2Schema,
    V2SpeakPostParametersContainer3Schema,
    V2SpeakPostParametersContainer4Schema,
  ])
  .meta({ ref: 'V2SpeakPostParametersContainer' })

export type V2SpeakPostParametersContainer = z.infer<typeof V2SpeakPostParametersContainerSchema>

export const V2SpeakPostParametersEncoding0Schema = z
  .literal('linear16')
  .meta({
    description:
      'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
  })
  .meta({ ref: 'V2SpeakPostParametersEncoding0' })

export type V2SpeakPostParametersEncoding0 = z.infer<typeof V2SpeakPostParametersEncoding0Schema>

export const V2SpeakPostParametersEncoding1Schema = z
  .literal('flac')
  .meta({ description: 'Encoding - flac. Lossless audio format for high-quality compression.' })
  .meta({ ref: 'V2SpeakPostParametersEncoding1' })

export type V2SpeakPostParametersEncoding1 = z.infer<typeof V2SpeakPostParametersEncoding1Schema>

export const V2SpeakPostParametersEncoding2Schema = z
  .literal('mulaw')
  .meta({ description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.' })
  .meta({ ref: 'V2SpeakPostParametersEncoding2' })

export type V2SpeakPostParametersEncoding2 = z.infer<typeof V2SpeakPostParametersEncoding2Schema>

export const V2SpeakPostParametersEncoding3Schema = z
  .literal('alaw')
  .meta({ description: 'Encoding - alaw. Similar to mulaw but used in international telephony.' })
  .meta({ ref: 'V2SpeakPostParametersEncoding3' })

export type V2SpeakPostParametersEncoding3 = z.infer<typeof V2SpeakPostParametersEncoding3Schema>

export const V2SpeakPostParametersEncoding4Schema = z
  .literal('mp3')
  .meta({ description: 'Encoding - mp3. Popular compressed audio format for music and streaming.' })
  .meta({ ref: 'V2SpeakPostParametersEncoding4' })

export type V2SpeakPostParametersEncoding4 = z.infer<typeof V2SpeakPostParametersEncoding4Schema>

export const V2SpeakPostParametersEncoding5Schema = z
  .literal('opus')
  .meta({
    description:
      'Encoding - opus. High-compression audio format optimized for real-time communications.',
  })
  .meta({ ref: 'V2SpeakPostParametersEncoding5' })

export type V2SpeakPostParametersEncoding5 = z.infer<typeof V2SpeakPostParametersEncoding5Schema>

export const V2SpeakPostParametersEncoding6Schema = z
  .literal('aac')
  .meta({
    description:
      'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
  })
  .meta({ ref: 'V2SpeakPostParametersEncoding6' })

export type V2SpeakPostParametersEncoding6 = z.infer<typeof V2SpeakPostParametersEncoding6Schema>

export const V2SpeakPostParametersEncodingSchema = z
  .xor([
    V2SpeakPostParametersEncoding0Schema,
    V2SpeakPostParametersEncoding1Schema,
    V2SpeakPostParametersEncoding2Schema,
    V2SpeakPostParametersEncoding3Schema,
    V2SpeakPostParametersEncoding4Schema,
    V2SpeakPostParametersEncoding5Schema,
    V2SpeakPostParametersEncoding6Schema,
  ])
  .meta({ ref: 'V2SpeakPostParametersEncoding' })

export type V2SpeakPostParametersEncoding = z.infer<typeof V2SpeakPostParametersEncodingSchema>

export const V2SpeakPostParametersExpressivitySchema = z
  .enum(['-2', '-1', '0', '1', '2'])
  .meta({ ref: 'V2SpeakPostParametersExpressivity' })

export type V2SpeakPostParametersExpressivity = z.infer<
  typeof V2SpeakPostParametersExpressivitySchema
>

export const V2SpeakPostParametersSampleRate0Schema = z
  .enum(['8000', '16000', '24000', '32000', '44100', '48000'])
  .meta({
    description:
      'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
  })
  .meta({ ref: 'V2SpeakPostParametersSampleRate0' })

export type V2SpeakPostParametersSampleRate0 = z.infer<
  typeof V2SpeakPostParametersSampleRate0Schema
>

export const V2SpeakPostParametersSampleRate1Schema = z
  .enum(['8000', '16000'])
  .meta({ description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.' })
  .meta({ ref: 'V2SpeakPostParametersSampleRate1' })

export type V2SpeakPostParametersSampleRate1 = z.infer<
  typeof V2SpeakPostParametersSampleRate1Schema
>

export const V2SpeakPostParametersSampleRate2Schema = z
  .enum(['8000', '16000'])
  .meta({ description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.' })
  .meta({ ref: 'V2SpeakPostParametersSampleRate2' })

export type V2SpeakPostParametersSampleRate2 = z.infer<
  typeof V2SpeakPostParametersSampleRate2Schema
>

export const V2SpeakPostParametersSampleRate3Schema = z
  .enum(['8000', '16000', '22050', '32000', '48000'])
  .meta({
    description: 'Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.',
  })
  .meta({ ref: 'V2SpeakPostParametersSampleRate3' })

export type V2SpeakPostParametersSampleRate3 = z.infer<
  typeof V2SpeakPostParametersSampleRate3Schema
>

export const V2SpeakPostParametersSampleRateSchema = z
  .xor([
    V2SpeakPostParametersSampleRate0Schema,
    V2SpeakPostParametersSampleRate1Schema,
    V2SpeakPostParametersSampleRate2Schema,
    V2SpeakPostParametersSampleRate3Schema,
  ])
  .meta({ ref: 'V2SpeakPostParametersSampleRate' })

export type V2SpeakPostParametersSampleRate = z.infer<typeof V2SpeakPostParametersSampleRateSchema>

export const V2SpeakPostParametersPrioritySchema = z
  .literal('low')
  .meta({ ref: 'V2SpeakPostParametersPriority' })

export type V2SpeakPostParametersPriority = z.infer<typeof V2SpeakPostParametersPrioritySchema>

export const SpeakV2RequestSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
      }),
  })
  .meta({
    description:
      'Request body for Flux TTS batch (REST) text-to-speech conversion. The full block of text is synthesized in a single request and returned as one audio response.',
  })
  .meta({ ref: 'SpeakV2Request' })

export type SpeakV2Request = z.infer<typeof SpeakV2RequestSchema>

export const SpeakV2AcceptedResponseSchema = z
  .object({
    request_id: z
      .uuid()
      .meta({ description: 'Unique identifier for tracking the asynchronous request' }),
  })
  .meta({
    description:
      'Accepted response returned when a callback URL is supplied; the audio is delivered asynchronously to that URL.',
  })
  .meta({ ref: 'SpeakV2AcceptedResponse' })

export type SpeakV2AcceptedResponse = z.infer<typeof SpeakV2AcceptedResponseSchema>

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
