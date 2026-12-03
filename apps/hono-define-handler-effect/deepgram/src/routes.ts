import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema = Schema.Literals([
  'gpt-5',
  'gpt-5-mini',
  'gpt-5-nano',
  'gpt-4.1',
  'gpt-4.1-mini',
  'gpt-4.1-nano',
  'gpt-4o',
  'gpt-4o-mini',
]).annotate({ description: 'The unique identifier of the OpenAI model' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf0Id = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems0Schema = Schema.Struct({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema.annotate({
    description: 'The unique identifier of the OpenAI model',
  }),
  name: Schema.String.annotate({ description: 'The display name of the model' }),
  provider: Schema.Unknown.annotate({ description: 'The provider of the model' }),
}).annotate({ description: 'OpenAI models' })

export type AgentThinkModelsV1ResponseModelsItems0 = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItems0Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema = Schema.Literals([
  'claude-3-5-haiku-latest',
  'claude-sonnet-4-20250514',
]).annotate({ description: 'The unique identifier of the Anthropic model' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf1Id = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems1Schema = Schema.Struct({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema.annotate({
    description: 'The unique identifier of the Anthropic model',
  }),
  name: Schema.String.annotate({ description: 'The display name of the model' }),
  provider: Schema.Unknown.annotate({ description: 'The provider of the model' }),
}).annotate({ description: 'Anthropic models' })

export type AgentThinkModelsV1ResponseModelsItems1 = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItems1Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema = Schema.Literals([
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
]).annotate({ description: 'The unique identifier of the Google model' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf2Id = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems2Schema = Schema.Struct({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema.annotate({
    description: 'The unique identifier of the Google model',
  }),
  name: Schema.String.annotate({ description: 'The display name of the model' }),
  provider: Schema.Unknown.annotate({ description: 'The provider of the model' }),
}).annotate({ description: 'Google models' })

export type AgentThinkModelsV1ResponseModelsItems2 = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItems2Schema
>

export const AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema = Schema.Literal(
  'openai/gpt-oss-20b',
).annotate({ description: 'The unique identifier of the Groq model' })

export type AgentThinkModelsV1ResponseModelsItemsOneOf3Id = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema
>

export const AgentThinkModelsV1ResponseModelsItems3Schema = Schema.Struct({
  id: AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema.annotate({
    description: 'The unique identifier of the Groq model',
  }),
  name: Schema.String.annotate({ description: 'The display name of the model' }),
  provider: Schema.Unknown.annotate({ description: 'The provider of the model' }),
}).annotate({ description: 'Groq models' })

export type AgentThinkModelsV1ResponseModelsItems3 = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItems3Schema
>

export const AgentThinkModelsV1ResponseModelsItems4Schema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier of the AWS Bedrock model (any model string accepted for BYO LLMs)',
  }),
  name: Schema.String.annotate({ description: 'The display name of the model' }),
  provider: Schema.Unknown.annotate({ description: 'The provider of the model' }),
}).annotate({ description: 'AWS Bedrock models (custom models accepted)' })

export type AgentThinkModelsV1ResponseModelsItems4 = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItems4Schema
>

export const AgentThinkModelsV1ResponseModelsItemsSchema = Schema.Union([
  AgentThinkModelsV1ResponseModelsItems0Schema,
  AgentThinkModelsV1ResponseModelsItems1Schema,
  AgentThinkModelsV1ResponseModelsItems2Schema,
  AgentThinkModelsV1ResponseModelsItems3Schema,
  AgentThinkModelsV1ResponseModelsItems4Schema,
])

export type AgentThinkModelsV1ResponseModelsItems = Schema.Schema.Type<
  typeof AgentThinkModelsV1ResponseModelsItemsSchema
>

export const AgentThinkModelsV1ResponseSchema = Schema.Struct({
  models: Schema.Array(AgentThinkModelsV1ResponseModelsItemsSchema),
})

export type AgentThinkModelsV1Response = Schema.Schema.Type<typeof AgentThinkModelsV1ResponseSchema>

export const ErrorResponseTextErrorSchema = Schema.String

export type ErrorResponseTextError = Schema.Schema.Type<typeof ErrorResponseTextErrorSchema>

export const ErrorResponseLegacyErrorSchema = Schema.Struct({
  err_code: Schema.optionalKey(Schema.String.annotate({ description: 'The error code' })),
  err_msg: Schema.optionalKey(Schema.String.annotate({ description: 'The error message' })),
  request_id: Schema.optionalKey(Schema.String.annotate({ description: 'The request ID' })),
})

export type ErrorResponseLegacyError = Schema.Schema.Type<typeof ErrorResponseLegacyErrorSchema>

export const ErrorResponseModernErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category of the error' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'A message about the error' })),
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error' }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the request' }),
  ),
})

export type ErrorResponseModernError = Schema.Schema.Type<typeof ErrorResponseModernErrorSchema>

export const ErrorResponseSchema = Schema.Union([
  ErrorResponseTextErrorSchema,
  ErrorResponseLegacyErrorSchema,
  ErrorResponseModernErrorSchema,
])

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const CreateAgentConfigurationV1RequestSchema = Schema.Struct({
  config: Schema.String.annotate({
    description: 'A valid JSON string representing the agent block of a Settings message',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
    }),
  ),
  api_version: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'API version. Defaults to 1' }),
}).annotate({ description: 'Request body for creating an agent configuration' })

export type CreateAgentConfigurationV1Request = Schema.Schema.Type<
  typeof CreateAgentConfigurationV1RequestSchema
>

export const CreateAgentConfigurationV1ResponseConfigSchema = Schema.Struct({}).annotate({
  description: 'The parsed agent configuration object',
})

export type CreateAgentConfigurationV1ResponseConfig = Schema.Schema.Type<
  typeof CreateAgentConfigurationV1ResponseConfigSchema
>

export const CreateAgentConfigurationV1ResponseSchema = Schema.Struct({
  agent_id: Schema.String.annotate({
    description: 'The unique identifier of the newly created agent configuration',
  }),
  config: CreateAgentConfigurationV1ResponseConfigSchema.annotate({
    description: 'The parsed agent configuration object',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Metadata associated with the agent configuration',
    }),
  ),
})

export type CreateAgentConfigurationV1Response = Schema.Schema.Type<
  typeof CreateAgentConfigurationV1ResponseSchema
>

export const AgentConfigurationV1ConfigSchema = Schema.Struct({}).annotate({
  description: 'The agent configuration object',
})

export type AgentConfigurationV1Config = Schema.Schema.Type<typeof AgentConfigurationV1ConfigSchema>

export const AgentConfigurationV1Schema = Schema.Struct({
  agent_id: Schema.String.annotate({
    description: 'The unique identifier of the agent configuration',
  }),
  config: AgentConfigurationV1ConfigSchema.annotate({
    description: 'The agent configuration object',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the configuration was created' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the configuration was last updated' }),
  ),
}).annotate({ description: 'A reusable agent configuration' })

export type AgentConfigurationV1 = Schema.Schema.Type<typeof AgentConfigurationV1Schema>

export const ListAgentConfigurationsV1ResponseSchema = Schema.Struct({
  agents: Schema.optionalKey(
    Schema.Array(AgentConfigurationV1Schema).annotate({
      description: 'A list of agent configurations for the project',
    }),
  ),
})

export type ListAgentConfigurationsV1Response = Schema.Schema.Type<
  typeof ListAgentConfigurationsV1ResponseSchema
>

export const UpdateAgentMetadataV1RequestSchema = Schema.Struct({
  metadata: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'A map of string key-value pairs to associate with this agent configuration',
  }),
}).annotate({ description: 'Request body for updating agent configuration metadata' })

export type UpdateAgentMetadataV1Request = Schema.Schema.Type<
  typeof UpdateAgentMetadataV1RequestSchema
>

export const DeleteAgentConfigurationV1ResponseSchema = Schema.Struct({}).annotate({
  description: 'Confirmation that the agent configuration was deleted',
})

export type DeleteAgentConfigurationV1Response = Schema.Schema.Type<
  typeof DeleteAgentConfigurationV1ResponseSchema
>

export const CreateAgentVariableV1RequestSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The variable name, following the DG_<VARIABLE_NAME> format',
  }),
  value: Schema.Unknown.annotate({
    description:
      'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
  }),
  api_version: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'API version. Defaults to 1' }),
}).annotate({ description: 'Request body for creating an agent variable' })

export type CreateAgentVariableV1Request = Schema.Schema.Type<
  typeof CreateAgentVariableV1RequestSchema
>

export const AgentVariableV1Schema = Schema.Struct({
  variable_id: Schema.String.annotate({ description: 'The unique identifier of the variable' }),
  key: Schema.String.annotate({
    description: 'The variable name, following the DG_<VARIABLE_NAME> format',
  }),
  value: Schema.Unknown.annotate({
    description: 'The value to substitute. Can be any valid JSON type',
  }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the variable was created' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the variable was last updated' }),
  ),
}).annotate({ description: 'A template variable for agent configurations' })

export type AgentVariableV1 = Schema.Schema.Type<typeof AgentVariableV1Schema>

export const ListAgentVariablesV1ResponseSchema = Schema.Struct({
  variables: Schema.optionalKey(
    Schema.Array(AgentVariableV1Schema).annotate({
      description: 'A list of agent variables for the project',
    }),
  ),
})

export type ListAgentVariablesV1Response = Schema.Schema.Type<
  typeof ListAgentVariablesV1ResponseSchema
>

export const UpdateAgentVariableV1RequestSchema = Schema.Struct({
  value: Schema.Unknown.annotate({ description: 'The new value to substitute' }),
}).annotate({ description: 'Request body for updating an agent variable' })

export type UpdateAgentVariableV1Request = Schema.Schema.Type<
  typeof UpdateAgentVariableV1RequestSchema
>

export const DeleteAgentVariableV1ResponseSchema = Schema.Struct({}).annotate({
  description: 'Confirmation that the agent variable was deleted',
})

export type DeleteAgentVariableV1Response = Schema.Schema.Type<
  typeof DeleteAgentVariableV1ResponseSchema
>

export const V1ListenPostParametersCallbackMethodSchema = Schema.Literals(['POST', 'PUT']).pipe(
  Schema.withDecodingDefault(Effect.succeed('POST')),
)

export type V1ListenPostParametersCallbackMethod = Schema.Schema.Type<
  typeof V1ListenPostParametersCallbackMethodSchema
>

export const V1ListenPostParametersExtraSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersExtra = Schema.Schema.Type<
  typeof V1ListenPostParametersExtraSchema
>

export const V1ListenPostParametersSummarize0Schema = Schema.Literal('v2')

export type V1ListenPostParametersSummarize0 = Schema.Schema.Type<
  typeof V1ListenPostParametersSummarize0Schema
>

export const V1ListenPostParametersSummarizeSchema = Schema.Union([
  V1ListenPostParametersSummarize0Schema,
  Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
])

export type V1ListenPostParametersSummarize = Schema.Schema.Type<
  typeof V1ListenPostParametersSummarizeSchema
>

export const V1ListenPostParametersTagSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersTag = Schema.Schema.Type<typeof V1ListenPostParametersTagSchema>

export const V1ListenPostParametersCustomTopicSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersCustomTopic = Schema.Schema.Type<
  typeof V1ListenPostParametersCustomTopicSchema
>

export const V1ListenPostParametersCustomTopicModeSchema = Schema.Literals([
  'extended',
  'strict',
]).pipe(Schema.withDecodingDefault(Effect.succeed('extended')))

export type V1ListenPostParametersCustomTopicMode = Schema.Schema.Type<
  typeof V1ListenPostParametersCustomTopicModeSchema
>

export const V1ListenPostParametersCustomIntentSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersCustomIntent = Schema.Schema.Type<
  typeof V1ListenPostParametersCustomIntentSchema
>

export const V1ListenPostParametersCustomIntentModeSchema = Schema.Literals([
  'extended',
  'strict',
]).pipe(Schema.withDecodingDefault(Effect.succeed('extended')))

export type V1ListenPostParametersCustomIntentMode = Schema.Schema.Type<
  typeof V1ListenPostParametersCustomIntentModeSchema
>

export const V1ListenPostParametersDetectLanguageSchema = Schema.Union([
  Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersDetectLanguage = Schema.Schema.Type<
  typeof V1ListenPostParametersDetectLanguageSchema
>

export const V1ListenPostParametersDiarizeModelSchema = Schema.Literals(['latest', 'v1', 'v2'])

export type V1ListenPostParametersDiarizeModel = Schema.Schema.Type<
  typeof V1ListenPostParametersDiarizeModelSchema
>

export const V1ListenPostParametersEncodingSchema = Schema.Literals([
  'linear16',
  'flac',
  'mulaw',
  'amr-nb',
  'amr-wb',
  'opus',
  'speex',
  'g729',
])

export type V1ListenPostParametersEncoding = Schema.Schema.Type<
  typeof V1ListenPostParametersEncodingSchema
>

export const V1ListenPostParametersKeywordsSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersKeywords = Schema.Schema.Type<
  typeof V1ListenPostParametersKeywordsSchema
>

export const V1ListenPostParametersLanguageHintSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersLanguageHint = Schema.Schema.Type<
  typeof V1ListenPostParametersLanguageHintSchema
>

export const V1ListenPostParametersModel0Schema = Schema.Literals([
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
]).annotate({ description: 'Our public models available to all accounts' })

export type V1ListenPostParametersModel0 = Schema.Schema.Type<
  typeof V1ListenPostParametersModel0Schema
>

export const V1ListenPostParametersModelSchema = Schema.Union([
  V1ListenPostParametersModel0Schema,
  Schema.String,
])

export type V1ListenPostParametersModel = Schema.Schema.Type<
  typeof V1ListenPostParametersModelSchema
>

export const V1ListenPostParametersRedactSchemaOneOf1ItemsSchema = Schema.Literals([
  'pci',
  'pii',
  'numbers',
])

export type V1ListenPostParametersRedactSchemaOneOf1Items = Schema.Schema.Type<
  typeof V1ListenPostParametersRedactSchemaOneOf1ItemsSchema
>

export const V1ListenPostParametersRedact1Schema = Schema.Array(
  V1ListenPostParametersRedactSchemaOneOf1ItemsSchema,
)

export type V1ListenPostParametersRedact1 = Schema.Schema.Type<
  typeof V1ListenPostParametersRedact1Schema
>

export const V1ListenPostParametersRedactSchema = Schema.Union([
  Schema.String,
  V1ListenPostParametersRedact1Schema,
])

export type V1ListenPostParametersRedact = Schema.Schema.Type<
  typeof V1ListenPostParametersRedactSchema
>

export const V1ListenPostParametersReplaceSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersReplace = Schema.Schema.Type<
  typeof V1ListenPostParametersReplaceSchema
>

export const V1ListenPostParametersSearchSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ListenPostParametersSearch = Schema.Schema.Type<
  typeof V1ListenPostParametersSearchSchema
>

export const V1ListenPostParametersVersion0Schema = Schema.Literal('latest').annotate({
  description: 'Use the latest version of a model',
})

export type V1ListenPostParametersVersion0 = Schema.Schema.Type<
  typeof V1ListenPostParametersVersion0Schema
>

export const V1ListenPostParametersVersionSchema = Schema.Union([
  V1ListenPostParametersVersion0Schema,
  Schema.String,
])

export type V1ListenPostParametersVersion = Schema.Schema.Type<
  typeof V1ListenPostParametersVersionSchema
>

export const ListenV1RequestUrlSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ description: 'Audio file URL to transcribe' })

export type ListenV1RequestUrl = Schema.Schema.Type<typeof ListenV1RequestUrlSchema>

export const ListenV1ResponseMetadataModelInfoSchema = Schema.Struct({})

export type ListenV1ResponseMetadataModelInfo = Schema.Schema.Type<
  typeof ListenV1ResponseMetadataModelInfoSchema
>

export const ListenV1ResponseMetadataDiarizeInfoSchema = Schema.Struct({
  model_uuid: Schema.String.annotate({ description: 'The diarizer model UUID' }),
  arch: Schema.String.annotate({ description: 'The diarizer arch, such as `v1` or `v2`' }),
}).annotate({
  description: 'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
})

export type ListenV1ResponseMetadataDiarizeInfo = Schema.Schema.Type<
  typeof ListenV1ResponseMetadataDiarizeInfoSchema
>

export const ListenV1ResponseMetadataSummaryInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListenV1ResponseMetadataSummaryInfo = Schema.Schema.Type<
  typeof ListenV1ResponseMetadataSummaryInfoSchema
>

export const ListenV1ResponseMetadataSentimentInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListenV1ResponseMetadataSentimentInfo = Schema.Schema.Type<
  typeof ListenV1ResponseMetadataSentimentInfoSchema
>

export const ListenV1ResponseMetadataTopicsInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListenV1ResponseMetadataTopicsInfo = Schema.Schema.Type<
  typeof ListenV1ResponseMetadataTopicsInfoSchema
>

export const ListenV1ResponseMetadataIntentsInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListenV1ResponseMetadataIntentsInfo = Schema.Schema.Type<
  typeof ListenV1ResponseMetadataIntentsInfoSchema
>

export const ListenV1ResponseMetadataSchema = Schema.Struct({
  transaction_key: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('deprecated')),
  ).annotate({ jsonSchemaDeprecated: true }),
  request_id: Schema.String.check(Schema.isUUID()),
  sha256: Schema.String,
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  duration: Schema.Number,
  channels: Schema.Number.check(Schema.isInt()),
  models: Schema.Array(Schema.String),
  model_info: ListenV1ResponseMetadataModelInfoSchema,
  diarize_info: Schema.optionalKey(
    ListenV1ResponseMetadataDiarizeInfoSchema.annotate({
      description:
        'The diarizer that produced the speaker labels. Present only when a diarizer ran.',
    }),
  ),
  summary_info: Schema.optionalKey(ListenV1ResponseMetadataSummaryInfoSchema),
  sentiment_info: Schema.optionalKey(ListenV1ResponseMetadataSentimentInfoSchema),
  topics_info: Schema.optionalKey(ListenV1ResponseMetadataTopicsInfoSchema),
  intents_info: Schema.optionalKey(ListenV1ResponseMetadataIntentsInfoSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ListenV1ResponseMetadata = Schema.Schema.Type<typeof ListenV1ResponseMetadataSchema>

export const ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema = Schema.Struct({
  confidence: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.String),
  snippet: Schema.optionalKey(Schema.String),
})

export type ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSearchItemsSchema = Schema.Struct({
  query: Schema.optionalKey(Schema.String),
  hits: Schema.optionalKey(
    Schema.Array(ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema),
  ),
})

export type ListenV1ResponseResultsChannelsItemsSearchItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsSearchItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema = Schema.Struct({
  word: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.String),
  confidence: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
    }),
  ),
  speaker: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The speaker of the word, present when diarization is enabled',
    }),
  ),
  speaker_confidence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Confidence in the speaker assignment. Returned only for pre-recorded diarization; not available for streaming',
    }),
  ),
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema =
  Schema.Struct({
    text: Schema.optionalKey(Schema.String),
    start: Schema.optionalKey(Schema.String),
    end: Schema.optionalKey(Schema.String),
  })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems =
  Schema.Schema.Type<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema =
  Schema.Struct({
    sentences: Schema.optionalKey(
      Schema.Array(
        ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
      ),
    ),
    speaker: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    num_words: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    start: Schema.optionalKey(Schema.String),
    end: Schema.optionalKey(Schema.String),
  })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems =
  Schema.Schema.Type<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema = Schema.Struct({
  transcript: Schema.optionalKey(Schema.String),
  paragraphs: Schema.optionalKey(
    Schema.Array(
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema,
    ),
  ),
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema =
  Schema.Struct({
    label: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
    raw_value: Schema.optionalKey(Schema.String),
    confidence: Schema.optionalKey(Schema.String),
    start_word: Schema.optionalKey(Schema.String),
    end_word: Schema.optionalKey(Schema.String),
  })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema =
  Schema.Struct({
    summary: Schema.optionalKey(Schema.String),
    start_word: Schema.optionalKey(Schema.String),
    end_word: Schema.optionalKey(Schema.String),
  })

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems =
  Schema.Schema.Type<
    typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema
  >

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema = Schema.Struct(
  {
    text: Schema.optionalKey(Schema.String),
    start_word: Schema.optionalKey(Schema.String),
    end_word: Schema.optionalKey(Schema.String),
    topics: Schema.optionalKey(Schema.Array(Schema.String)),
  },
)

export type ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema = Schema.Struct({
  transcript: Schema.optionalKey(Schema.String),
  confidence: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the transcript, sorted by word count in descending order. Only present when `language=multi`. Can be absent on audio that switches languages.',
    }),
  ),
  languages_hinted: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The `language_hint` values for the request, normalized: codes are returned in canonical form (`ES` → `es`, `zh-hk` → `zh-HK`), and a regional code the model has no tag for is returned as its base language (`en-GB` → `en`). Returned on every Nova-3 multilingual response (`model=nova-3&language=multi`); an empty array when no `language_hint` was sent.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema),
  ),
  paragraphs: Schema.optionalKey(
    ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema,
  ),
  entities: Schema.optionalKey(
    Schema.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema),
  ),
  summaries: Schema.optionalKey(
    Schema.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema),
  ),
  topics: Schema.optionalKey(
    Schema.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema),
  ),
})

export type ListenV1ResponseResultsChannelsItemsAlternativesItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema
>

export const ListenV1ResponseResultsChannelsItemsSchema = Schema.Struct({
  search: Schema.optionalKey(Schema.Array(ListenV1ResponseResultsChannelsItemsSearchItemsSchema)),
  alternatives: Schema.optionalKey(
    Schema.Array(ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema),
  ),
  detected_language: Schema.optionalKey(Schema.String),
})

export type ListenV1ResponseResultsChannelsItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsItemsSchema
>

export const ListenV1ResponseResultsChannelsSchema = Schema.Array(
  ListenV1ResponseResultsChannelsItemsSchema,
)

export type ListenV1ResponseResultsChannels = Schema.Schema.Type<
  typeof ListenV1ResponseResultsChannelsSchema
>

export const ListenV1ResponseResultsUtterancesItemsWordsItemsSchema = Schema.Struct({
  word: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.String),
  confidence: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[BCP-47](https://tools.ietf.org/html/bcp47) language tag of the word's detected language. Only present when `language=multi`. Can be absent on audio that switches languages.",
    }),
  ),
  speaker: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  speaker_confidence: Schema.optionalKey(Schema.String),
  punctuated_word: Schema.optionalKey(Schema.String),
})

export type ListenV1ResponseResultsUtterancesItemsWordsItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsUtterancesItemsWordsItemsSchema
>

export const ListenV1ResponseResultsUtterancesItemsSchema = Schema.Struct({
  start: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.String),
  confidence: Schema.optionalKey(Schema.String),
  channel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  transcript: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[BCP-47](https://tools.ietf.org/html/bcp47) language tags of the languages detected in the utterance, sorted by word count in descending order. Only present when `language=multi`.',
    }),
  ),
  words: Schema.optionalKey(Schema.Array(ListenV1ResponseResultsUtterancesItemsWordsItemsSchema)),
  speaker: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ListenV1ResponseResultsUtterancesItems = Schema.Schema.Type<
  typeof ListenV1ResponseResultsUtterancesItemsSchema
>

export const ListenV1ResponseResultsUtterancesSchema = Schema.Array(
  ListenV1ResponseResultsUtterancesItemsSchema,
)

export type ListenV1ResponseResultsUtterances = Schema.Schema.Type<
  typeof ListenV1ResponseResultsUtterancesSchema
>

export const ListenV1ResponseResultsSummarySchema = Schema.Struct({
  result: Schema.optionalKey(Schema.String),
  short: Schema.optionalKey(Schema.String),
})

export type ListenV1ResponseResultsSummary = Schema.Schema.Type<
  typeof ListenV1ResponseResultsSummarySchema
>

export const SharedTopicsSegmentsItemsTopicsItemsSchema = Schema.Struct({
  topic: Schema.optionalKey(Schema.String),
  confidence_score: Schema.optionalKey(Schema.String),
})

export type SharedTopicsSegmentsItemsTopicsItems = Schema.Schema.Type<
  typeof SharedTopicsSegmentsItemsTopicsItemsSchema
>

export const SharedTopicsSegmentsItemsSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  start_word: Schema.optionalKey(Schema.Number),
  end_word: Schema.optionalKey(Schema.Number),
  topics: Schema.optionalKey(Schema.Array(SharedTopicsSegmentsItemsTopicsItemsSchema)),
})

export type SharedTopicsSegmentsItems = Schema.Schema.Type<typeof SharedTopicsSegmentsItemsSchema>

export const SharedTopicsSchema = Schema.Struct({
  segments: Schema.optionalKey(Schema.Array(SharedTopicsSegmentsItemsSchema)),
}).annotate({ description: 'Output whenever `topics=true` is used' })

export type SharedTopics = Schema.Schema.Type<typeof SharedTopicsSchema>

export const SharedIntentsSegmentsItemsIntentsItemsSchema = Schema.Struct({
  intent: Schema.optionalKey(Schema.String),
  confidence_score: Schema.optionalKey(Schema.String),
})

export type SharedIntentsSegmentsItemsIntentsItems = Schema.Schema.Type<
  typeof SharedIntentsSegmentsItemsIntentsItemsSchema
>

export const SharedIntentsSegmentsItemsSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  start_word: Schema.optionalKey(Schema.Number),
  end_word: Schema.optionalKey(Schema.Number),
  intents: Schema.optionalKey(Schema.Array(SharedIntentsSegmentsItemsIntentsItemsSchema)),
})

export type SharedIntentsSegmentsItems = Schema.Schema.Type<typeof SharedIntentsSegmentsItemsSchema>

export const SharedIntentsSchema = Schema.Struct({
  segments: Schema.optionalKey(Schema.Array(SharedIntentsSegmentsItemsSchema)),
}).annotate({ description: 'Output whenever `intents=true` is used' })

export type SharedIntents = Schema.Schema.Type<typeof SharedIntentsSchema>

export const SharedSentimentsSegmentsItemsSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  start_word: Schema.optionalKey(Schema.Number),
  end_word: Schema.optionalKey(Schema.Number),
  sentiment: Schema.optionalKey(Schema.String),
  sentiment_score: Schema.optionalKey(Schema.Number),
})

export type SharedSentimentsSegmentsItems = Schema.Schema.Type<
  typeof SharedSentimentsSegmentsItemsSchema
>

export const SharedSentimentsAverageSchema = Schema.Struct({
  sentiment: Schema.optionalKey(Schema.String),
  sentiment_score: Schema.optionalKey(Schema.Number),
})

export type SharedSentimentsAverage = Schema.Schema.Type<typeof SharedSentimentsAverageSchema>

export const SharedSentimentsSchema = Schema.Struct({
  segments: Schema.optionalKey(Schema.Array(SharedSentimentsSegmentsItemsSchema)),
  average: Schema.optionalKey(SharedSentimentsAverageSchema),
}).annotate({ description: 'Output whenever `sentiment=true` is used' })

export type SharedSentiments = Schema.Schema.Type<typeof SharedSentimentsSchema>

export const ListenV1ResponseResultsSchema = Schema.Struct({
  channels: ListenV1ResponseResultsChannelsSchema,
  utterances: Schema.optionalKey(ListenV1ResponseResultsUtterancesSchema),
  summary: Schema.optionalKey(ListenV1ResponseResultsSummarySchema),
  topics: Schema.optionalKey(SharedTopicsSchema),
  intents: Schema.optionalKey(SharedIntentsSchema),
  sentiments: Schema.optionalKey(SharedSentimentsSchema),
})

export type ListenV1ResponseResults = Schema.Schema.Type<typeof ListenV1ResponseResultsSchema>

export const ListenV1ResponseSchema = Schema.Struct({
  metadata: ListenV1ResponseMetadataSchema,
  results: ListenV1ResponseResultsSchema,
}).annotate({ description: 'The standard transcription response' })

export type ListenV1Response = Schema.Schema.Type<typeof ListenV1ResponseSchema>

export const ListenV1AcceptedResponseSchema = Schema.Struct({
  request_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for tracking the asynchronous request',
  }),
}).annotate({ description: 'Accepted response for asynchronous transcription requests' })

export type ListenV1AcceptedResponse = Schema.Schema.Type<typeof ListenV1AcceptedResponseSchema>

export const ListenV1MediaTranscribeResponse200Schema = Schema.Union([
  ListenV1ResponseSchema,
  ListenV1AcceptedResponseSchema,
])

export type ListenV1MediaTranscribeResponse200 = Schema.Schema.Type<
  typeof ListenV1MediaTranscribeResponse200Schema
>

export const V1SpeakPostParametersCallbackMethodSchema = Schema.Literals(['POST', 'PUT']).pipe(
  Schema.withDecodingDefault(Effect.succeed('POST')),
)

export type V1SpeakPostParametersCallbackMethod = Schema.Schema.Type<
  typeof V1SpeakPostParametersCallbackMethodSchema
>

export const V1SpeakPostParametersTagSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1SpeakPostParametersTag = Schema.Schema.Type<typeof V1SpeakPostParametersTagSchema>

export const V1SpeakPostParametersBitRate0Schema = Schema.Literals(['32000', '48000']).annotate({
  description: 'Encoding - mp3(default). Supported bitrates - 32000, 48000(default) bps.',
})

export type V1SpeakPostParametersBitRate0 = Schema.Schema.Type<
  typeof V1SpeakPostParametersBitRate0Schema
>

export const V1SpeakPostParametersBitRateSchema = Schema.Union([
  V1SpeakPostParametersBitRate0Schema,
  Schema.Number.check(Schema.isGreaterThanOrEqualTo(4000), Schema.isLessThanOrEqualTo(650000)),
  Schema.Number.check(Schema.isGreaterThanOrEqualTo(4000), Schema.isLessThanOrEqualTo(192000)),
])

export type V1SpeakPostParametersBitRate = Schema.Schema.Type<
  typeof V1SpeakPostParametersBitRateSchema
>

export const V1SpeakPostParametersContainer0Schema = Schema.Literal('none').annotate({
  description: 'No container.',
})

export type V1SpeakPostParametersContainer0 = Schema.Schema.Type<
  typeof V1SpeakPostParametersContainer0Schema
>

export const V1SpeakPostParametersContainer1Schema = Schema.Literal('wav').annotate({
  description: 'Encoding - linear16. Supported container - wav (default), or no container.',
})

export type V1SpeakPostParametersContainer1 = Schema.Schema.Type<
  typeof V1SpeakPostParametersContainer1Schema
>

export const V1SpeakPostParametersContainer2Schema = Schema.Literal('wav').annotate({
  description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
})

export type V1SpeakPostParametersContainer2 = Schema.Schema.Type<
  typeof V1SpeakPostParametersContainer2Schema
>

export const V1SpeakPostParametersContainer3Schema = Schema.Literal('wav').annotate({
  description: 'Encoding - alaw. Supported container - wav (default), or no container.',
})

export type V1SpeakPostParametersContainer3 = Schema.Schema.Type<
  typeof V1SpeakPostParametersContainer3Schema
>

export const V1SpeakPostParametersContainer4Schema = Schema.Literal('ogg').annotate({
  description: 'Encoding - opus. Supported container - ogg (default).',
})

export type V1SpeakPostParametersContainer4 = Schema.Schema.Type<
  typeof V1SpeakPostParametersContainer4Schema
>

export const V1SpeakPostParametersContainerSchema = Schema.Union([
  V1SpeakPostParametersContainer0Schema,
  V1SpeakPostParametersContainer1Schema,
  V1SpeakPostParametersContainer2Schema,
  V1SpeakPostParametersContainer3Schema,
  V1SpeakPostParametersContainer4Schema,
])

export type V1SpeakPostParametersContainer = Schema.Schema.Type<
  typeof V1SpeakPostParametersContainerSchema
>

export const V1SpeakPostParametersEncoding0Schema = Schema.Literal('linear16').annotate({
  description:
    'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
})

export type V1SpeakPostParametersEncoding0 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding0Schema
>

export const V1SpeakPostParametersEncoding1Schema = Schema.Literal('flac').annotate({
  description: 'Encoding - flac. Lossless audio format for high-quality compression.',
})

export type V1SpeakPostParametersEncoding1 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding1Schema
>

export const V1SpeakPostParametersEncoding2Schema = Schema.Literal('mulaw').annotate({
  description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
})

export type V1SpeakPostParametersEncoding2 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding2Schema
>

export const V1SpeakPostParametersEncoding3Schema = Schema.Literal('alaw').annotate({
  description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
})

export type V1SpeakPostParametersEncoding3 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding3Schema
>

export const V1SpeakPostParametersEncoding4Schema = Schema.Literal('mp3').annotate({
  description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
})

export type V1SpeakPostParametersEncoding4 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding4Schema
>

export const V1SpeakPostParametersEncoding5Schema = Schema.Literal('opus').annotate({
  description:
    'Encoding - opus. High-compression audio format optimized for real-time communications.',
})

export type V1SpeakPostParametersEncoding5 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding5Schema
>

export const V1SpeakPostParametersEncoding6Schema = Schema.Literal('aac').annotate({
  description:
    'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
})

export type V1SpeakPostParametersEncoding6 = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncoding6Schema
>

export const V1SpeakPostParametersEncodingSchema = Schema.Union([
  V1SpeakPostParametersEncoding0Schema,
  V1SpeakPostParametersEncoding1Schema,
  V1SpeakPostParametersEncoding2Schema,
  V1SpeakPostParametersEncoding3Schema,
  V1SpeakPostParametersEncoding4Schema,
  V1SpeakPostParametersEncoding5Schema,
  V1SpeakPostParametersEncoding6Schema,
])

export type V1SpeakPostParametersEncoding = Schema.Schema.Type<
  typeof V1SpeakPostParametersEncodingSchema
>

export const V1SpeakPostParametersModelSchema = Schema.Literals([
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
]).pipe(Schema.withDecodingDefault(Effect.succeed('aura-asteria-en')))

export type V1SpeakPostParametersModel = Schema.Schema.Type<typeof V1SpeakPostParametersModelSchema>

export const V1SpeakPostParametersSampleRate0Schema = Schema.Literals([
  '8000',
  '16000',
  '24000',
  '32000',
  '48000',
]).annotate({
  description: 'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 48000 Hz.',
})

export type V1SpeakPostParametersSampleRate0 = Schema.Schema.Type<
  typeof V1SpeakPostParametersSampleRate0Schema
>

export const V1SpeakPostParametersSampleRate1Schema = Schema.Literals(['8000', '16000']).annotate({
  description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
})

export type V1SpeakPostParametersSampleRate1 = Schema.Schema.Type<
  typeof V1SpeakPostParametersSampleRate1Schema
>

export const V1SpeakPostParametersSampleRate2Schema = Schema.Literals(['8000', '16000']).annotate({
  description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
})

export type V1SpeakPostParametersSampleRate2 = Schema.Schema.Type<
  typeof V1SpeakPostParametersSampleRate2Schema
>

export const V1SpeakPostParametersSampleRate3Schema = Schema.Literal('22050').annotate({
  description: 'Encoding - mp3. Sample rate is fixed and not configurable (22050 Hz).',
})

export type V1SpeakPostParametersSampleRate3 = Schema.Schema.Type<
  typeof V1SpeakPostParametersSampleRate3Schema
>

export const V1SpeakPostParametersSampleRate4Schema = Schema.Literal('48000').annotate({
  description: 'Encoding - opus. Sample rate is fixed at 48000 Hz.',
})

export type V1SpeakPostParametersSampleRate4 = Schema.Schema.Type<
  typeof V1SpeakPostParametersSampleRate4Schema
>

export const V1SpeakPostParametersSampleRateSchema = Schema.Union([
  V1SpeakPostParametersSampleRate0Schema,
  V1SpeakPostParametersSampleRate1Schema,
  V1SpeakPostParametersSampleRate2Schema,
  V1SpeakPostParametersSampleRate3Schema,
  V1SpeakPostParametersSampleRate4Schema,
])

export type V1SpeakPostParametersSampleRate = Schema.Schema.Type<
  typeof V1SpeakPostParametersSampleRateSchema
>

export const SpeakV1RequestSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'The text content to be converted to speech' }),
}).annotate({ description: 'Request body for text-to-speech conversion' })

export type SpeakV1Request = Schema.Schema.Type<typeof SpeakV1RequestSchema>

export const SpeakV1AudioGenerateResponse200Schema = Schema.Struct({}).annotate({
  description: 'Empty response body',
})

export type SpeakV1AudioGenerateResponse200 = Schema.Schema.Type<
  typeof SpeakV1AudioGenerateResponse200Schema
>

export const V1ReadPostParametersCallbackMethodSchema = Schema.Literals(['POST', 'PUT']).pipe(
  Schema.withDecodingDefault(Effect.succeed('POST')),
)

export type V1ReadPostParametersCallbackMethod = Schema.Schema.Type<
  typeof V1ReadPostParametersCallbackMethodSchema
>

export const V1ReadPostParametersSummarize0Schema = Schema.Literal('v2')

export type V1ReadPostParametersSummarize0 = Schema.Schema.Type<
  typeof V1ReadPostParametersSummarize0Schema
>

export const V1ReadPostParametersSummarizeSchema = Schema.Union([
  V1ReadPostParametersSummarize0Schema,
  Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
])

export type V1ReadPostParametersSummarize = Schema.Schema.Type<
  typeof V1ReadPostParametersSummarizeSchema
>

export const V1ReadPostParametersTagSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ReadPostParametersTag = Schema.Schema.Type<typeof V1ReadPostParametersTagSchema>

export const V1ReadPostParametersCustomTopicSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ReadPostParametersCustomTopic = Schema.Schema.Type<
  typeof V1ReadPostParametersCustomTopicSchema
>

export const V1ReadPostParametersCustomTopicModeSchema = Schema.Literals([
  'extended',
  'strict',
]).pipe(Schema.withDecodingDefault(Effect.succeed('extended')))

export type V1ReadPostParametersCustomTopicMode = Schema.Schema.Type<
  typeof V1ReadPostParametersCustomTopicModeSchema
>

export const V1ReadPostParametersCustomIntentSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V1ReadPostParametersCustomIntent = Schema.Schema.Type<
  typeof V1ReadPostParametersCustomIntentSchema
>

export const V1ReadPostParametersCustomIntentModeSchema = Schema.Literals([
  'extended',
  'strict',
]).pipe(Schema.withDecodingDefault(Effect.succeed('extended')))

export type V1ReadPostParametersCustomIntentMode = Schema.Schema.Type<
  typeof V1ReadPostParametersCustomIntentModeSchema
>

export const ReadV1RequestUrlSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'A URL pointing to the text source',
  }),
})

export type ReadV1RequestUrl = Schema.Schema.Type<typeof ReadV1RequestUrlSchema>

export const ReadV1RequestTextSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'The plain text to analyze' }),
})

export type ReadV1RequestText = Schema.Schema.Type<typeof ReadV1RequestTextSchema>

export const ReadV1RequestSchema = Schema.Union([ReadV1RequestUrlSchema, ReadV1RequestTextSchema])

export type ReadV1Request = Schema.Schema.Type<typeof ReadV1RequestSchema>

export const ReadV1ResponseMetadataMetadataSummaryInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ReadV1ResponseMetadataMetadataSummaryInfo = Schema.Schema.Type<
  typeof ReadV1ResponseMetadataMetadataSummaryInfoSchema
>

export const ReadV1ResponseMetadataMetadataSentimentInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ReadV1ResponseMetadataMetadataSentimentInfo = Schema.Schema.Type<
  typeof ReadV1ResponseMetadataMetadataSentimentInfoSchema
>

export const ReadV1ResponseMetadataMetadataTopicsInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ReadV1ResponseMetadataMetadataTopicsInfo = Schema.Schema.Type<
  typeof ReadV1ResponseMetadataMetadataTopicsInfoSchema
>

export const ReadV1ResponseMetadataMetadataIntentsInfoSchema = Schema.Struct({
  model_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ReadV1ResponseMetadataMetadataIntentsInfo = Schema.Schema.Type<
  typeof ReadV1ResponseMetadataMetadataIntentsInfoSchema
>

export const ReadV1ResponseMetadataMetadataSchema = Schema.Struct({
  request_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  language: Schema.optionalKey(Schema.String),
  summary_info: Schema.optionalKey(ReadV1ResponseMetadataMetadataSummaryInfoSchema),
  sentiment_info: Schema.optionalKey(ReadV1ResponseMetadataMetadataSentimentInfoSchema),
  topics_info: Schema.optionalKey(ReadV1ResponseMetadataMetadataTopicsInfoSchema),
  intents_info: Schema.optionalKey(ReadV1ResponseMetadataMetadataIntentsInfoSchema),
})

export type ReadV1ResponseMetadataMetadata = Schema.Schema.Type<
  typeof ReadV1ResponseMetadataMetadataSchema
>

export const ReadV1ResponseMetadataSchema = Schema.Struct({
  metadata: Schema.optionalKey(ReadV1ResponseMetadataMetadataSchema),
})

export type ReadV1ResponseMetadata = Schema.Schema.Type<typeof ReadV1ResponseMetadataSchema>

export const ReadV1ResponseResultsSummaryResultsSummarySchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
})

export type ReadV1ResponseResultsSummaryResultsSummary = Schema.Schema.Type<
  typeof ReadV1ResponseResultsSummaryResultsSummarySchema
>

export const ReadV1ResponseResultsSummaryResultsSchema = Schema.Struct({
  summary: Schema.optionalKey(ReadV1ResponseResultsSummaryResultsSummarySchema),
})

export type ReadV1ResponseResultsSummaryResults = Schema.Schema.Type<
  typeof ReadV1ResponseResultsSummaryResultsSchema
>

export const ReadV1ResponseResultsSummarySchema = Schema.Struct({
  results: Schema.optionalKey(ReadV1ResponseResultsSummaryResultsSchema),
}).annotate({ description: 'Output whenever `summary=true` is used' })

export type ReadV1ResponseResultsSummary = Schema.Schema.Type<
  typeof ReadV1ResponseResultsSummarySchema
>

export const ReadV1ResponseResultsSchema = Schema.Struct({
  summary: Schema.optionalKey(ReadV1ResponseResultsSummarySchema),
  topics: Schema.optionalKey(SharedTopicsSchema),
  intents: Schema.optionalKey(SharedIntentsSchema),
  sentiments: Schema.optionalKey(SharedSentimentsSchema),
})

export type ReadV1ResponseResults = Schema.Schema.Type<typeof ReadV1ResponseResultsSchema>

export const ReadV1ResponseSchema = Schema.Struct({
  metadata: ReadV1ResponseMetadataSchema,
  results: ReadV1ResponseResultsSchema,
}).annotate({ description: 'The standard text response' })

export type ReadV1Response = Schema.Schema.Type<typeof ReadV1ResponseSchema>

export const ListProjectsV1ResponseProjectsItemsSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the project' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project' })),
})

export type ListProjectsV1ResponseProjectsItems = Schema.Schema.Type<
  typeof ListProjectsV1ResponseProjectsItemsSchema
>

export const ListProjectsV1ResponseSchema = Schema.Struct({
  projects: Schema.optionalKey(Schema.Array(ListProjectsV1ResponseProjectsItemsSchema)),
})

export type ListProjectsV1Response = Schema.Schema.Type<typeof ListProjectsV1ResponseSchema>

export const GetProjectV1ResponseSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the project' }),
  ),
  mip_opt_out: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Model Improvement Program opt-out' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project' })),
})

export type GetProjectV1Response = Schema.Schema.Type<typeof GetProjectV1ResponseSchema>

export const UpdateProjectV1RequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project' })),
})

export type UpdateProjectV1Request = Schema.Schema.Type<typeof UpdateProjectV1RequestSchema>

export const UpdateProjectV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'confirmation message' })),
})

export type UpdateProjectV1Response = Schema.Schema.Type<typeof UpdateProjectV1ResponseSchema>

export const DeleteProjectV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Confirmation message' })),
})

export type DeleteProjectV1Response = Schema.Schema.Type<typeof DeleteProjectV1ResponseSchema>

export const LeaveProjectV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'confirmation message' })),
})

export type LeaveProjectV1Response = Schema.Schema.Type<typeof LeaveProjectV1ResponseSchema>

export const ListModelsV1ResponseSttModelsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  canonical_name: Schema.optionalKey(Schema.String),
  architecture: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
  version: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
  batch: Schema.optionalKey(Schema.Boolean),
  streaming: Schema.optionalKey(Schema.Boolean),
  formatted_output: Schema.optionalKey(Schema.Boolean),
})

export type ListModelsV1ResponseSttModels = Schema.Schema.Type<
  typeof ListModelsV1ResponseSttModelsSchema
>

export const ListModelsV1ResponseTtsModelsMetadataSchema = Schema.Struct({
  accent: Schema.optionalKey(Schema.String),
  age: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  sample: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  use_cases: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ListModelsV1ResponseTtsModelsMetadata = Schema.Schema.Type<
  typeof ListModelsV1ResponseTtsModelsMetadataSchema
>

export const ListModelsV1ResponseTtsModelsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  canonical_name: Schema.optionalKey(Schema.String),
  architecture: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
  version: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metadata: Schema.optionalKey(ListModelsV1ResponseTtsModelsMetadataSchema),
})

export type ListModelsV1ResponseTtsModels = Schema.Schema.Type<
  typeof ListModelsV1ResponseTtsModelsSchema
>

export const ListModelsV1ResponseSchema = Schema.Struct({
  stt: Schema.optionalKey(Schema.Array(ListModelsV1ResponseSttModelsSchema)),
  tts: Schema.optionalKey(Schema.Array(ListModelsV1ResponseTtsModelsSchema)),
})

export type ListModelsV1Response = Schema.Schema.Type<typeof ListModelsV1ResponseSchema>

export const GetModelV1Response0Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  canonical_name: Schema.optionalKey(Schema.String),
  architecture: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
  version: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  batch: Schema.optionalKey(Schema.Boolean),
  streaming: Schema.optionalKey(Schema.Boolean),
  formatted_output: Schema.optionalKey(Schema.Boolean),
})

export type GetModelV1Response0 = Schema.Schema.Type<typeof GetModelV1Response0Schema>

export const GetModelV1ResponseOneOf1MetadataSchema = Schema.Struct({
  accent: Schema.optionalKey(Schema.String),
  age: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  sample: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  use_cases: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GetModelV1ResponseOneOf1Metadata = Schema.Schema.Type<
  typeof GetModelV1ResponseOneOf1MetadataSchema
>

export const GetModelV1Response1Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  canonical_name: Schema.optionalKey(Schema.String),
  architecture: Schema.optionalKey(Schema.String),
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
  version: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metadata: Schema.optionalKey(GetModelV1ResponseOneOf1MetadataSchema),
})

export type GetModelV1Response1 = Schema.Schema.Type<typeof GetModelV1Response1Schema>

export const GetModelV1ResponseSchema = Schema.Union([
  GetModelV1Response0Schema,
  GetModelV1Response1Schema,
])

export type GetModelV1Response = Schema.Schema.Type<typeof GetModelV1ResponseSchema>

export const V1ProjectsProjectIdKeysGetParametersStatusSchema = Schema.Literals([
  'active',
  'expired',
])

export type V1ProjectsProjectIdKeysGetParametersStatus = Schema.Schema.Type<
  typeof V1ProjectsProjectIdKeysGetParametersStatusSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsMemberSchema = Schema.Struct({
  member_id: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
})

export type ListProjectKeysV1ResponseApiKeysItemsMember = Schema.Schema.Type<
  typeof ListProjectKeysV1ResponseApiKeysItemsMemberSchema
>

export const ListProjectKeysV1ResponseApiKeysItemsApiKeySchema = Schema.Struct({
  api_key_id: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ListProjectKeysV1ResponseApiKeysItemsApiKey = Schema.Schema.Type<
  typeof ListProjectKeysV1ResponseApiKeysItemsApiKeySchema
>

export const ListProjectKeysV1ResponseApiKeysItemsSchema = Schema.Struct({
  member: Schema.optionalKey(ListProjectKeysV1ResponseApiKeysItemsMemberSchema),
  api_key: Schema.optionalKey(ListProjectKeysV1ResponseApiKeysItemsApiKeySchema),
})

export type ListProjectKeysV1ResponseApiKeysItems = Schema.Schema.Type<
  typeof ListProjectKeysV1ResponseApiKeysItemsSchema
>

export const ListProjectKeysV1ResponseSchema = Schema.Struct({
  api_keys: Schema.optionalKey(Schema.Array(ListProjectKeysV1ResponseApiKeysItemsSchema)),
})

export type ListProjectKeysV1Response = Schema.Schema.Type<typeof ListProjectKeysV1ResponseSchema>

export const CreateKeyV1RequestSchema = Schema.Struct({
  comment: Schema.String,
  scopes: Schema.Array(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  time_to_live_in_seconds: Schema.optionalKey(Schema.Number),
})

export type CreateKeyV1Request = Schema.Schema.Type<typeof CreateKeyV1RequestSchema>

export const CreateKeyV1ResponseSchema = Schema.Struct({
  api_key_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the API key' }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The API key' })),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'A comment for the API key' })),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The scopes for the API key' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The tags for the API key' }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expiration date of the API key' }),
  ),
}).annotate({ description: 'API key created' })

export type CreateKeyV1Response = Schema.Schema.Type<typeof CreateKeyV1ResponseSchema>

export const GetProjectKeyV1ResponseItemMemberApiKeySchema = Schema.Struct({
  api_key_id: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type GetProjectKeyV1ResponseItemMemberApiKey = Schema.Schema.Type<
  typeof GetProjectKeyV1ResponseItemMemberApiKeySchema
>

export const GetProjectKeyV1ResponseItemMemberSchema = Schema.Struct({
  member_id: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  api_key: Schema.optionalKey(GetProjectKeyV1ResponseItemMemberApiKeySchema),
})

export type GetProjectKeyV1ResponseItemMember = Schema.Schema.Type<
  typeof GetProjectKeyV1ResponseItemMemberSchema
>

export const GetProjectKeyV1ResponseItemSchema = Schema.Struct({
  member: Schema.optionalKey(GetProjectKeyV1ResponseItemMemberSchema),
})

export type GetProjectKeyV1ResponseItem = Schema.Schema.Type<
  typeof GetProjectKeyV1ResponseItemSchema
>

export const GetProjectKeyV1ResponseSchema = Schema.Struct({
  item: Schema.optionalKey(GetProjectKeyV1ResponseItemSchema),
})

export type GetProjectKeyV1Response = Schema.Schema.Type<typeof GetProjectKeyV1ResponseSchema>

export const DeleteProjectKeyV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
})

export type DeleteProjectKeyV1Response = Schema.Schema.Type<typeof DeleteProjectKeyV1ResponseSchema>

export const ListProjectMembersV1ResponseMembersItemsSchema = Schema.Struct({
  member_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the member' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The API scopes of the member' }),
  ),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
})

export type ListProjectMembersV1ResponseMembersItems = Schema.Schema.Type<
  typeof ListProjectMembersV1ResponseMembersItemsSchema
>

export const ListProjectMembersV1ResponseSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(ListProjectMembersV1ResponseMembersItemsSchema)),
})

export type ListProjectMembersV1Response = Schema.Schema.Type<
  typeof ListProjectMembersV1ResponseSchema
>

export const DeleteProjectMemberV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'confirmation message' })),
})

export type DeleteProjectMemberV1Response = Schema.Schema.Type<
  typeof DeleteProjectMemberV1ResponseSchema
>

export const ListProjectMemberScopesV1ResponseSchema = Schema.Struct({
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The API scopes of the member' }),
  ),
})

export type ListProjectMemberScopesV1Response = Schema.Schema.Type<
  typeof ListProjectMemberScopesV1ResponseSchema
>

export const UpdateProjectMemberScopesV1RequestSchema = Schema.Struct({
  scope: Schema.String.annotate({ description: 'A scope to update' }),
})

export type UpdateProjectMemberScopesV1Request = Schema.Schema.Type<
  typeof UpdateProjectMemberScopesV1RequestSchema
>

export const UpdateProjectMemberScopesV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'confirmation message' })),
})

export type UpdateProjectMemberScopesV1Response = Schema.Schema.Type<
  typeof UpdateProjectMemberScopesV1ResponseSchema
>

export const ListProjectInvitesV1ResponseInvitesItemsSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the invitee' }),
  ),
  scope: Schema.optionalKey(Schema.String.annotate({ description: 'The scope of the invitee' })),
})

export type ListProjectInvitesV1ResponseInvitesItems = Schema.Schema.Type<
  typeof ListProjectInvitesV1ResponseInvitesItemsSchema
>

export const ListProjectInvitesV1ResponseSchema = Schema.Struct({
  invites: Schema.optionalKey(Schema.Array(ListProjectInvitesV1ResponseInvitesItemsSchema)),
})

export type ListProjectInvitesV1Response = Schema.Schema.Type<
  typeof ListProjectInvitesV1ResponseSchema
>

export const CreateProjectInviteV1RequestSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'The email address of the invitee' }),
  scope: Schema.String.annotate({ description: 'The scope of the invitee' }),
}).annotate({ description: 'Request body for creating a project invite' })

export type CreateProjectInviteV1Request = Schema.Schema.Type<
  typeof CreateProjectInviteV1RequestSchema
>

export const CreateProjectInviteV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'confirmation message' })),
})

export type CreateProjectInviteV1Response = Schema.Schema.Type<
  typeof CreateProjectInviteV1ResponseSchema
>

export const DeleteProjectInviteV1ResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'confirmation message' })),
})

export type DeleteProjectInviteV1Response = Schema.Schema.Type<
  typeof DeleteProjectInviteV1ResponseSchema
>

export const V1ProjectsProjectIdRequestsGetParametersDeploymentSchema = Schema.Literals([
  'hosted',
  'beta',
  'self-hosted',
]).annotate({ description: 'Deployment type for the requests' })

export type V1ProjectsProjectIdRequestsGetParametersDeployment = Schema.Schema.Type<
  typeof V1ProjectsProjectIdRequestsGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdRequestsGetParametersEndpointSchema = Schema.Literals([
  'listen',
  'read',
  'speak',
  'agent',
])

export type V1ProjectsProjectIdRequestsGetParametersEndpoint = Schema.Schema.Type<
  typeof V1ProjectsProjectIdRequestsGetParametersEndpointSchema
>

export const V1ProjectsProjectIdRequestsGetParametersMethodSchema = Schema.Literals([
  'sync',
  'async',
  'streaming',
]).annotate({ description: 'Method type for the request' })

export type V1ProjectsProjectIdRequestsGetParametersMethod = Schema.Schema.Type<
  typeof V1ProjectsProjectIdRequestsGetParametersMethodSchema
>

export const V1ProjectsProjectIdRequestsGetParametersStatusSchema = Schema.Literals([
  'succeeded',
  'failed',
])

export type V1ProjectsProjectIdRequestsGetParametersStatus = Schema.Schema.Type<
  typeof V1ProjectsProjectIdRequestsGetParametersStatusSchema
>

export const ProjectRequestResponseResponseSchema = Schema.Struct({}).annotate({
  description: 'The response of the request',
})

export type ProjectRequestResponseResponse = Schema.Schema.Type<
  typeof ProjectRequestResponseResponseSchema
>

export const ProjectRequestResponseSchema = Schema.Struct({
  request_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the request' }),
  ),
  project_uuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the project' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the request was created' }),
  ),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The API path of the request' })),
  api_key_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the API key' }),
  ),
  response: Schema.optionalKey(
    ProjectRequestResponseResponseSchema.annotate({ description: 'The response of the request' }),
  ),
  code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The response code of the request' }),
  ),
  deployment: Schema.optionalKey(Schema.String.annotate({ description: 'The deployment type' })),
  callback: Schema.optionalKey(
    Schema.String.annotate({ description: 'The callback URL for the request' }),
  ),
}).annotate({ description: 'A single request' })

export type ProjectRequestResponse = Schema.Schema.Type<typeof ProjectRequestResponseSchema>

export const ListProjectRequestsV1ResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The page number of the paginated response' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of results per page' }),
  ),
  requests: Schema.optionalKey(Schema.Array(ProjectRequestResponseSchema)),
})

export type ListProjectRequestsV1Response = Schema.Schema.Type<
  typeof ListProjectRequestsV1ResponseSchema
>

export const GetProjectRequestV1ResponseSchema = Schema.Struct({
  request: Schema.optionalKey(ProjectRequestResponseSchema),
})

export type GetProjectRequestV1Response = Schema.Schema.Type<
  typeof GetProjectRequestV1ResponseSchema
>

export const V1ProjectsProjectIdUsageGetParametersDeploymentSchema = Schema.Literals([
  'hosted',
  'beta',
  'self-hosted',
]).annotate({ description: 'Deployment type for the requests' })

export type V1ProjectsProjectIdUsageGetParametersDeployment = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageGetParametersEndpointSchema = Schema.Literals([
  'listen',
  'read',
  'speak',
  'agent',
])

export type V1ProjectsProjectIdUsageGetParametersEndpoint = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageGetParametersMethodSchema = Schema.Literals([
  'sync',
  'async',
  'streaming',
]).annotate({ description: 'Method type for the request' })

export type V1ProjectsProjectIdUsageGetParametersMethod = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageGetParametersMethodSchema
>

export const UsageV1ResponseResolutionSchema = Schema.Struct({
  units: Schema.optionalKey(Schema.String),
  amount: Schema.optionalKey(Schema.Number),
})

export type UsageV1ResponseResolution = Schema.Schema.Type<typeof UsageV1ResponseResolutionSchema>

export const UsageV1ResponseSchema = Schema.Struct({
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
  resolution: Schema.optionalKey(UsageV1ResponseResolutionSchema),
})

export type UsageV1Response = Schema.Schema.Type<typeof UsageV1ResponseSchema>

export const UsageFieldsV1ResponseModelsItemsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the model.' })),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language supported by the model (IETF language tag).',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version identifier of the model, typically with a date and a revision number.',
    }),
  ),
  model_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the model.' }),
  ),
})

export type UsageFieldsV1ResponseModelsItems = Schema.Schema.Type<
  typeof UsageFieldsV1ResponseModelsItemsSchema
>

export const UsageFieldsV1ResponseSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of tags associated with the project',
    }),
  ),
  models: Schema.optionalKey(
    Schema.Array(UsageFieldsV1ResponseModelsItemsSchema).annotate({
      description: 'List of models available for the project.',
    }),
  ),
  processing_methods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Processing methods supported by the API',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'API features available to the project' }),
  ),
})

export type UsageFieldsV1Response = Schema.Schema.Type<typeof UsageFieldsV1ResponseSchema>

export const V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema = Schema.Literals([
  'accessor',
  'endpoint',
  'feature_set',
  'models',
  'method',
  'tags',
  'deployment',
])

export type V1ProjectsProjectIdUsageBreakdownGetParametersGrouping = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema = Schema.Literals([
  'hosted',
  'beta',
  'self-hosted',
]).annotate({ description: 'Deployment type for the requests' })

export type V1ProjectsProjectIdUsageBreakdownGetParametersDeployment = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema = Schema.Literals([
  'listen',
  'read',
  'speak',
  'agent',
])

export type V1ProjectsProjectIdUsageBreakdownGetParametersEndpoint = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema
>

export const V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema = Schema.Literals([
  'sync',
  'async',
  'streaming',
]).annotate({ description: 'Method type for the request' })

export type V1ProjectsProjectIdUsageBreakdownGetParametersMethod = Schema.Schema.Type<
  typeof V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema
>

export const UsageBreakdownV1ResponseResolutionSchema = Schema.Struct({
  units: Schema.String.annotate({ description: 'Time unit for the resolution' }),
  amount: Schema.Number.annotate({ description: 'Amount of units' }),
})

export type UsageBreakdownV1ResponseResolution = Schema.Schema.Type<
  typeof UsageBreakdownV1ResponseResolutionSchema
>

export const UsageBreakdownV1ResponseResultsItemsGroupingSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Start date for this group' }),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'End date for this group' }),
  ),
  accessor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional accessor identifier' }),
  ),
  endpoint: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional endpoint identifier' }),
  ),
  feature_set: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional feature set identifier' }),
  ),
  models: Schema.optionalKey(Schema.Array(Schema.String)),
  method: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional method identifier' }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Optional list of tags, null unless grouped by tags.',
    }),
  ),
  deployment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional deployment identifier' }),
  ),
})

export type UsageBreakdownV1ResponseResultsItemsGrouping = Schema.Schema.Type<
  typeof UsageBreakdownV1ResponseResultsItemsGroupingSchema
>

export const UsageBreakdownV1ResponseResultsItemsSchema = Schema.Struct({
  hours: Schema.String.annotate({ description: 'Audio hours processed' }),
  total_hours: Schema.String.annotate({ description: 'Total hours including all processing' }),
  agent_hours: Schema.String.annotate({ description: 'Agent hours used' }),
  tokens_in: Schema.Number.annotate({ description: 'Number of input tokens' }),
  tokens_out: Schema.Number.annotate({ description: 'Number of output tokens' }),
  tts_characters: Schema.Number.annotate({
    description: 'Number of text-to-speech characters processed',
  }),
  requests: Schema.Number.annotate({ description: 'Number of requests' }),
  grouping: UsageBreakdownV1ResponseResultsItemsGroupingSchema,
})

export type UsageBreakdownV1ResponseResultsItems = Schema.Schema.Type<
  typeof UsageBreakdownV1ResponseResultsItemsSchema
>

export const UsageBreakdownV1ResponseSchema = Schema.Struct({
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Start date of the usage period' }),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'End date of the usage period' }),
  resolution: UsageBreakdownV1ResponseResolutionSchema,
  results: Schema.Array(UsageBreakdownV1ResponseResultsItemsSchema),
})

export type UsageBreakdownV1Response = Schema.Schema.Type<typeof UsageBreakdownV1ResponseSchema>

export const ListProjectBalancesV1ResponseBalancesItemsSchema = Schema.Struct({
  balance_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the balance' }),
  ),
  amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The amount of the balance',
  }),
  units: Schema.optionalKey(
    Schema.String.annotate({ description: 'The units of the balance, such as "USD"' }),
  ),
  purchase_order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description or reference of the purchase' }),
  ),
})

export type ListProjectBalancesV1ResponseBalancesItems = Schema.Schema.Type<
  typeof ListProjectBalancesV1ResponseBalancesItemsSchema
>

export const ListProjectBalancesV1ResponseSchema = Schema.Struct({
  balances: Schema.optionalKey(Schema.Array(ListProjectBalancesV1ResponseBalancesItemsSchema)),
})

export type ListProjectBalancesV1Response = Schema.Schema.Type<
  typeof ListProjectBalancesV1ResponseSchema
>

export const GetProjectBalanceV1ResponseSchema = Schema.Struct({
  balance_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the balance' }),
  ),
  amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The amount of the balance',
  }),
  units: Schema.optionalKey(
    Schema.String.annotate({ description: 'The units of the balance, such as "USD"' }),
  ),
  purchase_order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description or reference of the purchase' }),
  ),
})

export type GetProjectBalanceV1Response = Schema.Schema.Type<
  typeof GetProjectBalanceV1ResponseSchema
>

export const V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema = Schema.Literals([
  'hosted',
  'beta',
  'self-hosted',
]).annotate({ description: 'Deployment type for the requests' })

export type V1ProjectsProjectIdBillingBreakdownGetParametersDeployment = Schema.Schema.Type<
  typeof V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema
>

export const V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema =
  Schema.Literals(['accessor', 'deployment', 'line_item', 'tags'])

export type V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItems =
  Schema.Schema.Type<
    typeof V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema
  >

export const BillingBreakdownV1ResponseResolutionSchema = Schema.Struct({
  units: Schema.String.annotate({ description: 'Time unit for the resolution' }),
  amount: Schema.Number.annotate({ description: 'Amount of units' }),
})

export type BillingBreakdownV1ResponseResolution = Schema.Schema.Type<
  typeof BillingBreakdownV1ResponseResolutionSchema
>

export const BillingBreakdownV1ResponseResultsItemsGroupingSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Start date for this group' }),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'End date for this group' }),
  ),
  accessor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional accessor identifier, null unless grouped by accessor.',
    }),
  ),
  deployment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional deployment identifier, null unless grouped by deployment.',
    }),
  ),
  line_item: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional line item identifier, null unless grouped by line item.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Optional list of tags, null unless grouped by tags.',
    }),
  ),
})

export type BillingBreakdownV1ResponseResultsItemsGrouping = Schema.Schema.Type<
  typeof BillingBreakdownV1ResponseResultsItemsGroupingSchema
>

export const BillingBreakdownV1ResponseResultsItemsSchema = Schema.Struct({
  dollars: Schema.String.annotate({ description: 'USD cost of the billing for this grouping' }),
  grouping: BillingBreakdownV1ResponseResultsItemsGroupingSchema,
})

export type BillingBreakdownV1ResponseResultsItems = Schema.Schema.Type<
  typeof BillingBreakdownV1ResponseResultsItemsSchema
>

export const BillingBreakdownV1ResponseSchema = Schema.Struct({
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Start date of the billing summmary period' }),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'End date of the billing summary period' }),
  resolution: BillingBreakdownV1ResponseResolutionSchema,
  results: Schema.Array(BillingBreakdownV1ResponseResultsItemsSchema),
})

export type BillingBreakdownV1Response = Schema.Schema.Type<typeof BillingBreakdownV1ResponseSchema>

export const ListBillingFieldsV1ResponseDeploymentsItemsSchema = Schema.Literals([
  'hosted',
  'beta',
  'self-hosted',
  'dedicated',
])

export type ListBillingFieldsV1ResponseDeploymentsItems = Schema.Schema.Type<
  typeof ListBillingFieldsV1ResponseDeploymentsItemsSchema
>

export const ListBillingFieldsV1ResponseSchema = Schema.Struct({
  accessors: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'List of accessor UUIDs for the time period',
    }),
  ),
  deployments: Schema.optionalKey(
    Schema.Array(ListBillingFieldsV1ResponseDeploymentsItemsSchema).annotate({
      description: 'List of deployment types for the time period',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of tags for the time period' }),
  ),
  line_items: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map of line item names to human-readable descriptions for the time period',
    }),
  ),
})

export type ListBillingFieldsV1Response = Schema.Schema.Type<
  typeof ListBillingFieldsV1ResponseSchema
>

export const ListProjectPurchasesV1ResponseOrdersItemsSchema = Schema.Struct({
  order_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  amount: Schema.optionalKey(Schema.String),
  units: Schema.optionalKey(Schema.String),
  order_type: Schema.optionalKey(Schema.String),
})

export type ListProjectPurchasesV1ResponseOrdersItems = Schema.Schema.Type<
  typeof ListProjectPurchasesV1ResponseOrdersItemsSchema
>

export const ListProjectPurchasesV1ResponseSchema = Schema.Struct({
  orders: Schema.optionalKey(Schema.Array(ListProjectPurchasesV1ResponseOrdersItemsSchema)),
})

export type ListProjectPurchasesV1Response = Schema.Schema.Type<
  typeof ListProjectPurchasesV1ResponseSchema
>

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema =
  Schema.Struct({
    member_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the member',
    }),
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address of the member' }),
  })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember =
  Schema.Schema.Type<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema =
  Schema.Struct({
    distribution_credentials_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the distribution credentials',
    }),
    provider: Schema.String.annotate({ description: 'The provider of the distribution service' }),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional comment about the credentials' }),
    ),
    scopes: Schema.Array(Schema.String).annotate({
      description: 'List of permission scopes for the credentials',
    }),
    created: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the credentials were created' }),
  })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials =
  Schema.Schema.Type<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema
  >

export const ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema =
  Schema.Struct({
    member: ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
    distribution_credentials:
      ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
  })

export type ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems =
  Schema.Schema.Type<
    typeof ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema
  >

export const ListProjectDistributionCredentialsV1ResponseSchema = Schema.Struct({
  distribution_credentials: Schema.optionalKey(
    Schema.Array(
      ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema,
    ).annotate({
      description: 'Array of distribution credentials with associated member information',
    }),
  ),
})

export type ListProjectDistributionCredentialsV1Response = Schema.Schema.Type<
  typeof ListProjectDistributionCredentialsV1ResponseSchema
>

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema =
  Schema.Literals([
    'self-hosted:products',
    'self-hosted:product:api',
    'self-hosted:product:engine',
    'self-hosted:product:license-proxy',
    'self-hosted:product:dgtools',
    'self-hosted:product:billing',
    'self-hosted:product:hotpepper',
    'self-hosted:product:metrics-server',
  ])

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItems =
  Schema.Schema.Type<
    typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema
  >

export const V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema =
  Schema.Literal('quay').pipe(Schema.withDecodingDefault(Effect.succeed('quay')))

export type V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProvider =
  Schema.Schema.Type<
    typeof V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema
  >

export const CreateProjectDistributionCredentialsV1RequestSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional comment about the credentials' }),
  ),
}).annotate({ description: 'Request body for creating distribution credentials' })

export type CreateProjectDistributionCredentialsV1Request = Schema.Schema.Type<
  typeof CreateProjectDistributionCredentialsV1RequestSchema
>

export const CreateProjectDistributionCredentialsV1ResponseMemberSchema = Schema.Struct({
  member_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the member',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'Email address of the member' }),
})

export type CreateProjectDistributionCredentialsV1ResponseMember = Schema.Schema.Type<
  typeof CreateProjectDistributionCredentialsV1ResponseMemberSchema
>

export const CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema =
  Schema.Struct({
    distribution_credentials_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the distribution credentials',
    }),
    provider: Schema.String.annotate({ description: 'The provider of the distribution service' }),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional comment about the credentials' }),
    ),
    scopes: Schema.Array(Schema.String).annotate({
      description: 'List of permission scopes for the credentials',
    }),
    created: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the credentials were created' }),
  })

export type CreateProjectDistributionCredentialsV1ResponseDistributionCredentials =
  Schema.Schema.Type<
    typeof CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
  >

export const CreateProjectDistributionCredentialsV1ResponseSchema = Schema.Struct({
  member: CreateProjectDistributionCredentialsV1ResponseMemberSchema,
  distribution_credentials:
    CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
})

export type CreateProjectDistributionCredentialsV1Response = Schema.Schema.Type<
  typeof CreateProjectDistributionCredentialsV1ResponseSchema
>

export const GetProjectDistributionCredentialsV1ResponseMemberSchema = Schema.Struct({
  member_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the member',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'Email address of the member' }),
})

export type GetProjectDistributionCredentialsV1ResponseMember = Schema.Schema.Type<
  typeof GetProjectDistributionCredentialsV1ResponseMemberSchema
>

export const GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema =
  Schema.Struct({
    distribution_credentials_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the distribution credentials',
    }),
    provider: Schema.String.annotate({ description: 'The provider of the distribution service' }),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional comment about the credentials' }),
    ),
    scopes: Schema.Array(Schema.String).annotate({
      description: 'List of permission scopes for the credentials',
    }),
    created: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the credentials were created' }),
  })

export type GetProjectDistributionCredentialsV1ResponseDistributionCredentials = Schema.Schema.Type<
  typeof GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema
>

export const GetProjectDistributionCredentialsV1ResponseSchema = Schema.Struct({
  member: GetProjectDistributionCredentialsV1ResponseMemberSchema,
  distribution_credentials:
    GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
})

export type GetProjectDistributionCredentialsV1Response = Schema.Schema.Type<
  typeof GetProjectDistributionCredentialsV1ResponseSchema
>

export const GrantV1RequestSchema = Schema.Struct({
  ttl_seconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ).annotate({ description: 'Time to live in seconds for the token. Defaults to 30 seconds.' }),
  ),
})

export type GrantV1Request = Schema.Schema.Type<typeof GrantV1RequestSchema>

export const GrantV1ResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({ description: 'JSON Web Token (JWT)' }),
  expires_in: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time in seconds until the JWT expires' }),
  ),
})

export type GrantV1Response = Schema.Schema.Type<typeof GrantV1ResponseSchema>

export const V2SpeakPostParametersCallbackMethodSchema = Schema.Literals(['POST', 'PUT']).pipe(
  Schema.withDecodingDefault(Effect.succeed('POST')),
)

export type V2SpeakPostParametersCallbackMethod = Schema.Schema.Type<
  typeof V2SpeakPostParametersCallbackMethodSchema
>

export const V2SpeakPostParametersTagSchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type V2SpeakPostParametersTag = Schema.Schema.Type<typeof V2SpeakPostParametersTagSchema>

export const V2SpeakPostParametersBitRate0Schema = Schema.Literals([
  '8000',
  '16000',
  '24000',
  '32000',
  '40000',
  '48000',
]).annotate({
  description:
    'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
})

export type V2SpeakPostParametersBitRate0 = Schema.Schema.Type<
  typeof V2SpeakPostParametersBitRate0Schema
>

export const V2SpeakPostParametersBitRateSchema = Schema.Union([
  V2SpeakPostParametersBitRate0Schema,
  Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(4000),
    Schema.isLessThanOrEqualTo(650000),
  ),
  Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(4000),
    Schema.isLessThanOrEqualTo(192000),
  ),
])

export type V2SpeakPostParametersBitRate = Schema.Schema.Type<
  typeof V2SpeakPostParametersBitRateSchema
>

export const V2SpeakPostParametersContainer0Schema = Schema.Literal('none').annotate({
  description: 'No container.',
})

export type V2SpeakPostParametersContainer0 = Schema.Schema.Type<
  typeof V2SpeakPostParametersContainer0Schema
>

export const V2SpeakPostParametersContainer1Schema = Schema.Literal('wav').annotate({
  description: 'Encoding - linear16. Supported container - wav (default), or no container.',
})

export type V2SpeakPostParametersContainer1 = Schema.Schema.Type<
  typeof V2SpeakPostParametersContainer1Schema
>

export const V2SpeakPostParametersContainer2Schema = Schema.Literal('wav').annotate({
  description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
})

export type V2SpeakPostParametersContainer2 = Schema.Schema.Type<
  typeof V2SpeakPostParametersContainer2Schema
>

export const V2SpeakPostParametersContainer3Schema = Schema.Literal('wav').annotate({
  description: 'Encoding - alaw. Supported container - wav (default), or no container.',
})

export type V2SpeakPostParametersContainer3 = Schema.Schema.Type<
  typeof V2SpeakPostParametersContainer3Schema
>

export const V2SpeakPostParametersContainer4Schema = Schema.Literal('ogg').annotate({
  description: 'Encoding - opus. Supported container - ogg (default).',
})

export type V2SpeakPostParametersContainer4 = Schema.Schema.Type<
  typeof V2SpeakPostParametersContainer4Schema
>

export const V2SpeakPostParametersContainerSchema = Schema.Union([
  V2SpeakPostParametersContainer0Schema,
  V2SpeakPostParametersContainer1Schema,
  V2SpeakPostParametersContainer2Schema,
  V2SpeakPostParametersContainer3Schema,
  V2SpeakPostParametersContainer4Schema,
])

export type V2SpeakPostParametersContainer = Schema.Schema.Type<
  typeof V2SpeakPostParametersContainerSchema
>

export const V2SpeakPostParametersEncoding0Schema = Schema.Literal('linear16').annotate({
  description:
    'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
})

export type V2SpeakPostParametersEncoding0 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding0Schema
>

export const V2SpeakPostParametersEncoding1Schema = Schema.Literal('flac').annotate({
  description: 'Encoding - flac. Lossless audio format for high-quality compression.',
})

export type V2SpeakPostParametersEncoding1 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding1Schema
>

export const V2SpeakPostParametersEncoding2Schema = Schema.Literal('mulaw').annotate({
  description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
})

export type V2SpeakPostParametersEncoding2 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding2Schema
>

export const V2SpeakPostParametersEncoding3Schema = Schema.Literal('alaw').annotate({
  description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
})

export type V2SpeakPostParametersEncoding3 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding3Schema
>

export const V2SpeakPostParametersEncoding4Schema = Schema.Literal('mp3').annotate({
  description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
})

export type V2SpeakPostParametersEncoding4 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding4Schema
>

export const V2SpeakPostParametersEncoding5Schema = Schema.Literal('opus').annotate({
  description:
    'Encoding - opus. High-compression audio format optimized for real-time communications.',
})

export type V2SpeakPostParametersEncoding5 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding5Schema
>

export const V2SpeakPostParametersEncoding6Schema = Schema.Literal('aac').annotate({
  description:
    'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
})

export type V2SpeakPostParametersEncoding6 = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncoding6Schema
>

export const V2SpeakPostParametersEncodingSchema = Schema.Union([
  V2SpeakPostParametersEncoding0Schema,
  V2SpeakPostParametersEncoding1Schema,
  V2SpeakPostParametersEncoding2Schema,
  V2SpeakPostParametersEncoding3Schema,
  V2SpeakPostParametersEncoding4Schema,
  V2SpeakPostParametersEncoding5Schema,
  V2SpeakPostParametersEncoding6Schema,
])

export type V2SpeakPostParametersEncoding = Schema.Schema.Type<
  typeof V2SpeakPostParametersEncodingSchema
>

export const V2SpeakPostParametersExpressivitySchema = Schema.Literals(['-2', '-1', '0', '1', '2'])

export type V2SpeakPostParametersExpressivity = Schema.Schema.Type<
  typeof V2SpeakPostParametersExpressivitySchema
>

export const V2SpeakPostParametersSampleRate0Schema = Schema.Literals([
  '8000',
  '16000',
  '24000',
  '32000',
  '44100',
  '48000',
]).annotate({
  description:
    'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
})

export type V2SpeakPostParametersSampleRate0 = Schema.Schema.Type<
  typeof V2SpeakPostParametersSampleRate0Schema
>

export const V2SpeakPostParametersSampleRate1Schema = Schema.Literals(['8000', '16000']).annotate({
  description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
})

export type V2SpeakPostParametersSampleRate1 = Schema.Schema.Type<
  typeof V2SpeakPostParametersSampleRate1Schema
>

export const V2SpeakPostParametersSampleRate2Schema = Schema.Literals(['8000', '16000']).annotate({
  description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
})

export type V2SpeakPostParametersSampleRate2 = Schema.Schema.Type<
  typeof V2SpeakPostParametersSampleRate2Schema
>

export const V2SpeakPostParametersSampleRate3Schema = Schema.Literals([
  '8000',
  '16000',
  '22050',
  '32000',
  '48000',
]).annotate({
  description: 'Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.',
})

export type V2SpeakPostParametersSampleRate3 = Schema.Schema.Type<
  typeof V2SpeakPostParametersSampleRate3Schema
>

export const V2SpeakPostParametersSampleRateSchema = Schema.Union([
  V2SpeakPostParametersSampleRate0Schema,
  V2SpeakPostParametersSampleRate1Schema,
  V2SpeakPostParametersSampleRate2Schema,
  V2SpeakPostParametersSampleRate3Schema,
])

export type V2SpeakPostParametersSampleRate = Schema.Schema.Type<
  typeof V2SpeakPostParametersSampleRateSchema
>

export const V2SpeakPostParametersPrioritySchema = Schema.Literal('low')

export type V2SpeakPostParametersPriority = Schema.Schema.Type<
  typeof V2SpeakPostParametersPrioritySchema
>

export const SpeakV2RequestSchema = Schema.Struct({
  text: Schema.String.annotate({
    description:
      'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
  }),
}).annotate({
  description:
    'Request body for Flux TTS batch (REST) text-to-speech conversion. The full block of text is synthesized in a single request and returned as one audio response.',
})

export type SpeakV2Request = Schema.Schema.Type<typeof SpeakV2RequestSchema>

export const SpeakV2AcceptedResponseSchema = Schema.Struct({
  request_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for tracking the asynchronous request',
  }),
}).annotate({
  description:
    'Accepted response returned when a callback URL is supplied; the audio is delivered asynchronously to that URL.',
})

export type SpeakV2AcceptedResponse = Schema.Schema.Type<typeof SpeakV2AcceptedResponseSchema>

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

export const getV1AgentSettingsThinkModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AgentThinkModelsV1ResponseSchema),
})

export const getV1ProjectsProjectIdAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListAgentConfigurationsV1ResponseSchema),
})

export const postV1ProjectsProjectIdAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateAgentConfigurationV1RequestSchema),
  response: Schema.toStandardSchemaV1(CreateAgentConfigurationV1ResponseSchema),
})

export const getV1ProjectsProjectIdAgentsAgentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AgentConfigurationV1Schema),
})

export const putV1ProjectsProjectIdAgentsAgentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAgentMetadataV1RequestSchema),
  response: Schema.toStandardSchemaV1(AgentConfigurationV1Schema),
})

export const deleteV1ProjectsProjectIdAgentsAgentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteAgentConfigurationV1ResponseSchema),
})

export const getV1ProjectsProjectIdAgentVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListAgentVariablesV1ResponseSchema),
})

export const postV1ProjectsProjectIdAgentVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateAgentVariableV1RequestSchema),
  response: Schema.toStandardSchemaV1(AgentVariableV1Schema),
})

export const getV1ProjectsProjectIdAgentVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AgentVariableV1Schema),
})

export const deleteV1ProjectsProjectIdAgentVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteAgentVariableV1ResponseSchema),
})

export const patchV1ProjectsProjectIdAgentVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAgentVariableV1RequestSchema),
  response: Schema.toStandardSchemaV1(AgentVariableV1Schema),
})

export const postV1ListenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(ListenV1RequestUrlSchema),
  response: Schema.toStandardSchemaV1(ListenV1MediaTranscribeResponse200Schema),
})

export const postV1SpeakHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      speed: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  json: Schema.toStandardSchemaV1(SpeakV1RequestSchema),
  response: Schema.toStandardSchemaV1(SpeakV1AudioGenerateResponse200Schema),
})

export const postV1ReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  json: Schema.toStandardSchemaV1(ReadV1RequestSchema),
  response: Schema.toStandardSchemaV1(ReadV1ResponseSchema),
})

export const getV1ProjectsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListProjectsV1ResponseSchema),
})

export const getV1ProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(GetProjectV1ResponseSchema),
})

export const deleteV1ProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteProjectV1ResponseSchema),
})

export const patchV1ProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateProjectV1RequestSchema),
  response: Schema.toStandardSchemaV1(UpdateProjectV1ResponseSchema),
})

export const deleteV1ProjectsProjectIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(LeaveProjectV1ResponseSchema),
})

export const getV1ProjectsProjectIdModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListModelsV1ResponseSchema),
})

export const getV1ProjectsProjectIdModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, model_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetModelV1ResponseSchema),
})

export const getV1ModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListModelsV1ResponseSchema),
})

export const getV1ModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ model_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetModelV1ResponseSchema),
})

export const getV1ProjectsProjectIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(V1ProjectsProjectIdKeysGetParametersStatusSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ListProjectKeysV1ResponseSchema),
})

export const postV1ProjectsProjectIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateKeyV1RequestSchema),
  response: Schema.toStandardSchemaV1(CreateKeyV1ResponseSchema),
})

export const getV1ProjectsProjectIdKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, key_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetProjectKeyV1ResponseSchema),
})

export const deleteV1ProjectsProjectIdKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, key_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteProjectKeyV1ResponseSchema),
})

export const getV1ProjectsProjectIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListProjectMembersV1ResponseSchema),
})

export const deleteV1ProjectsProjectIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteProjectMemberV1ResponseSchema),
})

export const getV1ProjectsProjectIdMembersMemberIdScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ListProjectMemberScopesV1ResponseSchema),
})

export const putV1ProjectsProjectIdMembersMemberIdScopesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateProjectMemberScopesV1RequestSchema),
  response: Schema.toStandardSchemaV1(UpdateProjectMemberScopesV1ResponseSchema),
})

export const getV1ProjectsProjectIdInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListProjectInvitesV1ResponseSchema),
})

export const postV1ProjectsProjectIdInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateProjectInviteV1RequestSchema),
  response: Schema.toStandardSchemaV1(CreateProjectInviteV1ResponseSchema),
})

export const deleteV1ProjectsProjectIdInvitesEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, email: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteProjectInviteV1ResponseSchema),
})

export const getV1ProjectsProjectIdRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(ListProjectRequestsV1ResponseSchema),
})

export const getV1ProjectsProjectIdRequestsRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, request_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetProjectRequestV1ResponseSchema),
})

export const getV1ProjectsProjectIdUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(UsageV1ResponseSchema),
})

export const getV1ProjectsProjectIdUsageFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(UsageFieldsV1ResponseSchema),
})

export const getV1ProjectsProjectIdUsageBreakdownHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
      grouping: Schema.optionalKey(V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema),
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
      endpoint: Schema.optionalKey(V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema),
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
  response: Schema.toStandardSchemaV1(UsageBreakdownV1ResponseSchema),
})

export const getV1ProjectsProjectIdBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListProjectBalancesV1ResponseSchema),
})

export const getV1ProjectsProjectIdBalancesBalanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, balance_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetProjectBalanceV1ResponseSchema),
})

export const getV1ProjectsProjectIdBillingBreakdownHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingBreakdownV1ResponseSchema),
})

export const getV1ProjectsProjectIdBillingFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListBillingFieldsV1ResponseSchema),
})

export const getV1ProjectsProjectIdPurchasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  response: Schema.toStandardSchemaV1(ListProjectPurchasesV1ResponseSchema),
})

export const getV1ProjectsProjectIdSelfHostedDistributionCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListProjectDistributionCredentialsV1ResponseSchema),
})

export const postV1ProjectsProjectIdSelfHostedDistributionCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
      provider: Schema.Literal('quay').pipe(Schema.withDecodingDefaultType(Effect.succeed('quay'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectDistributionCredentialsV1RequestSchema),
  response: Schema.toStandardSchemaV1(CreateProjectDistributionCredentialsV1ResponseSchema),
})

export const getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project_id: Schema.String, distribution_credentials_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema),
  })

export const deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project_id: Schema.String, distribution_credentials_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema),
  })

export const postV1AuthGrantHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GrantV1RequestSchema),
  response: Schema.toStandardSchemaV1(GrantV1ResponseSchema),
})

export const postV2SpeakHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      bit_rate: Schema.Union([
        V2SpeakPostParametersBitRate0Schema,
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(4000),
            Schema.isLessThanOrEqualTo(650000),
          ),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(4000),
            Schema.isLessThanOrEqualTo(192000),
          ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed(48000))),
      container: V2SpeakPostParametersContainerSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('wav')),
      ),
      encoding: V2SpeakPostParametersEncodingSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('mp3')),
      ),
      expressivity: V2SpeakPostParametersExpressivitySchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed(0)),
      ),
      model: Schema.String,
      normalize_volume: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sample_rate: V2SpeakPostParametersSampleRateSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed(24000)),
      ),
      speed: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isGreaterThanOrEqualTo(0.5),
          Schema.isLessThanOrEqualTo(1.5),
          Schema.isMultipleOf(0.05),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      priority: Schema.optionalKey(V2SpeakPostParametersPrioritySchema),
    }),
  ),
  json: Schema.toStandardSchemaV1(SpeakV2RequestSchema),
  response: Schema.toStandardSchemaV1(SpeakV2AcceptedResponseSchema),
})
