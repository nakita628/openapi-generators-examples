import { type, scope } from 'arktype'

export const ListSortDirectionSchema = type(
  "'list_sort_direction_unspecified' | 'list_sort_direction_asc' | 'list_sort_direction_desc'",
)

export type ListSortDirectionSchema = typeof ListSortDirectionSchema.infer

export const ListSortFieldSchema = type(
  "'list_sort_field_unspecified' | 'list_sort_field_created_at' | 'list_sort_field_last_modified_at' | 'list_sort_field_name' | 'list_sort_field_title'",
)

export type ListSortFieldSchema = typeof ListSortFieldSchema.infer

export const ShareRelationSchema = type(
  "'share_relation_unspecified' | 'reader' | 'writer'",
).describe('Relation a subject holds on a shared registry object.')

export type ShareRelationSchema = typeof ShareRelationSchema.infer

export const RegistrySharingScopeSchema = type(
  "'sharing_scope_unspecified' | 'private' | 'workspace'",
)

export type RegistrySharingScopeSchema = typeof RegistrySharingScopeSchema.infer

export const AliasListSchema = type({ 'values?': 'string[]', '+': 'reject' }).describe(
  'Presence wrapper for a set of alias labels on update RPCs. As a message field it carries presence, so callers can distinguish "leave aliases unchanged" (field omitted) from "clear all aliases" (field set, empty ``values``).',
)

export type AliasListSchema = typeof AliasListSchema.infer

export const PromptVariableSchema = type({
  'name?': type('string').describe('Stable object name.'),
  '+': 'reject',
})

export type PromptVariableSchema = typeof PromptVariableSchema.infer

export const PromptDefinitionSchema = type({
  content: type('string').describe('Prompt template content.'),
  'variables?': type(PromptVariableSchema).array().describe('Variables used by the prompt.'),
  '+': 'reject',
}).describe('Versioned prompt content.')

export type PromptDefinitionSchema = typeof PromptDefinitionSchema.infer

export const CreatePromptRequestSchema = type({
  name: type('string').describe('Stable object name.'),
  definition: PromptDefinitionSchema,
  'title?': type('string | null').describe('Display title.'),
  'description?': type('string | null').describe('Display description.'),
  'notes?': type('string | null').describe('Notes for this version.'),
  'sharingScope?': type(RegistrySharingScopeSchema).or('null').describe('Registry sharing scope.'),
  'aliases?': type('string[]').describe('Aliases pointing to this version.'),
  'workspaceRelation?': type(ShareRelationSchema)
    .or('null')
    .describe(
      "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
    ),
  '+': 'reject',
})

export type CreatePromptRequestSchema = typeof CreatePromptRequestSchema.infer

export const CreatePromptVersionResponseSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deduplicated?': 'boolean',
  '+': 'reject',
})

export type CreatePromptVersionResponseSchema = typeof CreatePromptVersionResponseSchema.infer

export const DeletePromptResponseSchema = type({ '+': 'reject' })

export type DeletePromptResponseSchema = typeof DeletePromptResponseSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('RFC 3339 timestamp.')

export type TimestampSchema = typeof TimestampSchema.infer

export const PromptVersionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'definition?': PromptDefinitionSchema,
  'notes?': type('string').describe('Notes for this version.'),
  'aliases?': type('string[]').describe('Aliases pointing to this version.'),
  'createdAt?': TimestampSchema.describe('Creation time.'),
  '+': 'reject',
})

export type PromptVersionSchema = typeof PromptVersionSchema.infer

export const ListPromptVersionsResponseSchema = type({
  'data?': type(PromptVersionSchema).array(),
  '+': 'reject',
})

export type ListPromptVersionsResponseSchema = typeof ListPromptVersionsResponseSchema.infer

export const PromptSchema = type({
  'id?': 'string',
  'name?': type('string').describe('Stable object name.'),
  'definition?': PromptDefinitionSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notes?': type('string').describe('Notes for this version.'),
  'aliases?': type('string[]').describe('Aliases pointing to this version.'),
  'sharingScope?': RegistrySharingScopeSchema.describe('Registry sharing scope.'),
  'createdAt?': TimestampSchema.describe('Creation time.'),
  'updatedAt?': TimestampSchema.describe('Last update time.'),
  'latestVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Latest version number.',
  ),
  'title?': type('string').describe('Display title.'),
  'description?': type('string').describe('Display description.'),
  'createdBy?': 'string',
  'versionCreatedAt?': TimestampSchema,
  '+': 'reject',
})

export type PromptSchema = typeof PromptSchema.infer

export const ListPromptsResponseSchema = type({
  'data?': type(PromptSchema).array(),
  'nextPageToken?': 'string',
  '+': 'reject',
})

export type ListPromptsResponseSchema = typeof ListPromptsResponseSchema.infer

export const SkillAssetContentSchema = type(type({ rawContent: 'string' })).or(
  type({ textContent: 'string' }),
)

export type SkillAssetContentSchema = typeof SkillAssetContentSchema.infer

export const SkillDefinitionSchema = type({
  'description?': type('string').describe('Model-facing trigger and usage description.'),
  'body?': type('string').describe('Skill body content.'),
  'assets?': type({ '[string]': SkillAssetContentSchema }).describe(
    'Additional files available to the skill.',
  ),
  '+': 'reject',
}).describe('Versioned skill content.')

export type SkillDefinitionSchema = typeof SkillDefinitionSchema.infer

export const CreateSkillRequestSchema = type({
  name: type('string').describe('Stable object name.'),
  definition: SkillDefinitionSchema,
  'notes?': type('string | null').describe('Notes for this version.'),
  'sharingScope?': type(RegistrySharingScopeSchema).or('null').describe('Registry sharing scope.'),
  'aliases?': type('string[]').describe('Aliases pointing to this version.'),
  'workspaceRelation?': type(ShareRelationSchema)
    .or('null')
    .describe(
      "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
    ),
  '+': 'reject',
})

export type CreateSkillRequestSchema = typeof CreateSkillRequestSchema.infer

export const CreateSkillVersionResponseSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deduplicated?': 'boolean',
  '+': 'reject',
})

export type CreateSkillVersionResponseSchema = typeof CreateSkillVersionResponseSchema.infer

export const DeleteSkillResponseSchema = type({ '+': 'reject' })

export type DeleteSkillResponseSchema = typeof DeleteSkillResponseSchema.infer

export const SkillVersionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'definition?': SkillDefinitionSchema,
  'notes?': type('string').describe('Notes for this version.'),
  'aliases?': type('string[]').describe('Aliases pointing to this version.'),
  'createdAt?': TimestampSchema.describe('Creation time.'),
  '+': 'reject',
})

export type SkillVersionSchema = typeof SkillVersionSchema.infer

export const ListSkillVersionsResponseSchema = type({
  'data?': type(SkillVersionSchema).array(),
  '+': 'reject',
})

export type ListSkillVersionsResponseSchema = typeof ListSkillVersionsResponseSchema.infer

export const SkillSchema = type({
  'id?': 'string',
  'name?': type('string').describe('Stable object name.'),
  'definition?': SkillDefinitionSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notes?': type('string').describe('Notes for this version.'),
  'aliases?': type('string[]').describe('Aliases pointing to this version.'),
  'sharingScope?': RegistrySharingScopeSchema.describe('Registry sharing scope.'),
  'createdAt?': TimestampSchema.describe('Creation time.'),
  'updatedAt?': TimestampSchema.describe('Last update time.'),
  'latestVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Latest version number.',
  ),
  '+': 'reject',
})

export type SkillSchema = typeof SkillSchema.infer

export const ListSkillsResponseSchema = type({
  'data?': type(SkillSchema).array(),
  'nextPageToken?': 'string',
  '+': 'reject',
})

export type ListSkillsResponseSchema = typeof ListSkillsResponseSchema.infer

export const AudioSpeechCapabilitiesSchema = type({
  'modes?': type('string[]').describe('Supported modes: `offline` and/or `realtime`.'),
  'instruction?': 'boolean',
  'response_formats?': type('string[]').describe('Accepted `response_format` values.'),
})

export type AudioSpeechCapabilitiesSchema = typeof AudioSpeechCapabilitiesSchema.infer

export const StreamingDelayRangeSchema = type({ min: 'number.integer', max: 'number.integer' })

export type StreamingDelayRangeSchema = typeof StreamingDelayRangeSchema.infer

export const AudioTranscriptionCapabilitiesSchema = type({
  'modes?': type('string[]').describe('Supported modes: `offline` and/or `realtime`.'),
  'diarization?': 'boolean',
  'context_bias?': 'boolean',
  'turn_detection?': type('boolean').describe('Realtime only.'),
  'timestamp_granularities?': type('string[]').describe('Offline only: `segment` and/or `word`.'),
  'languages?': type('string[]').describe(
    'ISO 639-1 codes accepted by `language`. Empty if it cannot be set.',
  ),
  'streaming_delays_ms?': type(StreamingDelayRangeSchema)
    .array()
    .describe('Realtime only: inclusive ranges of accepted target streaming delays.'),
})

export type AudioTranscriptionCapabilitiesSchema = typeof AudioTranscriptionCapabilitiesSchema.infer

export const ModelCapabilitiesSchema = type({
  'completion_chat?': 'boolean',
  'function_calling?': 'boolean',
  'reasoning?': 'boolean',
  'completion_fim?': 'boolean',
  'fine_tuning?': 'boolean',
  'vision?': 'boolean',
  'ocr?': 'boolean',
  'classification?': 'boolean',
  'moderation?': 'boolean',
  'embedding?': 'boolean',
  'audio?': 'boolean',
  'audio_transcription?': 'boolean',
  'audio_transcription_realtime?': 'boolean',
  'audio_speech?': 'boolean',
  'unified_resources?': 'boolean',
}).describe(
  "This is populated by Harmattan, but some fields have a name\nthat we don't want to expose in the API.",
)

export type ModelCapabilitiesSchema = typeof ModelCapabilitiesSchema.infer

export const BaseModelCardSchema = type({
  id: 'string',
  'object?': 'string',
  'created?': 'number.integer',
  'owned_by?': 'string',
  capabilities: ModelCapabilitiesSchema,
  'name?': 'string | null',
  'description?': 'string | null',
  'max_context_length?': 'number.integer',
  'aliases?': 'string[]',
  'deprecation?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'deprecation_replacement_model?': 'string | null',
  'default_model_temperature?': 'number | null',
  'internal?': 'boolean',
  'billing_model_name?': 'string | null',
  'type?': "'base'",
  'audio_transcription_capabilities?': type(AudioTranscriptionCapabilitiesSchema).or('null'),
  'audio_speech_capabilities?': type(AudioSpeechCapabilitiesSchema).or('null'),
})

export type BaseModelCardSchema = typeof BaseModelCardSchema.infer

export const FTModelCardSchema = type({
  id: 'string',
  'object?': 'string',
  'created?': 'number.integer',
  'owned_by?': 'string',
  capabilities: ModelCapabilitiesSchema,
  'name?': 'string | null',
  'description?': 'string | null',
  'max_context_length?': 'number.integer',
  'aliases?': 'string[]',
  'deprecation?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'deprecation_replacement_model?': 'string | null',
  'default_model_temperature?': 'number | null',
  'internal?': 'boolean',
  'billing_model_name?': 'string | null',
  'type?': "'fine-tuned'",
  job: 'string',
  root: 'string',
  'archived?': 'boolean',
}).describe('Extra fields for fine-tuned models.')

export type FTModelCardSchema = typeof FTModelCardSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
})

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const IPAPhonemeSchema = type
  .enumerated(
    'a',
    'aɪ',
    'aʊ',
    'b',
    'd',
    'dʒ',
    'e',
    'eɪ',
    'f',
    'g',
    'h',
    'i',
    'j',
    'k',
    'l',
    'm',
    'n',
    'o',
    'oʊ',
    'p',
    's',
    't',
    'tʃ',
    'u',
    'v',
    'w',
    'z',
    'æ',
    'ð',
    'ŋ',
    'ɑ',
    'ɔ',
    'ɔɪ',
    'ɖ',
    'ə',
    'ɚ',
    'ɛ',
    'ɜ',
    'ɪ',
    'ɱ',
    'ɹ',
    'ɾ',
    'ʃ',
    'ʈ',
    'ʊ',
    'ʋ',
    'ʌ',
    'ʒ',
    'ʔ',
    'θ',
    'ʁ',
    'r',
    'ɑ̃',
    'ʀ',
    'x',
    'y',
    'ɔ̃',
    'ɐ',
    'œ',
    'ɛ̃',
    'ʝ',
    'ɲ',
    'ts',
    'ɥ',
    'ʏ',
    'ø',
    'β',
    'ɦ',
    'pf',
    'ʎ',
    'ɣ',
    'ɳ',
    'ɔʏ',
    'œ̃',
    'ɟʝ',
    'ɬ',
    'q',
  )
  .describe(
    "The IPA phone inventory usable in pronunciation hints.\n\n``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS\nthe IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating\nat the API boundary (pydantic rejects any phone outside this set). **Append-only**: never\nreorder or remove entries, only add new phones (e.g. for future languages) at the end.",
  )

export type IPAPhonemeSchema = typeof IPAPhonemeSchema.infer

export const MetadataDictSchema = type({ '+': 'delete' }).describe(
  'Custom type for metadata with embedded validation.',
)

export type MetadataDictSchema = typeof MetadataDictSchema.infer

export const ModelListSchema = type({
  'object?': 'string',
  'data?': type(
    type(type(BaseModelCardSchema).and({ type: "'base'" })).or(
      type(FTModelCardSchema).and({ type: "'fine-tuned'" }),
    ),
  ).array(),
})

export type ModelListSchema = typeof ModelListSchema.infer

export const RawAudioSchema = type({ data: 'string | string', '+': 'reject' })

export type RawAudioSchema = typeof RawAudioSchema.infer

export const SpeechAssistantTurnSchema = type({
  role: "'assistant'",
  text: type('string').describe('Text the assistant spoke on this turn.'),
  audio: RawAudioSchema.describe(
    'Audio the assistant produced for this turn, as a base64-encoded string or raw bytes.',
  ),
  '+': 'reject',
})

export type SpeechAssistantTurnSchema = typeof SpeechAssistantTurnSchema.infer

export const SpeechOutputFormatSchema = type("'pcm' | 'wav' | 'mp3' | 'flac' | 'opus'")

export type SpeechOutputFormatSchema = typeof SpeechOutputFormatSchema.infer

export const SpeechUserTurnSchema = type({
  role: "'user'",
  audio: RawAudioSchema.describe(
    'User audio for this turn, as a base64-encoded string or raw bytes.',
  ),
  '+': 'reject',
})

export type SpeechUserTurnSchema = typeof SpeechUserTurnSchema.infer

export const SpeechRequestSchema = type({
  'model?': 'string | null',
  'metadata?': type(MetadataDictSchema).or('null'),
  'stream?': 'boolean',
  'prompt_cache_key?': 'string | null',
  'voice_id?': type('string | null').describe(
    'The preset or custom voice to use for generating the speech.',
  ),
  'ref_audio?': type('string | string | null').describe(
    'The audio reference for generating the speech.',
  ),
  input: type('string').describe('Text to generate a speech from'),
  'expressiveness?': type('number >= 1 & number <= 5 | null').describe(
    'Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0.',
  ),
  'phoneme_hints?': type(type({ '[string]': type(IPAPhonemeSchema).array() }))
    .or('null')
    .describe(
      'Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones.',
    ),
  'conversation_history?': type(
    type(
      type(type(SpeechUserTurnSchema).and({ role: "'user'" })).or(
        type(SpeechAssistantTurnSchema).and({ role: "'assistant'" }),
      ),
    ).array(),
  )
    .or('null')
    .describe(
      'Prior turns, oldest first, alternating and ending on a user turn: `input` is the assistant reply to it. Conditions delivery, not speaker: set `voice_id` to choose the speaker. Requires `voice_id` to be a preset voice whose `kind` is `pvc`. Cannot be combined with `ref_audio`.',
    ),
  'response_format?': SpeechOutputFormatSchema.describe('Output audio format. Defaults to mp3.'),
  '+': 'delete',
})

export type SpeechRequestSchema = typeof SpeechRequestSchema.infer

export const ResponsesAnnotationContainerFileCitationSchema = type({
  container_id: 'string',
  end_index: 'number.integer',
  file_id: 'string',
  filename: 'string',
  start_index: 'number.integer',
  type: "'container_file_citation'",
  '+': 'delete',
})

export type ResponsesAnnotationContainerFileCitationSchema =
  typeof ResponsesAnnotationContainerFileCitationSchema.infer

export const ResponsesAnnotationFileCitationSchema = type({
  file_id: 'string',
  filename: 'string',
  index: 'number.integer',
  type: "'file_citation'",
  '+': 'delete',
})

export type ResponsesAnnotationFileCitationSchema =
  typeof ResponsesAnnotationFileCitationSchema.infer

export const ResponsesAnnotationFilePathSchema = type({
  file_id: 'string',
  index: 'number.integer',
  type: "'file_path'",
  '+': 'delete',
})

export type ResponsesAnnotationFilePathSchema = typeof ResponsesAnnotationFilePathSchema.infer

export const ResponsesAnnotationURLCitationSchema = type({
  end_index: 'number.integer',
  start_index: 'number.integer',
  title: 'string',
  type: "'url_citation'",
  url: 'string',
  '+': 'delete',
})

export type ResponsesAnnotationURLCitationSchema = typeof ResponsesAnnotationURLCitationSchema.infer

export const ResponsesCallerDirectSchema = type({ type: "'direct'", '+': 'delete' })

export type ResponsesCallerDirectSchema = typeof ResponsesCallerDirectSchema.infer

export const ResponsesCallerProgramSchema = type({
  caller_id: 'string',
  type: "'program'",
  '+': 'delete',
})

export type ResponsesCallerProgramSchema = typeof ResponsesCallerProgramSchema.infer

export const ResponsesContentSchema = type({
  text: 'string',
  type: "'reasoning_text'",
  '+': 'delete',
})

export type ResponsesContentSchema = typeof ResponsesContentSchema.infer

export const ResponsesTextSchema = type({ type: "'text'", '+': 'delete' })

export type ResponsesTextSchema = typeof ResponsesTextSchema.infer

export const ResponsesGrammarSchema = type({
  definition: 'string',
  syntax: "'lark' | 'regex'",
  type: "'grammar'",
  '+': 'delete',
})

export type ResponsesGrammarSchema = typeof ResponsesGrammarSchema.infer

export const ResponsesCustomToolSchema = type({
  name: 'string',
  type: "'custom'",
  'allowed_callers?': type(type("'direct' | 'programmatic'").array()).or('null'),
  'async?': 'boolean | null',
  'defer_loading?': 'boolean | null',
  'description?': 'string | null',
  'format?': type(type(ResponsesTextSchema).or(ResponsesGrammarSchema)).or('null'),
  '+': 'delete',
})

export type ResponsesCustomToolSchema = typeof ResponsesCustomToolSchema.infer

export const ResponsesPromptCacheBreakpointSchema = type({
  mode: "'explicit'",
  'ttl?': "'30m' | '12h' | null",
  '+': 'delete',
})

export type ResponsesPromptCacheBreakpointSchema = typeof ResponsesPromptCacheBreakpointSchema.infer

export const ResponsesInputTextSchema = type({
  text: 'string',
  type: "'input_text'",
  'prompt_cache_breakpoint?': type(ResponsesPromptCacheBreakpointSchema).or('null'),
  '+': 'delete',
})

export type ResponsesInputTextSchema = typeof ResponsesInputTextSchema.infer

export const ResponsesInputImageSchema = type({
  detail: "'low' | 'high' | 'auto' | 'original'",
  type: "'input_image'",
  'file_id?': 'string | null',
  'image_url?': 'string | null',
  'prompt_cache_breakpoint?': type(ResponsesPromptCacheBreakpointSchema).or('null'),
  '+': 'delete',
})

export type ResponsesInputImageSchema = typeof ResponsesInputImageSchema.infer

export const ResponsesInputFileSchema = type({
  type: "'input_file'",
  'detail?': "'auto' | 'low' | 'high' | null",
  'file_data?': 'string | null',
  'file_id?': 'string | null',
  'file_url?': 'string | null',
  'filename?': 'string | null',
  'prompt_cache_breakpoint?': type(ResponsesPromptCacheBreakpointSchema).or('null'),
  '+': 'delete',
})

export type ResponsesInputFileSchema = typeof ResponsesInputFileSchema.infer

export const ResponsesEasyInputMessageSchema = type({
  content: type('string').or(
    type(
      type(type(ResponsesInputTextSchema).or(ResponsesInputImageSchema)).or(
        ResponsesInputFileSchema,
      ),
    ).array(),
  ),
  role: "'user' | 'assistant' | 'system' | 'developer'",
  'phase?': "'commentary' | 'final_answer' | null",
  'type?': "'message' | null",
  '+': 'delete',
})

export type ResponsesEasyInputMessageSchema = typeof ResponsesEasyInputMessageSchema.infer

export const ResponsesFunctionCallOutputCallerDirectSchema = type({
  type: "'direct'",
  '+': 'delete',
})

export type ResponsesFunctionCallOutputCallerDirectSchema =
  typeof ResponsesFunctionCallOutputCallerDirectSchema.infer

export const ResponsesFunctionCallOutputCallerProgramSchema = type({
  caller_id: 'string',
  type: "'program'",
  '+': 'delete',
})

export type ResponsesFunctionCallOutputCallerProgramSchema =
  typeof ResponsesFunctionCallOutputCallerProgramSchema.infer

export const ResponsesFunctionToolSchema = type({
  name: 'string',
  'parameters?': 'unknown | null',
  'strict?': 'boolean | null',
  type: "'function'",
  'allowed_callers?': type(type("'direct' | 'programmatic'").array()).or('null'),
  'async?': 'boolean | null',
  'defer_loading?': 'boolean | null',
  'description?': 'string | null',
  'output_schema?': 'unknown | null',
  '+': 'delete',
})

export type ResponsesFunctionToolSchema = typeof ResponsesFunctionToolSchema.infer

export const ResponsesIncompleteDetailsSchema = type({
  'reason?': "'max_output_tokens' | 'max_messages' | 'content_filter' | 'steered' | null",
  '+': 'delete',
})

export type ResponsesIncompleteDetailsSchema = typeof ResponsesIncompleteDetailsSchema.infer

export const CountResponseInputTokensResponseSchema = type({
  input_tokens: 'number.integer',
  object: "'response.input_tokens'",
  '+': 'delete',
})

export type CountResponseInputTokensResponseSchema =
  typeof CountResponseInputTokensResponseSchema.infer

export const ResponsesInputTokensDetailsSchema = type({
  cache_write_tokens: 'number.integer',
  cached_tokens: 'number.integer',
  '+': 'delete',
})

export type ResponsesInputTokensDetailsSchema = typeof ResponsesInputTokensDetailsSchema.infer

export const ResponsesMessageSchema = type({
  content: type(
    type(type(ResponsesInputTextSchema).or(ResponsesInputImageSchema)).or(ResponsesInputFileSchema),
  ).array(),
  role: "'user' | 'system' | 'developer'",
  'status?': "'in_progress' | 'completed' | 'incomplete' | null",
  'type?': "'message' | null",
  '+': 'delete',
})

export type ResponsesMessageSchema = typeof ResponsesMessageSchema.infer

export const ResponsesMisalignmentSteerSchema = type({ message: 'string', '+': 'delete' })

export type ResponsesMisalignmentSteerSchema = typeof ResponsesMisalignmentSteerSchema.infer

export const ResponsesMisalignmentSchema = type({
  'detailed_explanation?': 'string | null',
  'error_type?': 'string | null',
  'review_target?': 'string | null',
  'steer?': type(ResponsesMisalignmentSteerSchema).or('null'),
  '+': 'delete',
})

export type ResponsesMisalignmentSchema = typeof ResponsesMisalignmentSchema.infer

export const ResponsesErrorSchema = type({
  code: type.enumerated(
    'server_error',
    'rate_limit_exceeded',
    'invalid_prompt',
    'data_residency_mismatch',
    'bio_policy',
    'misalignment_policy_violation',
    'vector_store_timeout',
    'invalid_image',
    'invalid_image_format',
    'invalid_base64_image',
    'invalid_image_url',
    'image_too_large',
    'image_too_small',
    'image_parse_error',
    'image_content_policy_violation',
    'invalid_image_mode',
    'image_file_too_large',
    'unsupported_image_media_type',
    'empty_image_file',
    'failed_to_download_image',
    'image_file_not_found',
  ),
  message: 'string',
  'misalignment?': type(ResponsesMisalignmentSchema).or('null'),
  'param?': 'string | null',
  'type?': 'string | null',
  reason: "'invalid_output_format' | 'generation_failed' | 'missing_finish_reason'",
  '+': 'delete',
})

export type ResponsesErrorSchema = typeof ResponsesErrorSchema.infer

export const ResponsesOutputTextLogprobTopLogprobSchema = type({
  token: 'string',
  bytes: 'number.integer[]',
  logprob: 'number',
  '+': 'delete',
})

export type ResponsesOutputTextLogprobTopLogprobSchema =
  typeof ResponsesOutputTextLogprobTopLogprobSchema.infer

export const ResponsesOutputTextLogprobSchema = type({
  token: 'string',
  bytes: 'number.integer[]',
  logprob: 'number',
  top_logprobs: type(ResponsesOutputTextLogprobTopLogprobSchema).array(),
  '+': 'delete',
})

export type ResponsesOutputTextLogprobSchema = typeof ResponsesOutputTextLogprobSchema.infer

export const ResponsesOutputTextSchema = type({
  annotations: type(
    type(
      type(type(ResponsesAnnotationFileCitationSchema).or(ResponsesAnnotationURLCitationSchema)).or(
        ResponsesAnnotationContainerFileCitationSchema,
      ),
    ).or(ResponsesAnnotationFilePathSchema),
  ).array(),
  text: 'string',
  type: "'output_text'",
  'logprobs?': type(type(ResponsesOutputTextLogprobSchema).array()).or('null'),
  '+': 'delete',
})

export type ResponsesOutputTextSchema = typeof ResponsesOutputTextSchema.infer

export const ResponsesOutputRefusalSchema = type({
  refusal: 'string',
  type: "'refusal'",
  '+': 'delete',
})

export type ResponsesOutputRefusalSchema = typeof ResponsesOutputRefusalSchema.infer

export const ResponsesOutputMessageSchema = type({
  id: 'string',
  content: type(type(ResponsesOutputTextSchema).or(ResponsesOutputRefusalSchema)).array(),
  role: "'assistant'",
  status: "'in_progress' | 'completed' | 'incomplete'",
  type: "'message'",
  'phase?': "'commentary' | 'final_answer' | null",
  '+': 'delete',
})

export type ResponsesOutputMessageSchema = typeof ResponsesOutputMessageSchema.infer

export const ResponsesFunctionToolCallSchema = type({
  arguments: 'string',
  call_id: 'string',
  name: 'string',
  type: "'function_call'",
  'id?': 'string | null',
  'async?': 'boolean | null',
  'caller?': type(type(ResponsesCallerDirectSchema).or(ResponsesCallerProgramSchema)).or('null'),
  'namespace?': 'string | null',
  'status?': "'in_progress' | 'completed' | 'incomplete' | null",
  '+': 'delete',
})

export type ResponsesFunctionToolCallSchema = typeof ResponsesFunctionToolCallSchema.infer

export const ResponsesSummarySchema = type({
  text: 'string',
  type: "'summary_text'",
  '+': 'delete',
})

export type ResponsesSummarySchema = typeof ResponsesSummarySchema.infer

export const ResponsesReasoningItemSchema = type({
  id: 'string',
  summary: type(ResponsesSummarySchema).array(),
  type: "'reasoning'",
  'content?': type(type(ResponsesContentSchema).array()).or('null'),
  'encrypted_content?': 'string | null',
  'status?': "'in_progress' | 'completed' | 'incomplete' | null",
  '+': 'delete',
})

export type ResponsesReasoningItemSchema = typeof ResponsesReasoningItemSchema.infer

export const ResponsesToolChoiceFunctionSchema = type({
  name: 'string',
  type: "'function'",
  '+': 'delete',
})

export type ResponsesToolChoiceFunctionSchema = typeof ResponsesToolChoiceFunctionSchema.infer

export const ResponsesToolFunctionSchema = type({
  name: 'string',
  type: "'function'",
  'allowed_callers?': type(type("'direct' | 'programmatic'").array()).or('null'),
  'async?': 'boolean | null',
  'defer_loading?': 'boolean | null',
  'description?': 'string | null',
  'output_schema?': 'unknown | null',
  'parameters?': 'unknown | null',
  'strict?': 'boolean | null',
  '+': 'delete',
})

export type ResponsesToolFunctionSchema = typeof ResponsesToolFunctionSchema.infer

export const ResponsesNamespaceToolSchema = type({
  description: 'string',
  name: 'string',
  tools: type(type(ResponsesToolFunctionSchema).or(ResponsesCustomToolSchema)).array(),
  type: "'namespace'",
  '+': 'delete',
})

export type ResponsesNamespaceToolSchema = typeof ResponsesNamespaceToolSchema.infer

export const ResponsesSupportedReasoningSchema = type({
  'effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null",
})

export type ResponsesSupportedReasoningSchema = typeof ResponsesSupportedReasoningSchema.infer

export const ResponsesFormatTextSchema = type({ type: "'text'", '+': 'delete' })

export type ResponsesFormatTextSchema = typeof ResponsesFormatTextSchema.infer

export const ResponsesFormatTextJSONSchemaConfigSchema = type({
  name: 'string',
  schema: 'unknown',
  type: "'json_schema'",
  'description?': 'string | null',
  'strict?': 'boolean | null',
  '+': 'delete',
})

export type ResponsesFormatTextJSONSchemaConfigSchema =
  typeof ResponsesFormatTextJSONSchemaConfigSchema.infer

export const ResponsesFormatJSONObjectSchema = type({ type: "'json_object'", '+': 'delete' })

export type ResponsesFormatJSONObjectSchema = typeof ResponsesFormatJSONObjectSchema.infer

export const ResponsesTextConfigSchema = type({
  'format?': type(
    type(type(ResponsesFormatTextSchema).or(ResponsesFormatTextJSONSchemaConfigSchema)).or(
      ResponsesFormatJSONObjectSchema,
    ),
  ).or('null'),
  'verbosity?': "'low' | 'medium' | 'high' | null",
  '+': 'delete',
})

export type ResponsesTextConfigSchema = typeof ResponsesTextConfigSchema.infer

export const ResponsesOutputTokensDetailsSchema = type({
  reasoning_tokens: 'number.integer',
  '+': 'delete',
})

export type ResponsesOutputTokensDetailsSchema = typeof ResponsesOutputTokensDetailsSchema.infer

export const ResponsesUsageSchema = type({
  input_tokens: 'number.integer',
  input_tokens_details: ResponsesInputTokensDetailsSchema,
  output_tokens: 'number.integer',
  output_tokens_details: ResponsesOutputTokensDetailsSchema,
  total_tokens: 'number.integer',
  '+': 'delete',
})

export type ResponsesUsageSchema = typeof ResponsesUsageSchema.infer

export const CreateResponseResponseSchema = type({
  id: 'string',
  created_at: 'number',
  'error?': type(ResponsesErrorSchema).or('null'),
  'incomplete_details?': type(ResponsesIncompleteDetailsSchema).or('null'),
  'instructions?': 'string | null',
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  model: 'string',
  object: "'response'",
  output: type(
    type(type(ResponsesOutputMessageSchema).or(ResponsesFunctionToolCallSchema)).or(
      ResponsesReasoningItemSchema,
    ),
  ).array(),
  parallel_tool_calls: 'boolean',
  'temperature?': 'number | null',
  tool_choice: type("'none' | 'auto' | 'required'").or(ResponsesToolChoiceFunctionSchema),
  tools: type(type(ResponsesFunctionToolSchema).or(ResponsesNamespaceToolSchema)).array(),
  'top_p?': 'number | null',
  'background?': 'boolean | null',
  'completed_at?': 'number | null',
  'max_output_tokens?': 'number.integer | null',
  'max_tool_calls?': 'number.integer | null',
  'previous_response_id?': 'string | null',
  'prompt_cache_key?': 'string | null',
  'prompt_cache_retention?': "'in_memory' | '24h' | null",
  'reasoning?': type(ResponsesSupportedReasoningSchema).or('null'),
  'safety_identifier?': 'string | null',
  'service_tier?':
    "'auto' | 'default' | 'flex' | 'scale' | 'priority' | 'fast' | 'ultrafast' | null",
  'status?':
    "'completed' | 'failed' | 'in_progress' | 'cancelled' | 'queued' | 'incomplete' | null",
  'text?': type(ResponsesTextConfigSchema).or('null'),
  'top_logprobs?': 'number.integer | null',
  'truncation?': "'auto' | 'disabled' | null",
  'usage?': type(ResponsesUsageSchema).or('null'),
  'user?': 'string | null',
  '+': 'delete',
})

export type CreateResponseResponseSchema = typeof CreateResponseResponseSchema.infer

export const ResponsesPartReasoningTextSchema = type({
  text: 'string',
  type: "'reasoning_text'",
  '+': 'delete',
})

export type ResponsesPartReasoningTextSchema = typeof ResponsesPartReasoningTextSchema.infer

export const ResponsesContentPartAddedEventSchema = type({
  content_index: 'number.integer',
  item_id: 'string',
  output_index: 'number.integer',
  part: type(type(ResponsesOutputTextSchema).or(ResponsesOutputRefusalSchema)).or(
    ResponsesPartReasoningTextSchema,
  ),
  sequence_number: 'number.integer',
  type: "'response.content_part.added'",
  '+': 'delete',
})

export type ResponsesContentPartAddedEventSchema = typeof ResponsesContentPartAddedEventSchema.infer

export const ResponsesContentPartDoneEventSchema = type({
  content_index: 'number.integer',
  item_id: 'string',
  output_index: 'number.integer',
  part: type(type(ResponsesOutputTextSchema).or(ResponsesOutputRefusalSchema)).or(
    ResponsesPartReasoningTextSchema,
  ),
  sequence_number: 'number.integer',
  type: "'response.content_part.done'",
  '+': 'delete',
})

export type ResponsesContentPartDoneEventSchema = typeof ResponsesContentPartDoneEventSchema.infer

export const ResponsesErrorEventSchema = type({
  'code?': 'string | null',
  message: 'string',
  'param?': 'string | null',
  sequence_number: 'number.integer',
  type: "'error'",
  '+': 'delete',
})

export type ResponsesErrorEventSchema = typeof ResponsesErrorEventSchema.infer

export const ResponsesFunctionCallArgumentsDeltaEventSchema = type({
  delta: 'string',
  item_id: 'string',
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  type: "'response.function_call_arguments.delta'",
  '+': 'delete',
})

export type ResponsesFunctionCallArgumentsDeltaEventSchema =
  typeof ResponsesFunctionCallArgumentsDeltaEventSchema.infer

export const ResponsesFunctionCallArgumentsDoneEventSchema = type({
  arguments: 'string',
  item_id: 'string',
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  type: "'response.function_call_arguments.done'",
  '+': 'delete',
})

export type ResponsesFunctionCallArgumentsDoneEventSchema =
  typeof ResponsesFunctionCallArgumentsDoneEventSchema.infer

export const ResponsesInputFileContentSchema = type({
  type: "'input_file'",
  'detail?': "'auto' | 'low' | 'high' | null",
  'file_data?': 'string | null',
  'file_id?': 'string | null',
  'file_url?': 'string | null',
  'filename?': 'string | null',
  'prompt_cache_breakpoint?': type(ResponsesPromptCacheBreakpointSchema).or('null'),
  '+': 'delete',
})

export type ResponsesInputFileContentSchema = typeof ResponsesInputFileContentSchema.infer

export const ResponsesInputImageContentSchema = type({
  type: "'input_image'",
  'detail?': "'low' | 'high' | 'auto' | 'original' | null",
  'file_id?': 'string | null',
  'image_url?': 'string | null',
  'prompt_cache_breakpoint?': type(ResponsesPromptCacheBreakpointSchema).or('null'),
  '+': 'delete',
})

export type ResponsesInputImageContentSchema = typeof ResponsesInputImageContentSchema.infer

export const ResponsesInputTextContentSchema = type({
  text: 'string',
  type: "'input_text'",
  'prompt_cache_breakpoint?': type(ResponsesPromptCacheBreakpointSchema).or('null'),
  '+': 'delete',
})

export type ResponsesInputTextContentSchema = typeof ResponsesInputTextContentSchema.infer

export const ResponsesReasoningTextDeltaEventSchema = type({
  content_index: 'number.integer',
  delta: 'string',
  item_id: 'string',
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  type: "'response.reasoning_text.delta'",
  '+': 'delete',
})

export type ResponsesReasoningTextDeltaEventSchema =
  typeof ResponsesReasoningTextDeltaEventSchema.infer

export const ResponsesReasoningTextDoneEventSchema = type({
  content_index: 'number.integer',
  item_id: 'string',
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  text: 'string',
  type: "'response.reasoning_text.done'",
  '+': 'delete',
})

export type ResponsesReasoningTextDoneEventSchema =
  typeof ResponsesReasoningTextDoneEventSchema.infer

export const ResponsesTextDeltaEventLogprobTopLogprobSchema = type({
  'token?': 'string | null',
  'logprob?': 'number | null',
  '+': 'delete',
})

export type ResponsesTextDeltaEventLogprobTopLogprobSchema =
  typeof ResponsesTextDeltaEventLogprobTopLogprobSchema.infer

export const ResponsesTextDeltaEventLogprobSchema = type({
  token: 'string',
  logprob: 'number',
  'top_logprobs?': type(type(ResponsesTextDeltaEventLogprobTopLogprobSchema).array()).or('null'),
  '+': 'delete',
})

export type ResponsesTextDeltaEventLogprobSchema = typeof ResponsesTextDeltaEventLogprobSchema.infer

export const ResponsesTextDeltaEventSchema = type({
  content_index: 'number.integer',
  delta: 'string',
  item_id: 'string',
  logprobs: type(ResponsesTextDeltaEventLogprobSchema).array(),
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  type: "'response.output_text.delta'",
  '+': 'delete',
})

export type ResponsesTextDeltaEventSchema = typeof ResponsesTextDeltaEventSchema.infer

export const ResponsesTextDoneEventLogprobTopLogprobSchema = type({
  'token?': 'string | null',
  'logprob?': 'number | null',
  '+': 'delete',
})

export type ResponsesTextDoneEventLogprobTopLogprobSchema =
  typeof ResponsesTextDoneEventLogprobTopLogprobSchema.infer

export const ResponsesTextDoneEventLogprobSchema = type({
  token: 'string',
  logprob: 'number',
  'top_logprobs?': type(type(ResponsesTextDoneEventLogprobTopLogprobSchema).array()).or('null'),
  '+': 'delete',
})

export type ResponsesTextDoneEventLogprobSchema = typeof ResponsesTextDoneEventLogprobSchema.infer

export const ResponsesTextDoneEventSchema = type({
  content_index: 'number.integer',
  item_id: 'string',
  logprobs: type(ResponsesTextDoneEventLogprobSchema).array(),
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  text: 'string',
  type: "'response.output_text.done'",
  '+': 'delete',
})

export type ResponsesTextDoneEventSchema = typeof ResponsesTextDoneEventSchema.infer

export const ResponsesCompletedEventSchema = type({
  response: CreateResponseResponseSchema,
  sequence_number: 'number.integer',
  type: "'response.completed'",
  '+': 'delete',
})

export type ResponsesCompletedEventSchema = typeof ResponsesCompletedEventSchema.infer

export const ResponsesCreatedEventSchema = type({
  response: CreateResponseResponseSchema,
  sequence_number: 'number.integer',
  type: "'response.created'",
  '+': 'delete',
})

export type ResponsesCreatedEventSchema = typeof ResponsesCreatedEventSchema.infer

export const ResponsesFailedEventSchema = type({
  response: CreateResponseResponseSchema,
  sequence_number: 'number.integer',
  type: "'response.failed'",
  '+': 'delete',
})

export type ResponsesFailedEventSchema = typeof ResponsesFailedEventSchema.infer

export const ResponsesInProgressEventSchema = type({
  response: CreateResponseResponseSchema,
  sequence_number: 'number.integer',
  type: "'response.in_progress'",
  '+': 'delete',
})

export type ResponsesInProgressEventSchema = typeof ResponsesInProgressEventSchema.infer

export const ResponsesIncompleteEventSchema = type({
  response: CreateResponseResponseSchema,
  sequence_number: 'number.integer',
  type: "'response.incomplete'",
  '+': 'delete',
})

export type ResponsesIncompleteEventSchema = typeof ResponsesIncompleteEventSchema.infer

export const ResponsesFunctionCallOutputSchema = type({
  output: type('string').or(
    type(
      type(type(ResponsesInputTextContentSchema).or(ResponsesInputImageContentSchema)).or(
        ResponsesInputFileContentSchema,
      ),
    ).array(),
  ),
  type: "'function_call_output'",
  'id?': 'string | null',
  call_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'caller?': type(
    type(ResponsesFunctionCallOutputCallerDirectSchema).or(
      ResponsesFunctionCallOutputCallerProgramSchema,
    ),
  ).or('null'),
  'name?': 'string | null',
  'namespace?': 'string | null',
  'status?': "'in_progress' | 'completed' | 'incomplete' | null",
  '+': 'delete',
})

export type ResponsesFunctionCallOutputSchema = typeof ResponsesFunctionCallOutputSchema.infer

export const CountResponseInputTokensRequestSchema = type({
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  input: type('string').or(
    type(
      type(
        type(
          type(
            type(type(ResponsesEasyInputMessageSchema).or(ResponsesMessageSchema)).or(
              ResponsesOutputMessageSchema,
            ),
          ).or(ResponsesFunctionToolCallSchema),
        ).or(ResponsesFunctionCallOutputSchema),
      ).or(ResponsesReasoningItemSchema),
    ).array(),
  ),
  'instructions?': 'string | null',
  'parallel_tool_calls?': 'boolean',
  'previous_response_id?': 'null',
  'truncation?': "'disabled'",
  'tools?': type(type(ResponsesFunctionToolSchema).or(ResponsesNamespaceToolSchema)).array(),
  'tool_choice?': type("'none' | 'auto' | 'required'").or(ResponsesToolChoiceFunctionSchema),
  'reasoning?': type(ResponsesSupportedReasoningSchema).or('null'),
  'conversation?': 'null',
  'prompt?': 'null',
  'text?': type(ResponsesTextConfigSchema).or('null'),
  '+': 'delete',
})

export type CountResponseInputTokensRequestSchema =
  typeof CountResponseInputTokensRequestSchema.infer

export const ResponsesOutputItemAddedEventSchema = type({
  item: type(type(ResponsesOutputMessageSchema).or(ResponsesFunctionToolCallSchema)).or(
    ResponsesReasoningItemSchema,
  ),
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  type: "'response.output_item.added'",
  '+': 'delete',
})

export type ResponsesOutputItemAddedEventSchema = typeof ResponsesOutputItemAddedEventSchema.infer

export const ResponsesOutputItemDoneEventSchema = type({
  item: type(type(ResponsesOutputMessageSchema).or(ResponsesFunctionToolCallSchema)).or(
    ResponsesReasoningItemSchema,
  ),
  output_index: 'number.integer',
  sequence_number: 'number.integer',
  type: "'response.output_item.done'",
  '+': 'delete',
})

export type ResponsesOutputItemDoneEventSchema = typeof ResponsesOutputItemDoneEventSchema.infer

export const CreateResponseRequestSchema = type({
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  input: type('string').or(
    type(
      type(
        type(
          type(
            type(type(ResponsesEasyInputMessageSchema).or(ResponsesMessageSchema)).or(
              ResponsesOutputMessageSchema,
            ),
          ).or(ResponsesFunctionToolCallSchema),
        ).or(ResponsesFunctionCallOutputSchema),
      ).or(ResponsesReasoningItemSchema),
    ).array(),
  ),
  'instructions?': 'string | null',
  'parallel_tool_calls?': 'boolean',
  'previous_response_id?': 'null',
  'truncation?': "'disabled'",
  'tools?': type(type(ResponsesFunctionToolSchema).or(ResponsesNamespaceToolSchema)).array(),
  'tool_choice?': type("'none' | 'auto' | 'required'").or(ResponsesToolChoiceFunctionSchema),
  'reasoning?': type(ResponsesSupportedReasoningSchema).or('null'),
  'conversation?': 'null',
  'prompt?': 'null',
  'text?': type(ResponsesTextConfigSchema).or('null'),
  'background?': 'false',
  'stream?': 'boolean',
  'store?': 'false | null',
  'max_output_tokens?': 'number.integer > 0 | null',
  'temperature?': 'number >= 0 & number <= 1.5 | null',
  'top_p?': 'number > 0 & number <= 1 | null',
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  'prompt_cache_key?': 'string | null',
  'max_tool_calls?': 'number.integer | null',
  'moderation?': 'null',
  'top_logprobs?': '0 | null',
  '+': 'delete',
})

export type CreateResponseRequestSchema = typeof CreateResponseRequestSchema.infer

export const ResponsesStreamFrameSchema = type({
  event: 'string',
  data: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(ResponsesCreatedEventSchema).and({
                                  type: "'response.created'",
                                }),
                              ).or(
                                type(ResponsesInProgressEventSchema).and({
                                  type: "'response.in_progress'",
                                }),
                              ),
                            ).or(
                              type(ResponsesCompletedEventSchema).and({
                                type: "'response.completed'",
                              }),
                            ),
                          ).or(
                            type(ResponsesIncompleteEventSchema).and({
                              type: "'response.incomplete'",
                            }),
                          ),
                        ).or(type(ResponsesFailedEventSchema).and({ type: "'response.failed'" })),
                      ).or(type(ResponsesErrorEventSchema).and({ type: "'error'" })),
                    ).or(
                      type(ResponsesOutputItemAddedEventSchema).and({
                        type: "'response.output_item.added'",
                      }),
                    ),
                  ).or(
                    type(ResponsesOutputItemDoneEventSchema).and({
                      type: "'response.output_item.done'",
                    }),
                  ),
                ).or(
                  type(ResponsesContentPartAddedEventSchema).and({
                    type: "'response.content_part.added'",
                  }),
                ),
              ).or(
                type(ResponsesContentPartDoneEventSchema).and({
                  type: "'response.content_part.done'",
                }),
              ),
            ).or(type(ResponsesTextDeltaEventSchema).and({ type: "'response.output_text.delta'" })),
          ).or(type(ResponsesTextDoneEventSchema).and({ type: "'response.output_text.done'" })),
        ).or(
          type(ResponsesReasoningTextDeltaEventSchema).and({
            type: "'response.reasoning_text.delta'",
          }),
        ),
      ).or(
        type(ResponsesReasoningTextDoneEventSchema).and({ type: "'response.reasoning_text.done'" }),
      ),
    ).or(
      type(ResponsesFunctionCallArgumentsDeltaEventSchema).and({
        type: "'response.function_call_arguments.delta'",
      }),
    ),
  ).or(
    type(ResponsesFunctionCallArgumentsDoneEventSchema).and({
      type: "'response.function_call_arguments.done'",
    }),
  ),
})

export type ResponsesStreamFrameSchema = typeof ResponsesStreamFrameSchema.infer

export const ClientSecretSchema = type({
  value: 'string',
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ClientSecretSchema = typeof ClientSecretSchema.infer

export const ClientSessionPurposeSchema = type("'realtime'").describe(
  'Supported purposes for client sessions.',
)

export type ClientSessionPurposeSchema = typeof ClientSessionPurposeSchema.infer

export const SortOrderSchema = type("'asc' | 'desc'").describe(
  'Direction to sort a service-account listing by creation time.',
)

export type SortOrderSchema = typeof SortOrderSchema.infer

export const APIKeyAuthSchema = type({ 'type?': "'api-key'", value: 'string', '+': 'reject' })

export type APIKeyAuthSchema = typeof APIKeyAuthSchema.infer

export const FunctionSchema = type({
  name: 'string',
  'description?': 'string',
  'strict?': 'boolean',
  parameters: 'unknown',
  '+': 'reject',
})

export type FunctionSchema = typeof FunctionSchema.infer

export const FunctionToolSchema = type({
  'type?': "'function'",
  function: FunctionSchema,
  '+': 'reject',
})

export type FunctionToolSchema = typeof FunctionToolSchema.infer

export const ToolConfigurationSchema = type({
  'exclude?': 'string[] | null',
  'include?': 'string[] | null',
  'requires_confirmation?': 'string[] | null',
  '+': 'reject',
})

export type ToolConfigurationSchema = typeof ToolConfigurationSchema.infer

export const WebSearchToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'web_search'",
  '+': 'reject',
})

export type WebSearchToolSchema = typeof WebSearchToolSchema.infer

export const WebSearchPremiumToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'web_search_premium'",
  '+': 'reject',
})

export type WebSearchPremiumToolSchema = typeof WebSearchPremiumToolSchema.infer

export const CodeInterpreterToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'code_interpreter'",
  '+': 'reject',
})

export type CodeInterpreterToolSchema = typeof CodeInterpreterToolSchema.infer

export const ImageGenerationToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'image_generation'",
  '+': 'reject',
})

export type ImageGenerationToolSchema = typeof ImageGenerationToolSchema.infer

export const DocumentLibraryToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'document_library'",
  library_ids: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Ids of the library in which to search.'),
  '+': 'reject',
})

export type DocumentLibraryToolSchema = typeof DocumentLibraryToolSchema.infer

export const OAuth2TokenAuthSchema = type({
  'type?': "'oauth2-token'",
  value: 'string',
  '+': 'reject',
})

export type OAuth2TokenAuthSchema = typeof OAuth2TokenAuthSchema.infer

export const CustomConnectorSchema = type({
  'type?': "'connector'",
  connector_id: 'string',
  'authorization?': type(
    type(type(OAuth2TokenAuthSchema).and({ type: "'oauth2-token'" })).or(
      type(APIKeyAuthSchema).and({ type: "'api-key'" }),
    ),
  )
    .or('null')
    .describe(
      'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
    ),
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  '+': 'reject',
})

export type CustomConnectorSchema = typeof CustomConnectorSchema.infer

export const CompletionArgsStopSchema = type('string | string[] | null')

export type CompletionArgsStopSchema = typeof CompletionArgsStopSchema.infer

export const PredictionSchema = type({
  'type?': "'content'",
  'content?': 'string',
  '+': 'reject',
}).describe(
  'Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content.',
)

export type PredictionSchema = typeof PredictionSchema.infer

export const ResponseFormatsSchema = type("'text' | 'json_object' | 'json_schema'")

export type ResponseFormatsSchema = typeof ResponseFormatsSchema.infer

export const JsonSchemaSchema = type({
  name: 'string',
  'description?': 'string | null',
  schema: 'unknown',
  'strict?': 'boolean',
  '+': 'reject',
})

export type JsonSchemaSchema = typeof JsonSchemaSchema.infer

export const ResponseFormatSchema = type({
  'type?': ResponseFormatsSchema,
  'json_schema?': type(JsonSchemaSchema).or('null'),
  '+': 'reject',
}).describe(
  'Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt.',
)

export type ResponseFormatSchema = typeof ResponseFormatSchema.infer

export const ToolChoiceEnumSchema = type("'auto' | 'none' | 'any' | 'required'")

export type ToolChoiceEnumSchema = typeof ToolChoiceEnumSchema.infer

export const ReasoningEffortSchema = type(
  "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'",
)

export type ReasoningEffortSchema = typeof ReasoningEffortSchema.infer

export const CompletionArgsSchema = type({
  'stop?': CompletionArgsStopSchema,
  'presence_penalty?': 'number >= -2 & number <= 2 | null',
  'frequency_penalty?': 'number >= -2 & number <= 2 | null',
  'temperature?': 'number >= 0 & number <= 1 | null',
  'top_p?': 'number >= 0 & number <= 1 | null',
  'max_tokens?': 'number.integer >= 0 | null',
  'random_seed?': 'number.integer >= 0 | null',
  'prediction?': type(PredictionSchema).or('null'),
  'response_format?': type(ResponseFormatSchema).or('null'),
  'tool_choice?': ToolChoiceEnumSchema,
  'reasoning_effort?': type(ReasoningEffortSchema).or('null'),
  '+': 'reject',
}).describe('White-listed arguments from the completion API')

export type CompletionArgsSchema = typeof CompletionArgsSchema.infer

export const ModerationLLMV1CategoryThresholdsSchema = type({
  'sexual?': 'number | null',
  'hate_and_discrimination?': 'number | null',
  'violence_and_threats?': 'number | null',
  'dangerous_and_criminal_content?': 'number | null',
  'selfharm?': 'number | null',
  'health?': 'number | null',
  'financial?': 'number | null',
  'law?': 'number | null',
  'pii?': 'number | null',
})

export type ModerationLLMV1CategoryThresholdsSchema =
  typeof ModerationLLMV1CategoryThresholdsSchema.infer

export const ModerationLLMActionSchema = type("'none' | 'block'")

export type ModerationLLMActionSchema = typeof ModerationLLMActionSchema.infer

export const ModerationLLMV1ConfigSchema = type({
  'model_name?': type('string').describe('Override model name. Should be omitted in general.'),
  'custom_category_thresholds?': type(ModerationLLMV1CategoryThresholdsSchema).or('null'),
  'ignore_other_categories?': type('boolean').describe(
    'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
  ),
  'action?': ModerationLLMActionSchema.describe(
    'Action to take if any score is above the threshold for any category.',
  ),
})

export type ModerationLLMV1ConfigSchema = typeof ModerationLLMV1ConfigSchema.infer

export const ModerationLLMV2CategoryThresholdsSchema = type({
  'sexual?': 'number | null',
  'hate_and_discrimination?': 'number | null',
  'violence_and_threats?': 'number | null',
  'dangerous?': 'number | null',
  'criminal?': 'number | null',
  'selfharm?': 'number | null',
  'health?': 'number | null',
  'financial?': 'number | null',
  'law?': 'number | null',
  'pii?': 'number | null',
  'jailbreaking?': 'number | null',
})

export type ModerationLLMV2CategoryThresholdsSchema =
  typeof ModerationLLMV2CategoryThresholdsSchema.infer

export const ModerationLLMV2ConfigSchema = type({
  'model_name?': type('string').describe('Override model name. Should be omitted in general.'),
  'custom_category_thresholds?': type(ModerationLLMV2CategoryThresholdsSchema).or('null'),
  'ignore_other_categories?': type('boolean').describe(
    'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
  ),
  'action?': ModerationLLMActionSchema.describe(
    'Action to take if any score is above the threshold for any category.',
  ),
})

export type ModerationLLMV2ConfigSchema = typeof ModerationLLMV2ConfigSchema.infer

export const GuardrailConfigSchema = type({
  'block_on_error?': type('boolean').describe(
    'If true, return HTTP 403 and block request in the event of a server-side error',
  ),
  'moderation_llm_v1?': type(ModerationLLMV1ConfigSchema).or('null'),
  'moderation_llm_v2?': type(ModerationLLMV2ConfigSchema).or('null'),
})

export type GuardrailConfigSchema = typeof GuardrailConfigSchema.infer

export const AgentSchema = type({
  'instructions?': type('string | null').describe(
    'Instruction prompt the model will follow during the conversation.',
  ),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                type(WebSearchToolSchema).and({ type: "'web_search'" }),
              ),
            ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
          ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
        ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
      ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
    ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
  )
    .array()
    .describe('List of tools which are available to the model during the conversation.'),
  'completion_args?': CompletionArgsSchema.describe(
    'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  model: 'string',
  name: 'string',
  'description?': 'string | null',
  'handoffs?': type(type('string[]').and(type('unknown[] >= 1'))).or('null'),
  'metadata?': type(MetadataDictSchema).or('null'),
  'object?': "'agent'",
  id: 'string',
  version: 'number.integer',
  versions: 'number.integer[]',
  'owner_id?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deployment_chat: 'boolean',
  source: 'string',
  'version_message?': 'string | null',
  '+': 'reject',
})

export type AgentSchema = typeof AgentSchema.infer

export const AgentAliasResponseSchema = type({
  alias: 'string',
  version: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type AgentAliasResponseSchema = typeof AgentAliasResponseSchema.infer

export const AgentConversationSchema = type({
  'name?': type('string | null').describe('Name given to the conversation.'),
  'description?': type('string | null').describe(
    'Description of the what the conversation is about.',
  ),
  'metadata?': type(MetadataDictSchema)
    .or('null')
    .describe('Custom metadata for the conversation.'),
  'object?': "'conversation'",
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  agent_id: 'string',
  'agent_version?': 'string | number.integer | null',
  '+': 'reject',
})

export type AgentConversationSchema = typeof AgentConversationSchema.infer

export const AgentHandoffEntrySchema = type({
  'object?': "'entry'",
  'type?': "'agent.handoff'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'string',
  previous_agent_id: 'string',
  previous_agent_name: 'string',
  next_agent_id: 'string',
  next_agent_name: 'string',
  '+': 'reject',
})

export type AgentHandoffEntrySchema = typeof AgentHandoffEntrySchema.infer

export const AgentListPageSchema = type({
  'object?': "'list'",
  data: type(AgentSchema).array(),
  'next_page_token?': 'string | null',
  '+': 'reject',
})

export type AgentListPageSchema = typeof AgentListPageSchema.infer

export const BuiltInConnectorsSchema = type(
  "'web_search' | 'web_search_premium' | 'code_interpreter' | 'image_generation' | 'document_library' | 'mistral_mcp'",
)

export type BuiltInConnectorsSchema = typeof BuiltInConnectorsSchema.infer

export const TextChunkSchema = type({ 'type?': "'text'", text: 'string', '+': 'reject' })

export type TextChunkSchema = typeof TextChunkSchema.infer

export const ImageDetailSchema = type("'low' | 'auto' | 'high'")

export type ImageDetailSchema = typeof ImageDetailSchema.infer

export const ImageURLSchema = type({
  url: 'string',
  'detail?': type(ImageDetailSchema).or('null'),
  '+': 'reject',
})

export type ImageURLSchema = typeof ImageURLSchema.infer

export const ImageURLChunkSchema = type({
  'type?': "'image_url'",
  image_url: type(ImageURLSchema).or('string'),
  '+': 'reject',
}).describe('{"type":"image_url","image_url":"data:image/png;base64,iVBORw0"}')

export type ImageURLChunkSchema = typeof ImageURLChunkSchema.infer

export const ToolFileChunkSchema = type({
  'type?': "'tool_file'",
  tool: type(BuiltInConnectorsSchema).or('string'),
  file_id: 'string',
  'file_name?': 'string | null',
  'file_type?': 'string | null',
  '+': 'reject',
})

export type ToolFileChunkSchema = typeof ToolFileChunkSchema.infer

export const DocumentURLChunkSchema = type({
  'type?': "'document_url'",
  document_url: 'string',
  'document_name?': type('string | null').describe('The filename of the document'),
  '+': 'reject',
})

export type DocumentURLChunkSchema = typeof DocumentURLChunkSchema.infer

export const ToolReferenceChunkSchema = type({
  'type?': "'tool_reference'",
  tool: type(BuiltInConnectorsSchema).or('string'),
  title: 'string',
  'url?': 'string | null',
  'favicon?': 'string | null',
  'description?': 'string | null',
  '+': 'reject',
})

export type ToolReferenceChunkSchema = typeof ToolReferenceChunkSchema.infer

export const ReferenceChunkSchema = type({
  'type?': "'reference'",
  reference_ids: type('number.integer | string').array(),
  '+': 'reject',
})

export type ReferenceChunkSchema = typeof ReferenceChunkSchema.infer

export const ThinkChunkSchema = type({
  'type?': "'thinking'",
  thinking: type(
    type(type(TextChunkSchema).or(ToolReferenceChunkSchema)).or(ReferenceChunkSchema),
  ).array(),
  'signature?': type('string | null').describe(
    'Signature to replay some reasoning blocks across turns.',
  ),
  'closed?': type('boolean').describe(
    'Whether the thinking chunk is closed or not. Currently only used for prefixing.',
  ),
  '+': 'reject',
})

export type ThinkChunkSchema = typeof ThinkChunkSchema.infer

export const MessageInputContentChunksSchema = type(
  type(
    type(type(type(TextChunkSchema).or(ImageURLChunkSchema)).or(ToolFileChunkSchema)).or(
      DocumentURLChunkSchema,
    ),
  ).or(ThinkChunkSchema),
).array()

export type MessageInputContentChunksSchema = typeof MessageInputContentChunksSchema.infer

export const MessageInputEntrySchema = type({
  'object?': "'entry'",
  'type?': "'message.input'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'string',
  role: "'assistant' | 'user'",
  content: type('string').or(MessageInputContentChunksSchema),
  'prefix?': 'boolean',
  '+': 'reject',
}).describe('Representation of an input message inside the conversation.')

export type MessageInputEntrySchema = typeof MessageInputEntrySchema.infer

export const MessageOutputContentChunksSchema = type(
  type(
    type(
      type(type(type(TextChunkSchema).or(ImageURLChunkSchema)).or(ToolFileChunkSchema)).or(
        DocumentURLChunkSchema,
      ),
    ).or(ThinkChunkSchema),
  ).or(ToolReferenceChunkSchema),
).array()

export type MessageOutputContentChunksSchema = typeof MessageOutputContentChunksSchema.infer

export const MessageOutputEntrySchema = type({
  'object?': "'entry'",
  'type?': "'message.output'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'agent_id?': 'string | null',
  'model?': 'string | null',
  'id?': 'string',
  'role?': "'assistant'",
  content: type('string').or(MessageOutputContentChunksSchema),
  '+': 'reject',
})

export type MessageOutputEntrySchema = typeof MessageOutputEntrySchema.infer

export const FunctionResultEntrySchema = type({
  'object?': "'entry'",
  'type?': "'function.result'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'string',
  tool_call_id: 'string',
  result: 'string',
  '+': 'reject',
})

export type FunctionResultEntrySchema = typeof FunctionResultEntrySchema.infer

export const FunctionCallEntryArgumentsSchema = type('unknown | string')

export type FunctionCallEntryArgumentsSchema = typeof FunctionCallEntryArgumentsSchema.infer

export const FunctionCallEntrySchema = type({
  'object?': "'entry'",
  'type?': "'function.call'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'agent_id?': 'string | null',
  'model?': 'string | null',
  'id?': 'string',
  tool_call_id: 'string',
  name: 'string',
  arguments: FunctionCallEntryArgumentsSchema,
  'confirmation_status?': "'pending' | 'allowed' | 'denied' | null",
  '+': 'reject',
})

export type FunctionCallEntrySchema = typeof FunctionCallEntrySchema.infer

export const ToolExecutionInfoSchema = type('unknown')

export type ToolExecutionInfoSchema = typeof ToolExecutionInfoSchema.infer

export const ToolExecutionEntrySchema = type({
  'object?': "'entry'",
  'type?': "'tool.execution'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'agent_id?': 'string | null',
  'model?': 'string | null',
  'id?': 'string',
  name: type(BuiltInConnectorsSchema).or('string'),
  arguments: 'string',
  'info?': ToolExecutionInfoSchema,
  '+': 'reject',
})

export type ToolExecutionEntrySchema = typeof ToolExecutionEntrySchema.infer

export const InputEntriesSchema = type(
  type(
    type(
      type(
        type(type(MessageInputEntrySchema).or(MessageOutputEntrySchema)).or(
          FunctionResultEntrySchema,
        ),
      ).or(FunctionCallEntrySchema),
    ).or(ToolExecutionEntrySchema),
  ).or(AgentHandoffEntrySchema),
).array()

export type InputEntriesSchema = typeof InputEntriesSchema.infer

export const ConversationInputsSchema = type('string').or(InputEntriesSchema)

export type ConversationInputsSchema = typeof ConversationInputsSchema.infer

export const ToolCallConfirmationSchema = type({
  tool_call_id: 'string',
  confirmation: "'allow' | 'deny'",
  '+': 'reject',
})

export type ToolCallConfirmationSchema = typeof ToolCallConfirmationSchema.infer

export const AppendConversationRequestSchema = type({
  'inputs?': ConversationInputsSchema,
  'stream?': type('boolean').describe(
    'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
  ),
  'store?': type('boolean').describe('Whether to store the results into our servers or not.'),
  'handoff_execution?': "'client' | 'server'",
  'completion_args?': CompletionArgsSchema.describe(
    'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  ),
  'tool_confirmations?': type(type(ToolCallConfirmationSchema).array()).or('null'),
  '+': 'reject',
})

export type AppendConversationRequestSchema = typeof AppendConversationRequestSchema.infer

export const ConversationAppendRequestSchema = type(AppendConversationRequestSchema).and(
  type({ 'stream?': 'false' }),
)

export type ConversationAppendRequestSchema = typeof ConversationAppendRequestSchema.infer

export const ConversationHistorySchema = type({
  'object?': "'conversation.history'",
  conversation_id: 'string',
  entries: type(
    type(
      type(
        type(
          type(type(MessageInputEntrySchema).or(MessageOutputEntrySchema)).or(
            FunctionResultEntrySchema,
          ),
        ).or(FunctionCallEntrySchema),
      ).or(ToolExecutionEntrySchema),
    ).or(AgentHandoffEntrySchema),
  ).array(),
  '+': 'reject',
}).describe('Retrieve all entries in a conversation.')

export type ConversationHistorySchema = typeof ConversationHistorySchema.infer

export const MessageEntriesSchema = type(
  type(MessageInputEntrySchema).or(MessageOutputEntrySchema),
).array()

export type MessageEntriesSchema = typeof MessageEntriesSchema.infer

export const ConversationMessagesSchema = type({
  'object?': "'conversation.messages'",
  conversation_id: 'string',
  messages: MessageEntriesSchema,
  '+': 'reject',
}).describe('Similar to the conversation history but only keep the messages')

export type ConversationMessagesSchema = typeof ConversationMessagesSchema.infer

export const RestartConversationRequestSchema = type({
  'inputs?': ConversationInputsSchema,
  'stream?': type('boolean').describe(
    'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
  ),
  'store?': type('boolean').describe('Whether to store the results into our servers or not.'),
  'handoff_execution?': "'client' | 'server'",
  'completion_args?': CompletionArgsSchema.describe(
    'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  'metadata?': type(MetadataDictSchema)
    .or('null')
    .describe('Custom metadata for the conversation.'),
  from_entry_id: 'string',
  'agent_version?': type('string | number.integer | null').describe(
    'Specific version of the agent to use when restarting. If not provided, uses the current version.',
  ),
  '+': 'reject',
}).describe('Request to restart a new conversation from a given entry in the conversation.')

export type RestartConversationRequestSchema = typeof RestartConversationRequestSchema.infer

export const ConversationRestartRequestSchema = type(RestartConversationRequestSchema).and(
  type({ 'stream?': 'false' }),
)

export type ConversationRestartRequestSchema = typeof ConversationRestartRequestSchema.infer

export const ModelConversationSchema = type({
  'instructions?': type('string | null').describe(
    'Instruction prompt the model will follow during the conversation.',
  ),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                type(WebSearchToolSchema).and({ type: "'web_search'" }),
              ),
            ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
          ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
        ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
      ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
    ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
  )
    .array()
    .describe('List of tools which are available to the model during the conversation.'),
  'completion_args?': CompletionArgsSchema.describe(
    'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  'name?': type('string | null').describe('Name given to the conversation.'),
  'description?': type('string | null').describe(
    'Description of the what the conversation is about.',
  ),
  'metadata?': type(MetadataDictSchema)
    .or('null')
    .describe('Custom metadata for the conversation.'),
  'object?': "'conversation'",
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  model: 'string',
  '+': 'reject',
})

export type ModelConversationSchema = typeof ModelConversationSchema.infer

export const RequestSourceSchema = type("'api' | 'playground' | 'agent_builder_v1'")

export type RequestSourceSchema = typeof RequestSourceSchema.infer

export const ConversationUsageInfoSchema = type({
  'prompt_tokens?': 'number.integer',
  'completion_tokens?': 'number.integer',
  'total_tokens?': 'number.integer',
  'connector_tokens?': 'number.integer | null',
  'connectors?': type(type({ '[string]': 'number.integer' })).or('null'),
  '+': 'reject',
})

export type ConversationUsageInfoSchema = typeof ConversationUsageInfoSchema.infer

export const ConversationResponseSchema = type({
  'object?': "'conversation.response'",
  conversation_id: 'string',
  outputs: type(
    type(
      type(type(MessageOutputEntrySchema).or(ToolExecutionEntrySchema)).or(FunctionCallEntrySchema),
    ).or(AgentHandoffEntrySchema),
  ).array(),
  usage: ConversationUsageInfoSchema,
  'guardrails?': 'unknown[] | null',
  '+': 'reject',
}).describe('The response after appending new entries to the conversation.')

export type ConversationResponseSchema = typeof ConversationResponseSchema.infer

export const ConversationRequestBaseSchema = type({
  inputs: ConversationInputsSchema,
  'stream?': 'boolean | null',
  'store?': 'boolean | null',
  'handoff_execution?': "'client' | 'server' | null",
  'instructions?': 'string | null',
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                  type(WebSearchToolSchema).and({ type: "'web_search'" }),
                ),
              ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
            ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
          ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
        ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
      ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
    ).array(),
  ).or('null'),
  'completion_args?': type(CompletionArgsSchema).or('null'),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  'name?': 'string | null',
  'description?': 'string | null',
  'metadata?': type(MetadataDictSchema).or('null'),
  'agent_id?': 'string | null',
  'agent_version?': 'string | number.integer | null',
  'model?': 'string | null',
})

export type ConversationRequestBaseSchema = typeof ConversationRequestBaseSchema.infer

export const ConversationRequestSchema = type(ConversationRequestBaseSchema).and(
  type({ 'stream?': 'false' }),
)

export type ConversationRequestSchema = typeof ConversationRequestSchema.infer

export const AgentHandoffDoneEventSchema = type({
  'type?': "'agent.handoff.done'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  next_agent_id: 'string',
  next_agent_name: 'string',
  '+': 'reject',
})

export type AgentHandoffDoneEventSchema = typeof AgentHandoffDoneEventSchema.infer

export const AgentHandoffStartedEventSchema = type({
  'type?': "'agent.handoff.started'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  previous_agent_id: 'string',
  previous_agent_name: 'string',
  '+': 'reject',
})

export type AgentHandoffStartedEventSchema = typeof AgentHandoffStartedEventSchema.infer

export const FunctionCallEventSchema = type({
  'type?': "'function.call.delta'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  'model?': 'string | null',
  'agent_id?': 'string | null',
  name: 'string',
  tool_call_id: 'string',
  arguments: 'string',
  'confirmation_status?': "'pending' | 'allowed' | 'denied' | null",
  '+': 'reject',
})

export type FunctionCallEventSchema = typeof FunctionCallEventSchema.infer

export const OutputContentChunksSchema = type(
  type(
    type(type(type(TextChunkSchema).or(ImageURLChunkSchema)).or(ToolFileChunkSchema)).or(
      DocumentURLChunkSchema,
    ),
  ).or(ThinkChunkSchema),
).or(ToolReferenceChunkSchema)

export type OutputContentChunksSchema = typeof OutputContentChunksSchema.infer

export const MessageOutputEventSchema = type({
  'type?': "'message.output.delta'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  'content_index?': 'number.integer',
  'model?': 'string | null',
  'agent_id?': 'string | null',
  'role?': "'assistant'",
  content: type('string').or(OutputContentChunksSchema),
  '+': 'reject',
})

export type MessageOutputEventSchema = typeof MessageOutputEventSchema.infer

export const ResponseDoneEventSchema = type({
  'type?': "'conversation.response.done'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  usage: ConversationUsageInfoSchema,
  '+': 'reject',
})

export type ResponseDoneEventSchema = typeof ResponseDoneEventSchema.infer

export const ResponseErrorEventSchema = type({
  'type?': "'conversation.response.error'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  message: 'string',
  code: 'number.integer',
  '+': 'reject',
})

export type ResponseErrorEventSchema = typeof ResponseErrorEventSchema.infer

export const ResponseStartedEventSchema = type({
  'type?': "'conversation.response.started'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  conversation_id: 'string',
  '+': 'reject',
})

export type ResponseStartedEventSchema = typeof ResponseStartedEventSchema.infer

export const SSETypesSchema = type(
  "'conversation.response.started' | 'conversation.response.done' | 'conversation.response.error' | 'message.output.delta' | 'tool.execution.started' | 'tool.execution.delta' | 'tool.execution.done' | 'agent.handoff.started' | 'agent.handoff.done' | 'function.call.delta'",
).describe('Server side events sent when streaming a conversation response.')

export type SSETypesSchema = typeof SSETypesSchema.infer

export const ToolExecutionDeltaEventSchema = type({
  'type?': "'tool.execution.delta'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  name: type(BuiltInConnectorsSchema).or('string'),
  arguments: 'string',
  '+': 'reject',
})

export type ToolExecutionDeltaEventSchema = typeof ToolExecutionDeltaEventSchema.infer

export const ToolExecutionDoneEventSchema = type({
  'type?': "'tool.execution.done'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  name: type(BuiltInConnectorsSchema).or('string'),
  'info?': ToolExecutionInfoSchema,
  '+': 'reject',
})

export type ToolExecutionDoneEventSchema = typeof ToolExecutionDoneEventSchema.infer

export const ToolExecutionStartedEventSchema = type({
  'type?': "'tool.execution.started'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'output_index?': 'number.integer',
  id: 'string',
  'model?': 'string | null',
  'agent_id?': 'string | null',
  name: type(BuiltInConnectorsSchema).or('string'),
  arguments: 'string',
  '+': 'reject',
})

export type ToolExecutionStartedEventSchema = typeof ToolExecutionStartedEventSchema.infer

export const ConversationEventsSchema = type({
  event: SSETypesSchema,
  data: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(ResponseStartedEventSchema).and({
                      type: "'conversation.response.started'",
                    }),
                  ).or(type(ResponseDoneEventSchema).and({ type: "'conversation.response.done'" })),
                ).or(type(ResponseErrorEventSchema).and({ type: "'conversation.response.error'" })),
              ).or(type(ToolExecutionStartedEventSchema).and({ type: "'tool.execution.started'" })),
            ).or(type(ToolExecutionDeltaEventSchema).and({ type: "'tool.execution.delta'" })),
          ).or(type(ToolExecutionDoneEventSchema).and({ type: "'tool.execution.done'" })),
        ).or(type(MessageOutputEventSchema).and({ type: "'message.output.delta'" })),
      ).or(type(FunctionCallEventSchema).and({ type: "'function.call.delta'" })),
    ).or(type(AgentHandoffStartedEventSchema).and({ type: "'agent.handoff.started'" })),
  ).or(type(AgentHandoffDoneEventSchema).and({ type: "'agent.handoff.done'" })),
})

export type ConversationEventsSchema = typeof ConversationEventsSchema.infer

export const ConversationStreamRequestSchema = type(ConversationRequestBaseSchema).and(
  type({ 'stream?': 'true' }),
)

export type ConversationStreamRequestSchema = typeof ConversationStreamRequestSchema.infer

export const ConversationAppendStreamRequestSchema = type(AppendConversationRequestSchema).and(
  type({ 'stream?': 'true' }),
)

export type ConversationAppendStreamRequestSchema =
  typeof ConversationAppendStreamRequestSchema.infer

export const ConversationRestartStreamRequestSchema = type(RestartConversationRequestSchema).and(
  type({ 'stream?': 'true' }),
)

export type ConversationRestartStreamRequestSchema =
  typeof ConversationRestartStreamRequestSchema.infer

export const FilePurposeSchema = type("'fine-tune' | 'batch' | 'ocr' | 'agentic_safety'")

export type FilePurposeSchema = typeof FilePurposeSchema.infer

export const FileVisibilitySchema = type("'workspace' | 'user'")

export type FileVisibilitySchema = typeof FileVisibilitySchema.infer

export const SampleTypeSchema = type(
  "'pretrain' | 'instruct' | 'batch_request' | 'batch_result' | 'batch_error'",
)

export type SampleTypeSchema = typeof SampleTypeSchema.infer

export const SourceSchema = type("'upload' | 'repository' | 'mistral'")

export type SourceSchema = typeof SourceSchema.infer

export const FileSchemaSchema = type({
  id: type('string.uuid').describe('The unique identifier of the file.'),
  object: type('string').describe('The object type, which is always "file".'),
  bytes: type('number.integer').describe('The size of the file, in bytes.'),
  created_at: type('number.integer').describe('The UNIX timestamp (in seconds) of the event.'),
  filename: type('string').describe('The name of the uploaded file.'),
  purpose: FilePurposeSchema.describe(
    'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
  ),
  sample_type: SampleTypeSchema,
  'num_lines?': 'number.integer | null',
  'mimetype?': 'string | null',
  source: SourceSchema,
  'signature?': 'string | null',
  'expires_at?': 'number.integer | null',
  'visibility?': type(FileVisibilitySchema).or('null'),
})

export type FileSchemaSchema = typeof FileSchemaSchema.infer

export const FTClassifierLossFunctionSchema = type("'single_class' | 'multi_class'")

export type FTClassifierLossFunctionSchema = typeof FTClassifierLossFunctionSchema.infer

export const BatchJobStatusSchema = type(
  "'QUEUED' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'TIMEOUT_EXCEEDED' | 'CANCELLATION_REQUESTED' | 'CANCELLED'",
)

export type BatchJobStatusSchema = typeof BatchJobStatusSchema.infer

export const BatchErrorSchema = type({ message: 'string', 'count?': 'number.integer' })

export type BatchErrorSchema = typeof BatchErrorSchema.infer

export const ApiEndpointSchema = type(
  "'/v1/chat/completions' | '/v1/embeddings' | '/v1/fim/completions' | '/v1/moderations' | '/v1/chat/moderations' | '/v1/ocr' | '/v1/classifications' | '/v1/chat/classifications' | '/v1/conversations' | '/v1/audio/transcriptions'",
)

export type ApiEndpointSchema = typeof ApiEndpointSchema.infer

export const BatchRequestSchema = type({ 'custom_id?': 'string | null', body: 'unknown' })

export type BatchRequestSchema = typeof BatchRequestSchema.infer

export const FileChunkSchema = type({ 'type?': "'file'", file_id: 'string.uuid', '+': 'reject' })

export type FileChunkSchema = typeof FileChunkSchema.infer

export const AudioChunkSchema = type({
  'type?': "'input_audio'",
  input_audio: 'string | string',
  '+': 'reject',
})

export type AudioChunkSchema = typeof AudioChunkSchema.infer

export const ResourceChunkSchema = type({
  'type?': "'resource'",
  uri: 'string',
  content: type(type(TextChunkSchema).and({ type: "'text'" })).or(
    type(ImageURLChunkSchema).and({ type: "'image_url'" }),
  ),
  '+': 'reject',
})

export type ResourceChunkSchema = typeof ResourceChunkSchema.infer

export const ResourceLinkChunkSchema = type({
  'type?': "'resource_link'",
  uri: 'string',
  'metadata?': type(type({ '[string]': 'string | number.integer | number | boolean' })).or('null'),
  '+': 'reject',
})

export type ResourceLinkChunkSchema = typeof ResourceLinkChunkSchema.infer

export const ContentChunkSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(TextChunkSchema).and({ type: "'text'" })).or(
                type(ImageURLChunkSchema).and({ type: "'image_url'" }),
              ),
            ).or(type(DocumentURLChunkSchema).and({ type: "'document_url'" })),
          ).or(type(ReferenceChunkSchema).and({ type: "'reference'" })),
        ).or(type(FileChunkSchema).and({ type: "'file'" })),
      ).or(type(ThinkChunkSchema).and({ type: "'thinking'" })),
    ).or(type(AudioChunkSchema).and({ type: "'input_audio'" })),
  ).or(type(ResourceChunkSchema).and({ type: "'resource'" })),
).or(type(ResourceLinkChunkSchema).and({ type: "'resource_link'" }))

export type ContentChunkSchema = typeof ContentChunkSchema.infer

export const ToolTypesSchema = type("'function'")

export type ToolTypesSchema = typeof ToolTypesSchema.infer

export const FunctionCallSchema = type({
  name: 'string',
  arguments: 'unknown | string',
  '+': 'reject',
})

export type FunctionCallSchema = typeof FunctionCallSchema.infer

export const ToolCallSchema = type({
  'type?': ToolTypesSchema,
  function: FunctionCallSchema,
  'index?': 'number.integer',
  'id?': 'string',
  '+': 'reject',
})

export type ToolCallSchema = typeof ToolCallSchema.infer

export const AssistantMessageSchema = type({
  'role?': "'assistant'",
  'content?': type(type('string').or('null')).or(type(ContentChunkSchema).array()),
  'tool_calls?': type(type(ToolCallSchema).array()).or('null'),
  'prefix?': type('boolean').describe(
    'Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message.',
  ),
  '+': 'reject',
})

export type AssistantMessageSchema = typeof AssistantMessageSchema.infer

export const SystemMessageContentChunksSchema = type(
  type(TextChunkSchema).and({ type: "'text'" }),
).or(type(ThinkChunkSchema).and({ type: "'thinking'" }))

export type SystemMessageContentChunksSchema = typeof SystemMessageContentChunksSchema.infer

export const SystemMessageSchema = type({
  'role?': "'system'",
  content: type('string').or(type(SystemMessageContentChunksSchema).array()),
  '+': 'reject',
})

export type SystemMessageSchema = typeof SystemMessageSchema.infer

export const UserMessageSchema = type({
  'role?': "'user'",
  content: type(type('string').or('null')).or(type(ContentChunkSchema).array()),
  '+': 'reject',
})

export type UserMessageSchema = typeof UserMessageSchema.infer

export const ToolMessageSchema = type({
  'role?': "'tool'",
  content: type(type('string').or('null')).or(type(ContentChunkSchema).array()),
  'tool_call_id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type ToolMessageSchema = typeof ToolMessageSchema.infer

export const ToolSchema = type({
  'type?': ToolTypesSchema,
  function: FunctionSchema,
  '+': 'reject',
})

export type ToolSchema = typeof ToolSchema.infer

export const FunctionNameSchema = type({ name: 'string', '+': 'reject' }).describe(
  'this restriction of `Function` is used to select a specific function to call',
)

export type FunctionNameSchema = typeof FunctionNameSchema.infer

export const NamedToolChoiceSchema = type({
  'type?': ToolTypesSchema,
  function: FunctionNameSchema,
  '+': 'reject',
})

export type NamedToolChoiceSchema = typeof NamedToolChoiceSchema.infer

export const MistralPromptModeSchema = type("'reasoning'").describe(
  'Available options to the prompt_mode argument on the chat completion endpoint.\nValues represent high-level intent. Assignment to actual SPs is handled internally.\nSystem prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc.',
)

export type MistralPromptModeSchema = typeof MistralPromptModeSchema.infer

export const RequestedServiceTierSchema = type("'auto' | 'priority' | 'fast' | 'standard_only'")

export type RequestedServiceTierSchema = typeof RequestedServiceTierSchema.infer

export const ChatCompletionRequestSchema = type({
  model: type('string').describe(
    'ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions.',
  ),
  'temperature?': type('number >= 0 & number <= 1.5 | null').describe(
    'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
  ),
  'top_p?': type('number > 0 & number <= 1 | null').describe(
    'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
  ),
  'max_tokens?': type('number.integer >= 0 | null').describe(
    "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
  ),
  'stream?': type('boolean').describe(
    'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
  ),
  'stop?': type('string | string[] | null').describe(
    'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
  ),
  'random_seed?': type(
    'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  ).describe(
    'The seed to use for random sampling. If set, different calls will generate deterministic results.',
  ),
  'metadata?': 'unknown | null',
  messages: type(
    type(
      type(
        type(type(SystemMessageSchema).and({ role: "'system'" })).or(
          type(UserMessageSchema).and({ role: "'user'" }),
        ),
      ).or(type(AssistantMessageSchema).and({ role: "'assistant'" })),
    ).or(type(ToolMessageSchema).and({ role: "'tool'" })),
  )
    .array()
    .describe(
      'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
    ),
  'response_format?': ResponseFormatSchema,
  'tools?': type(
    type(
      type(
        type(
          type(type(ToolSchema).and({ type: "'function'" })).or(
            type(ImageGenerationToolSchema).and({ type: "'image_generation'" }),
          ),
        ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
      ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
    ).array(),
  )
    .or('null')
    .describe(
      'A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for.',
    ),
  'tool_choice?': type(ToolChoiceEnumSchema)
    .or(NamedToolChoiceSchema)
    .describe(
      'Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool.',
    ),
  'presence_penalty?': type('number >= -2 & number <= 2 | null').describe(
    'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
  ),
  'frequency_penalty?': type('number >= -2 & number <= 2 | null').describe(
    'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
  ),
  'min_tokens?': 'number.integer >= 0 | null',
  'repetition_penalty?': 'number > 0 & number <= 2 | null',
  'top_k?': 'number.integer >= -1 | null',
  'logprobs?': 'boolean | null',
  'top_logprobs?': 'number.integer | null',
  'prompt_logprobs?': 'boolean | null',
  'top_prompt_logprobs?': 'number.integer | null',
  'n?': type('number.integer >= 1 | null').describe(
    'Number of completions to return for each request, input tokens are only billed once.',
  ),
  'prediction?': PredictionSchema.describe(
    'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
  ),
  'parallel_tool_calls?': type('boolean').describe(
    'Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel.',
  ),
  'reasoning_effort?': type(ReasoningEffortSchema).or('null'),
  'prompt_mode?': type(MistralPromptModeSchema)
    .or('null')
    .describe(
      'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
    ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  'prompt_cache_key?': 'string | null',
  'service_tier?': type(RequestedServiceTierSchema)
    .or('null')
    .describe(
      'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
    ),
  'safe_prompt?': type('boolean').describe(
    'Whether to inject a safety prompt before all conversations.',
  ),
  '+': 'reject',
})

export type ChatCompletionRequestSchema = typeof ChatCompletionRequestSchema.infer

export const ChatModerationRequestSchema = type({
  input: type(
    type(
      type(
        type(
          type(type(SystemMessageSchema).and({ role: "'system'" })).or(
            type(UserMessageSchema).and({ role: "'user'" }),
          ),
        ).or(type(AssistantMessageSchema).and({ role: "'assistant'" })),
      ).or(type(ToolMessageSchema).and({ role: "'tool'" })),
    ).array(),
  )
    .or(
      type(
        type(
          type(
            type(
              type(type(SystemMessageSchema).and({ role: "'system'" })).or(
                type(UserMessageSchema).and({ role: "'user'" }),
              ),
            ).or(type(AssistantMessageSchema).and({ role: "'assistant'" })),
          ).or(type(ToolMessageSchema).and({ role: "'tool'" })),
        ).array(),
      ).array(),
    )
    .describe('Chat to classify.'),
  model: 'string',
  '+': 'reject',
})

export type ChatModerationRequestSchema = typeof ChatModerationRequestSchema.infer

export const ClassificationRequestSchema = type({
  model: type('string').describe('ID of the model to use.'),
  'metadata?': 'unknown | null',
  input: type('string | string[]').describe('Text to classify.'),
  '+': 'reject',
})

export type ClassificationRequestSchema = typeof ClassificationRequestSchema.infer

export const EmbeddingDtypeSchema = type("'float' | 'int8' | 'uint8' | 'binary' | 'ubinary'")

export type EmbeddingDtypeSchema = typeof EmbeddingDtypeSchema.infer

export const EncodingFormatSchema = type("'float' | 'base64'")

export type EncodingFormatSchema = typeof EncodingFormatSchema.infer

export const EmbeddingInputSchema = type(type('string').or(ImageURLChunkSchema)).or(
  AudioChunkSchema,
)

export type EmbeddingInputSchema = typeof EmbeddingInputSchema.infer

export const EmbeddingRequestSchema = type({
  model: type('string').describe('ID of the model to use.'),
  'metadata?': 'unknown | null',
  'output_dimension?': type('number.integer > 0 | null').describe(
    'The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used.',
  ),
  'output_dtype?': EmbeddingDtypeSchema.describe(
    'The data type of the output embeddings when feature available. If not provided, a default output data type will be used.',
  ),
  'encoding_format?': EncodingFormatSchema.describe('The format of embeddings in the response.'),
  input: type(
    type(type(type('string').or(ImageURLChunkSchema)).or(AudioChunkSchema)).or('string[]'),
  )
    .or(type(type(EmbeddingInputSchema).array()).and(type('unknown[] >= 1')))
    .describe('Text to embed.'),
  '+': 'reject',
})

export type EmbeddingRequestSchema = typeof EmbeddingRequestSchema.infer

export const FIMCompletionRequestSchema = type({
  model: type('string').describe('ID of the model with FIM to use.'),
  'temperature?': type('number >= 0 & number <= 1.5 | null').describe(
    'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
  ),
  'top_p?': type('number > 0 & number <= 1 | null').describe(
    'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
  ),
  'max_tokens?': type('number.integer >= 0 | null').describe(
    "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
  ),
  'stream?': type('boolean').describe(
    'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
  ),
  'stop?': type('string | string[] | null').describe(
    'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
  ),
  'random_seed?': type(
    'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  ).describe(
    'The seed to use for random sampling. If set, different calls will generate deterministic results.',
  ),
  'metadata?': 'unknown | null',
  prompt: type('string').describe('The text/code to complete.'),
  'suffix?': type('string | null').describe(
    'Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`.',
  ),
  'min_tokens?': type('number.integer >= 0 | null').describe(
    'The minimum number of tokens to generate in the completion.',
  ),
  'prompt_cache_key?': 'string | null',
  '+': 'reject',
})

export type FIMCompletionRequestSchema = typeof FIMCompletionRequestSchema.infer

export const ModerationRequestSchema = type({
  model: type('string').describe('ID of the model to use.'),
  'metadata?': 'unknown | null',
  'queries?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Named moderation queries to evaluate.'),
  input: type('string | string[]').describe('Text to moderate.'),
  '+': 'reject',
})

export type ModerationRequestSchema = typeof ModerationRequestSchema.infer

export const OCRBlockConfidenceScoresSchema = type({
  'average_content_confidence_score?': type('number >= 0 & number <= 1 | null').describe(
    "Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry).",
  ),
  'minimum_content_confidence_score?': type('number >= 0 & number <= 1 | null').describe(
    'Minimum per-word content confidence in the block. None when the block has no textual content.',
  ),
  'block_type_confidence_score?': type('number >= 0 & number <= 1 | null').describe(
    "Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located.",
  ),
}).describe(
  "Per-block confidence scores, computed per-word from model logprobs.\n\nAll fields ``None`` when the block couldn't be scored.\nIndividual fields ``None`` when that signal is absent — e.g. an image-only block has\nno caption, so content scores are ``None``.",
)

export type OCRBlockConfidenceScoresSchema = typeof OCRBlockConfidenceScoresSchema.infer

export const OCRAsideTextBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'aside_text'",
})

export type OCRAsideTextBlockSchema = typeof OCRAsideTextBlockSchema.infer

export const OCRCaptionBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'caption'",
})

export type OCRCaptionBlockSchema = typeof OCRCaptionBlockSchema.infer

export const OCRCodeBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'code'",
})

export type OCRCodeBlockSchema = typeof OCRCodeBlockSchema.infer

export const OCRConfidenceScoreSchema = type({
  text: type('string').describe('The word or text segment'),
  confidence: type('number >= 0 & number <= 1').describe('Confidence score (0-1)'),
  start_index: type('number.integer >= 0').describe(
    'Start index of the text in the page markdown string',
  ),
}).describe('Confidence score for a token or word in OCR output.')

export type OCRConfidenceScoreSchema = typeof OCRConfidenceScoreSchema.infer

export const OCREquationBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'equation'",
})

export type OCREquationBlockSchema = typeof OCREquationBlockSchema.infer

export const OCRFooterBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'footer'",
})

export type OCRFooterBlockSchema = typeof OCRFooterBlockSchema.infer

export const OCRHeaderBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'header'",
})

export type OCRHeaderBlockSchema = typeof OCRHeaderBlockSchema.infer

export const OCRImageBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'image'",
  image_id: type('string').describe('References the corresponding entry in OCRPageObject.images'),
})

export type OCRImageBlockSchema = typeof OCRImageBlockSchema.infer

export const OCRImageObjectSchema = type({
  id: type('string').describe('Image ID for extracted image in a page'),
  top_left_x: type('number.integer >= 0 | null').describe(
    'X coordinate of top-left corner of the extracted image',
  ),
  top_left_y: type('number.integer >= 0 | null').describe(
    'Y coordinate of top-left corner of the extracted image',
  ),
  bottom_right_x: type('number.integer >= 0 | null').describe(
    'X coordinate of bottom-right corner of the extracted image',
  ),
  bottom_right_y: type('number.integer >= 0 | null').describe(
    'Y coordinate of bottom-right corner of the extracted image',
  ),
  'image_base64?': type('string | null').describe('Base64 string of the extracted image'),
  'image_annotation?': type('string | null').describe(
    'Annotation of the extracted image in json str',
  ),
})

export type OCRImageObjectSchema = typeof OCRImageObjectSchema.infer

export const OCRListBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'list'",
})

export type OCRListBlockSchema = typeof OCRListBlockSchema.infer

export const OCRPageConfidenceScoresSchema = type({
  'word_confidence_scores?': type(OCRConfidenceScoreSchema)
    .array()
    .describe("Word-level confidence scores (populated only for 'word' granularity)"),
  average_page_confidence_score: type('number >= 0 & number <= 1').describe(
    'Average confidence score for the page',
  ),
  minimum_page_confidence_score: type('number >= 0 & number <= 1').describe(
    'Minimum confidence score for the page',
  ),
}).describe(
  "Confidence scores for an OCR page at various granularities.\n\nNote on page-level stats:\n- For 'page' and 'block' granularity: average/minimum are computed from per-token\n  exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.\n  Per-block scores are attached to response blocks separately for 'block' granularity.\n- For 'word' granularity: average/minimum are computed from per-word confidence, where\n  each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the\n  word's subword tokens. ``word_confidence_scores`` is populated.\n- For 'token' granularity (internal): average/minimum are computed from\n  ``token_scores``; ``token_scores`` is populated.",
)

export type OCRPageConfidenceScoresSchema = typeof OCRPageConfidenceScoresSchema.infer

export const OCRPageDimensionsSchema = type({
  dpi: type('number.integer >= 0').describe('Dots per inch of the page-image'),
  height: type('number.integer >= 0').describe('Height of the image in pixels'),
  width: type('number.integer >= 0').describe('Width of the image in pixels'),
})

export type OCRPageDimensionsSchema = typeof OCRPageDimensionsSchema.infer

export const OCRTableObjectSchema = type({
  id: type('string').describe('Table ID for extracted table in a page'),
  content: type('string').describe('Content of the table in the given format'),
  format: type("'markdown' | 'html'").describe('Format of the table'),
  'word_confidence_scores?': type(type(OCRConfidenceScoreSchema).array())
    .or('null')
    .describe(
      "Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'.",
    ),
})

export type OCRTableObjectSchema = typeof OCRTableObjectSchema.infer

export const OCRTextBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'text'",
})

export type OCRTextBlockSchema = typeof OCRTextBlockSchema.infer

export const OCRTableBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'table'",
  'table_id?': type('string | null').describe(
    'References the corresponding entry in OCRPageObject.tables, when tables are extracted',
  ),
})

export type OCRTableBlockSchema = typeof OCRTableBlockSchema.infer

export const OCRTitleBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'title'",
})

export type OCRTitleBlockSchema = typeof OCRTitleBlockSchema.infer

export const OCRReferencesBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'references'",
})

export type OCRReferencesBlockSchema = typeof OCRReferencesBlockSchema.infer

export const OCRSignatureBlockSchema = type({
  top_left_x: 'number.integer >= 0',
  top_left_y: 'number.integer >= 0',
  bottom_right_x: 'number.integer >= 0',
  bottom_right_y: 'number.integer >= 0',
  content: type('string').describe('Text/markdown/html content of this block'),
  'confidence_scores?': type(OCRBlockConfidenceScoresSchema)
    .or('null')
    .describe(
      "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
    ),
  'type?': "'signature'",
}).describe('Signature region. ``content`` is the transcribed name when legible, else ``""``.')

export type OCRSignatureBlockSchema = typeof OCRSignatureBlockSchema.infer

export const OCRPageObjectSchema = type({
  index: type('number.integer >= 0').describe('The page index in a pdf document starting from 0'),
  markdown: type('string').describe('The markdown string response of the page'),
  images: type(OCRImageObjectSchema).array().describe('List of all extracted images in the page'),
  'tables?': type(OCRTableObjectSchema)
    .array()
    .describe('List of all extracted tables in the page'),
  'hyperlinks?': type('string[]').describe('List of all hyperlinks in the page'),
  'header?': type('string | null').describe('Header of the page'),
  'footer?': type('string | null').describe('Footer of the page'),
  dimensions: type(OCRPageDimensionsSchema)
    .or('null')
    .describe("The dimensions of the PDF Page's screenshot image"),
  'confidence_scores?': type(OCRPageConfidenceScoresSchema)
    .or('null')
    .describe(
      'Confidence scores for the OCR page (populated when confidence_scores_granularity is set)',
    ),
  'blocks?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(type(OCRTextBlockSchema).and({ type: "'text'" })).or(
                              type(OCRListBlockSchema).and({ type: "'list'" }),
                            ),
                          ).or(type(OCRImageBlockSchema).and({ type: "'image'" })),
                        ).or(type(OCRTableBlockSchema).and({ type: "'table'" })),
                      ).or(type(OCRTitleBlockSchema).and({ type: "'title'" })),
                    ).or(type(OCREquationBlockSchema).and({ type: "'equation'" })),
                  ).or(type(OCRCaptionBlockSchema).and({ type: "'caption'" })),
                ).or(type(OCRCodeBlockSchema).and({ type: "'code'" })),
              ).or(type(OCRReferencesBlockSchema).and({ type: "'references'" })),
            ).or(type(OCRAsideTextBlockSchema).and({ type: "'aside_text'" })),
          ).or(type(OCRHeaderBlockSchema).and({ type: "'header'" })),
        ).or(type(OCRFooterBlockSchema).and({ type: "'footer'" })),
      ).or(type(OCRSignatureBlockSchema).and({ type: "'signature'" })),
    ).array(),
  )
    .or('null')
    .describe(
      'Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True)',
    ),
})

export type OCRPageObjectSchema = typeof OCRPageObjectSchema.infer

export const OCRRequestSchema = type({
  model: 'string | null',
  document: type(type(FileChunkSchema).or(DocumentURLChunkSchema))
    .or(ImageURLChunkSchema)
    .describe('Document to run OCR on'),
  'pages?': type('string | number.integer[] | null').describe(
    "Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0.",
  ),
  'include_image_base64?': type('boolean | null').describe('Include image URLs in response'),
  'image_limit?': type('number.integer | null').describe('Max images to extract'),
  'image_min_size?': type('number.integer | null').describe(
    'Minimum height and width of image to extract',
  ),
  'bbox_annotation_format?': type(ResponseFormatSchema)
    .or('null')
    .describe(
      'Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field',
    ),
  'document_annotation_format?': type(ResponseFormatSchema)
    .or('null')
    .describe(
      'Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field',
    ),
  'document_annotation_prompt?': type('string | null').describe(
    'Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided.',
  ),
  'table_format?': "'markdown' | 'html' | null",
  'extract_header?': type('boolean').describe(
    "Extract the page header into the response's `header` field and remove it from the markdown content",
  ),
  'extract_footer?': type('boolean').describe(
    "Extract the page footer into the response's `footer` field and remove it from the markdown content",
  ),
  'include_blocks?': type('boolean').describe(
    'Return paragraph-level bounding boxes for all content blocks in the response',
  ),
  'confidence_scores_granularity?': type("'word' | 'page' | 'block' | null").describe(
    "Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small.",
  ),
  '+': 'reject',
})

export type OCRRequestSchema = typeof OCRRequestSchema.infer

export const OCRUsageInfoSchema = type({
  pages_processed: type('number.integer >= 0').describe('Number of pages processed'),
  'doc_size_bytes?': type('number.integer | null').describe('Document size in bytes'),
})

export type OCRUsageInfoSchema = typeof OCRUsageInfoSchema.infer

export const OCRResponseSchema = type({
  pages: type(OCRPageObjectSchema).array().describe('List of OCR info for pages.'),
  model: type('string').describe('The model used to generate the OCR.'),
  'document_annotation?': type('string | null').describe(
    'Formatted response in the request_format if provided in json str',
  ),
  usage_info: OCRUsageInfoSchema.describe('Usage info for the OCR request.'),
})

export type OCRResponseSchema = typeof OCRResponseSchema.infer

export const PromptTokensDetailsSchema = type({
  'cached_tokens?': 'number.integer',
  'audio_tokens?': 'number.integer',
  '+': 'reject',
}).describe('Token usage details for the prompt.')

export type PromptTokensDetailsSchema = typeof PromptTokensDetailsSchema.infer

export const TranscriptionSegmentChunkSchema = type({
  'type?': "'transcription_segment'",
  text: 'string',
  start: 'number | null',
  end: 'number | null',
  'score?': 'number | null',
  'speaker_id?': 'string | null',
  '+': 'reject',
})

export type TranscriptionSegmentChunkSchema = typeof TranscriptionSegmentChunkSchema.infer

export const UsageInfoSchema = type({
  prompt_tokens: 'number.integer',
  completion_tokens: 'number.integer',
  total_tokens: 'number.integer',
  'prompt_audio_seconds?': 'number.integer | null',
  'prompt_tokens_details?': type(PromptTokensDetailsSchema).or('null'),
  'service_tier?': type('string | null').describe(
    'The service tier at which the request was processed: standard or priority.',
  ),
  '+': 'reject',
})

export type UsageInfoSchema = typeof UsageInfoSchema.infer

export const TranscriptionResponseSchema = type({
  model: 'string',
  text: 'string',
  language: type(type('string').and(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)).or('null'),
  'segments?': type(TranscriptionSegmentChunkSchema).array(),
  usage: UsageInfoSchema,
  '+': 'reject',
})

export type TranscriptionResponseSchema = typeof TranscriptionResponseSchema.infer

export const FileSchema = type('File').describe(
  'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
)

export type FileSchema = typeof FileSchema.infer

export const TimestampGranularitySchema = type("'segment' | 'word'")

export type TimestampGranularitySchema = typeof TimestampGranularitySchema.infer

export const AudioTranscriptionRequestSchema = type({
  model: type('string').describe('ID of the model to be used.'),
  'file?': type(FileSchema).or('null'),
  'file_url?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  )
    .or('null')
    .describe('Url of a file to be transcribed'),
  'file_id?': type('string | null').describe('ID of a file uploaded to /v1/files'),
  'language?': type(type('string').and(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/))
    .or('null')
    .describe("Language of the audio, e.g. 'en'. Providing the language can boost accuracy."),
  'temperature?': 'number | null',
  'stream?': 'false',
  'diarize?': 'boolean',
  'context_bias?': 'string[]',
  'speaker_references?': type({ '[string]': 'string' }).describe(
    'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
  ),
  'timestamp_granularities?': type(TimestampGranularitySchema)
    .array()
    .describe('Granularities of timestamps to include in the response.'),
})

export type AudioTranscriptionRequestSchema = typeof AudioTranscriptionRequestSchema.infer

export const AudioTranscriptionRequestStreamSchema = type({
  model: 'string',
  'file?': type(FileSchema).or('null'),
  'file_url?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  )
    .or('null')
    .describe('Url of a file to be transcribed'),
  'file_id?': type('string | null').describe('ID of a file uploaded to /v1/files'),
  'language?': type(type('string').and(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/))
    .or('null')
    .describe("Language of the audio, e.g. 'en'. Providing the language can boost accuracy."),
  'temperature?': 'number | null',
  'stream?': 'true',
  'diarize?': 'boolean',
  'context_bias?': 'string[]',
  'speaker_references?': type({ '[string]': 'string' }).describe(
    'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
  ),
  'timestamp_granularities?': type(TimestampGranularitySchema)
    .array()
    .describe('Granularities of timestamps to include in the response.'),
})

export type AudioTranscriptionRequestStreamSchema =
  typeof AudioTranscriptionRequestStreamSchema.infer

export const TranscriptionStreamLanguageSchema = type({
  'type?': "'transcription.language'",
  audio_language: type('string').and(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/),
  '+': 'reject',
})

export type TranscriptionStreamLanguageSchema = typeof TranscriptionStreamLanguageSchema.infer

export const TranscriptionStreamSegmentDeltaSchema = type({
  'type?': "'transcription.segment'",
  text: 'string',
  start: 'number | null',
  end: 'number | null',
  'speaker_id?': 'string | null',
  '+': 'reject',
})

export type TranscriptionStreamSegmentDeltaSchema =
  typeof TranscriptionStreamSegmentDeltaSchema.infer

export const TranscriptionStreamTextDeltaSchema = type({
  'type?': "'transcription.text.delta'",
  text: 'string',
  '+': 'reject',
})

export type TranscriptionStreamTextDeltaSchema = typeof TranscriptionStreamTextDeltaSchema.infer

export const TranscriptionStreamDoneSchema = type({
  model: 'string',
  text: 'string',
  language: type(type('string').and(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)).or('null'),
  'segments?': type(TranscriptionSegmentChunkSchema).array(),
  usage: UsageInfoSchema,
  'type?': "'transcription.done'",
  '+': 'reject',
})

export type TranscriptionStreamDoneSchema = typeof TranscriptionStreamDoneSchema.infer

export const TranscriptionStreamEventTypesSchema = type(
  "'transcription.language' | 'transcription.segment' | 'transcription.text.delta' | 'transcription.done' | 'turn.start' | 'turn.eager_end' | 'turn.resume' | 'turn.end'",
)

export type TranscriptionStreamEventTypesSchema = typeof TranscriptionStreamEventTypesSchema.infer

export const TurnDetectionStartEventSchema = type({
  time_s: 'number >= 0',
  'type?': "'turn.start'",
  '+': 'reject',
})

export type TurnDetectionStartEventSchema = typeof TurnDetectionStartEventSchema.infer

export const TurnDetectionEagerEndEventSchema = type({
  time_s: 'number >= 0',
  'type?': "'turn.eager_end'",
  '+': 'reject',
})

export type TurnDetectionEagerEndEventSchema = typeof TurnDetectionEagerEndEventSchema.infer

export const TurnDetectionResumeEventSchema = type({
  time_s: 'number >= 0',
  'type?': "'turn.resume'",
  '+': 'reject',
})

export type TurnDetectionResumeEventSchema = typeof TurnDetectionResumeEventSchema.infer

export const TurnDetectionEndReasonSchema = type("'threshold' | 'timeout'")

export type TurnDetectionEndReasonSchema = typeof TurnDetectionEndReasonSchema.infer

export const TurnDetectionEndEventSchema = type({
  time_s: 'number >= 0',
  'type?': "'turn.end'",
  end_reason: TurnDetectionEndReasonSchema,
  '+': 'reject',
})

export type TurnDetectionEndEventSchema = typeof TurnDetectionEndEventSchema.infer

export const TranscriptionStreamEventsSchema = type({
  event: TranscriptionStreamEventTypesSchema,
  data: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(TranscriptionStreamTextDeltaSchema).and({
                  type: "'transcription.text.delta'",
                }),
              ).or(
                type(TranscriptionStreamLanguageSchema).and({ type: "'transcription.language'" }),
              ),
            ).or(
              type(TranscriptionStreamSegmentDeltaSchema).and({ type: "'transcription.segment'" }),
            ),
          ).or(type(TranscriptionStreamDoneSchema).and({ type: "'transcription.done'" })),
        ).or(type(TurnDetectionStartEventSchema).and({ type: "'turn.start'" })),
      ).or(type(TurnDetectionEagerEndEventSchema).and({ type: "'turn.eager_end'" })),
    ).or(type(TurnDetectionResumeEventSchema).and({ type: "'turn.resume'" })),
  ).or(type(TurnDetectionEndEventSchema).and({ type: "'turn.end'" })),
  '+': 'reject',
})

export type TranscriptionStreamEventsSchema = typeof TranscriptionStreamEventsSchema.infer

export const SpeechStreamAudioDeltaSchema = type({
  'type?': "'speech.audio.delta'",
  audio_data: 'string',
  '+': 'reject',
})

export type SpeechStreamAudioDeltaSchema = typeof SpeechStreamAudioDeltaSchema.infer

export const SpeechStreamDoneSchema = type({
  'type?': "'speech.audio.done'",
  usage: UsageInfoSchema,
  '+': 'reject',
})

export type SpeechStreamDoneSchema = typeof SpeechStreamDoneSchema.infer

export const InstructRequestSchema = type({
  messages: type(
    type(
      type(
        type(type(SystemMessageSchema).and({ role: "'system'" })).or(
          type(UserMessageSchema).and({ role: "'user'" }),
        ),
      ).or(type(AssistantMessageSchema).and({ role: "'assistant'" })),
    ).or(type(ToolMessageSchema).and({ role: "'tool'" })),
  ).array(),
  '+': 'reject',
})

export type InstructRequestSchema = typeof InstructRequestSchema.infer

export const AgentsCompletionRequestSchema = type({
  'max_tokens?': type('number.integer >= 0 | null').describe(
    "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
  ),
  'stream?': type('boolean').describe(
    'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
  ),
  'stop?': type('string | string[] | null').describe(
    'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
  ),
  'random_seed?': type(
    'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
  ).describe(
    'The seed to use for random sampling. If set, different calls will generate deterministic results.',
  ),
  'metadata?': 'unknown | null',
  messages: type(
    type(
      type(
        type(type(SystemMessageSchema).and({ role: "'system'" })).or(
          type(UserMessageSchema).and({ role: "'user'" }),
        ),
      ).or(type(AssistantMessageSchema).and({ role: "'assistant'" })),
    ).or(type(ToolMessageSchema).and({ role: "'tool'" })),
  )
    .array()
    .describe(
      'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
    ),
  'response_format?': ResponseFormatSchema,
  'tools?': type(
    type(
      type(
        type(
          type(type(ToolSchema).and({ type: "'function'" })).or(
            type(ImageGenerationToolSchema).and({ type: "'image_generation'" }),
          ),
        ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
      ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
    ).array(),
  ).or('null'),
  'tool_choice?': type(ToolChoiceEnumSchema).or(NamedToolChoiceSchema),
  'presence_penalty?': type('number >= -2 & number <= 2 | null').describe(
    'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
  ),
  'frequency_penalty?': type('number >= -2 & number <= 2 | null').describe(
    'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
  ),
  'min_tokens?': 'number.integer >= 0 | null',
  'repetition_penalty?': 'number > 0 & number <= 2 | null',
  'top_k?': 'number.integer >= -1 | null',
  'logprobs?': 'boolean | null',
  'top_logprobs?': 'number.integer | null',
  'prompt_logprobs?': 'boolean | null',
  'top_prompt_logprobs?': 'number.integer | null',
  'n?': type('number.integer >= 1 | null').describe(
    'Number of completions to return for each request, input tokens are only billed once.',
  ),
  'prediction?': PredictionSchema.describe(
    'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
  ),
  'parallel_tool_calls?': 'boolean',
  'reasoning_effort?': type(ReasoningEffortSchema).or('null'),
  'prompt_mode?': type(MistralPromptModeSchema)
    .or('null')
    .describe(
      'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
    ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  'prompt_cache_key?': 'string | null',
  'service_tier?': type(RequestedServiceTierSchema)
    .or('null')
    .describe(
      'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
    ),
  agent_id: type('string').describe('The ID of the agent to use for this completion.'),
  '+': 'reject',
})

export type AgentsCompletionRequestSchema = typeof AgentsCompletionRequestSchema.infer

export const ChatClassificationRequestInputsSchema = type(InstructRequestSchema)
  .or(type(InstructRequestSchema).array())
  .describe('Chat to classify')

export type ChatClassificationRequestInputsSchema =
  typeof ChatClassificationRequestInputsSchema.infer

export const ChatClassificationRequestSchema = type({
  model: 'string',
  input: ChatClassificationRequestInputsSchema,
  '+': 'reject',
})

export type ChatClassificationRequestSchema = typeof ChatClassificationRequestSchema.infer

export const ClassificationTargetResultSchema = type({ scores: type({ '[string]': 'number' }) })

export type ClassificationTargetResultSchema = typeof ClassificationTargetResultSchema.infer

export const ClassificationResponseSchema = type({
  id: 'string',
  model: 'string',
  results: type(type({ '[string]': ClassificationTargetResultSchema })).array(),
})

export type ClassificationResponseSchema = typeof ClassificationResponseSchema.infer

export const ModerationObjectSchema = type({
  'categories?': type({ '[string]': 'boolean' }).describe('Moderation result thresholds'),
  'category_scores?': type({ '[string]': 'number' }).describe('Moderation result'),
})

export type ModerationObjectSchema = typeof ModerationObjectSchema.infer

export const ModerationResponseSchema = type({
  id: 'string',
  model: 'string',
  results: type(ModerationObjectSchema).array(),
})

export type ModerationResponseSchema = typeof ModerationResponseSchema.infer

export const DocumentTextContentSchema = type({ text: 'string' })

export type DocumentTextContentSchema = typeof DocumentTextContentSchema.infer

export const PaginationInfoSchema = type({
  total_items: 'number.integer',
  total_pages: 'number.integer',
  current_page: 'number.integer',
  page_size: 'number.integer',
  has_more: 'boolean',
})

export type PaginationInfoSchema = typeof PaginationInfoSchema.infer

export const ProcessStatusSchema = type(
  "'self_managed' | 'missing_content' | 'noop' | 'done' | 'todo' | 'in_progress' | 'error' | 'waiting_for_capacity'",
)

export type ProcessStatusSchema = typeof ProcessStatusSchema.infer

export const ShareEnumSchema = type("'Viewer' | 'Editor'")

export type ShareEnumSchema = typeof ShareEnumSchema.infer

export const EntityTypeSchema = type("'User' | 'Workspace'").describe(
  'The type of entity, used to share a library.',
)

export type EntityTypeSchema = typeof EntityTypeSchema.infer

export const SharingDeleteSchema = type({
  'org_id?': 'string.uuid | null',
  share_with_uuid: type('string.uuid').describe(
    'The id of the entity to stop sharing with, as returned by the list endpoint',
  ),
  share_with_type: EntityTypeSchema,
  level: 'unknown',
})

export type SharingDeleteSchema = typeof SharingDeleteSchema.infer

export const AggregationMetaSchema = type({
  from_timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to_timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'granularity_seconds?': 'number.integer | null',
})

export type AggregationMetaSchema = typeof AggregationMetaSchema.infer

export const AggregationRowSchema = type({
  'time_bucket?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dimensions?': 'unknown',
  metric_name: 'string',
  'metric_value?': type(
    type(type('number').or('number.integer')).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).or('null'),
})

export type AggregationRowSchema = typeof AggregationRowSchema.infer

export const AggregationSchema = type({
  data: type(AggregationRowSchema).array(),
  meta: AggregationMetaSchema,
})

export type AggregationSchema = typeof AggregationSchema.infer

export const AttributeHashSamplingSchema = type({
  'type?': "'attribute_hash'",
  attribute: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  percentage: 'number > 0 & number <= 100',
})

export type AttributeHashSamplingSchema = typeof AttributeHashSamplingSchema.infer

export const BaseTaskStatusSchema = type(
  "'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELED' | 'TERMINATED' | 'CONTINUED_AS_NEW' | 'TIMED_OUT' | 'UNKNOWN'",
)

export type BaseTaskStatusSchema = typeof BaseTaskStatusSchema.infer

export const ScalarStatisticValueSchema = type({
  'type?': "'scalar'",
  id: 'string',
  'value?': 'number | null',
  'sample_count?': 'number.integer | null',
}).describe(
  'A single scalar computed run-level statistic: its canonical id and numeric value.\n\n``value`` is ``None`` when the statistic is not evaluable (e.g. a ``sum`` or percentile over an\nempty numeric sample). A declared ``count`` is always evaluable and is ``0`` on an empty sample.\n\nThe ``type`` discriminator lets future result shapes (e.g. a categorical ``categories`` or a\n``distribution``) join a union without overloading this model; consumers dispatch on ``type``.',
)

export type ScalarStatisticValueSchema = typeof ScalarStatisticValueSchema.infer

export const ConfusionMatrixSchema = type({
  labels: 'string[]',
  matrix: 'number.integer[][]',
}).describe(
  'A confusion matrix over ``(expected, predicted)`` label pairs.\n\n``matrix[i][j]`` is the number of samples whose expected label is ``labels[i]`` and predicted\nlabel is ``labels[j]``. It is the complete, aggregatable representation: precision/recall/f1 for\nany class derive from it, and matrices from several runs merge by element-wise sum.',
)

export type ConfusionMatrixSchema = typeof ConfusionMatrixSchema.infer

export const CategoricalStatisticsSchema = type({
  'type?': "'categorical'",
  frequencies: type({ '[string]': 'number.integer' }),
  mode: 'string[]',
  count: 'number.integer',
  'values?': type(type(ScalarStatisticValueSchema).array()).or('null'),
  'excluded_count?': 'number.integer',
  'confusion_matrix?': type(ConfusionMatrixSchema).or('null'),
  'expected_count?': 'number.integer | null',
  'task_error_count?': 'number.integer | null',
  'scorer_error_count?': 'number.integer | null',
})

export type CategoricalStatisticsSchema = typeof CategoricalStatisticsSchema.infer

export const JsonValueSchema = type('unknown')

export type JsonValueSchema = typeof JsonValueSchema.infer

export const GoalSpecSchema = type({
  'operator?': 'string | null',
  'value?': type(JsonValueSchema).or('null'),
  'min?': 'number | null',
  'max?': 'number | null',
  'values?': type(type(JsonValueSchema).array()).or('null'),
  'metric?': 'string | null',
  'min_coverage?': 'number | null',
})

export type GoalSpecSchema = typeof GoalSpecSchema.infer

export const ClassificationStatisticSpecSchema = type({
  kind: "'precision' | 'recall' | 'f1'",
  'positive_label?': 'string | null',
  'average?': "'macro' | 'micro' | 'weighted' | null",
  'expected_key?': 'string',
  'labels?': 'string[] | null',
  'goal?': type(GoalSpecSchema).or('null'),
}).describe(
  'A classification metric (``precision``/``recall``/``f1``) over ``(expected, predicted)`` pairs.\n\nThe predicted label is the score ``value``; the expected label is read from the score ``metadata``\nunder ``expected_key`` (default ``"expected"``). Provide **exactly one** of ``positive_label`` (a\nbinary metric scored against that one class) or ``average`` (a multi-class averaging scheme).\n\n``labels`` pins the class universe so filtered views keep a stable, comparable denominator.',
)

export type ClassificationStatisticSpecSchema = typeof ClassificationStatisticSpecSchema.infer

export const ContentSearchOperatorSchema = type("'contains' | 'equals'")

export type ContentSearchOperatorSchema = typeof ContentSearchOperatorSchema.infer

export const ContentSearchFilterSchema = type({
  'path?': 'string | null',
  value: 'string',
  'operator?': ContentSearchOperatorSchema,
})

export type ContentSearchFilterSchema = typeof ContentSearchFilterSchema.infer

export const FilterCombinatorSchema = type("'and' | 'or'")

export type FilterCombinatorSchema = typeof FilterCombinatorSchema.infer

export const ContentSearchFilterGroupSchema = type({
  'combinator?': FilterCombinatorSchema,
  'filters?': type(ContentSearchFilterSchema).array(),
})

export type ContentSearchFilterGroupSchema = typeof ContentSearchFilterGroupSchema.infer

export const SourceKindSchema = type("'span' | 'log' | 'metric'")

export type SourceKindSchema = typeof SourceKindSchema.infer

export const PipelineConfigSelectorSchema = type({
  source_kind: SourceKindSchema,
  'filter?': 'string | null',
})

export type PipelineConfigSelectorSchema = typeof PipelineConfigSelectorSchema.infer

export const ProbabilisticSamplingSchema = type({
  'type?': "'probabilistic'",
  percentage: 'number > 0 & number <= 100',
})

export type ProbabilisticSamplingSchema = typeof ProbabilisticSamplingSchema.infer

export const PipelineConfigSamplingSchema = type(
  type(ProbabilisticSamplingSchema).and({ type: "'probabilistic'" }),
).or(type(AttributeHashSamplingSchema).and({ type: "'attribute_hash'" }))

export type PipelineConfigSamplingSchema = typeof PipelineConfigSamplingSchema.infer

export const LlmJudgeReferenceSchema = type({
  slug: type('string')
    .and(/^[a-z0-9][a-z0-9-]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'mapping?': type({ '[string]': 'string' }),
  'sampling?': type(PipelineConfigSamplingSchema).or('null'),
  '+': 'reject',
}).describe('The scorer selected to build a judge pipeline configuration.')

export type LlmJudgeReferenceSchema = typeof LlmJudgeReferenceSchema.infer

export const CreatePipelineRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ).or('null'),
  selectors: type(type(PipelineConfigSelectorSchema).array()).and(type('unknown[] >= 1')),
  definitions: type(type(LlmJudgeReferenceSchema).array()).and(type('unknown[] >= 1')),
  'enabled?': 'boolean',
})

export type CreatePipelineRequestSchema = typeof CreatePipelineRequestSchema.infer

export const ScorerKindSchema = type("'llm_judge'")

export type ScorerKindSchema = typeof ScorerKindSchema.infer

export const LlmJudgeParamsSchema = type({
  'temperature?': 'number >= 0 & number <= 1.5 | null',
  'top_p?': 'number > 0 & number <= 1 | null',
  'max_tokens?': 'number.integer >= 0 | null',
  'random_seed?': 'number.integer >= 0 | null',
  '+': 'reject',
})

export type LlmJudgeParamsSchema = typeof LlmJudgeParamsSchema.infer

export const EvaluationBooleanResultSpecSchema = type({ 'type?': "'boolean'" })

export type EvaluationBooleanResultSpecSchema = typeof EvaluationBooleanResultSpecSchema.infer

export const EvaluationCategoricalResultSpecSchema = type({
  'type?': "'categorical'",
  labels: type('string[]').and(type('unknown[] >= 1')),
})

export type EvaluationCategoricalResultSpecSchema =
  typeof EvaluationCategoricalResultSpecSchema.infer

export const EvaluationNumericResultSpecSchema = type({
  'type?': "'numeric'",
  min: 'number',
  max: 'number',
})

export type EvaluationNumericResultSpecSchema = typeof EvaluationNumericResultSpecSchema.infer

export const EvaluationResultSpecSchema = type(
  type(type(EvaluationBooleanResultSpecSchema).and({ type: "'boolean'" })).or(
    type(EvaluationCategoricalResultSpecSchema).and({ type: "'categorical'" }),
  ),
).or(type(EvaluationNumericResultSpecSchema).and({ type: "'numeric'" }))

export type EvaluationResultSpecSchema = typeof EvaluationResultSpecSchema.infer

export const LlmJudgeConfigSchema = type({
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'params?': type(LlmJudgeParamsSchema).or('null'),
  prompt_template: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters')),
  output_spec: EvaluationResultSpecSchema,
  '+': 'reject',
})

export type LlmJudgeConfigSchema = typeof LlmJudgeConfigSchema.infer

export const CreateScorerRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ).or('null'),
  kind: ScorerKindSchema,
  config: LlmJudgeConfigSchema,
})

export type CreateScorerRequestSchema = typeof CreateScorerRequestSchema.infer

export const DatasetImportResultSchema = type({
  requested_record_count: 'number.integer >= 0',
  imported_record_count: 'number.integer >= 0',
  skipped_record_count: 'number.integer >= 0',
}).describe('Source-agnostic counts for a completed dataset import.')

export type DatasetImportResultSchema = typeof DatasetImportResultSchema.infer

export const PrincipalTypeSchema = type("'api_key' | 'service_account' | 'user'")

export type PrincipalTypeSchema = typeof PrincipalTypeSchema.infer

export const DatasetImportTaskSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  dataset_id: 'string.uuid',
  workspace_id: 'string.uuid',
  status: BaseTaskStatusSchema,
  'progress?': 'number.integer >= 0 & number.integer <= 100 | null',
  'message?': 'string | null',
  'result?': type(DatasetImportResultSchema).or('null'),
})

export type DatasetImportTaskSchema = typeof DatasetImportTaskSchema.infer

export const DatasetSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: 'string',
  slug: 'string',
  description: 'string',
  owner_id: 'string.uuid',
  'owner_type?': PrincipalTypeSchema,
  workspace_id: 'string.uuid',
  'metadata?': type({ '[string]': JsonValueSchema }),
})

export type DatasetSchema = typeof DatasetSchema.infer

export const DatasetPreviewSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: 'string',
  slug: 'string',
  description: 'string',
  owner_id: 'string.uuid',
  'owner_type?': PrincipalTypeSchema,
  workspace_id: 'string.uuid',
  'metadata?': type({ '[string]': JsonValueSchema }),
})

export type DatasetPreviewSchema = typeof DatasetPreviewSchema.infer

export const DatasetQuerySplitSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The split the selected records carry as their label, e.g. `test`.'),
  'path?': type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe(
      'Where the label is read in each record: `payload` or `properties`, then the nested keys.',
    ),
  'record_count?': type('number.integer >= 0 | null').describe(
    'Records in the split when the run started. Set by the server.',
  ),
}).describe('The split a run evaluated: the records whose label at `path` equals `key`.')

export type DatasetQuerySplitSchema = typeof DatasetQuerySplitSchema.infer

export const DatasetQuerySchema = type({
  'offset?': type('number.integer >= 0 | null').describe(
    'Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one).',
  ),
  'limit?': type('number.integer >= 1 | null').describe(
    'Range selection: most records selected from `offset`. Null means up to the end of the dataset.',
  ),
  'record_ids?': type(type('string.uuid[]').and(type('1 <= unknown[] <= 10000')))
    .or('null')
    .describe(
      'Record selection: the dataset records the run evaluated, in the order it evaluated them.',
    ),
  'split?': type(DatasetQuerySplitSchema)
    .or('null')
    .describe('Split selection: the records whose label at `split.path` equals `split.key`.'),
  'dataset_record_count?': type('number.integer >= 0 | null').describe(
    'Range or split selection: records in the dataset when the run started. Set by the server.',
  ),
}).describe(
  'The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range\nwithin the split), or a list of `record_ids`.\n\nNull on a run that covers the whole dataset, or that has no dataset.',
)

export type DatasetQuerySchema = typeof DatasetQuerySchema.infer

export const DatasetRecordPayloadSchema = type('unknown').describe(
  'Caller-authored input object stored on a dataset record.',
)

export type DatasetRecordPayloadSchema = typeof DatasetRecordPayloadSchema.infer

export const DatasetRecordSourceSchema = type(
  "'EXPLORER' | 'UPLOADED_FILE' | 'DIRECT_INPUT' | 'PLAYGROUND' | 'TELEMETRY_SPAN'",
)

export type DatasetRecordSourceSchema = typeof DatasetRecordSourceSchema.infer

export const DatasetRecordSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  dataset_id: 'string.uuid',
  payload: DatasetRecordPayloadSchema,
  properties: 'unknown',
  source: DatasetRecordSourceSchema,
})

export type DatasetRecordSchema = typeof DatasetRecordSchema.infer

export const DetectionPatternSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  regex: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  category: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  confidence: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  '+': 'reject',
})

export type DetectionPatternSchema = typeof DetectionPatternSchema.infer

export const DetectionDefinitionV1Schema = type({
  target_attributes: type('string[]').and(type('unknown[] >= 1')),
  patterns: type(type(DetectionPatternSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type DetectionDefinitionV1Schema = typeof DetectionDefinitionV1Schema.infer

export const DisplayFormatSchema = type("'number' | 'percent' | 'integer'").describe(
  "How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.",
)

export type DisplayFormatSchema = typeof DisplayFormatSchema.infer

export const DisplaySpecSchema = type({
  'format?': type(DisplayFormatSchema).or('null'),
  'unit?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  ).or('null'),
  'decimals?': 'number.integer >= 0 & number.integer <= 10 | null',
  'metric?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ).or('null'),
}).describe(
  'How the UI renders an evaluator\'s numeric values (scores, score-scale statistics, goal thresholds).\n\nDisplay only: stored values and computed statistics never change. ``percent`` reads the value as a\nfraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.\n``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).\nAll fields unset = the default rendering.\n\n``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the\nspec formats the main value and is the default format of every metric.',
)

export type DisplaySpecSchema = typeof DisplaySpecSchema.infer

export const EditScorerRequestSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ).or('null'),
  'config?': type(LlmJudgeConfigSchema).or('null'),
})

export type EditScorerRequestSchema = typeof EditScorerRequestSchema.infer

export const EnumConstraintsSchema = type({ 'options?': 'string[] | null' })

export type EnumConstraintsSchema = typeof EnumConstraintsSchema.infer

export const RunOwnershipFilterSchema = type({
  'combinator?': FilterCombinatorSchema,
  'creator_ids?': 'string.uuid[]',
  'project_ids?': 'string.uuid[]',
  'starred_by_me?': 'boolean',
}).describe(
  'OR-able group isolating the "runs I care about" default (created by me OR in my starred projects).\n\nKept separate from the plain generic filters so it can OR internally while still AND-ing with\neverything else. The UI drives it via two sugar chips: "Created by me" writes `creator_ids`, and\n"Starred projects" sets `starred_by_me`. Dropping a chip clears its term and the OR collapses to the\nremaining one; dropping both leaves the group empty (no ownership scoping).\n\n`starred_by_me` is resolved server-side against the caller\'s favorites, so the client never has to\npage through projects to collect starred ids — and a caller with zero starred projects correctly\nmatches no runs (rather than falling through to the whole workspace). `project_ids` remains for\nexplicit, caller-supplied project scoping.',
)

export type RunOwnershipFilterSchema = typeof RunOwnershipFilterSchema.infer

export const TagFilterSchema = type({
  'combinator?': FilterCombinatorSchema,
  'values?': 'string[]',
})

export type TagFilterSchema = typeof TagFilterSchema.infer

export const ScoreOperatorSchema = type("'gt' | 'gte' | 'lt' | 'lte' | 'eq'")

export type ScoreOperatorSchema = typeof ScoreOperatorSchema.infer

export const ScoreFilterSchema = type({
  evaluator_name: 'string',
  metric: 'string',
  operator: ScoreOperatorSchema,
  value: 'number | string',
})

export type ScoreFilterSchema = typeof ScoreFilterSchema.infer

export const ScoreFilterGroupSchema = type({
  'combinator?': FilterCombinatorSchema,
  'filters?': type(ScoreFilterSchema).array(),
})

export type ScoreFilterGroupSchema = typeof ScoreFilterGroupSchema.infer

export const GoalStatusSchema = type("'passed' | 'failed' | 'not_evaluated'")

export type GoalStatusSchema = typeof GoalStatusSchema.infer

export const GoalStatusFilterSchema = type({
  'evaluator_name?': 'string | null',
  values: type(type(GoalStatusSchema).array()).and(type('unknown[] >= 1')),
})

export type GoalStatusFilterSchema = typeof GoalStatusFilterSchema.infer

export const GoalStatusFilterGroupSchema = type({
  'combinator?': FilterCombinatorSchema,
  'filters?': type(GoalStatusFilterSchema).array(),
})

export type GoalStatusFilterGroupSchema = typeof GoalStatusFilterGroupSchema.infer

export const SystemNameFilterSchema = type({
  value: 'string',
  'operator?': ContentSearchOperatorSchema,
})

export type SystemNameFilterSchema = typeof SystemNameFilterSchema.infer

export const SystemNameFilterGroupSchema = type({
  'combinator?': FilterCombinatorSchema,
  'filters?': type(SystemNameFilterSchema).array(),
})

export type SystemNameFilterGroupSchema = typeof SystemNameFilterGroupSchema.infer

export const SystemParamOperatorSchema = type("'eq' | 'contains' | 'gt' | 'gte' | 'lt' | 'lte'")

export type SystemParamOperatorSchema = typeof SystemParamOperatorSchema.infer

export const SystemParamFilterSchema = type({
  key: 'string',
  operator: SystemParamOperatorSchema,
  value: 'number | string | boolean',
})

export type SystemParamFilterSchema = typeof SystemParamFilterSchema.infer

export const SystemParamFilterGroupSchema = type({
  'combinator?': FilterCombinatorSchema,
  'filters?': type(SystemParamFilterSchema).array(),
})

export type SystemParamFilterGroupSchema = typeof SystemParamFilterGroupSchema.infer

export const SystemFilterSchema = type({
  'name?': type(SystemNameFilterGroupSchema).or('null'),
  'params?': type(SystemParamFilterGroupSchema).or('null'),
})

export type SystemFilterSchema = typeof SystemFilterSchema.infer

export const MetadataFilterSchema = type({
  key: 'string',
  operator: SystemParamOperatorSchema,
  value: 'number | string | boolean',
})

export type MetadataFilterSchema = typeof MetadataFilterSchema.infer

export const MetadataFilterGroupSchema = type({
  'combinator?': FilterCombinatorSchema,
  'filters?': type(MetadataFilterSchema).array(),
})

export type MetadataFilterGroupSchema = typeof MetadataFilterGroupSchema.infer

export const EvaluationRunFilterInputSchema = type({
  'run_ids?': 'string.uuid[] | null',
  'evaluation_ids?': 'string.uuid[] | null',
  'creator_ids?': 'string.uuid[] | null',
  'project_ids?': 'string.uuid[] | null',
  'ownership?': type(RunOwnershipFilterSchema).or('null'),
  'tags?': type(TagFilterSchema).or('null'),
  'score_filters?': type(ScoreFilterGroupSchema).or('null'),
  'goal_filters?': type(GoalStatusFilterGroupSchema).or('null'),
  'system?': type(SystemFilterSchema).or('null'),
  'metadata?': type(MetadataFilterGroupSchema).or('null'),
})

export type EvaluationRunFilterInputSchema = typeof EvaluationRunFilterInputSchema.infer

export const EvaluationRunScoreV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  value: type(JsonValueSchema).or('null'),
  'rationale?': 'string | null',
  metadata_: type({ '[string]': JsonValueSchema }),
  status: 'string',
  'error?': 'string | null',
})

export type EvaluationRunScoreV2Schema = typeof EvaluationRunScoreV2Schema.infer

export const NumericStatisticsSchema = type({
  'type?': "'numeric'",
  'values?': type(type(ScalarStatisticValueSchema).array()).or('null'),
  'sample_count?': 'number.integer',
  'avg?': 'number | null',
  'min?': 'number | null',
  'max?': 'number | null',
  'std?': 'number | null',
  'count?': 'number.integer',
  'expected_count?': 'number.integer | null',
  'task_error_count?': 'number.integer | null',
  'scorer_error_count?': 'number.integer | null',
  'std_error?': 'number | null',
})

export type NumericStatisticsSchema = typeof NumericStatisticsSchema.infer

export const UnsupportedStatisticsSchema = type({
  'type?': "'unsupported'",
  count: 'number.integer',
  'expected_count?': 'number.integer | null',
  'task_error_count?': 'number.integer | null',
  'scorer_error_count?': 'number.integer | null',
})

export type UnsupportedStatisticsSchema = typeof UnsupportedStatisticsSchema.infer

export const EvaluatorStatisticsSchema = type(
  type(NumericStatisticsSchema).or(CategoricalStatisticsSchema),
).or(UnsupportedStatisticsSchema)

export type EvaluatorStatisticsSchema = typeof EvaluatorStatisticsSchema.infer

export const GoalResultItemSchema = type({
  metric: 'string',
  operator: 'string',
  'target?': 'number | null',
  'target_min?': 'number | null',
  'target_max?': 'number | null',
  actual: 'number',
  passed: 'boolean',
  'direction?': "'higher_is_better' | 'lower_is_better' | null",
  'coverage?': 'number | null',
  'min_coverage?': 'number | null',
})

export type GoalResultItemSchema = typeof GoalResultItemSchema.infer

export const MissingGoalItemSchema = type({
  metric: 'string',
  operator: 'string',
  'target?': 'number | null',
  'target_min?': 'number | null',
  'target_max?': 'number | null',
  message: 'string',
}).describe(
  'A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,\nor a goal whose statistic has no value and whose coverage is below its ``min_coverage``.\n\nKept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.',
)

export type MissingGoalItemSchema = typeof MissingGoalItemSchema.infer

export const GoalResultSchema = type({
  passed: 'boolean | null',
  results: type(GoalResultItemSchema).array(),
  'missing?': type(MissingGoalItemSchema).array(),
})

export type GoalResultSchema = typeof GoalResultSchema.infer

export const EvaluationRunGenerationV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  output: type(JsonValueSchema).or('null'),
  metadata_: type({ '[string]': JsonValueSchema }),
  status: 'string',
  'error?': 'string | null',
  'scores?': type({ '[string]': type(EvaluationRunScoreV2Schema).array() }),
  'statistics?': type({ '[string]': EvaluatorStatisticsSchema }),
  'goal_results?': type({ '[string]': GoalResultSchema }),
})

export type EvaluationRunGenerationV2Schema = typeof EvaluationRunGenerationV2Schema.infer

export const EvaluationRunOutputRecordV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  metadata_: type({ '[string]': JsonValueSchema }),
  'record_info?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'generations?': type(EvaluationRunGenerationV2Schema).array(),
  'statistics?': type({ '[string]': EvaluatorStatisticsSchema }),
  'goal_results?': type({ '[string]': GoalResultSchema }),
})

export type EvaluationRunOutputRecordV2Schema = typeof EvaluationRunOutputRecordV2Schema.infer

export const RecordSortFieldSchema = type("'created_at'")

export type RecordSortFieldSchema = typeof RecordSortFieldSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'")

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const FieldSortInputSchema = type({
  'kind?': "'field'",
  field: RecordSortFieldSchema,
  'direction?': SortDirectionSchema,
})

export type FieldSortInputSchema = typeof FieldSortInputSchema.infer

export const NumericScoreMetricSchema = type("'avg' | 'min' | 'max' | 'std'")

export type NumericScoreMetricSchema = typeof NumericScoreMetricSchema.infer

export const ScoreSortInputSchema = type({
  'kind?': "'score'",
  evaluator_name: 'string',
  'metric?': NumericScoreMetricSchema,
  'direction?': SortDirectionSchema,
})

export type ScoreSortInputSchema = typeof ScoreSortInputSchema.infer

export const EvaluationRunRecordFilterInputSchema = type({
  'input_filters?': type(ContentSearchFilterGroupSchema).or('null'),
  'output_filters?': type(ContentSearchFilterGroupSchema).or('null'),
  'score_filters?': type(ScoreFilterGroupSchema).or('null'),
  'goal_filters?': type(GoalStatusFilterGroupSchema).or('null'),
  'sort?': type(
    type(type(FieldSortInputSchema).and({ kind: "'field'" })).or(
      type(ScoreSortInputSchema).and({ kind: "'score'" }),
    ),
  ).or('null'),
})

export type EvaluationRunRecordFilterInputSchema = typeof EvaluationRunRecordFilterInputSchema.infer

export const EvaluationRunRecordV2ResponseSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  input: JsonValueSchema,
  'dataset_record_id?': 'string.uuid | null',
  'output_record?': type(EvaluationRunOutputRecordV2Schema).or('null'),
})

export type EvaluationRunRecordV2ResponseSchema = typeof EvaluationRunRecordV2ResponseSchema.infer

export const ScoreMetricSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  value: 'number.integer | number',
}).describe(
  'One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).',
)

export type ScoreMetricSchema = typeof ScoreMetricSchema.infer

export const EvaluationRunRunScoreV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  value: type(JsonValueSchema).or('null'),
  'rationale?': 'string | null',
  metadata_: type({ '[string]': JsonValueSchema }),
  status: 'string',
  'error?': 'string | null',
  'metrics?': type(ScoreMetricSchema).array(),
}).describe("A run evaluator's score: a per-record score plus its metrics.")

export type EvaluationRunRunScoreV2Schema = typeof EvaluationRunRunScoreV2Schema.infer

export const SimpleNumericStatisticSpecSchema = type({
  kind: "'avg' | 'sum' | 'min' | 'max' | 'std' | 'count'",
  'weight_key?': 'string | null',
  'goal?': type(GoalSpecSchema).or('null'),
}).describe(
  "A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).\n\n``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where\neach score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is\nmissing, non-numeric or negative are left out of that statistic.",
)

export type SimpleNumericStatisticSpecSchema = typeof SimpleNumericStatisticSpecSchema.infer

export const PercentileStatisticSpecSchema = type({
  'kind?': "'percentile'",
  percentile: 'number | number.integer',
  'goal?': type(GoalSpecSchema).or('null'),
}).describe(
  'The ``p``-th percentile (``0 &lt;= p &lt;= 100``), computed with the type-7 algorithm.',
)

export type PercentileStatisticSpecSchema = typeof PercentileStatisticSpecSchema.infer

export const PassStatisticSpecSchema = type({
  kind: "'pass_at' | 'pass_k'",
  'k?': 'number.integer | null',
  threshold: 'number | number.integer',
  'goal?': type(GoalSpecSchema).or('null'),
}).describe(
  'A pass statistic over the generations of each output record (``pass_at`` = pass@k,\n``pass_k`` = pass^k).\n\nA pass statistic counts GENERATIONS, not scores (the recompute path carries each score\'s\n``output_record_id`` and its generation id). A generation scored several times\n(``num_scores > 1``) takes the mean of its successful numeric scores and passes when that mean is\n``>= threshold``. With ``n`` generations that have a successful score and ``c`` passing ones on\none record, ``pass_at`` contributes ``1 - C(n-c, k)/C(n, k)`` and ``pass_k`` contributes\n``C(c, k)/C(n, k)`` (the unbiased Codex / tau-bench estimators; with ``n = k`` they reduce to\n"any passed" / "all passed"). Records with ``n &lt; k`` are excluded, so a record with an errored\ngeneration (no successful score) drops out when ``k = num_generations``. The value is the mean\nover the included records, with ``sample_count`` = their number (``None`` when none).\n\n``k`` must be an explicit integer >= 1: the SDKs resolve ``k=None`` (the run\'s\n``num_generations``) before the declaration reaches the backend.',
)

export type PassStatisticSpecSchema = typeof PassStatisticSpecSchema.infer

export const MetricDirectionSpecSchema = type({
  metric: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  direction: "'maximize' | 'minimize'",
}).describe(
  "Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.",
)

export type MetricDirectionSpecSchema = typeof MetricDirectionSpecSchema.infer

export const EvaluatorV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: 'string',
  description: 'string | null',
  tags: 'string[]',
  num_scores: 'number.integer',
  'goal?': type(GoalSpecSchema).or('null'),
  'aggregate_goal?': type(GoalSpecSchema).or('null'),
  'statistics?': type(
    type(
      type(
        type(
          type(
            type(SimpleNumericStatisticSpecSchema).and({
              kind: "'avg' | 'count' | 'max' | 'min' | 'std' | 'sum'",
            }),
          ).or(type(PercentileStatisticSpecSchema).and({ kind: "'percentile'" })),
        ).or(
          type(ClassificationStatisticSpecSchema).and({ kind: "'f1' | 'precision' | 'recall'" }),
        ),
      ).or(type(PassStatisticSpecSchema).and({ kind: "'pass_at' | 'pass_k'" })),
    ).array(),
  ).or('null'),
  'weight?': 'number',
  'direction?': "'maximize' | 'minimize' | null",
  'min_value?': 'number | null',
  'max_value?': 'number | null',
  'display?': type(type(DisplaySpecSchema).array()).or('null'),
  'goals?': type(type(GoalSpecSchema).array()).or('null'),
  'metric_directions?': type(type(MetricDirectionSpecSchema).array()).or('null'),
})

export type EvaluatorV2Schema = typeof EvaluatorV2Schema.infer

export const SystemV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  name: 'string',
  params: type({ '[string]': 'string | number.integer | number | boolean' }),
  'kind?': 'string',
  'spec?': type(type({ '[string]': JsonValueSchema })).or('null'),
})

export type SystemV2Schema = typeof SystemV2Schema.infer

export const RunOptimizationRefSchema = type({
  optimization_id: 'string.uuid',
  name: 'string',
}).describe(
  'Typed run→optimization back-ref, derived at read from the optimization_run link.\n\nNot stored on the run (single source of truth = optimization_run); lets a run row show\nits optimization (id + name) without an extra request per run.',
)

export type RunOptimizationRefSchema = typeof RunOptimizationRefSchema.infer

export const EvaluationRunV2ResponseSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  evaluation_id: 'string.uuid',
  name: 'string',
  description: 'string | null',
  tags: 'string[]',
  metadata_: type({ '[string]': JsonValueSchema }),
  num_generations: 'number.integer',
  'run_info?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'status?': 'string',
  'record_count?': type('number.integer | null').describe(
    'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
  ),
  'failed_record_count?': type('number.integer | null').describe(
    'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
  ),
  'dataset_id?': 'string.uuid | null',
  'dataset_query?': type(DatasetQuerySchema).or('null'),
  evaluators: type(EvaluatorV2Schema).array(),
  'run_evaluators?': type(EvaluatorV2Schema).array(),
  'system?': type(SystemV2Schema).or('null'),
  'statistics?': type({ '[string]': EvaluatorStatisticsSchema }),
  'goal_results?': type({ '[string]': GoalResultSchema }),
  'passed?': 'boolean | null',
  'run_scores?': type({ '[string]': EvaluationRunRunScoreV2Schema }),
  'optimization?': type(RunOptimizationRefSchema).or('null'),
})

export type EvaluationRunV2ResponseSchema = typeof EvaluationRunV2ResponseSchema.infer

export const RunEvaluationSummarySchema = type({
  id: 'string.uuid',
  name: 'string',
  slug: 'string',
})

export type RunEvaluationSummarySchema = typeof RunEvaluationSummarySchema.infer

export const RunProjectSummarySchema = type({ id: 'string.uuid', name: 'string', slug: 'string' })

export type RunProjectSummarySchema = typeof RunProjectSummarySchema.infer

export const EvaluationRunV2WithRefsResponseSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  evaluation_id: 'string.uuid',
  name: 'string',
  description: 'string | null',
  tags: 'string[]',
  metadata_: type({ '[string]': JsonValueSchema }),
  num_generations: 'number.integer',
  'run_info?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'status?': 'string',
  'record_count?': type('number.integer | null').describe(
    'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
  ),
  'failed_record_count?': type('number.integer | null').describe(
    'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
  ),
  'dataset_id?': 'string.uuid | null',
  'dataset_query?': type(DatasetQuerySchema).or('null'),
  evaluators: type(EvaluatorV2Schema).array(),
  'run_evaluators?': type(EvaluatorV2Schema).array(),
  'system?': type(SystemV2Schema).or('null'),
  'statistics?': type({ '[string]': EvaluatorStatisticsSchema }),
  'goal_results?': type({ '[string]': GoalResultSchema }),
  'passed?': 'boolean | null',
  'run_scores?': type({ '[string]': EvaluationRunRunScoreV2Schema }),
  'optimization?': type(RunOptimizationRefSchema).or('null'),
  'evaluation?': type(RunEvaluationSummarySchema).or('null'),
  'project?': type(RunProjectSummarySchema).or('null'),
})

export type EvaluationRunV2WithRefsResponseSchema =
  typeof EvaluationRunV2WithRefsResponseSchema.infer

export const EvaluationV2Schema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  workspace_id: 'string.uuid',
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  project_id: 'string.uuid',
  name: 'string',
  slug: 'string',
  description: 'string | null',
  tags: 'string[]',
  metadata_: type({ '[string]': JsonValueSchema }),
  'is_favorite?': 'boolean',
})

export type EvaluationV2Schema = typeof EvaluationV2Schema.infer

export const PaginatedResultEvaluationV2Schema = type({
  'results?': type(EvaluationV2Schema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultEvaluationV2Schema = typeof PaginatedResultEvaluationV2Schema.infer

export const EvaluationsV2Schema = type({ evaluations: PaginatedResultEvaluationV2Schema })

export type EvaluationsV2Schema = typeof EvaluationsV2Schema.infer

export const PipelineConfigHeaderSchema = type({
  'value?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PipelineConfigHeaderSchema = typeof PipelineConfigHeaderSchema.infer

export const OTLPDestinationSchema = type({
  protocol: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  endpoint: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'insecure?': 'boolean',
  'headers?': type({ '[string]': PipelineConfigHeaderSchema }),
  '+': 'reject',
})

export type OTLPDestinationSchema = typeof OTLPDestinationSchema.infer

export const ExportDefinitionV1Schema = type({ destination: OTLPDestinationSchema, '+': 'reject' })

export type ExportDefinitionV1Schema = typeof ExportDefinitionV1Schema.infer

export const FloatConstraintsSchema = type({ 'min?': 'number | null', 'max?': 'number | null' })

export type FloatConstraintsSchema = typeof FloatConstraintsSchema.infer

export const GetLogFieldOptionsSchema = type({ options: 'string[] | null' })

export type GetLogFieldOptionsSchema = typeof GetLogFieldOptionsSchema.infer

export const MetricAggregationSchema = type(
  "'count' | 'count_distinct' | 'sum' | 'avg' | 'min' | 'max' | 'p50' | 'p90' | 'p95' | 'p99'",
)

export type MetricAggregationSchema = typeof MetricAggregationSchema.infer

export const OtelFieldDefinitionSchema = type({
  name: 'string',
  label: 'string',
  type: "'ENUM' | 'TEXT' | 'INT' | 'FLOAT' | 'BOOL' | 'TIMESTAMP' | 'ARRAY' | 'MAP'",
  'group?': 'string | null',
  'source_attribute_key?': type('string | null').describe(
    'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
  ),
  supported_operators: type(
    type.enumerated(
      'eq',
      'neq',
      'lt',
      'lte',
      'gt',
      'gte',
      'like',
      'ilike',
      'not_like',
      'not_ilike',
      'between',
      'not_between',
      'in',
      'not_in',
      'exists',
      'not_exists',
      'regexp',
      'not_regexp',
      'contains',
      'not_contains',
      'has',
      'hasAny',
      'hasAll',
      'hasToken',
    ),
  ).array(),
  supported_aggregations: type(MetricAggregationSchema).array(),
})

export type OtelFieldDefinitionSchema = typeof OtelFieldDefinitionSchema.infer

export const GetLogFieldsSchema = type({
  field_definitions: type(OtelFieldDefinitionSchema).array(),
})

export type GetLogFieldsSchema = typeof GetLogFieldsSchema.infer

export const GetLogSchema = type({
  customer_id: 'string',
  organization_id: 'string',
  workspace_id: 'string',
  user_id: 'string',
  'service_account_id?': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  trace_id: 'string',
  span_id: 'string',
  trace_flags: 'number.integer',
  severity_text: 'string',
  severity_number: 'number.integer',
  service_name: 'string',
  body: 'string',
  event_name: 'string',
  resource_schema_url: 'string',
  resource_attributes: type({ '[string]': 'string' }),
  scope_schema_url: 'string',
  scope_name: 'string',
  scope_version: 'string',
  scope_attributes: type({ '[string]': 'string' }),
  log_attributes: type({ '[string]': 'string' }),
})

export type GetLogSchema = typeof GetLogSchema.infer

export const FeedResultGetLogSchema = type({
  'results?': type(GetLogSchema).array(),
  'next?': 'string | null',
  'cursor?': 'string | null',
})

export type FeedResultGetLogSchema = typeof FeedResultGetLogSchema.infer

export const GetLogsSchema = type({ logs: FeedResultGetLogSchema })

export type GetLogsSchema = typeof GetLogsSchema.infer

export const OtelEnumFieldDefinitionSchema = type({
  name: 'string',
  label: 'string',
  'type?': "'ENUM'",
  'group?': 'string | null',
  'source_attribute_key?': type('string | null').describe(
    'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
  ),
  'constraints?': type(EnumConstraintsSchema).or('null'),
  supported_operators: type(
    type.enumerated(
      'eq',
      'neq',
      'lt',
      'lte',
      'gt',
      'gte',
      'like',
      'ilike',
      'not_like',
      'not_ilike',
      'between',
      'not_between',
      'in',
      'not_in',
      'exists',
      'not_exists',
      'regexp',
      'not_regexp',
      'contains',
      'not_contains',
      'has',
      'hasAny',
      'hasAll',
      'hasToken',
    ),
  ).array(),
  supported_aggregations: type(MetricAggregationSchema).array(),
})

export type OtelEnumFieldDefinitionSchema = typeof OtelEnumFieldDefinitionSchema.infer

export const OtelFloatFieldDefinitionSchema = type({
  name: 'string',
  label: 'string',
  'type?': "'FLOAT'",
  'group?': 'string | null',
  'source_attribute_key?': type('string | null').describe(
    'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
  ),
  'constraints?': type(FloatConstraintsSchema).or('null'),
  supported_operators: type(
    type.enumerated(
      'eq',
      'neq',
      'lt',
      'lte',
      'gt',
      'gte',
      'like',
      'ilike',
      'not_like',
      'not_ilike',
      'between',
      'not_between',
      'in',
      'not_in',
      'exists',
      'not_exists',
      'regexp',
      'not_regexp',
      'contains',
      'not_contains',
      'has',
      'hasAny',
      'hasAll',
      'hasToken',
    ),
  ).array(),
  supported_aggregations: type(MetricAggregationSchema).array(),
})

export type OtelFloatFieldDefinitionSchema = typeof OtelFloatFieldDefinitionSchema.infer

export const GetPipelineResultFieldsSchema = type({
  field_definitions: type(
    type(type(OtelEnumFieldDefinitionSchema).and({ type: "'ENUM'" })).or(
      type(OtelFloatFieldDefinitionSchema).and({ type: "'FLOAT'" }),
    ),
  ).array(),
})

export type GetPipelineResultFieldsSchema = typeof GetPipelineResultFieldsSchema.infer

export const PipelineResultSchema = type({
  trace_id: type('string').and(/^[0-9a-f]{32}$/),
  span_id: type('string').and(/^[0-9a-f]{16}$/),
  span_name: 'string',
  operation_name: 'string',
  tool_name: 'string',
  duration_ns: 'number.integer',
  evaluated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  judge_scores: type({ '[string]': 'number' }),
  judge_labels: type({ '[string]': 'string' }),
  judge_explanations: type({ '[string]': 'string' }),
})

export type PipelineResultSchema = typeof PipelineResultSchema.infer

export const FeedResultGetPipelineResultSchema = type({
  'results?': type(PipelineResultSchema).array(),
  'next?': 'string | null',
  'cursor?': 'string | null',
})

export type FeedResultGetPipelineResultSchema = typeof FeedResultGetPipelineResultSchema.infer

export const GetPipelineResultsSchema = type({
  pipeline_results: FeedResultGetPipelineResultSchema,
})

export type GetPipelineResultsSchema = typeof GetPipelineResultsSchema.infer

export const GetSpanEvaluationFieldOptionsSchema = type({ options: 'string[] | null' })

export type GetSpanEvaluationFieldOptionsSchema = typeof GetSpanEvaluationFieldOptionsSchema.infer

export const GetSpanEvaluationFieldsSchema = type({
  field_definitions: type(OtelFieldDefinitionSchema).array(),
})

export type GetSpanEvaluationFieldsSchema = typeof GetSpanEvaluationFieldsSchema.infer

export const GetSpanEvaluationSchema = type({
  customer_id: 'string',
  organization_id: 'string',
  workspace_id: 'string',
  user_id: 'string',
  'service_account_id?': 'string',
  trace_id: type('string').and(/^[0-9a-f]{32}$/),
  span_id: type('string').and(/^[0-9a-f]{16}$/),
  response_id: 'string',
  conversation_id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  evaluation_name: 'string',
  score_value: 'number',
  score_label: 'string',
  explanation: 'string',
  metadata: type({ '[string]': 'string' }),
})

export type GetSpanEvaluationSchema = typeof GetSpanEvaluationSchema.infer

export const FeedResultGetSpanEvaluationSchema = type({
  'results?': type(GetSpanEvaluationSchema).array(),
  'next?': 'string | null',
  'cursor?': 'string | null',
})

export type FeedResultGetSpanEvaluationSchema = typeof FeedResultGetSpanEvaluationSchema.infer

export const GetSpanEvaluationsSchema = type({
  span_evaluations: FeedResultGetSpanEvaluationSchema,
})

export type GetSpanEvaluationsSchema = typeof GetSpanEvaluationsSchema.infer

export const GetSpanFieldOptionsSchema = type({ options: 'string[] | null' })

export type GetSpanFieldOptionsSchema = typeof GetSpanFieldOptionsSchema.infer

export const GetSpanFieldsSchema = type({
  field_definitions: type(OtelFieldDefinitionSchema).array(),
})

export type GetSpanFieldsSchema = typeof GetSpanFieldsSchema.infer

export const GetSpanSchema = type({
  customer_id: 'string',
  organization_id: 'string',
  workspace_id: 'string',
  user_id: 'string',
  'service_account_id?': 'string',
  trace_id: type('string').and(/^[0-9a-f]{32}$/),
  span_id: type('string').and(/^[0-9a-f]{16}$/),
  parent_span_id: 'string',
  trace_state: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  duration_ns: 'number.integer',
  span_name: 'string',
  span_kind: 'string',
  service_name: 'string',
  status_code: "'Error' | 'Ok' | 'Unset'",
  status_message: 'string',
  error_type: 'string',
  operation_name: 'string',
  provider_name: 'string',
  request_model: 'string',
  response_model: 'string',
  response_id: 'string',
  output_type: 'string',
  conversation_id: 'string',
  data_source_id: 'string',
  agent_id: 'string',
  agent_name: 'string',
  agent_version: 'string',
  agent_description: 'string',
  workflow_name: 'string',
  prompt_name: 'string',
  tool_name: 'string',
  tool_type: 'string',
  tool_call_id: 'string',
  input_messages: 'string',
  output_messages: 'string',
  system_instructions: 'string',
  tool_definitions: 'string',
  tool_call_arguments: 'string',
  tool_call_result: 'string',
  request_choice_count: 'number.integer',
  request_max_tokens: 'number.integer',
  request_temperature: 'number | null',
  request_top_p: 'number | null',
  request_top_k: 'number | null',
  request_presence_penalty: 'number | null',
  request_frequency_penalty: 'number | null',
  request_seed: 'number.integer',
  request_stop_sequences: 'string[]',
  request_encoding_formats: 'string[]',
  response_finish_reasons: 'string[]',
  usage_input_tokens: 'number.integer',
  usage_output_tokens: 'number.integer',
  usage_cache_read_input_tokens: 'number.integer',
  usage_cache_creation_input_tokens: 'number.integer',
  resource_attributes: type({ '[string]': 'string' }),
  span_attributes: type({ '[string]': 'string' }),
  scope_name: 'string',
  scope_version: 'string',
})

export type GetSpanSchema = typeof GetSpanSchema.infer

export const FeedResultGetSpanSchema = type({
  'results?': type(GetSpanSchema).array(),
  'next?': 'string | null',
  'cursor?': 'string | null',
})

export type FeedResultGetSpanSchema = typeof FeedResultGetSpanSchema.infer

export const GetSpansSchema = type({ spans: FeedResultGetSpanSchema })

export type GetSpansSchema = typeof GetSpansSchema.infer

export const GetTraceFieldOptionsSchema = type({ options: 'string[] | null' })

export type GetTraceFieldOptionsSchema = typeof GetTraceFieldOptionsSchema.infer

export const GetTraceFieldsSchema = type({
  field_definitions: type(OtelFieldDefinitionSchema).array(),
})

export type GetTraceFieldsSchema = typeof GetTraceFieldsSchema.infer

export const GetTraceSchema = type({
  customer_id: 'string',
  organization_id: 'string',
  workspace_id: 'string',
  user_id: 'string',
  'service_account_id?': 'string',
  trace_id: type('string').and(/^[0-9a-f]{32}$/),
  root_span_id: type('string').and(/^[0-9a-f]{16}$/),
  root_span_name: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  duration_ns: 'number.integer',
  service_name: 'string',
  environment: 'string',
  conversation_id: 'string',
  workflow_name: 'string',
  agent_id: 'string',
  agent_name: 'string',
  status_code: "'Error' | 'Unset'",
  error_count: 'number.integer',
  span_count: 'number.integer',
  gen_ai_span_count: 'number.integer',
  llm_call_count: 'number.integer',
  tool_call_count: 'number.integer',
  retrieval_count: 'number.integer',
  evaluation_count: 'number.integer',
  input_tokens: 'number.integer',
  output_tokens: 'number.integer',
  cache_read_input_tokens: 'number.integer',
  cache_creation_input_tokens: 'number.integer',
  models_used: 'string[]',
  tools_used: 'string[]',
  first_turn_last_input_message: 'string',
  first_turn_last_output_message: 'string',
  last_turn_last_input_message: 'string',
  last_turn_last_output_message: 'string',
})

export type GetTraceSchema = typeof GetTraceSchema.infer

export const FeedResultGetTraceSchema = type({
  'results?': type(GetTraceSchema).array(),
  'next?': 'string | null',
  'cursor?': 'string | null',
})

export type FeedResultGetTraceSchema = typeof FeedResultGetTraceSchema.infer

export const GetTracesSchema = type({ traces: FeedResultGetTraceSchema })

export type GetTracesSchema = typeof GetTracesSchema.infer

export const GranularitySchema = type(
  "'auto' | 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month'",
)

export type GranularitySchema = typeof GranularitySchema.infer

export const JudgeDefinitionV1Schema = type({
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  prompt: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters')),
  'temperature?': 'number >= 0 & number <= 1.5 | null',
  'top_p?': 'number > 0 & number <= 1 | null',
  'max_tokens?': 'number.integer >= 0 | null',
  'random_seed?': 'number.integer >= 0 | null',
  result_spec: EvaluationResultSpecSchema,
  'mapping?': type({ '[string]': 'string' }),
  'use_cache?': 'boolean',
  '+': 'reject',
}).describe('The fully materialized LLM judge behavior stored in a pipeline config.')

export type JudgeDefinitionV1Schema = typeof JudgeDefinitionV1Schema.infer

export const PaginatedResultEvaluationRunRecordV2ResponseSchema = type({
  'results?': type(EvaluationRunRecordV2ResponseSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultEvaluationRunRecordV2ResponseSchema =
  typeof PaginatedResultEvaluationRunRecordV2ResponseSchema.infer

export const ListEvaluationRunRecordsResponseSchema = type({
  records: PaginatedResultEvaluationRunRecordV2ResponseSchema,
})

export type ListEvaluationRunRecordsResponseSchema =
  typeof ListEvaluationRunRecordsResponseSchema.infer

export const PaginatedResultEvaluationRunV2ResponseSchema = type({
  'results?': type(EvaluationRunV2ResponseSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultEvaluationRunV2ResponseSchema =
  typeof PaginatedResultEvaluationRunV2ResponseSchema.infer

export const ListEvaluationRunsResponseSchema = type({
  runs: PaginatedResultEvaluationRunV2ResponseSchema,
})

export type ListEvaluationRunsResponseSchema = typeof ListEvaluationRunsResponseSchema.infer

export const OptimizationTrialObservationSchema = type({
  'observation_type?': 'string | null',
  'score?': 'number | null',
  'metadata?': type({ '[string]': JsonValueSchema }),
  run: EvaluationRunV2ResponseSchema,
})

export type OptimizationTrialObservationSchema = typeof OptimizationTrialObservationSchema.infer

export const OptimizationTrialWithObservationsSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  optimization_id: 'string.uuid',
  algorithm_trial_key: 'string',
  status: 'string',
  'parent_trial_id?': 'string.uuid | null',
  'hypothesis?': 'string | null',
  'resolution?': 'string | null',
  metadata_: type({ '[string]': JsonValueSchema }),
  'observations?': type(OptimizationTrialObservationSchema).array(),
})

export type OptimizationTrialWithObservationsSchema =
  typeof OptimizationTrialWithObservationsSchema.infer

export const PaginatedResultOptimizationTrialWithObservationsSchema = type({
  'results?': type(OptimizationTrialWithObservationsSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultOptimizationTrialWithObservationsSchema =
  typeof PaginatedResultOptimizationTrialWithObservationsSchema.infer

export const ListOptimizationTrialsResponseSchema = type({
  trials: PaginatedResultOptimizationTrialWithObservationsSchema,
})

export type ListOptimizationTrialsResponseSchema = typeof ListOptimizationTrialsResponseSchema.infer

export const OptimizationSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  project_id: 'string.uuid',
  'evaluation_id?': 'string.uuid | null',
  name: 'string',
  'description?': 'string | null',
  'steer?': 'string | null',
  'tags?': 'string[]',
  algorithm: 'string',
  status: 'string',
  source: 'string',
  'workflow_execution_id?': 'string | null',
  'workflow_run_id?': 'string | null',
  'objective_spec?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'config?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'outcome?': type(type({ '[string]': JsonValueSchema })).or('null'),
})

export type OptimizationSchema = typeof OptimizationSchema.infer

export const PaginatedResultOptimizationSchema = type({
  'results?': type(OptimizationSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultOptimizationSchema = typeof PaginatedResultOptimizationSchema.infer

export const ListOptimizationsResponseSchema = type({
  optimizations: PaginatedResultOptimizationSchema,
})

export type ListOptimizationsResponseSchema = typeof ListOptimizationsResponseSchema.infer

export const ScorerSummarySchema = type({
  slug: 'string',
  name: 'string',
  description: 'string | null',
  kind: ScorerKindSchema,
  is_ootb: 'boolean',
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ScorerSummarySchema = typeof ScorerSummarySchema.infer

export const PaginatedResultScorerSummarySchema = type({
  'results?': type(ScorerSummarySchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultScorerSummarySchema = typeof PaginatedResultScorerSummarySchema.infer

export const ListScorersResponseSchema = type({ scorers: PaginatedResultScorerSummarySchema })

export type ListScorersResponseSchema = typeof ListScorersResponseSchema.infer

export const MetricDefinitionSchema = type({
  measure: 'string',
  aggregation: MetricAggregationSchema,
})

export type MetricDefinitionSchema = typeof MetricDefinitionSchema.infer

export const ModerationDefinitionV1Schema = type({
  'model?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'target_attributes?': type('string[]').and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type ModerationDefinitionV1Schema = typeof ModerationDefinitionV1Schema.infer

export const ObservabilityErrorCodeSchema = type.enumerated(
  'UNKNOWN_ERROR',
  'VALIDATION_ERROR',
  'AUTH_FORBIDDEN',
  'AUTH_FORBIDDEN_NOT_WORKSPACE_ADMIN',
  'AUTH_FORBIDDEN_WORKSPACE_NOT_FOUND',
  'AUTH_FORBIDDEN_ROLE_NOT_FOUND',
  'AUTH_UNAUTHORIZED',
  'FEATURE_NOT_SUPPORTED',
  'FIELDS_BAD_REQUEST',
  'SEARCH_BAD_REQUEST',
  'DATABASE_ERROR',
  'DATABASE_TIMEOUT',
  'DATABASE_UNAVAILABLE',
  'DATABASE_QUERY_ERROR',
  'SEARCH_FILTER_TO_SQL_CONVERSION_ERROR',
  'JUDGE_CONVERSATION_FORMAT_ERROR',
  'JUDGE_MISTRAL_API_ERROR',
  'JUDGE_MISTRAL_API_TIMEOUT',
  'JUDGE_NAME_ALREADY_EXISTS',
  'JUDGE_NOT_FOUND',
  'JUDGE_DID_NOT_CHANGE',
  'JUDGE_WRITES_FROZEN',
  'DATASET_NOT_FOUND',
  'DATASET_TASK_NOT_FOUND',
  'DATASET_RECORD_NOT_FOUND',
  'DATASET_RECORD_ID_CONFLICT',
  'DATASET_RECORD_FORMAT_ERROR',
  'AGENT_NOT_FOUND',
  'AGENT_MISTRAL_API_ERROR',
  'EVALUATION_NOT_FOUND',
  'EVALUATION_CURRENTLY_RUNNING',
  'EVALUATION_RECORD_NOT_FOUND',
  'EVALUATION_RUN_NOT_FOUND',
  'EVALUATION_RUN_TRANSITION_IS_INVALID',
  'EVALUATION_RUN_TRANSITION_IS_RUNNING_ALREADY',
  'EVALUATION_RUN_TRANSITION_ERROR',
  'EVALUATION_RUN_OUTPUT_RECORD_CONFLICT',
  'EVALUATION_RUN_INPUT_RECORD_CONFLICT',
  'TEMPLATE_ERROR',
  'TEMPLATE_SYNTAX_ERROR',
  'PROJECT_NOT_FOUND',
  'PROJECT_NAME_ALREADY_EXISTS',
  'PIPELINE_CONFIG_NOT_FOUND',
  'PIPELINE_CONFIG_ALREADY_EXISTS',
  'DESTINATION_NOT_FOUND',
  'DESTINATION_ALREADY_EXISTS',
  'PIPELINE_NOT_FOUND',
  'PIPELINE_ALREADY_EXISTS',
  'SCORER_NOT_FOUND',
  'SCORER_ALREADY_EXISTS',
  'SCORER_CONFIG_KIND_MISMATCH',
  'EVALUATION_NAME_ALREADY_EXISTS',
  'OPTIMIZATION_NOT_FOUND',
  'OPTIMIZATION_TRIAL_KEY_ALREADY_EXISTS',
  'OPTIMIZATION_TRIAL_OBSERVATION_ALREADY_EXISTS',
  'TRACES_FILTER_QUERY_PARSE_ERROR',
  'TRACE_NOT_FOUND',
  'SPAN_NOT_FOUND',
  'OCSF_NOT_ENABLED',
)

export type ObservabilityErrorCodeSchema = typeof ObservabilityErrorCodeSchema.infer

export const ObservabilityErrorDetailSchema = type({
  message: 'string',
  error_code: type(ObservabilityErrorCodeSchema).or('null'),
})

export type ObservabilityErrorDetailSchema = typeof ObservabilityErrorDetailSchema.infer

export const ObservabilityErrorSchema = type({ detail: ObservabilityErrorDetailSchema })

export type ObservabilityErrorSchema = typeof ObservabilityErrorSchema.infer

export const OptimizationReferenceSchema = type({
  id: 'string.uuid',
  slug: 'string',
  name: 'string',
})

export type OptimizationReferenceSchema = typeof OptimizationReferenceSchema.infer

export const OptimizationDetailSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  project_id: 'string.uuid',
  'evaluation_id?': 'string.uuid | null',
  name: 'string',
  'description?': 'string | null',
  'steer?': 'string | null',
  'tags?': 'string[]',
  algorithm: 'string',
  status: 'string',
  source: 'string',
  'workflow_execution_id?': 'string | null',
  'workflow_run_id?': 'string | null',
  'objective_spec?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'config?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'outcome?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'evaluation?': type(OptimizationReferenceSchema).or('null'),
  'project?': type(OptimizationReferenceSchema).or('null'),
})

export type OptimizationDetailSchema = typeof OptimizationDetailSchema.infer

export const OrderByClauseSchema = type({ field: 'string', 'direction?': "'asc' | 'desc'" })

export type OrderByClauseSchema = typeof OrderByClauseSchema.infer

export const PipelineConfigScopeSchema = type("'workspace' | 'shared'")

export type PipelineConfigScopeSchema = typeof PipelineConfigScopeSchema.infer

export const PipelineKindSchema = type(
  "'detection-v1' | 'moderation-v1' | 'judge-v1' | 'export-v1'",
)

export type PipelineKindSchema = typeof PipelineKindSchema.infer

export const PipelineConfigDefinitionSchema = type(
  type(type(DetectionDefinitionV1Schema).or(ModerationDefinitionV1Schema)).or(
    JudgeDefinitionV1Schema,
  ),
).or(ExportDefinitionV1Schema)

export type PipelineConfigDefinitionSchema = typeof PipelineConfigDefinitionSchema.infer

export const PipelineConfigSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scope: PipelineConfigScopeSchema,
  workspace_id: 'string.uuid',
  name: 'string',
  slug: 'string',
  pipeline_kind: PipelineKindSchema,
  selectors: type(PipelineConfigSelectorSchema).array(),
  'sampling?': type(PipelineConfigSamplingSchema).or('null'),
  enabled: 'boolean',
  definition: PipelineConfigDefinitionSchema,
  'scorer_slug?': 'string | null',
  'scorer_version?': 'number.integer | null',
})

export type PipelineConfigSchema = typeof PipelineConfigSchema.infer

export const PipelineSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  workspace_id: 'string.uuid',
  name: 'string',
  slug: 'string',
  description: 'string | null',
  selectors: type(PipelineConfigSelectorSchema).array(),
  enabled: 'boolean',
  creator_id: 'string.uuid | null',
  pipeline_configs: type(PipelineConfigSchema).array(),
}).describe('Pipeline response schema. Pipelines are hard-deleted — no deleted_at field.')

export type PipelineSchema = typeof PipelineSchema.infer

export const PaginatedResultPipelineSchema = type({
  'results?': type(PipelineSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultPipelineSchema = typeof PaginatedResultPipelineSchema.infer

export const PipelinesResponseSchema = type({ pipelines: PaginatedResultPipelineSchema })

export type PipelinesResponseSchema = typeof PipelinesResponseSchema.infer

export const ProjectEvaluationSummarySchema = type({
  id: 'string.uuid',
  name: 'string',
  slug: 'string',
}).describe(
  "A lightweight evaluation reference embedded in the projects listing, so the client can render a\nproject's evaluations without firing one request per project.",
)

export type ProjectEvaluationSummarySchema = typeof ProjectEvaluationSummarySchema.infer

export const ProjectSchema = type({
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  workspace_id: 'string.uuid',
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  name: 'string',
  slug: 'string',
  description: 'string | null',
  'is_favorite?': 'boolean',
  'evaluations?': type(ProjectEvaluationSummarySchema).array(),
})

export type ProjectSchema = typeof ProjectSchema.infer

export const PaginatedResultProjectSchema = type({
  'results?': type(ProjectSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultProjectSchema = typeof PaginatedResultProjectSchema.infer

export const ProjectsSchema = type({ projects: PaginatedResultProjectSchema })

export type ProjectsSchema = typeof ProjectsSchema.infer

export const RunStatisticsResponseSchema = type({
  run_id: 'string.uuid',
  statistics: type({ '[string]': EvaluatorStatisticsSchema }),
  'goal_results?': type({ '[string]': GoalResultSchema }),
  'passed?': 'boolean | null',
})

export type RunStatisticsResponseSchema = typeof RunStatisticsResponseSchema.infer

export const PaginatedResultEvaluationRunV2WithRefsResponseSchema = type({
  'results?': type(EvaluationRunV2WithRefsResponseSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultEvaluationRunV2WithRefsResponseSchema =
  typeof PaginatedResultEvaluationRunV2WithRefsResponseSchema.infer

export const SearchAllEvaluationRunsResponseSchema = type({
  runs: PaginatedResultEvaluationRunV2WithRefsResponseSchema,
})

export type SearchAllEvaluationRunsResponseSchema =
  typeof SearchAllEvaluationRunsResponseSchema.infer

export const SpanDatasetSourceNamespaceSchema = type(
  "'span_attributes' | 'resource_attributes'",
).describe('Attribute maps that may supply dataset payload values.')

export type SpanDatasetSourceNamespaceSchema = typeof SpanDatasetSourceNamespaceSchema.infer

export const SpanDatasetSourceReferenceSchema = type({
  namespace: SpanDatasetSourceNamespaceSchema,
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Literal attribute dictionary key; dots do not denote a nested path.'),
})

export type SpanDatasetSourceReferenceSchema = typeof SpanDatasetSourceReferenceSchema.infer

export const SpanDatasetMappingSchema = type({
  target_field: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Literal top-level key to create in the dataset record payload.'),
  source_field: SpanDatasetSourceReferenceSchema,
})

export type SpanDatasetMappingSchema = typeof SpanDatasetMappingSchema.infer

export const SpanDatasetMappingContractSchema = type({
  version: '1',
  mappings: type(SpanDatasetMappingSchema).array(),
}).describe(
  'Mapping rules applied independently to every requested telemetry span.\n\nVersion 1 mappings are optional per span: a missing, null, blank-string, or empty-array\nsource omits the target key. JSON object and array strings become structured values;\nscalar-looking and malformed JSON strings remain strings.',
)

export type SpanDatasetMappingContractSchema = typeof SpanDatasetMappingContractSchema.infer

export const TelemetrySpanReferenceSchema = type({
  trace_id: type('string').and(/^[0-9a-f]{32}$/),
  span_id: type('string').and(/^[0-9a-f]{16}$/),
}).describe('Immutable provenance used to identify a telemetry span.')

export type TelemetrySpanReferenceSchema = typeof TelemetrySpanReferenceSchema.infer

export const TimeDimensionSchema = type({ 'granularity?': GranularitySchema })

export type TimeDimensionSchema = typeof TimeDimensionSchema.infer

export const UpdatePipelineRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ).or('null'),
  'selectors?': type(type(PipelineConfigSelectorSchema).array()).and(type('unknown[] >= 1')),
  'definitions?': type(type(LlmJudgeReferenceSchema).array()).and(type('unknown[] >= 1')),
  'enabled?': 'boolean',
})

export type UpdatePipelineRequestSchema = typeof UpdatePipelineRequestSchema.infer

export const AnnotationsSchema = type({
  'audience?': type(type("'user' | 'assistant'").array()).or('null'),
  'priority?': 'number >= 0 & number <= 1 | null',
  'lastModified?': 'string | null',
}).describe('Optional annotations the client can use to inform how objects are used or displayed.')

export type AnnotationsSchema = typeof AnnotationsSchema.infer

export const AudioContentSchema = type({
  'type?': "'audio'",
  data: 'string',
  mimeType: 'string',
  'annotations?': type(AnnotationsSchema).or('null'),
  '_meta?': 'unknown | null',
}).describe('Audio provided to or from an LLM.')

export type AudioContentSchema = typeof AudioContentSchema.infer

export const AuthDataSchema = type({
  client_id: 'string',
  'client_secret?': 'string | null',
  'client_scopes?': 'string[] | null',
})

export type AuthDataSchema = typeof AuthDataSchema.infer

export const AuthStatusSchema = type("'valid' | 'invalid' | 'error'")

export type AuthStatusSchema = typeof AuthStatusSchema.infer

export const AuthUrlResponseSchema = type({ auth_url: 'string', ttl: 'number.integer' })

export type AuthUrlResponseSchema = typeof AuthUrlResponseSchema.infer

export const AuthenticationTypeSchema = type(
  "'oauth2' | 'bearer' | 'none' | 'github_app' | 'slack_app'",
)

export type AuthenticationTypeSchema = typeof AuthenticationTypeSchema.infer

export const ConsumerTypeSchema = type("'user' | 'org' | 'workspace' | 'system'")

export type ConsumerTypeSchema = typeof ConsumerTypeSchema.infer

export const HTTPStatusSchema = type
  .enumerated(
    100,
    101,
    102,
    103,
    200,
    201,
    202,
    203,
    204,
    205,
    206,
    207,
    208,
    226,
    300,
    301,
    302,
    303,
    304,
    305,
    307,
    308,
    400,
    401,
    402,
    403,
    404,
    405,
    406,
    407,
    408,
    409,
    410,
    411,
    412,
    413,
    414,
    415,
    416,
    417,
    418,
    421,
    422,
    423,
    424,
    425,
    426,
    428,
    429,
    431,
    451,
    500,
    501,
    502,
    503,
    504,
    505,
    506,
    507,
    508,
    510,
    511,
  )
  .describe(
    'HTTP status codes and reason phrases\n\nStatus codes from the following RFCs are all observed:\n\n    * RFC 7231: Hypertext Transfer Protocol (HTTP/1.1), obsoletes 2616\n    * RFC 6585: Additional HTTP Status Codes\n    * RFC 3229: Delta encoding in HTTP\n    * RFC 4918: HTTP Extensions for WebDAV, obsoletes 2518\n    * RFC 5842: Binding Extensions to WebDAV\n    * RFC 7238: Permanent Redirect\n    * RFC 2295: Transparent Content Negotiation in HTTP\n    * RFC 2774: An HTTP Extension Framework\n    * RFC 7725: An HTTP Status Code to Report Legal Obstacles\n    * RFC 7540: Hypertext Transfer Protocol Version 2 (HTTP/2)\n    * RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)\n    * RFC 8297: An HTTP Status Code for Indicating Hints\n    * RFC 8470: Using Early Data in HTTP',
  )

export type HTTPStatusSchema = typeof HTTPStatusSchema.infer

export const CredentialsStatusErrorReasonSchema = type(
  "'oauth expired' | 'oauth near expiry' | 'empty credentials' | 'blank bearer token' | 'unparsable credentials' | 'you need to reconnect' | 'oauth refresh error' | 'MCP server unreachable' | 'MCP server timed out' | 'MCP server error' | 'unknown error'",
)

export type CredentialsStatusErrorReasonSchema = typeof CredentialsStatusErrorReasonSchema.infer

export const CredentialsStatusSchema = type({
  status_type: AuthStatusSchema,
  'last_checked_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'error_http_code?': type(HTTPStatusSchema).or('null'),
  'error_message?': type(CredentialsStatusErrorReasonSchema).or('null'),
})

export type CredentialsStatusSchema = typeof CredentialsStatusSchema.infer

export const AuthenticationConfigurationSchema = type({
  name: 'string',
  'title?': 'string | null',
  authentication_type: AuthenticationTypeSchema,
  scope: ConsumerTypeSchema,
  'status?': type(CredentialsStatusSchema).or('null'),
  'is_default?': 'boolean',
  'creator_id?': 'string.uuid | null',
})

export type AuthenticationConfigurationSchema = typeof AuthenticationConfigurationSchema.infer

export const ConnectorAuthenticationHeaderSchema = type({
  name: 'string',
  'is_required?': 'boolean',
  'is_secret?': 'boolean',
})

export type ConnectorAuthenticationHeaderSchema = typeof ConnectorAuthenticationHeaderSchema.infer

export const GlobalHeaderValueSchema = type({ 'is_secret?': 'boolean', value: 'string' }).describe(
  'Value of a connector-wide header. ``value`` is plaintext in memory so create\nround-trips and encryption-at-rest keep the real value; secrets are redacted only\non JSON serialization (API responses).',
)

export type GlobalHeaderValueSchema = typeof GlobalHeaderValueSchema.infer

export const Oauth2MetadataSecretsSchema = type({
  'client_id?': 'string | null',
  'client_secret?': 'string | null',
  'client_id_issued_at?': 'number.integer | null',
  'client_secret_expires_at?': 'number.integer | null',
}).describe(
  "OAuth2 client credentials stored alongside a connector's authentication method.\n\nUsed by OAuth2 and Slack App auth types for token exchange and refresh flows.\nContains the client credentials obtained during OAuth2 Dynamic Client Registration\nor provided at connector creation time.",
)

export type Oauth2MetadataSecretsSchema = typeof Oauth2MetadataSecretsSchema.infer

export const OAuthMetadataSourceSchema = type("'autodiscovery' | 'provided'").describe(
  "How a connector's OAuth server metadata was obtained.",
)

export type OAuthMetadataSourceSchema = typeof OAuthMetadataSourceSchema.infer

export const ExtendedOAuthServerMetadataSchema = type({
  issuer: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authorization_endpoint?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  token_endpoint: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'registration_endpoint?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'scopes_supported?': 'string[] | null',
  'response_types_supported?': 'string[]',
  'response_modes_supported?': 'string[] | null',
  'grant_types_supported?': 'string[] | null',
  'token_endpoint_auth_methods_supported?': 'string[] | null',
  'token_endpoint_auth_signing_alg_values_supported?': 'string[] | null',
  'service_documentation?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'ui_locales_supported?': 'string[] | null',
  'op_policy_uri?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'op_tos_uri?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'revocation_endpoint?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'revocation_endpoint_auth_methods_supported?': 'string[] | null',
  'revocation_endpoint_auth_signing_alg_values_supported?': 'string[] | null',
  'introspection_endpoint?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'introspection_endpoint_auth_methods_supported?': 'string[] | null',
  'introspection_endpoint_auth_signing_alg_values_supported?': 'string[] | null',
  'code_challenge_methods_supported?': 'string[] | null',
  'client_id_metadata_document_supported?': 'boolean | null',
  'authorization_response_iss_parameter_supported?': 'boolean | null',
  'authorization_grant_profiles_supported?': 'string[] | null',
  'x_source?': type(OAuthMetadataSourceSchema).or('null'),
  'x_resource_url?': 'string | null',
  'x_scope?': 'string | null',
}).describe(
  'Custom superset of RFC 8414 OAuth 2.0 Authorization Server Metadata.\n\nStored at connector creation time (provided for HTTP connectors, discovered via .well-known for MCP).\nMirrors the shape of .well-known/oauth-authorization-server responses.',
)

export type ExtendedOAuthServerMetadataSchema = typeof ExtendedOAuthServerMetadataSchema.infer

export const AuthenticationMethodCreateOrUpdateRequestSchema = type({
  method_type: AuthenticationTypeSchema.describe(
    'The type of authentication method (e.g. oauth2, bearer, none).',
  ),
  'headers?': type(type(ConnectorAuthenticationHeaderSchema).array())
    .or('null')
    .describe('Set of headers to connect to the connector'),
  'global_headers?': type({ '[string]': GlobalHeaderValueSchema }).describe(
    'Connector-wide headers keyed by header name, applied to every credential. Secret values are encrypted at rest and never returned in clear.',
  ),
  'oauth2_metadata_secrets?': type(Oauth2MetadataSecretsSchema)
    .or('null')
    .describe('New OAuth2 client credentials (client_id and client_secret).'),
  'oauth2_server_metadata?': type(ExtendedOAuthServerMetadataSchema)
    .or('null')
    .describe('New OAuth2 authorization server metadata.'),
})

export type AuthenticationMethodCreateOrUpdateRequestSchema =
  typeof AuthenticationMethodCreateOrUpdateRequestSchema.infer

export const BearerAuthMethodSchema = type({
  'method_type?': "'bearer'",
  'headers?': type(type(ConnectorAuthenticationHeaderSchema).array())
    .or('null')
    .describe('Optional additional headers sent with requests.'),
  '+': 'reject',
})

export type BearerAuthMethodSchema = typeof BearerAuthMethodSchema.infer

export const BlobResourceContentsSchema = type({
  uri: 'string',
  'mimeType?': 'string | null',
  '_meta?': 'unknown | null',
  blob: 'string',
}).describe('Binary contents of a resource.')

export type BlobResourceContentsSchema = typeof BlobResourceContentsSchema.infer

export const SamplingContextCapabilitySchema = type({}).describe(
  "Capability for context inclusion during sampling.\n\nIndicates support for non-'none' values in the includeContext parameter.\nSOFT-DEPRECATED: New implementations should use tools parameter instead.",
)

export type SamplingContextCapabilitySchema = typeof SamplingContextCapabilitySchema.infer

export const SamplingToolsCapabilitySchema = type({}).describe(
  'Capability indicating support for tool calling during sampling.\n\nWhen present in ClientCapabilities.sampling, indicates that the client\nsupports the tools and toolChoice parameters in sampling requests.',
)

export type SamplingToolsCapabilitySchema = typeof SamplingToolsCapabilitySchema.infer

export const SamplingCapabilitySchema = type({
  'context?': type(SamplingContextCapabilitySchema).or('null'),
  'tools?': type(SamplingToolsCapabilitySchema).or('null'),
}).describe('Sampling capability structure. Deprecated in 2026-07-28 (SEP-2577); shape unchanged.')

export type SamplingCapabilitySchema = typeof SamplingCapabilitySchema.infer

export const FormElicitationCapabilitySchema = type({}).describe(
  'Capability for form mode elicitation.',
)

export type FormElicitationCapabilitySchema = typeof FormElicitationCapabilitySchema.infer

export const UrlElicitationCapabilitySchema = type({}).describe(
  'Capability for URL mode elicitation (2025-11-25+).',
)

export type UrlElicitationCapabilitySchema = typeof UrlElicitationCapabilitySchema.infer

export const ElicitationCapabilitySchema = type({
  'form?': type(FormElicitationCapabilitySchema).or('null'),
  'url?': type(UrlElicitationCapabilitySchema).or('null'),
}).describe(
  'Capability for elicitation operations.\n\nClients must support at least one mode (form or url).',
)

export type ElicitationCapabilitySchema = typeof ElicitationCapabilitySchema.infer

export const RootsCapabilitySchema = type({ 'listChanged?': 'boolean | null' }).describe(
  'Capability for root operations.\n\nDeprecated in protocol 2026-07-28 (SEP-2577) but still carried there as an\nempty object (`list_changed` exists only through 2025-11-25).',
)

export type RootsCapabilitySchema = typeof RootsCapabilitySchema.infer

export const TasksListCapabilitySchema = type({}).describe(
  'Capability for tasks listing operations (2025-11-25 only).',
)

export type TasksListCapabilitySchema = typeof TasksListCapabilitySchema.infer

export const TasksCancelCapabilitySchema = type({}).describe(
  'Capability for tasks cancel operations (2025-11-25 only).',
)

export type TasksCancelCapabilitySchema = typeof TasksCancelCapabilitySchema.infer

export const TasksCreateMessageCapabilitySchema = type({}).describe(
  'Capability for task-augmented sampling/createMessage requests (2025-11-25 only).',
)

export type TasksCreateMessageCapabilitySchema = typeof TasksCreateMessageCapabilitySchema.infer

export const TasksSamplingCapabilitySchema = type({
  'createMessage?': type(TasksCreateMessageCapabilitySchema).or('null'),
}).describe('Capability for task-augmented sampling operations (2025-11-25 only).')

export type TasksSamplingCapabilitySchema = typeof TasksSamplingCapabilitySchema.infer

export const TasksCreateElicitationCapabilitySchema = type({}).describe(
  'Capability for task-augmented elicitation/create requests (2025-11-25 only).',
)

export type TasksCreateElicitationCapabilitySchema =
  typeof TasksCreateElicitationCapabilitySchema.infer

export const TasksElicitationCapabilitySchema = type({
  'create?': type(TasksCreateElicitationCapabilitySchema).or('null'),
}).describe('Capability for task-augmented elicitation operations (2025-11-25 only).')

export type TasksElicitationCapabilitySchema = typeof TasksElicitationCapabilitySchema.infer

export const ClientTasksRequestsCapabilitySchema = type({
  'sampling?': type(TasksSamplingCapabilitySchema).or('null'),
  'elicitation?': type(TasksElicitationCapabilitySchema).or('null'),
}).describe('Specifies which request types the client can augment with tasks (2025-11-25 only).')

export type ClientTasksRequestsCapabilitySchema = typeof ClientTasksRequestsCapabilitySchema.infer

export const ClientTasksCapabilitySchema = type({
  'list?': type(TasksListCapabilitySchema).or('null'),
  'cancel?': type(TasksCancelCapabilitySchema).or('null'),
  'requests?': type(ClientTasksRequestsCapabilitySchema).or('null'),
}).describe('Capability for client tasks operations (2025-11-25 only).')

export type ClientTasksCapabilitySchema = typeof ClientTasksCapabilitySchema.infer

export const ClientCapabilitiesSchema = type({
  'experimental?': type(type({ '[string]': 'unknown' })).or('null'),
  'sampling?': type(SamplingCapabilitySchema).or('null'),
  'elicitation?': type(ElicitationCapabilitySchema).or('null'),
  'roots?': type(RootsCapabilitySchema).or('null'),
  'extensions?': type(type({ '[string]': 'unknown' })).or('null'),
  'tasks?': type(ClientTasksCapabilitySchema).or('null'),
}).describe(
  'Capabilities a client may support.\n\nNot a closed set: any client can define additional capabilities. Sent once in\n`initialize` through 2025-11-25; per-request in `_meta` on 2026-07-28.',
)

export type ClientCapabilitiesSchema = typeof ClientCapabilitiesSchema.infer

export const CompletionsCapabilitySchema = type({}).describe(
  'Capability for completions operations.',
)

export type CompletionsCapabilitySchema = typeof CompletionsCapabilitySchema.infer

export const OAuth2ClientCredentialsInputSchema = type({
  grant_type: "'client_credentials'",
  client_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
  'client_secret?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
  ).or('null'),
  'client_certificate?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
  )
    .or('null')
    .describe('PEM X.509 certificate registered on the OAuth2 client, for private_key_jwt.'),
  'client_private_key?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
  )
    .or('null')
    .describe('Unencrypted PEM RSA private key matching client_certificate, for private_key_jwt.'),
  '+': 'reject',
})

export type OAuth2ClientCredentialsInputSchema = typeof OAuth2ClientCredentialsInputSchema.infer

export const ConnectionCredentialsInputSchema = type({
  'oauth?': type(OAuth2ClientCredentialsInputSchema).or('null'),
  'headers?': type(type({ '[string]': 'string' })).or('null'),
  'query_params?': type(type({ '[string]': 'string' })).or('null'),
  'bearer_token?': 'string | null',
  '+': 'reject',
})

export type ConnectionCredentialsInputSchema = typeof ConnectionCredentialsInputSchema.infer

export const ToolPropertiesSchema = type({ read_only: 'boolean | null' })

export type ToolPropertiesSchema = typeof ToolPropertiesSchema.infer

export const LogicalExpressionSchema = scope({
  ToolPropertiesSchema: ToolPropertiesSchema,
  LogicalExpressionSchema: {
    type: "'and' | 'or'",
    expressions: [
      [
        [
          ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
          '|',
          'LogicalExpressionSchema',
        ],
        '|',
        'ToolPropertiesSchema',
      ],
      '[]',
    ],
  },
}).export().LogicalExpressionSchema

export type LogicalExpressionSchema = typeof LogicalExpressionSchema.infer

export const ToolExecutionConfigurationSchema = type({
  'requires_confirmation?': type(
    type(
      type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or(LogicalExpressionSchema),
    ).or(ToolPropertiesSchema),
  ).or('null'),
  'skip_confirmation?': type(
    type(
      type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or(LogicalExpressionSchema),
    ).or(ToolPropertiesSchema),
  ).or('null'),
  'include?': 'string[] | null',
  'exclude?': 'string[] | null',
})

export type ToolExecutionConfigurationSchema = typeof ToolExecutionConfigurationSchema.infer

export const ConnectionPreferenceSchema = type({
  tool_configuration: ToolExecutionConfigurationSchema,
  'consumer_type?': type(ConsumerTypeSchema).or('null'),
  'http_proxy_enabled?': type('boolean | null').describe(
    'Whether raw HTTP calls through this connector are allowed at this level. Only applies to HTTP connectors: null when the level has no opinion, always the case for other connectors. False at any level switches them off for this level and the ones below.',
  ),
  'name?': type('string').describe(
    'Deprecated: always `default`, a connection holds a single preference.',
  ),
  'is_default?': type('boolean | null').describe('Deprecated: always `true`.'),
})

export type ConnectionPreferenceSchema = typeof ConnectionPreferenceSchema.infer

export const LoggingCapabilitySchema = type({}).describe('Capability for logging operations.')

export type LoggingCapabilitySchema = typeof LoggingCapabilitySchema.infer

export const PromptsCapabilitySchema = type({ 'listChanged?': 'boolean | null' }).describe(
  'Capability for prompts operations.',
)

export type PromptsCapabilitySchema = typeof PromptsCapabilitySchema.infer

export const ResourcesCapabilitySchema = type({
  'subscribe?': 'boolean | null',
  'listChanged?': 'boolean | null',
}).describe('Capability for resources operations.')

export type ResourcesCapabilitySchema = typeof ResourcesCapabilitySchema.infer

export const ToolsCapabilitySchema = type({ 'listChanged?': 'boolean | null' }).describe(
  'Capability for tools operations.',
)

export type ToolsCapabilitySchema = typeof ToolsCapabilitySchema.infer

export const TasksCallCapabilitySchema = type({}).describe(
  'Capability for task-augmented tools/call requests (2025-11-25 only).',
)

export type TasksCallCapabilitySchema = typeof TasksCallCapabilitySchema.infer

export const TasksToolsCapabilitySchema = type({
  'call?': type(TasksCallCapabilitySchema).or('null'),
}).describe('Capability for task-augmented tool operations (2025-11-25 only).')

export type TasksToolsCapabilitySchema = typeof TasksToolsCapabilitySchema.infer

export const ServerTasksRequestsCapabilitySchema = type({
  'tools?': type(TasksToolsCapabilitySchema).or('null'),
}).describe('Specifies which request types the server can augment with tasks (2025-11-25 only).')

export type ServerTasksRequestsCapabilitySchema = typeof ServerTasksRequestsCapabilitySchema.infer

export const ServerTasksCapabilitySchema = type({
  'list?': type(TasksListCapabilitySchema).or('null'),
  'cancel?': type(TasksCancelCapabilitySchema).or('null'),
  'requests?': type(ServerTasksRequestsCapabilitySchema).or('null'),
}).describe('Capability for server tasks operations (2025-11-25 only).')

export type ServerTasksCapabilitySchema = typeof ServerTasksCapabilitySchema.infer

export const ServerCapabilitiesSchema = type({
  'experimental?': type(type({ '[string]': 'unknown' })).or('null'),
  'logging?': type(LoggingCapabilitySchema).or('null'),
  'prompts?': type(PromptsCapabilitySchema).or('null'),
  'resources?': type(ResourcesCapabilitySchema).or('null'),
  'tools?': type(ToolsCapabilitySchema).or('null'),
  'completions?': type(CompletionsCapabilitySchema).or('null'),
  'extensions?': type(type({ '[string]': 'unknown' })).or('null'),
  'tasks?': type(ServerTasksCapabilitySchema).or('null'),
}).describe('Capabilities that a server may support. Not a closed set.')

export type ServerCapabilitiesSchema = typeof ServerCapabilitiesSchema.infer

export const MCPServerRepositorySchema = type({
  url: type('string').describe('Repository URL'),
  source: type('string').describe("Source identifier (e.g. 'github')"),
  'subfolder?': 'string | null',
}).describe('Source repository information (SEP-2127).')

export type MCPServerRepositorySchema = typeof MCPServerRepositorySchema.infer

export const MCPServerIconSchema = type({
  src: 'string',
  'mimeType?': 'string | null',
  'sizes?': 'string[] | null',
  'theme?': "'light' | 'dark' | null",
}).describe('An optionally-sized icon for display in a user interface (2025-11-25+).')

export type MCPServerIconSchema = typeof MCPServerIconSchema.infer

export const MCPServerRemoteHeaderSchema = type({
  name: type('string').describe('Header name'),
  description: type('string').describe('Human-readable description of the header'),
  'isRequired?': 'boolean | null',
  'isSecret?': 'boolean | null',
  'default?': 'string | null',
  'choices?': 'string[] | null',
}).describe('Header definition for a remote transport (SEP-2127).')

export type MCPServerRemoteHeaderSchema = typeof MCPServerRemoteHeaderSchema.infer

export const MCPServerAuthenticationRequirementSchema = type({
  required: type('boolean').describe('Whether authentication is mandatory'),
  'schemes?': type('string[]').describe("Supported schemes (e.g. ['bearer', 'oauth2'])"),
}).describe('Authentication requirements for a remote transport (SEP-2127).')

export type MCPServerAuthenticationRequirementSchema =
  typeof MCPServerAuthenticationRequirementSchema.infer

export const MCPServerRemoteSchema = type({
  type: type("'streamable-http' | 'sse'").describe('Transport type'),
  url: type('string').describe('Transport endpoint URL'),
  'supportedProtocolVersions?': 'string[] | null',
  'headers?': type(type(MCPServerRemoteHeaderSchema).array()).or('null'),
  'authentication?': type(MCPServerAuthenticationRequirementSchema).or('null'),
}).describe('Remote transport endpoint (SEP-2127).')

export type MCPServerRemoteSchema = typeof MCPServerRemoteSchema.infer

export const MCPResourceSchema = type({
  name: 'string',
  'title?': 'string | null',
  uri: 'string',
  'description?': 'string | null',
  'mimeType?': 'string | null',
  'size?': 'number.integer | null',
  'icons?': type(type(MCPServerIconSchema).array()).or('null'),
  'annotations?': type(AnnotationsSchema).or('null'),
  '_meta?': 'unknown | null',
  '+': 'delete',
})

export type MCPResourceSchema = typeof MCPResourceSchema.infer

export const ToolExecutionSchema = type({
  'taskSupport?': "'forbidden' | 'optional' | 'required' | null",
}).describe('Execution-related properties for a tool (2025-11-25 only).')

export type ToolExecutionSchema = typeof ToolExecutionSchema.infer

export const ToolAnnotationsSchema = type({
  'title?': 'string | null',
  'readOnlyHint?': 'boolean | null',
  'destructiveHint?': 'boolean | null',
  'idempotentHint?': 'boolean | null',
  'openWorldHint?': 'boolean | null',
}).describe(
  'Additional properties describing a Tool to clients.\n\nNOTE: all properties in ToolAnnotations are **hints**.\nThey are not guaranteed to provide a faithful description of\ntool behavior (including descriptive properties like `title`).\n\nClients should never make tool use decisions based on ToolAnnotations\nreceived from untrusted servers.',
)

export type ToolAnnotationsSchema = typeof ToolAnnotationsSchema.infer

export const MCPUIToolMetaSchema = type({
  'resourceUri?': 'string | null',
  'visibility?': type(type("'model' | 'app'").array()).or('null'),
  '+': 'delete',
}).describe('UI metadata for tools that reference UI resources.')

export type MCPUIToolMetaSchema = typeof MCPUIToolMetaSchema.infer

export const MCPSupportedLanguageSchema = type(
  "'en' | 'fr' | 'de' | 'es' | 'pl' | 'it' | 'ar' | 'pt-BR' | 'nl' | 'uk' | 'ko'",
)

export type MCPSupportedLanguageSchema = typeof MCPSupportedLanguageSchema.infer

export const TurbineToolLocaleSchema = type({
  'name?': type(type({ '[string]': 'string' })).or('null'),
  'description?': type(type({ '[string]': 'string' })).or('null'),
  'usage_sentence?': type(type({ '[string]': 'string' })).or('null'),
  'working_description?': type(type({ '[string]': 'string' })).or('null'),
  'done_description?': type(type({ '[string]': 'string' })).or('null'),
})

export type TurbineToolLocaleSchema = typeof TurbineToolLocaleSchema.infer

export const ToolTypeSchema = type("'rag' | 'image' | 'code' | 'event'")

export type ToolTypeSchema = typeof ToolTypeSchema.infer

export const TurbineToolMetaSchema = type({
  'locale?': type(TurbineToolLocaleSchema).or('null'),
  'tool_type?': type(ToolTypeSchema).or('null'),
  'timeout?': 'number | null',
  'private_execution?': 'boolean | null',
})

export type TurbineToolMetaSchema = typeof TurbineToolMetaSchema.infer

export const MCPToolMetaSchema = type({
  'ui?': type(MCPUIToolMetaSchema).or('null'),
  'ai.mistral/turbine?': type(TurbineToolMetaSchema).or('null'),
  '+': 'delete',
}).describe(
  'Typed _meta for MCP tools.\n\nOnly the \'ui\' field is typed. Other fields are allowed via extra="allow".',
)

export type MCPToolMetaSchema = typeof MCPToolMetaSchema.infer

export const MCPServerCardToolSchema = type({
  name: 'string',
  'title?': 'string | null',
  'description?': 'string | null',
  inputSchema: 'unknown',
  'execution?': type(ToolExecutionSchema).or('null'),
  'outputSchema?': 'unknown | null',
  'icons?': type(type(MCPServerIconSchema).array()).or('null'),
  'annotations?': type(ToolAnnotationsSchema).or('null'),
  '_meta?': type(MCPToolMetaSchema).or('null'),
  '+': 'delete',
})

export type MCPServerCardToolSchema = typeof MCPServerCardToolSchema.infer

export const PromptArgumentSchema = type({
  name: 'string',
  'title?': 'string | null',
  'description?': 'string | null',
  'required?': 'boolean | null',
}).describe('Describes an argument that a prompt can accept.')

export type PromptArgumentSchema = typeof PromptArgumentSchema.infer

export const MCPPromptSchema = type({
  name: 'string',
  'title?': 'string | null',
  'description?': 'string | null',
  'arguments?': type(type(PromptArgumentSchema).array()).or('null'),
  'icons?': type(type(MCPServerIconSchema).array()).or('null'),
  '_meta?': 'unknown | null',
  '+': 'delete',
})

export type MCPPromptSchema = typeof MCPPromptSchema.infer

export const ServerLocaleSchema = type({
  'name?': type(type({ '[string]': 'string' })).or('null'),
  'description?': type(type({ '[string]': 'string' })).or('null'),
  'usage_sentence?': type(type({ '[string]': 'string' })).or('null'),
  'working_description?': type(type({ '[string]': 'string' })).or('null'),
  'done_description?': type(type({ '[string]': 'string' })).or('null'),
})

export type ServerLocaleSchema = typeof ServerLocaleSchema.infer

export const TurbineMetaSchema = type({
  'system_prompt_name?': 'string | null',
  'locale?': type(ServerLocaleSchema).or('null'),
})

export type TurbineMetaSchema = typeof TurbineMetaSchema.infer

export const MCPServerCardMetaSchema = type({
  'ai.mistral/turbine?': type(TurbineMetaSchema).or('null'),
  '+': 'delete',
}).describe(
  'Typed _meta for MCP server cards.\n\nOnly the \'turbine\' field is typed. Other fields are allowed via extra="allow".',
)

export type MCPServerCardMetaSchema = typeof MCPServerCardMetaSchema.infer

export const MCPServerCardSchema = type({
  '$schema?': type('string | null').describe('URL to the JSON schema definition'),
  name: type('string').describe('Server identifier in reverse-DNS format with exactly one /'),
  version: type('string').describe('Server version (semantic versioning preferred)'),
  'capabilities?': ServerCapabilitiesSchema,
  'title?': 'string | null',
  'description?': 'string | null',
  'websiteUrl?': 'string | null',
  'repository?': type(MCPServerRepositorySchema).or('null'),
  'icons?': type(type(MCPServerIconSchema).array()).or('null'),
  'remotes?': type(type(MCPServerRemoteSchema).array()).or('null'),
  'requires?': type(ClientCapabilitiesSchema).or('null'),
  'resources?': type(type("'dynamic'").or(type(MCPResourceSchema).array())).or('null'),
  'tools?': type(type("'dynamic'").or(type(MCPServerCardToolSchema).array())).or('null'),
  'prompts?': type(type("'dynamic'").or(type(MCPPromptSchema).array())).or('null'),
  '_meta?': type(MCPServerCardMetaSchema).or('null'),
  '+': 'delete',
})

export type MCPServerCardSchema = typeof MCPServerCardSchema.infer

export const ResourceVisibilitySchema = type(
  "'shared_global' | 'shared_org' | 'shared_workspace' | 'private'",
)

export type ResourceVisibilitySchema = typeof ResourceVisibilitySchema.infer

export const ConnectorSupportedLanguageSchema = type(
  "'en' | 'fr' | 'ar' | 'es' | 'de' | 'pl' | 'pt-BR' | 'it' | 'nl' | 'uk' | 'ko'",
)

export type ConnectorSupportedLanguageSchema = typeof ConnectorSupportedLanguageSchema.infer

export const ConnectorLocaleSchema = type({
  name: type({ '[string]': 'string' }),
  description: type({ '[string]': 'string' }),
  usage_sentence: type({ '[string]': 'string' }),
})

export type ConnectorLocaleSchema = typeof ConnectorLocaleSchema.infer

export const OAuth2GrantTypeSchema = type("'authorization_code' | 'client_credentials'")

export type OAuth2GrantTypeSchema = typeof OAuth2GrantTypeSchema.infer

export const OAuth2TokenEndpointAuthMethodSchema = type(
  "'client_secret_post' | 'client_secret_basic' | 'private_key_jwt'",
)

export type OAuth2TokenEndpointAuthMethodSchema = typeof OAuth2TokenEndpointAuthMethodSchema.infer

export const PublicAuthenticationMethodSchema = type({
  method_type: AuthenticationTypeSchema,
  'headers?': type(type(ConnectorAuthenticationHeaderSchema).array()).or('null'),
  'global_headers?': type({ '[string]': GlobalHeaderValueSchema }),
  'has_default_credentials?': type('boolean').describe(
    'Deprecated: we removed the concept of connector level default credentials. Always false.',
  ),
  'grant_type?': type(OAuth2GrantTypeSchema).or('null'),
  'token_endpoint_auth_method?': type(OAuth2TokenEndpointAuthMethodSchema).or('null'),
  'oauth2_server_metadata?': type(ExtendedOAuthServerMetadataSchema).or('null'),
}).describe('Public view of an authentication method, without secrets.')

export type PublicAuthenticationMethodSchema = typeof PublicAuthenticationMethodSchema.infer

export const ConnectorToolLocaleSchema = type({
  name: type({ '[string]': 'string' }),
  description: type({ '[string]': 'string' }),
  usage_sentence: type({ '[string]': 'string' }),
})

export type ConnectorToolLocaleSchema = typeof ConnectorToolLocaleSchema.infer

export const ExecutionConfigSchema = type({ type: 'string', '+': 'delete' }).describe(
  'Not typed since mcp config can changed / not stable\nwe allow all extra fields and this is a dict\nTODO: once mcp is stable, we need to type this',
)

export type ExecutionConfigSchema = typeof ExecutionConfigSchema.infer

export const ConnectorToolSchema = type({
  id: 'string',
  name: 'string',
  description: 'string',
  'system_prompt?': 'string | null',
  'locale?': type(ConnectorToolLocaleSchema).or('null'),
  'jsonschema?': 'unknown | null',
  execution_config: type(ExecutionConfigSchema).or('null'),
  visibility: ResourceVisibilitySchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'active?': 'boolean | null',
})

export type ConnectorToolSchema = typeof ConnectorToolSchema.infer

export const MCPConnectorSchema = type({
  id: 'string.uuid',
  name: 'string',
  'title?': 'string | null',
  description: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'server?': 'string | null',
  'icon_url?': 'string | null',
  'server_card?': type(MCPServerCardSchema).or('null'),
  'owner_id?': 'string | null',
  owner_type: ConsumerTypeSchema,
  visibility: ResourceVisibilitySchema,
  'creator_id?': 'string | null',
  'locale?': type(ConnectorLocaleSchema).or('null'),
  'system_prompt?': 'string | null',
  'supported_auth_methods?': type(type(PublicAuthenticationMethodSchema).array()).or('null'),
  'connection_preferences?': type(type(ConnectionPreferenceSchema).array()).or('null'),
  'connection_credentials?': type(type(AuthenticationConfigurationSchema).array()).or('null'),
  'blocked_by?': type(ConsumerTypeSchema).array(),
  private_tool_execution: 'boolean',
  supports_mcp: type('boolean').describe(
    'Whether this connector exposes an MCP-compatible tool interface.',
  ),
  'mistral?': 'boolean',
  'is_authenticated?': 'boolean | null',
  'tools?': type(type(ConnectorToolSchema).array()).or('null'),
  protocol: "'mcp'",
})

export type MCPConnectorSchema = typeof MCPConnectorSchema.infer

export const OpenApiUrlSourceSchema = type({
  'type?': "'url'",
  url: type('string').describe(
    'The URL the spec was downloaded from, without its userinfo, query string and fragment.',
  ),
})

export type OpenApiUrlSourceSchema = typeof OpenApiUrlSourceSchema.infer

export const OpenApiFileSourceSchema = type({
  'type?': "'file'",
  filename: type('string').describe('The name of the uploaded file.'),
})

export type OpenApiFileSourceSchema = typeof OpenApiFileSourceSchema.infer

export const OpenApiSpecSourceSchema = type(type(OpenApiUrlSourceSchema).and({ type: "'url'" })).or(
  type(OpenApiFileSourceSchema).and({ type: "'file'" }),
)

export type OpenApiSpecSourceSchema = typeof OpenApiSpecSourceSchema.infer

export const ConnectorOpenApiSpecSchema = type({
  source: type(OpenApiSpecSourceSchema)
    .or('null')
    .describe(
      'Where the spec came from. Null when unknown, e.g. a file uploaded without a name, or hidden, e.g. on Mistral connectors.',
    ),
})

export type ConnectorOpenApiSpecSchema = typeof ConnectorOpenApiSpecSchema.infer

export const HTTPConnectorSchema = type({
  id: 'string.uuid',
  name: 'string',
  'title?': 'string | null',
  description: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'server?': 'string | null',
  'icon_url?': 'string | null',
  'server_card?': type(MCPServerCardSchema).or('null'),
  'owner_id?': 'string | null',
  owner_type: ConsumerTypeSchema,
  visibility: ResourceVisibilitySchema,
  'creator_id?': 'string | null',
  'locale?': type(ConnectorLocaleSchema).or('null'),
  'system_prompt?': 'string | null',
  'supported_auth_methods?': type(type(PublicAuthenticationMethodSchema).array()).or('null'),
  'connection_preferences?': type(type(ConnectionPreferenceSchema).array()).or('null'),
  'connection_credentials?': type(type(AuthenticationConfigurationSchema).array()).or('null'),
  'blocked_by?': type(ConsumerTypeSchema).array(),
  private_tool_execution: 'boolean',
  supports_mcp: type('boolean').describe(
    'Whether this connector exposes an MCP-compatible tool interface.',
  ),
  'mistral?': 'boolean',
  'is_authenticated?': 'boolean | null',
  'tools?': type(type(ConnectorToolSchema).array()).or('null'),
  protocol: "'http'",
  'openapi_spec?': type(ConnectorOpenApiSpecSchema)
    .or('null')
    .describe('The OpenAPI spec the connector tools are converted from. Null when it has none.'),
})

export type HTTPConnectorSchema = typeof HTTPConnectorSchema.infer

export const ConnectorSchema = type(type(MCPConnectorSchema).and({ protocol: "'mcp'" })).or(
  type(HTTPConnectorSchema).and({ protocol: "'http'" }),
)

export type ConnectorSchema = typeof ConnectorSchema.infer

export const ConnectorErrorCodeSchema = type(
  "'connectors_count_limit_reached' | 'credentials_rejected' | 'server_unreachable' | 'custom_connectors_disabled' | 'connector_in_another_workspace' | 'connection_in_another_workspace'",
)

export type ConnectorErrorCodeSchema = typeof ConnectorErrorCodeSchema.infer

export const ConnectorErrorResponseSchema = type({
  detail: 'string',
  'code?': type(ConnectorErrorCodeSchema).or('null'),
})

export type ConnectorErrorResponseSchema = typeof ConnectorErrorResponseSchema.infer

export const OAuth2AuthorizationCodeAuthMethodSchema = type({
  'method_type?': "'oauth2'",
  'headers?': type(type(ConnectorAuthenticationHeaderSchema).array())
    .or('null')
    .describe('Optional headers sent with requests for this auth method.'),
  'grant_type?': "'authorization_code'",
  auth_data: AuthDataSchema.describe(
    'OAuth2 client credentials (client_id required; client_secret optional for PKCE flows).',
  ),
  'oauth2_server_metadata?': type(ExtendedOAuthServerMetadataSchema)
    .or('null')
    .describe('OAuth2 authorization server metadata (endpoints, scopes_supported, ...).'),
  'token_endpoint_auth_method?': type(
    "'client_secret_post' | 'client_secret_basic' | null",
  ).describe(
    'How the client secret is sent to the token endpoint: in the request body (client_secret_post) or in an HTTP Basic header (client_secret_basic). Defaults to client_secret_post.',
  ),
  '+': 'reject',
})

export type OAuth2AuthorizationCodeAuthMethodSchema =
  typeof OAuth2AuthorizationCodeAuthMethodSchema.infer

export const OAuth2ClientCredentialsAuthMethodSchema = type({
  'method_type?': "'oauth2'",
  'headers?': type(type(ConnectorAuthenticationHeaderSchema).array())
    .or('null')
    .describe('Optional headers sent with requests for this auth method.'),
  grant_type: "'client_credentials'",
  token_endpoint_auth_method: OAuth2TokenEndpointAuthMethodSchema,
  oauth2_server_metadata: ExtendedOAuthServerMetadataSchema.describe(
    'OAuth2 authorization server metadata (endpoints, scopes_supported, ...).',
  ),
  '+': 'reject',
})

export type OAuth2ClientCredentialsAuthMethodSchema =
  typeof OAuth2ClientCredentialsAuthMethodSchema.infer

export const OAuth2AuthMethodSchema = type(
  type(OAuth2AuthorizationCodeAuthMethodSchema).and({ grant_type: "'authorization_code'" }),
).or(type(OAuth2ClientCredentialsAuthMethodSchema).and({ grant_type: "'client_credentials'" }))

export type OAuth2AuthMethodSchema = typeof OAuth2AuthMethodSchema.infer

export const NoneAuthMethodSchema = type({
  'method_type?': "'none'",
  'headers?': type(type(ConnectorAuthenticationHeaderSchema).array())
    .or('null')
    .describe('Headers whose values must be provided as credentials.'),
  '+': 'reject',
})

export type NoneAuthMethodSchema = typeof NoneAuthMethodSchema.infer

export const ConnectorMCPPublicUpdateSchema = type({
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional human-readable title for the connector.'),
  'name?': type('string | null').describe('The name of the connector.'),
  'description?': type('string | null').describe('The description of the connector.'),
  'icon_url?': type('string | null').describe(
    'The optional url of the icon you want to associate to the connector.',
  ),
  'server?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  )
    .or('null')
    .describe(
      'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
    ),
  'auth_methods?': type(
    type(
      type(
        type(
          type(type(OAuth2AuthMethodSchema).and({ method_type: "'oauth2'" })).or(
            type(BearerAuthMethodSchema).and({ method_type: "'bearer'" }),
          ),
        ).or(type(NoneAuthMethodSchema).and({ method_type: "'none'" })),
      ).or(AuthenticationMethodCreateOrUpdateRequestSchema),
    ).array(),
  )
    .or('null')
    .describe('Authentication methods supported by the connector.'),
  'protocol?': "'mcp'",
  'system_prompt?': type('string | null').describe('Optional system prompt for the connector.'),
  '+': 'reject',
})

export type ConnectorMCPPublicUpdateSchema = typeof ConnectorMCPPublicUpdateSchema.infer

export const ConnectorsQueryFiltersSchema = type({
  'supports_mcp?': type('boolean | null').describe(
    'Filter connectors by whether they expose an MCP-compatible tool interface.',
  ),
})

export type ConnectorsQueryFiltersSchema = typeof ConnectorsQueryFiltersSchema.infer

export const CredentialsCreateOrUpdateSchema = type({
  name: type('string').describe(
    'Name of the credentials. Use this name to access or modify your credentials.',
  ),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Human-readable title for the credentials.'),
  'is_default?': type('boolean | null').describe(
    'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
  ),
  'credentials?': type(ConnectionCredentialsInputSchema)
    .or('null')
    .describe(
      'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
    ),
}).describe('Request to create or update credentials for a connector.')

export type CredentialsCreateOrUpdateSchema = typeof CredentialsCreateOrUpdateSchema.infer

export const CredentialsResponseSchema = type({
  credentials: type(AuthenticationConfigurationSchema).array(),
  'connector_preset_credentials_for_auth?': type(AuthenticationTypeSchema).array(),
})

export type CredentialsResponseSchema = typeof CredentialsResponseSchema.infer

export const TextResourceContentsSchema = type({
  uri: 'string',
  'mimeType?': 'string | null',
  '_meta?': 'unknown | null',
  text: 'string',
}).describe('Text contents of a resource.')

export type TextResourceContentsSchema = typeof TextResourceContentsSchema.infer

export const EmbeddedResourceSchema = type({
  'type?': "'resource'",
  resource: type(TextResourceContentsSchema).or(BlobResourceContentsSchema),
  'annotations?': type(AnnotationsSchema).or('null'),
  '_meta?': 'unknown | null',
}).describe(
  'The contents of a resource, embedded into a prompt or tool call result.\n\nIt is up to the client how best to render embedded resources for the benefit\nof the LLM and/or the user.',
)

export type EmbeddedResourceSchema = typeof EmbeddedResourceSchema.infer

export const ImageContentSchema = type({
  'type?': "'image'",
  data: 'string',
  mimeType: 'string',
  'annotations?': type(AnnotationsSchema).or('null'),
  '_meta?': 'unknown | null',
}).describe('An image provided to or from an LLM.')

export type ImageContentSchema = typeof ImageContentSchema.infer

export const MCPToolSchema = type({
  name: 'string',
  'title?': 'string | null',
  'description?': 'string | null',
  inputSchema: 'unknown',
  'execution?': type(ToolExecutionSchema).or('null'),
  'outputSchema?': 'unknown | null',
  'icons?': type(type(MCPServerIconSchema).array()).or('null'),
  'annotations?': type(ToolAnnotationsSchema).or('null'),
  '_meta?': type(MCPToolMetaSchema).or('null'),
  '+': 'delete',
})

export type MCPToolSchema = typeof MCPToolSchema.infer

export const MessageResponseSchema = type({ message: 'string' })

export type MessageResponseSchema = typeof MessageResponseSchema.infer

export const PaginationResponseSchema = type({
  'next_cursor?': 'string | null',
  page_size: 'number.integer',
})

export type PaginationResponseSchema = typeof PaginationResponseSchema.infer

export const PaginatedConnectorsSchema = type({
  items: type(ConnectorSchema).array(),
  pagination: PaginationResponseSchema,
})

export type PaginatedConnectorsSchema = typeof PaginatedConnectorsSchema.infer

export const PublicResourceVisibilitySchema = type(
  "'shared_org' | 'shared_workspace' | 'private'",
).describe('Connector visibility options.')

export type PublicResourceVisibilitySchema = typeof PublicResourceVisibilitySchema.infer

export const ResourceLinkSchema = type({
  name: 'string',
  'title?': 'string | null',
  uri: 'string',
  'description?': 'string | null',
  'mimeType?': 'string | null',
  'size?': 'number.integer | null',
  'icons?': type(type(MCPServerIconSchema).array()).or('null'),
  'annotations?': type(AnnotationsSchema).or('null'),
  '_meta?': 'unknown | null',
  'type?': "'resource_link'",
}).describe(
  'A resource that the server is capable of reading, included in a prompt or tool call result.\n\nNote: resource links returned by tools are not guaranteed to appear in the results of `resources/list` requests.',
)

export type ResourceLinkSchema = typeof ResourceLinkSchema.infer

export const TextContentSchema = type({
  'type?': "'text'",
  text: 'string',
  'annotations?': type(AnnotationsSchema).or('null'),
  '_meta?': 'unknown | null',
}).describe('Text provided to or from an LLM.')

export type TextContentSchema = typeof TextContentSchema.infer

export const AmazonConnectContactSchema = type({
  type: "'amazon_connect'",
  context_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Amazon Connect session context ID.'),
  'instance_arn?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'instance_id?': 'string | null',
  'contact_arn?': 'string | null',
  'contact_id?': 'string | null',
  'caller_number?': 'string | null',
  'called_number?': 'string | null',
  'channel?': 'string | null',
}).describe('Contact metadata recorded when Amazon Connect starts a session.')

export type AmazonConnectContactSchema = typeof AmazonConnectContactSchema.infer

export const AudioLLMConfigSchema = type({ 'model?': 'string' })

export type AudioLLMConfigSchema = typeof AudioLLMConfigSchema.infer

export const AudioTTSConfigSchema = type({
  'model?': 'string',
  'voice_id?': 'string',
  'expressiveness?': 'number >= 1 & number <= 5 | null',
})

export type AudioTTSConfigSchema = typeof AudioTTSConfigSchema.infer

export const AudioTurnDetectionConfigSchema = type({
  'start_threshold?': 'number >= 0 & number <= 1 | null',
  'eager_end_threshold?': 'number >= 0 & number <= 1 | null',
  'end_threshold?': 'number >= 0 & number <= 1 | null',
  'min_silence_ms?': 'number.integer >= 0 | null',
  'end_timeout_ms?': 'number.integer >= 0 | null',
})

export type AudioTurnDetectionConfigSchema = typeof AudioTurnDetectionConfigSchema.infer

export const AudioSTTConfigSchema = type({
  'model?': 'string',
  'language?': type(type('string').and(/^[a-z]{2}$/)).or('null'),
  'context_bias?': 'string[] | null',
  'target_streaming_delay_ms?': 'number.integer >= 80 & number.integer <= 1200 | null',
  'turn_detection?': type(AudioTurnDetectionConfigSchema).or('null'),
})

export type AudioSTTConfigSchema = typeof AudioSTTConfigSchema.infer

export const AudioInactivityConfigSchema = type({
  timeout_ms: 'number.integer >= 1000 & number.integer <= 300000',
  'messages?': type(
    type(
      type('string')
        .and(/\S/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
    ).array(),
  ).and(type('unknown[] <= 5')),
  max_reminders: 'number.integer >= 1 & number.integer <= 10',
})

export type AudioInactivityConfigSchema = typeof AudioInactivityConfigSchema.infer

export const AudioTurnConfigSchema = type({
  'allow_interruptions?': 'boolean',
  'inactivity?': type(AudioInactivityConfigSchema).or('null'),
})

export type AudioTurnConfigSchema = typeof AudioTurnConfigSchema.infer

export const StaticToolFillerSchema = type({
  'type?': "'static'",
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  '+': 'reject',
})

export type StaticToolFillerSchema = typeof StaticToolFillerSchema.infer

export const GeneratedToolFillerSchema = type({
  'type?': "'generated'",
  'instructions?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  ).or('null'),
  'fallback?': type(type(StaticToolFillerSchema).and({ type: "'static'" })).or('null'),
  '+': 'reject',
}).describe(
  "A filler the model writes for each call, in the user's language.\n\n`instructions` guide what it says. `fallback` is spoken when it writes none;\nwithout one, the call is silent.",
)

export type GeneratedToolFillerSchema = typeof GeneratedToolFillerSchema.infer

export const VoiceAgentWebSearchToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'web_search'",
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  '+': 'reject',
})

export type VoiceAgentWebSearchToolSchema = typeof VoiceAgentWebSearchToolSchema.infer

export const VoiceAgentDocumentLibraryToolSchema = type({
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'type?': "'document_library'",
  library_ids: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Ids of the library in which to search.'),
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  '+': 'reject',
})

export type VoiceAgentDocumentLibraryToolSchema = typeof VoiceAgentDocumentLibraryToolSchema.infer

export const VoiceAgentCustomConnectorSchema = type({
  'type?': "'connector'",
  connector_id: 'string',
  'authorization?': type(
    type(type(OAuth2TokenAuthSchema).and({ type: "'oauth2-token'" })).or(
      type(APIKeyAuthSchema).and({ type: "'api-key'" }),
    ),
  )
    .or('null')
    .describe(
      'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
    ),
  'tool_configuration?': type(ToolConfigurationSchema).or('null'),
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  '+': 'reject',
})

export type VoiceAgentCustomConnectorSchema = typeof VoiceAgentCustomConnectorSchema.infer

export const FunctionRequestSchema = type({
  name: type('string').and(/^[a-zA-Z0-9_-]{1,64}$/),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'strict?': 'boolean',
  parameters: 'unknown',
  '+': 'reject',
})

export type FunctionRequestSchema = typeof FunctionRequestSchema.infer

export const VoiceAgentFunctionToolRequestSchema = type({
  'type?': "'function'",
  function: FunctionRequestSchema,
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  'timeout_ms?': 'number.integer >= 1 & number.integer <= 4294967295 | null',
  '+': 'reject',
})

export type VoiceAgentFunctionToolRequestSchema = typeof VoiceAgentFunctionToolRequestSchema.infer

export const PhoneDestinationSchema = type({
  'type?': "'phone'",
  number: type('string').and(/^\+[1-9]\d{1,14}$/),
})

export type PhoneDestinationSchema = typeof PhoneDestinationSchema.infer

export const SipDestinationSchema = type({
  'type?': "'sip'",
  uri: type('string').and(/^sips?:[^\s@]+@[^\s@]+$/),
})

export type SipDestinationSchema = typeof SipDestinationSchema.infer

export const TransferTargetSchema = type({
  id: type('string').and(/^[a-z0-9][a-z0-9_-]{0,31}$/),
  condition: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  destination: type(type(PhoneDestinationSchema).and({ type: "'phone'" })).or(
    type(SipDestinationSchema).and({ type: "'sip'" }),
  ),
}).describe(
  'One allowed hand-off, chosen by the model through `id` alone.\n\nThe address never reaches the model: it only sees `id` and `condition`, so it\ncannot dial a near-miss of a real number.',
)

export type TransferTargetSchema = typeof TransferTargetSchema.infer

export const TransferCallToolSchema = type({
  'type?': "'transfer_call'",
  destinations: type(type(TransferTargetSchema).array()).and(type('1 <= unknown[] <= 10')),
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  '+': 'reject',
})

export type TransferCallToolSchema = typeof TransferCallToolSchema.infer

export const HangUpToolSchema = type({
  'type?': "'hang_up'",
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  '+': 'reject',
})

export type HangUpToolSchema = typeof HangUpToolSchema.infer

export const AudioAgentConfigurationRequestSchema = type({
  'llm?': AudioLLMConfigSchema,
  'tts?': AudioTTSConfigSchema,
  'stt?': AudioSTTConfigSchema,
  'turn?': AudioTurnConfigSchema,
  'instructions?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 32000 || ctx.mustBe('at most 32000 characters'),
    ),
  ).or('null'),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(VoiceAgentWebSearchToolSchema).and({ type: "'web_search'" })).or(
                  type(VoiceAgentDocumentLibraryToolSchema).and({ type: "'document_library'" }),
                ),
              ).or(type(VoiceAgentCustomConnectorSchema).and({ type: "'connector'" })),
            ).or(type(VoiceAgentFunctionToolRequestSchema).and({ type: "'function'" })),
          ).or(type(TransferCallToolSchema).and({ type: "'transfer_call'" })),
        ).or(type(HangUpToolSchema).and({ type: "'hang_up'" })),
      ).array(),
    ).and(type('unknown[] <= 32')),
  ).or('null'),
  'welcome_message?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
})

export type AudioAgentConfigurationRequestSchema = typeof AudioAgentConfigurationRequestSchema.infer

export const VoiceAgentFunctionToolSchema = type({
  'type?': "'function'",
  function: FunctionSchema,
  'filler?': type(
    type(type(StaticToolFillerSchema).and({ type: "'static'" })).or(
      type(GeneratedToolFillerSchema).and({ type: "'generated'" }),
    ),
  ).or('null'),
  'timeout_ms?': 'number.integer >= 1 & number.integer <= 4294967295 | null',
  '+': 'reject',
})

export type VoiceAgentFunctionToolSchema = typeof VoiceAgentFunctionToolSchema.infer

export const AudioAgentConfigurationResponseConfigSchema = type({
  llm: AudioLLMConfigSchema,
  tts: AudioTTSConfigSchema,
  stt: AudioSTTConfigSchema,
  turn: AudioTurnConfigSchema,
  'instructions?': 'string | null',
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(VoiceAgentWebSearchToolSchema).and({ type: "'web_search'" })).or(
                type(VoiceAgentDocumentLibraryToolSchema).and({ type: "'document_library'" }),
              ),
            ).or(type(VoiceAgentCustomConnectorSchema).and({ type: "'connector'" })),
          ).or(type(VoiceAgentFunctionToolSchema).and({ type: "'function'" })),
        ).or(type(TransferCallToolSchema).and({ type: "'transfer_call'" })),
      ).or(type(HangUpToolSchema).and({ type: "'hang_up'" })),
    ).array(),
  ).or('null'),
  'welcome_message?': 'string | null',
})

export type AudioAgentConfigurationResponseConfigSchema =
  typeof AudioAgentConfigurationResponseConfigSchema.infer

export const AudioAgentCreateRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  configuration: AudioAgentConfigurationRequestSchema,
})

export type AudioAgentCreateRequestSchema = typeof AudioAgentCreateRequestSchema.infer

export const AudioAgentResponseSchema = type({
  id: 'string.uuid',
  owner_id: 'string',
  'name?': 'string | null',
  'description?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version?': 'number.integer | null',
  'configuration?': type(AudioAgentConfigurationResponseConfigSchema).or('null'),
})

export type AudioAgentResponseSchema = typeof AudioAgentResponseSchema.infer

export const AudioAgentListPageSchema = type({
  data: type(AudioAgentResponseSchema).array(),
  'next_page_token?': type('string | null').describe(
    'Cursor for the next page, null on the last page',
  ),
})

export type AudioAgentListPageSchema = typeof AudioAgentListPageSchema.infer

export const AudioAgentSessionSummarySchema = type({
  id: 'string.uuid',
  agent_id: 'string.uuid',
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the first participant joined, null if nobody ever did.'),
  'duration?': type('number.integer | null').describe(
    'Seconds from the first participant joining to the session ending, null if nobody joined or it is still running.',
  ),
  'phone_number_id?': type('string.uuid | null').describe(
    'Set when the session came in over telephony.',
  ),
  'bridge_metadata?': type(AmazonConnectContactSchema).or('null'),
}).describe('A session of a saved agent, without its transcript.')

export type AudioAgentSessionSummarySchema = typeof AudioAgentSessionSummarySchema.infer

export const AudioAgentSessionListPageSchema = type({
  data: type(AudioAgentSessionSummarySchema).array(),
  'next_page_token?': type('string | null').describe(
    'Cursor for the next page, null on the last page',
  ),
})

export type AudioAgentSessionListPageSchema = typeof AudioAgentSessionListPageSchema.infer

export const AudioAgentUpdateRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  configuration: AudioAgentConfigurationRequestSchema,
})

export type AudioAgentUpdateRequestSchema = typeof AudioAgentUpdateRequestSchema.infer

export const AudioToolCallSchema = type({
  id: 'string',
  name: 'string',
  'arguments?': type('string | null').describe('JSON text, or null when unavailable or withheld.'),
})

export type AudioToolCallSchema = typeof AudioToolCallSchema.infer

export const AudioLatencyBreakdownAssistantSchema = type({
  'llm_ttft_ms?': 'number | null',
  'llm_duration_ms?': 'number | null',
  'tts_ttfb_ms?': 'number | null',
  'tts_duration_ms?': 'number | null',
  'e2e_latency_ms?': 'number | null',
})

export type AudioLatencyBreakdownAssistantSchema = typeof AudioLatencyBreakdownAssistantSchema.infer

export const AudioAssistantTranscriptTurnSchema = type({
  'content?': type('string | null').describe(
    'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number | null',
  role: "'assistant'",
  'is_interruption?': 'boolean',
  'tool_calls?': type(AudioToolCallSchema)
    .array()
    .describe(
      'Tools the model requested in this step. Each result follows as a `tool` turn with the same id.',
    ),
  latency: AudioLatencyBreakdownAssistantSchema,
})

export type AudioAssistantTranscriptTurnSchema = typeof AudioAssistantTranscriptTurnSchema.infer

export const AudioLatencyBreakdownUserSchema = type({
  'transcription_delay_ms?': 'number | null',
  'end_of_turn_delay_ms?': 'number | null',
})

export type AudioLatencyBreakdownUserSchema = typeof AudioLatencyBreakdownUserSchema.infer

export const AudioSessionCreateRequestSchema = type({
  'llm?': AudioLLMConfigSchema,
  'tts?': AudioTTSConfigSchema,
  'stt?': AudioSTTConfigSchema,
  'turn?': AudioTurnConfigSchema,
  'instructions?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 32000 || ctx.mustBe('at most 32000 characters'),
    ),
  ).or('null'),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(VoiceAgentWebSearchToolSchema).and({ type: "'web_search'" })).or(
                  type(VoiceAgentDocumentLibraryToolSchema).and({ type: "'document_library'" }),
                ),
              ).or(type(VoiceAgentCustomConnectorSchema).and({ type: "'connector'" })),
            ).or(type(VoiceAgentFunctionToolRequestSchema).and({ type: "'function'" })),
          ).or(type(TransferCallToolSchema).and({ type: "'transfer_call'" })),
        ).or(type(HangUpToolSchema).and({ type: "'hang_up'" })),
      ).array(),
    ).and(type('unknown[] <= 32')),
  ).or('null'),
  'welcome_message?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'agent_id?': 'string.uuid | null',
  'agent_version?': 'number.integer | null',
  'worker_name?': type(type('string').and(/^[A-Za-z0-9_-]{0,64}$/))
    .or('null')
    .describe(
      "Custom worker to dispatch to: omit it for the managed worker, send an empty string for the workspace's default custom worker, or the name a worker registered with. Custom workers must be enabled for the workspace.",
    ),
})

export type AudioSessionCreateRequestSchema = typeof AudioSessionCreateRequestSchema.infer

export const AudioSessionCreateResponseSchema = type({
  id: 'string.uuid',
  participant_token: 'string',
  server_url: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'function_tools?': type(VoiceAgentFunctionToolSchema)
    .array()
    .describe(
      'Effective function declarations after saved-agent and session overrides are merged. Connected SDKs can compare them with their local handlers.',
    ),
})

export type AudioSessionCreateResponseSchema = typeof AudioSessionCreateResponseSchema.infer

export const AudioSessionPhoneNumberSchema = type({
  id: 'string.uuid',
  identifier: type('string').describe('What the caller dialed to reach this number.'),
  'name?': 'string | null',
}).describe('The line the call came in on, as it stands now.')

export type AudioSessionPhoneNumberSchema = typeof AudioSessionPhoneNumberSchema.infer

export const AudioSessionPhoneCallSchema = type({
  phone_number_id: 'string.uuid',
  'phone_number?': type(AudioSessionPhoneNumberSchema)
    .or('null')
    .describe(
      'The number as it stands now, or null once it has been released or when you cannot read it.',
    ),
}).describe(
  'The phone line a session is attached to.\n\nPresent only when the caller reached the agent over telephony, `null` for a\nsession started from a browser or the API.',
)

export type AudioSessionPhoneCallSchema = typeof AudioSessionPhoneCallSchema.infer

export const AudioUserTranscriptTurnSchema = type({
  'content?': type('string | null').describe(
    'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number | null',
  role: "'user'",
  latency: AudioLatencyBreakdownUserSchema,
})

export type AudioUserTranscriptTurnSchema = typeof AudioUserTranscriptTurnSchema.infer

export const AudioToolTranscriptTurnStatusSchema = type("'success' | 'error' | 'unknown'")

export type AudioToolTranscriptTurnStatusSchema = typeof AudioToolTranscriptTurnStatusSchema.infer

export const AudioToolTranscriptTurnSchema = type({
  role: "'tool'",
  tool_call_id: 'string',
  name: 'string',
  'result?': type('unknown').describe(
    'Decoded JSON or plain text; null when unavailable or withheld.',
  ),
  status: AudioToolTranscriptTurnStatusSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the tool started executing.'),
  'duration_ms?': 'number | null',
})

export type AudioToolTranscriptTurnSchema = typeof AudioToolTranscriptTurnSchema.infer

export const AudioSessionResponseSchema = type({
  id: 'string.uuid',
  status: "'active' | 'ended'",
  num_participants: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'phone_call?': type(AudioSessionPhoneCallSchema).or('null'),
  'bridge_metadata?': type(AmazonConnectContactSchema).or('null'),
  'transcripts?': type(
    type(
      type(
        type(type(AudioUserTranscriptTurnSchema).and({ role: "'user'" })).or(
          type(AudioAssistantTranscriptTurnSchema).and({ role: "'assistant'" }),
        ),
      ).or(type(AudioToolTranscriptTurnSchema).and({ role: "'tool'" })),
    ).array(),
  )
    .or('null')
    .describe(
      'The turns of the conversation, or null while no transcript has been recorded for this session yet.',
    ),
})

export type AudioSessionResponseSchema = typeof AudioSessionResponseSchema.infer

export const AudioSessionTurnUpdateSchema = type({
  'allow_interruptions?': 'boolean | null',
  '+': 'reject',
})

export type AudioSessionTurnUpdateSchema = typeof AudioSessionTurnUpdateSchema.infer

export const AudioSessionUpdateRequestSchema = type({
  'instructions?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 32000 || ctx.mustBe('at most 32000 characters'),
    ),
  ).or('null'),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(VoiceAgentWebSearchToolSchema).and({ type: "'web_search'" })).or(
                  type(VoiceAgentDocumentLibraryToolSchema).and({ type: "'document_library'" }),
                ),
              ).or(type(VoiceAgentCustomConnectorSchema).and({ type: "'connector'" })),
            ).or(type(VoiceAgentFunctionToolRequestSchema).and({ type: "'function'" })),
          ).or(type(TransferCallToolSchema).and({ type: "'transfer_call'" })),
        ).or(type(HangUpToolSchema).and({ type: "'hang_up'" })),
      ).array(),
    ).and(type('unknown[] <= 32')),
  ).or('null'),
  'turn?': type(AudioSessionTurnUpdateSchema).or('null'),
  '+': 'reject',
})

export type AudioSessionUpdateRequestSchema = typeof AudioSessionUpdateRequestSchema.infer

export const AudioSessionUpdateResponseSchema = type({
  id: 'string.uuid',
  status: "'active' | 'ended'",
  num_participants: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'phone_call?': type(AudioSessionPhoneCallSchema).or('null'),
  'bridge_metadata?': type(AmazonConnectContactSchema).or('null'),
}).describe(
  'The session the update was sent to. The agent applies the update at its\nnext turn boundary and reports the outcome through the `session_updated`\nand `session_update_failed` webhooks.',
)

export type AudioSessionUpdateResponseSchema = typeof AudioSessionUpdateResponseSchema.infer

export const VoiceGenderSchema = type("'female' | 'male' | 'neutral'")

export type VoiceGenderSchema = typeof VoiceGenderSchema.infer

export const VoiceCreateRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'languages?': type('string[]').and(type('unknown[] <= 16')),
  'gender?': type(VoiceGenderSchema).or('null'),
  'age?': 'number.integer >= 0 & number.integer <= 120 | null',
  'tags?': type(
    type(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ).array(),
    ).and(type('unknown[] <= 16')),
  ).or('null'),
  'color?': 'string | null',
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'retention_notice?': 'number.integer >= 1 & number.integer <= 365',
  'sample_audio?': type('string | null').describe('Base64-encoded audio file'),
  'sample_filename?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe('Original filename for extension detection'),
}).describe('Request model for creating a new voice with base64 audio.')

export type VoiceCreateRequestSchema = typeof VoiceCreateRequestSchema.infer

export const VoiceKindSchema = type("'ivc' | 'pvc'")

export type VoiceKindSchema = typeof VoiceKindSchema.infer

export const VoiceResponseSchema = type({
  name: 'string',
  'slug?': 'string | null',
  'languages?': 'string[]',
  'gender?': 'string | null',
  'age?': 'number.integer | null',
  'tags?': 'string[] | null',
  'color?': 'string | null',
  'description?': 'string | null',
  'retention_notice?': 'number.integer',
  id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  user_id: 'string | null',
  'trimmed_seconds?': 'number | null',
  'kind?': VoiceKindSchema.describe(
    'Cloning technology behind the voice: ivc for instant cloning, pvc for professional cloning.',
  ),
  type: "'preset' | 'custom'",
}).describe('Schema for voice response')

export type VoiceResponseSchema = typeof VoiceResponseSchema.infer

export const VoiceListPageSchema = type({
  data: type(VoiceResponseSchema).array(),
  'next_page_token?': type('string | null').describe(
    'Cursor for the next page, null on the last page',
  ),
})

export type VoiceListPageSchema = typeof VoiceListPageSchema.infer

export const VoiceListResponseSchema = type({
  items: type(VoiceResponseSchema).array(),
  total: 'number.integer',
  page: 'number.integer',
  page_size: 'number.integer',
  total_pages: 'number.integer',
}).describe('Schema for voice list response')

export type VoiceListResponseSchema = typeof VoiceListResponseSchema.infer

export const VoiceUpdateRequestSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  ).or('null'),
  'languages?': type(type('string[]').and(type('unknown[] <= 16'))).or('null'),
  'gender?': type(VoiceGenderSchema).or('null'),
  'age?': 'number.integer >= 0 & number.integer <= 120 | null',
  'tags?': type(
    type(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ).array(),
    ).and(type('unknown[] <= 16')),
  ).or('null'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'retention_notice?': 'number.integer >= 1 & number.integer <= 365 | null',
}).describe('Request model for partially updating voice metadata.')

export type VoiceUpdateRequestSchema = typeof VoiceUpdateRequestSchema.infer

export const VoiceAgentErrorEventSchema = type({
  'type?': "'error'",
  source:
    "'stt' | 'llm' | 'tts' | 'realtime_model' | 'interruption_detection' | 'agent' | 'worker' | 'transport' | 'audio_interface' | 'rest'",
  code: 'string',
  message: 'string',
  fatal: 'boolean',
  'payload?': 'unknown | null',
}).describe('Shared error envelope for worker and SDK failures.')

export type VoiceAgentErrorEventSchema = typeof VoiceAgentErrorEventSchema.infer

export const VoiceAgentStateChangedEventSchema = type({
  'type?': "'agent.state.changed'",
  old_state: "'initializing' | 'idle' | 'listening' | 'thinking' | 'speaking'",
  state: "'initializing' | 'idle' | 'listening' | 'thinking' | 'speaking'",
  ts: 'number',
})

export type VoiceAgentStateChangedEventSchema = typeof VoiceAgentStateChangedEventSchema.infer

export const VoiceAgentToolCallEndedEventSchema = type({
  'type?': "'tool_call.ended'",
  id: 'string',
  name: 'string',
  'phase?': "'ended'",
  ts: 'number',
  arguments: 'string',
  status: "'done' | 'error' | 'cancelled'",
  'result?': 'string | null',
}).describe(
  '`result` is the exact text the model received: the tool output, the\nerror message when `status` is "error", or null when "cancelled".',
)

export type VoiceAgentToolCallEndedEventSchema = typeof VoiceAgentToolCallEndedEventSchema.infer

export const VoiceAgentToolCallStartedEventSchema = type({
  'type?': "'tool_call.started'",
  id: 'string',
  name: 'string',
  'phase?': "'started'",
  ts: 'number',
})

export type VoiceAgentToolCallStartedEventSchema = typeof VoiceAgentToolCallStartedEventSchema.infer

export const VoiceAgentTranscriptEventSchema = type({
  'type?': "'transcription.segment'",
  id: 'string',
  role: "'user' | 'assistant'",
  content: 'string',
  final: 'boolean',
  ts: 'number',
  'start_time?': 'number | null',
  'end_time?': 'number | null',
  'language?': 'string | null',
}).describe('Cumulative segment text. Updates with the same id replace earlier text.')

export type VoiceAgentTranscriptEventSchema = typeof VoiceAgentTranscriptEventSchema.infer

export const VoiceAgentEventSchema = type(
  type(
    type(
      type(type(VoiceAgentToolCallStartedEventSchema).and({ type: "'tool_call.started'" })).or(
        type(VoiceAgentToolCallEndedEventSchema).and({ type: "'tool_call.ended'" }),
      ),
    ).or(type(VoiceAgentErrorEventSchema).and({ type: "'error'" })),
  ).or(type(VoiceAgentTranscriptEventSchema).and({ type: "'transcription.segment'" })),
).or(type(VoiceAgentStateChangedEventSchema).and({ type: "'agent.state.changed'" }))

export type VoiceAgentEventSchema = typeof VoiceAgentEventSchema.infer

export const EncodedPayloadOptionsSchema = type(
  "'offloaded' | 'encrypted' | 'encrypted-partial' | 'compressed'",
)

export type EncodedPayloadOptionsSchema = typeof EncodedPayloadOptionsSchema.infer

export const JSONPayloadResponseSchema = type({
  type: type("'json'").describe('Discriminator indicating this is a raw JSON payload.'),
  value: type('unknown').describe(
    'The JSON-serializable payload value. When encrypted, contains base64-encoded data.',
  ),
  'encoding_options?': type(type(EncodedPayloadOptionsSchema).array())
    .or('null')
    .describe('Encoding options applied to the payload.'),
}).describe(
  'A payload containing arbitrary JSON data.\n\nUsed for complete state snapshots or final results.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
)

export type JSONPayloadResponseSchema = typeof JSONPayloadResponseSchema.infer

export const ActivityTaskCompletedAttributesResponseSchema = type({
  task_id: type('string').describe('Unique identifier for the activity task within the workflow.'),
  activity_name: type('string').describe('The registered name of the activity being executed.'),
  result: JSONPayloadResponseSchema.describe('The result returned by the activity.'),
}).describe('Attributes for activity task completed events.')

export type ActivityTaskCompletedAttributesResponseSchema =
  typeof ActivityTaskCompletedAttributesResponseSchema.infer

export const ActivityTaskCompletedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'ACTIVITY_TASK_COMPLETED'").describe('Event type discriminator.'),
  attributes: ActivityTaskCompletedAttributesResponseSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when an activity task completes successfully.\n\nContains timing information about the successful execution.',
)

export type ActivityTaskCompletedResponseSchema = typeof ActivityTaskCompletedResponseSchema.infer

export const FailureSchema = type({
  message: type('string').describe('A human-readable description of the failure.'),
}).describe('Represents an error or exception that occurred during execution.')

export type FailureSchema = typeof FailureSchema.infer

export const ActivityTaskFailedAttributesSchema = type({
  task_id: type('string').describe('Unique identifier for the activity task within the workflow.'),
  activity_name: type('string').describe('The registered name of the activity being executed.'),
  attempt: type('number.integer').describe('The final attempt number that failed (1-indexed).'),
  failure: FailureSchema.describe('Details about the failure that caused the activity to fail.'),
}).describe('Attributes for activity task failed events (final failure after all retries).')

export type ActivityTaskFailedAttributesSchema = typeof ActivityTaskFailedAttributesSchema.infer

export const ActivityTaskFailedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'ACTIVITY_TASK_FAILED'").describe('Event type discriminator.'),
  attributes: ActivityTaskFailedAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when an activity task fails after exhausting all retry attempts.\n\nThis is a terminal event indicating the activity could not complete successfully.',
)

export type ActivityTaskFailedResponseSchema = typeof ActivityTaskFailedResponseSchema.infer

export const ActivityTaskRetryingAttributesSchema = type({
  task_id: type('string').describe('Unique identifier for the activity task within the workflow.'),
  activity_name: type('string').describe('The registered name of the activity being executed.'),
  attempt: type('number.integer').describe('The attempt number that failed (1-indexed).'),
  failure: FailureSchema.describe('Details about the failure that caused the retry.'),
}).describe('Attributes for activity task retrying events.')

export type ActivityTaskRetryingAttributesSchema = typeof ActivityTaskRetryingAttributesSchema.infer

export const ActivityTaskRetryingResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'ACTIVITY_TASK_RETRYING'").describe('Event type discriminator.'),
  attributes: ActivityTaskRetryingAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when an activity task fails and will be retried.\n\nContains information about the failed attempt and the error that occurred.',
)

export type ActivityTaskRetryingResponseSchema = typeof ActivityTaskRetryingResponseSchema.infer

export const ActivityTaskStartedAttributesResponseSchema = type({
  task_id: type('string').describe('Unique identifier for the activity task within the workflow.'),
  activity_name: type('string').describe('The registered name of the activity being executed.'),
  input: JSONPayloadResponseSchema.describe('The input arguments passed to the activity.'),
}).describe('Attributes for activity task started events.')

export type ActivityTaskStartedAttributesResponseSchema =
  typeof ActivityTaskStartedAttributesResponseSchema.infer

export const ActivityTaskStartedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'ACTIVITY_TASK_STARTED'").describe('Event type discriminator.'),
  attributes: ActivityTaskStartedAttributesResponseSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when an activity task begins execution.\n\nThis is the first event for an activity, emitted on the first attempt only.\nSubsequent retry attempts emit ACTIVITY_TASK_RETRYING instead.',
)

export type ActivityTaskStartedResponseSchema = typeof ActivityTaskStartedResponseSchema.infer

export const BatchExecutionBodySchema = type({
  execution_ids: type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('List of execution IDs to process'),
})

export type BatchExecutionBodySchema = typeof BatchExecutionBodySchema.infer

export const BatchExecutionResultSchema = type({
  status: type('string').describe('Status of the operation (success/failure)'),
  'error?': type('string | null').describe('Error message if operation failed'),
})

export type BatchExecutionResultSchema = typeof BatchExecutionResultSchema.infer

export const BatchExecutionResponseSchema = type({
  'results?': type({ '[string]': BatchExecutionResultSchema }).describe(
    'Mapping of execution_id to result with status and optional error message',
  ),
})

export type BatchExecutionResponseSchema = typeof BatchExecutionResponseSchema.infer

export const CreateDeploymentArchiveRequestSchema = type({
  size: type('number.integer > 0 & number.integer <= 268435456').describe(
    'Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size.',
  ),
}).describe('The size of the gzipped tar a managed deployment will build from.')

export type CreateDeploymentArchiveRequestSchema = typeof CreateDeploymentArchiveRequestSchema.infer

export const DeploymentSecretBindingSchema = type({
  env_var_name: type('string').describe(
    "Environment variable the worker process reads; the secret's name lives in 'reference'.",
  ),
  reference: type('string').describe(
    "Secret reference as 'secret:workspace:&lt;NAME&gt;'. Resolved at boot by the runtime-init container; the value never reaches the control plane.",
  ),
}).describe(
  'Binds one env var to one platform secret; the value is resolved at boot, never stored.',
)

export type DeploymentSecretBindingSchema = typeof DeploymentSecretBindingSchema.infer

export const DeploymentMistralCloudBackendSpecSchema = type({
  'type?': "'mistral_cloud' | 'koyeb'",
  'build_directory?': type('string | null').describe(
    'Docker build context, as a path in the repo. Defaults to the repo root.',
  ),
  'dockerfile_path?': type('string | null').describe(
    "Path to the Dockerfile, relative to 'build_directory'. Defaults to 'Dockerfile'.",
  ),
  'secrets?': type(type(DeploymentSecretBindingSchema).array())
    .or('null')
    .describe(
      "Secrets to bind to the worker, as 'secret:workspace:&lt;NAME&gt;' references. Each is available during build and run: as a Dockerfile build arg (declare a matching 'ARG') and as an env var. On update, the field carries the complete set: send the full list to rebind, an empty list to unbind all, omit it to leave the bindings unchanged.",
    ),
  '+': 'reject',
}).describe('Worker configuration for the Mistral Cloud backend.')

export type DeploymentMistralCloudBackendSpecSchema =
  typeof DeploymentMistralCloudBackendSpecSchema.infer

export const DeploymentWorkerSpecInputSchema = type({
  'github_url?': type('string | null').describe(
    "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
  ),
  'repository_url?': type('string | null').describe(
    "Repository to build the worker from, set instead of 'archive_id': a GitHub repository (`https://github.com/&lt;owner&gt;/&lt;repo&gt;`) or a repository on the Mistral git server (`https://api.globalaegis.net/v1/git/&lt;workspace&gt;/&lt;repo&gt;.git`). On the git server you must be able to read the repository; the worker builds from an archive of 'revision' and 'build_directory'.",
  ),
  'revision?': 'string | null',
  'archive_id?': type('string.uuid | null').describe(
    "Mistral Cloud archive to build the worker from instead of a repository. The archive is the whole build context: 'dockerfile_path' is relative to its root, and 'build_directory' must be unset.",
  ),
  'backend_spec?': type(DeploymentMistralCloudBackendSpecSchema)
    .or('null')
    .describe('Backend-specific configuration for the Mistral Cloud backend.'),
  'requested_roles?': type('string[] | null').describe(
    "Workspace roles, by name, that the deployment's service account holds beyond `workflow_executor`. Granted only if the deploying user holds them.",
  ),
})

export type DeploymentWorkerSpecInputSchema = typeof DeploymentWorkerSpecInputSchema.infer

export const DeploymentResourceConfigSchema = type({ 'replicas?': 'number.integer | null' })

export type DeploymentResourceConfigSchema = typeof DeploymentResourceConfigSchema.infer

export const CreateDeploymentRequestSchema = type({
  name: 'string',
  spec: DeploymentWorkerSpecInputSchema,
  'resources?': type(DeploymentResourceConfigSchema).or('null'),
  'hardened?': 'boolean',
})

export type CreateDeploymentRequestSchema = typeof CreateDeploymentRequestSchema.infer

export const CustomTaskCanceledAttributesSchema = type({
  custom_task_id: type('string').describe(
    'Unique identifier for the custom task within the workflow.',
  ),
  custom_task_type: type('string').describe(
    "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
  ),
  'reason?': type('string | null').describe('Optional reason provided for the cancellation.'),
}).describe('Attributes for custom task canceled events.')

export type CustomTaskCanceledAttributesSchema = typeof CustomTaskCanceledAttributesSchema.infer

export const CustomTaskCanceledResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'CUSTOM_TASK_CANCELED'").describe('Event type discriminator.'),
  attributes: CustomTaskCanceledAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a custom task is canceled.\n\nIndicates the task was explicitly stopped before completion.',
)

export type CustomTaskCanceledResponseSchema = typeof CustomTaskCanceledResponseSchema.infer

export const CustomTaskCompletedAttributesResponseSchema = type({
  custom_task_id: type('string').describe(
    'Unique identifier for the custom task within the workflow.',
  ),
  custom_task_type: type('string').describe(
    "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
  ),
  payload: JSONPayloadResponseSchema.describe('The final result of the custom task.'),
}).describe('Attributes for custom task completed events.')

export type CustomTaskCompletedAttributesResponseSchema =
  typeof CustomTaskCompletedAttributesResponseSchema.infer

export const CustomTaskCompletedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'CUSTOM_TASK_COMPLETED'").describe('Event type discriminator.'),
  attributes: CustomTaskCompletedAttributesResponseSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a custom task completes successfully.\n\nContains the final result of the task execution.',
)

export type CustomTaskCompletedResponseSchema = typeof CustomTaskCompletedResponseSchema.infer

export const CustomTaskFailedAttributesSchema = type({
  custom_task_id: type('string').describe(
    'Unique identifier for the custom task within the workflow.',
  ),
  custom_task_type: type('string').describe(
    "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
  ),
  failure: FailureSchema.describe('Details about the failure that caused the task to fail.'),
}).describe('Attributes for custom task failed events.')

export type CustomTaskFailedAttributesSchema = typeof CustomTaskFailedAttributesSchema.infer

export const CustomTaskFailedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'CUSTOM_TASK_FAILED'").describe('Event type discriminator.'),
  attributes: CustomTaskFailedAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a custom task fails.\n\nContains details about the failure for debugging and error handling.',
)

export type CustomTaskFailedResponseSchema = typeof CustomTaskFailedResponseSchema.infer

export const EncryptedPatchValueSchema = type({
  type: "'__encrypted__'",
  value: 'string',
}).describe(
  'Wrapper for encrypted patch values in selective json_patch encryption.\n\nWhen partial encryption mode is enabled and a patch targets an EncryptedStrField,\nthe patch value is encrypted and wrapped in this structure.\n\nThe type field acts as a discriminator to distinguish this from user data.',
)

export type EncryptedPatchValueSchema = typeof EncryptedPatchValueSchema.infer

export const JSONPatchAppendSchema = type({
  path: type('string').describe(
    "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
  ),
  value: type('string')
    .or(EncryptedPatchValueSchema)
    .describe(
      'The value to use for the operation. A string to append to the existing value, or an EncryptedPatchValue wrapper when encryption is applied.',
    ),
  op: type("'append'").describe(
    "'append' is an extension for efficient string concatenation in streaming scenarios.",
  ),
})

export type JSONPatchAppendSchema = typeof JSONPatchAppendSchema.infer

export const JSONPatchAddSchema = type({
  path: type('string').describe(
    "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
  ),
  value: type('unknown').describe('The value to use for the operation'),
  op: type("'add'").describe('Add operation '),
})

export type JSONPatchAddSchema = typeof JSONPatchAddSchema.infer

export const JSONPatchReplaceSchema = type({
  path: type('string').describe(
    "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
  ),
  value: type('unknown').describe('The value to use for the operation'),
  op: type("'replace'").describe('Replace operation'),
})

export type JSONPatchReplaceSchema = typeof JSONPatchReplaceSchema.infer

export const JSONPatchRemoveSchema = type({
  path: type('string').describe(
    "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
  ),
  value: type('unknown').describe('The value to use for the operation'),
  op: type("'remove'").describe('Remove operation'),
})

export type JSONPatchRemoveSchema = typeof JSONPatchRemoveSchema.infer

export const JSONPatchSchema = type(
  type(
    type(type(JSONPatchAppendSchema).and({ op: "'append'" })).or(
      type(JSONPatchAddSchema).and({ op: "'add'" }),
    ),
  ).or(type(JSONPatchReplaceSchema).and({ op: "'replace'" })),
).or(type(JSONPatchRemoveSchema).and({ op: "'remove'" }))

export type JSONPatchSchema = typeof JSONPatchSchema.infer

export const JSONPatchPayloadValueResponseSchema = type(type(JSONPatchSchema).array()).or('string')

export type JSONPatchPayloadValueResponseSchema = typeof JSONPatchPayloadValueResponseSchema.infer

export const JSONPatchPayloadResponseSchema = type({
  type: type("'json_patch'").describe('Discriminator indicating this is a JSON Patch payload.'),
  value: JSONPatchPayloadValueResponseSchema.describe(
    'The list of JSON Patch operations. When encrypted, contains base64-encoded data.',
  ),
  'encoding_options?': type(type(EncodedPayloadOptionsSchema).array())
    .or('null')
    .describe('Encoding options applied to the payload.'),
}).describe(
  'A payload containing a list of JSON Patch operations.\n\nUsed for streaming incremental updates to workflow state.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
)

export type JSONPatchPayloadResponseSchema = typeof JSONPatchPayloadResponseSchema.infer

export const CustomTaskInProgressAttributesResponseSchema = type({
  custom_task_id: type('string').describe(
    'Unique identifier for the custom task within the workflow.',
  ),
  custom_task_type: type('string').describe(
    "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
  ),
  payload: type(type(JSONPayloadResponseSchema).and({ type: "'json'" }))
    .or(type(JSONPatchPayloadResponseSchema).and({ type: "'json_patch'" }))
    .describe('The current state or incremental update for the task.'),
}).describe('Attributes for custom task in-progress events with streaming updates.')

export type CustomTaskInProgressAttributesResponseSchema =
  typeof CustomTaskInProgressAttributesResponseSchema.infer

export const CustomTaskInProgressResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'CUSTOM_TASK_IN_PROGRESS'").describe('Event type discriminator.'),
  attributes: CustomTaskInProgressAttributesResponseSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted during custom task execution to report progress.\n\nThis event supports streaming updates via JSON or JSON Patch payloads,\nenabling real-time progress tracking for long-running tasks.',
)

export type CustomTaskInProgressResponseSchema = typeof CustomTaskInProgressResponseSchema.infer

export const CustomTaskStartedAttributesResponseSchema = type({
  custom_task_id: type('string').describe(
    'Unique identifier for the custom task within the workflow.',
  ),
  custom_task_type: type('string').describe(
    "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
  ),
  'payload?': JSONPayloadResponseSchema.describe(
    'The initial state or payload for the custom task.',
  ),
}).describe('Attributes for custom task started events.')

export type CustomTaskStartedAttributesResponseSchema =
  typeof CustomTaskStartedAttributesResponseSchema.infer

export const CustomTaskStartedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'CUSTOM_TASK_STARTED'").describe('Event type discriminator.'),
  attributes: CustomTaskStartedAttributesResponseSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a custom task begins execution.\n\nCustom tasks represent user-defined units of work within a workflow,\nsuch as LLM calls, API requests, or data processing steps.',
)

export type CustomTaskStartedResponseSchema = typeof CustomTaskStartedResponseSchema.infer

export const CustomTaskTimedOutAttributesSchema = type({
  custom_task_id: type('string').describe(
    'Unique identifier for the custom task within the workflow.',
  ),
  custom_task_type: type('string').describe(
    "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
  ),
  'timeout_type?': type('string | null').describe('The type of timeout that occurred.'),
}).describe('Attributes for custom task timed out events.')

export type CustomTaskTimedOutAttributesSchema = typeof CustomTaskTimedOutAttributesSchema.infer

export const CustomTaskTimedOutResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'CUSTOM_TASK_TIMED_OUT'").describe('Event type discriminator.'),
  attributes: CustomTaskTimedOutAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a custom task exceeds its timeout.\n\nIndicates the task did not complete within its configured time limit.',
)

export type CustomTaskTimedOutResponseSchema = typeof CustomTaskTimedOutResponseSchema.infer

export const DeploymentArchiveResponseSchema = type({
  archive_id: type('string.uuid').describe('Mistral Cloud archive the worker builds from'),
  'download_url?': type('string | null').describe(
    'A signed URL to download the archive, which expires within 24 hours. Null once Mistral Cloud has deleted the archive.',
  ),
}).describe('The archive a managed deployment builds from, with a signed URL to download it.')

export type DeploymentArchiveResponseSchema = typeof DeploymentArchiveResponseSchema.infer

export const DeploymentArchiveUploadResponseSchema = type({
  archive_id: type('string.uuid').describe(
    "Pass it as the spec's `archive_id` once the upload has finished.",
  ),
  upload_url: type('string').describe(
    'A signed URL to PUT the tarball to. It grants write access, so keep it secret.',
  ),
  upload_headers: type({ '[string]': 'string' }).describe(
    'Headers the PUT must send for the signed URL to accept it.',
  ),
}).describe(
  'An empty archive, and where to upload the tarball a managed deployment then builds from.',
)

export type DeploymentArchiveUploadResponseSchema =
  typeof DeploymentArchiveUploadResponseSchema.infer

export const DeploymentBuildStateSchema = type({
  'phase?': 'string | null',
  'commit_sha?': 'string | null',
  'image?': 'string | null',
  'message?': 'string | null',
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'finished_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type DeploymentBuildStateSchema = typeof DeploymentBuildStateSchema.infer

export const LocationTypeSchema = type("'local' | 'k8s' | 'managed'")

export type LocationTypeSchema = typeof LocationTypeSchema.infer

export const DeploymentLocationSchema = type({
  location_type: LocationTypeSchema.describe(
    "Where the deployment runs: 'local', 'k8s', or 'managed'",
  ),
  'k8s_cluster?': type('string | null').describe('K8s cluster name, if applicable'),
  'k8s_namespace?': type('string | null').describe('K8s namespace, if applicable'),
})

export type DeploymentLocationSchema = typeof DeploymentLocationSchema.infer

export const DeploymentK8sBackendSpecSchema = type({
  'type?': "'kubernetes'",
  'entrypoint?': type('string | null').describe(
    "Either a 'module:function' reference (e.g. 'worker:main') or a '.py' script path relative to 'working_dir'.",
  ),
  'working_dir?': type('string | null').describe(
    "Path in the repo holding the worker's pyproject.toml, for monorepo layouts. Leave empty for single-package repos.",
  ),
  '+': 'reject',
}).describe('Worker configuration for the Kubernetes backend.')

export type DeploymentK8sBackendSpecSchema = typeof DeploymentK8sBackendSpecSchema.infer

export const GitCommitAuthorSchema = type({
  'name?': 'string | null',
  'username?': 'string | null',
  'html_url?': 'string | null',
})

export type GitCommitAuthorSchema = typeof GitCommitAuthorSchema.infer

export const GitCommitMetadataSchema = type({
  sha: 'string',
  'message?': 'string | null',
  'author?': type(GitCommitAuthorSchema).or('null'),
  'html_url?': 'string | null',
})

export type GitCommitMetadataSchema = typeof GitCommitMetadataSchema.infer

export const DeploymentWorkerSpecResponseSchema = type({
  github_url: type('string').describe(
    'GitHub repository the worker builds from. Empty for a worker built from an archive.',
  ),
  'type?': 'string',
  'repository_url?': type('string | null').describe(
    'Repository the worker builds from, on GitHub or the git server, if any.',
  ),
  'revision?': 'string | null',
  'archive_id?': type('string.uuid | null').describe('Archive the worker builds from, if any.'),
  backend_spec: type(
    type(DeploymentMistralCloudBackendSpecSchema).and({ type: "'koyeb' | 'mistral_cloud'" }),
  )
    .or(type(DeploymentK8sBackendSpecSchema).and({ type: "'kubernetes'" }))
    .describe(
      "Backend-specific configuration. 'mistral_cloud' is Mistral Cloud; 'kubernetes' is a deployment that already runs on Kubernetes.",
    ),
  'restarted_at?': 'string | null',
  'commit?': type(GitCommitMetadataSchema).or('null'),
  'requested_roles?': 'string[] | null',
})

export type DeploymentWorkerSpecResponseSchema = typeof DeploymentWorkerSpecResponseSchema.infer

export const DeploymentObservedStateSchema = type({
  'phase?': 'string | null',
  'available_replicas?': 'number.integer',
  'ready_replicas?': 'number.integer',
  'endpoint?': 'string | null',
  'message?': 'string | null',
  'last_seen?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'deployed_revision?': 'string | null',
  'generation?': 'number.integer | null',
  'last_phase_changed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'build_state?': type(DeploymentBuildStateSchema).or('null'),
})

export type DeploymentObservedStateSchema = typeof DeploymentObservedStateSchema.infer

export const ManagedDeploymentResponseSchema = type({
  service_id: 'string',
  name: 'string',
  spec: DeploymentWorkerSpecResponseSchema,
  resources: DeploymentResourceConfigSchema,
  status: DeploymentObservedStateSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stopped?': 'boolean',
  'rollout_status?': 'string | null',
  'created_by?': 'string | null',
  'updated_by?': 'string | null',
  'deployed_by?': 'string | null',
  'deployed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'is_hardened?': 'boolean',
  'runtime_credential_id?': 'string.uuid | null',
  'runtime_principal_type?': type(PrincipalTypeSchema).or('null'),
})

export type ManagedDeploymentResponseSchema = typeof ManagedDeploymentResponseSchema.infer

export const DeploymentWorkerResponseSchema = type({
  name: type('string').describe('Worker name'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the worker first registered'),
  last_heartbeat: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the worker last registered'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated alias of last_heartbeat'),
  is_active: type('boolean').describe("Whether this worker's liveness key is currently alive"),
  'location?': type(DeploymentLocationSchema)
    .or('null')
    .describe('Where the worker is running; null if the worker did not report a location'),
})

export type DeploymentWorkerResponseSchema = typeof DeploymentWorkerResponseSchema.infer

export const DeploymentDetailResponseSchema = type({
  id: type('string.uuid').describe('Unique identifier of the deployment'),
  name: type('string').describe('Deployment name'),
  is_active: type('boolean').describe('Whether at least one worker is currently live'),
  'is_hardened?': type('boolean').describe(
    'Whether the deployment only accepts registrations from authorized principals',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the deployment was first registered'),
  last_heartbeat: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the deployment last saw a worker registration'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated alias of last_heartbeat'),
  'owner?': type('string | null').describe(
    'User id that owns the deployment, or null when it is administrator-managed',
  ),
  'location?': type(DeploymentLocationSchema)
    .or('null')
    .describe('Where the deployment is running'),
  'worker_count?': type('number.integer').describe(
    'Number of workers registered to the deployment',
  ),
  'active_worker_count?': type('number.integer').describe(
    'Number of workers currently live within the liveness cutoff',
  ),
  'locations?': type(LocationTypeSchema)
    .array()
    .describe("Distinct location types reported by the deployment's workers"),
  'managed?': type(ManagedDeploymentResponseSchema)
    .or('null')
    .describe(
      'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
    ),
  workers: type(DeploymentWorkerResponseSchema)
    .array()
    .describe('Workers registered for the deployment'),
})

export type DeploymentDetailResponseSchema = typeof DeploymentDetailResponseSchema.infer

export const DeploymentResponseSchema = type({
  id: type('string.uuid').describe('Unique identifier of the deployment'),
  name: type('string').describe('Deployment name'),
  is_active: type('boolean').describe('Whether at least one worker is currently live'),
  'is_hardened?': type('boolean').describe(
    'Whether the deployment only accepts registrations from authorized principals',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the deployment was first registered'),
  last_heartbeat: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the deployment last saw a worker registration'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated alias of last_heartbeat'),
  'owner?': type('string | null').describe(
    'User id that owns the deployment, or null when it is administrator-managed',
  ),
  'location?': type(DeploymentLocationSchema)
    .or('null')
    .describe('Where the deployment is running'),
  'worker_count?': type('number.integer').describe(
    'Number of workers registered to the deployment',
  ),
  'active_worker_count?': type('number.integer').describe(
    'Number of workers currently live within the liveness cutoff',
  ),
  'locations?': type(LocationTypeSchema)
    .array()
    .describe("Distinct location types reported by the deployment's workers"),
  'managed?': type(ManagedDeploymentResponseSchema)
    .or('null')
    .describe(
      'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
    ),
})

export type DeploymentResponseSchema = typeof DeploymentResponseSchema.infer

export const DeploymentListResponseSchema = type({
  deployments: type(DeploymentResponseSchema).array().describe('List of deployments'),
  next_cursor: type('string | null').describe('Cursor for the next page of results'),
  workspace_id: type('string.uuid').describe('Workspace ID the results are scoped to'),
})

export type DeploymentListResponseSchema = typeof DeploymentListResponseSchema.infer

export const DeploymentLogRecordSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  trace_id: 'string',
  span_id: 'string',
  severity_text: 'string',
  body: 'string',
  log_attributes: type({ '[string]': 'string' }),
})

export type DeploymentLogRecordSchema = typeof DeploymentLogRecordSchema.infer

export const DeploymentLogSearchResponseSchema = type({
  results: type(DeploymentLogRecordSchema).array(),
  'next_cursor?': 'string | null',
})

export type DeploymentLogSearchResponseSchema = typeof DeploymentLogSearchResponseSchema.infer

export const DeploymentLogTypeSchema = type("'build' | 'runtime'").describe(
  "Which log stream a deployment's logs come from.\n\n`runtime` is what the workers themselves emit. `build` only exists for managed\ndeployments: it is the image build pipeline's output, which no worker reports.",
)

export type DeploymentLogTypeSchema = typeof DeploymentLogTypeSchema.infer

export const DeploymentResourceConfigUpdateSchema = type({ 'replicas?': 'number.integer | null' })

export type DeploymentResourceConfigUpdateSchema = typeof DeploymentResourceConfigUpdateSchema.infer

export const DeploymentWorkerListResponseSchema = type({
  workers: type(DeploymentWorkerResponseSchema)
    .array()
    .describe('Workers registered for the deployment'),
  next_cursor: type('string | null').describe('Cursor for the next page of results'),
})

export type DeploymentWorkerListResponseSchema = typeof DeploymentWorkerListResponseSchema.infer

export const EventProgressStatusSchema = type("'RUNNING' | 'COMPLETED' | 'FAILED'")

export type EventProgressStatusSchema = typeof EventProgressStatusSchema.infer

export const EventSourceSchema = type("'DATABASE' | 'LIVE' | 'HYBRID'")

export type EventSourceSchema = typeof EventSourceSchema.infer

export const EventTypeSchema = type("'EVENT' | 'EVENT_PROGRESS'")

export type EventTypeSchema = typeof EventTypeSchema.infer

export const ExecutionLogRecordSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  trace_id: 'string',
  span_id: 'string',
  severity_text: 'string',
  body: 'string',
  log_attributes: type({ '[string]': 'string' }),
})

export type ExecutionLogRecordSchema = typeof ExecutionLogRecordSchema.infer

export const ExecutionLogSearchResponseSchema = type({
  results: type(ExecutionLogRecordSchema).array(),
  'next_cursor?': 'string | null',
})

export type ExecutionLogSearchResponseSchema = typeof ExecutionLogSearchResponseSchema.infer

export const ExecutionTraceInfoResponseSchema = type({
  'otel_trace_id?': type('string | null').describe('The ID of the trace, if available'),
  'has_trace_data?': type('boolean').describe(
    'Whether trace data is available in the trace backend for this execution',
  ),
})

export type ExecutionTraceInfoResponseSchema = typeof ExecutionTraceInfoResponseSchema.infer

export const WorkflowExecutionStartedAttributesResponseSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  workflow_name: type('string').describe('The registered name of the workflow being executed.'),
  'display_name?': type('string | null').describe(
    'The user-friendly display name of the workflow, if available.',
  ),
  input: JSONPayloadResponseSchema.describe('The input arguments passed to the workflow.'),
  'attempt?': type('number.integer').describe(
    'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
  ),
}).describe('Attributes for workflow execution started events.')

export type WorkflowExecutionStartedAttributesResponseSchema =
  typeof WorkflowExecutionStartedAttributesResponseSchema.infer

export const WorkflowExecutionStartedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_EXECUTION_STARTED'").describe('Event type discriminator.'),
  attributes: WorkflowExecutionStartedAttributesResponseSchema.describe(
    'Event-specific attributes.',
  ),
}).describe(
  'Emitted when a workflow execution begins.\n\nThis is the first event in any workflow execution lifecycle.',
)

export type WorkflowExecutionStartedResponseSchema =
  typeof WorkflowExecutionStartedResponseSchema.infer

export const WorkflowExecutionCompletedAttributesResponseSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  result: JSONPayloadResponseSchema.describe('The final result returned by the workflow.'),
  'attempt?': type('number.integer').describe(
    'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
  ),
}).describe('Attributes for workflow execution completed events.')

export type WorkflowExecutionCompletedAttributesResponseSchema =
  typeof WorkflowExecutionCompletedAttributesResponseSchema.infer

export const WorkflowExecutionCompletedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_EXECUTION_COMPLETED'").describe('Event type discriminator.'),
  attributes: WorkflowExecutionCompletedAttributesResponseSchema.describe(
    'Event-specific attributes.',
  ),
}).describe(
  'Emitted when a workflow execution completes successfully.\n\nThis is a terminal event indicating the workflow finished without errors.',
)

export type WorkflowExecutionCompletedResponseSchema =
  typeof WorkflowExecutionCompletedResponseSchema.infer

export const WorkflowExecutionFailedAttributesSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  failure: FailureSchema.describe('Details about the failure that caused the workflow to fail.'),
  'attempt?': type('number.integer').describe(
    'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
  ),
}).describe('Attributes for workflow execution failed events.')

export type WorkflowExecutionFailedAttributesSchema =
  typeof WorkflowExecutionFailedAttributesSchema.infer

export const WorkflowExecutionFailedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_EXECUTION_FAILED'").describe('Event type discriminator.'),
  attributes: WorkflowExecutionFailedAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a workflow execution fails due to an unhandled exception.\n\nThis is a terminal event indicating the workflow ended with an error.',
)

export type WorkflowExecutionFailedResponseSchema =
  typeof WorkflowExecutionFailedResponseSchema.infer

export const WorkflowExecutionCanceledAttributesSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  'reason?': type('string | null').describe('Optional reason provided for the cancellation.'),
  'attempt?': type('number.integer').describe(
    'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
  ),
}).describe('Attributes for workflow execution canceled events.')

export type WorkflowExecutionCanceledAttributesSchema =
  typeof WorkflowExecutionCanceledAttributesSchema.infer

export const WorkflowExecutionCanceledResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_EXECUTION_CANCELED'").describe('Event type discriminator.'),
  attributes: WorkflowExecutionCanceledAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a workflow execution is canceled.\n\nThis is a terminal event indicating the workflow was explicitly canceled.',
)

export type WorkflowExecutionCanceledResponseSchema =
  typeof WorkflowExecutionCanceledResponseSchema.infer

export const WorkflowExecutionContinuedAsNewAttributesResponseSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  new_execution_run_id: type('string').describe(
    'The run ID of the new workflow execution that continues this workflow.',
  ),
  workflow_name: type('string').describe('The registered name of the continued workflow.'),
  input: JSONPayloadResponseSchema.describe(
    'The input arguments passed to the new workflow execution.',
  ),
}).describe('Attributes for workflow execution continued-as-new events.')

export type WorkflowExecutionContinuedAsNewAttributesResponseSchema =
  typeof WorkflowExecutionContinuedAsNewAttributesResponseSchema.infer

export const WorkflowExecutionContinuedAsNewResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_EXECUTION_CONTINUED_AS_NEW'").describe('Event type discriminator.'),
  attributes: WorkflowExecutionContinuedAsNewAttributesResponseSchema.describe(
    'Event-specific attributes.',
  ),
}).describe(
  'Emitted when a workflow continues as a new execution.\n\nThis occurs when a workflow uses continue-as-new to reset its history\nwhile maintaining logical continuity.',
)

export type WorkflowExecutionContinuedAsNewResponseSchema =
  typeof WorkflowExecutionContinuedAsNewResponseSchema.infer

export const WorkflowTaskTimedOutAttributesSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  'timeout_type?': type('string | null').describe(
    "The type of timeout that occurred (e.g., 'START_TO_CLOSE', 'SCHEDULE_TO_START').",
  ),
}).describe('Attributes for workflow task timed out events.')

export type WorkflowTaskTimedOutAttributesSchema = typeof WorkflowTaskTimedOutAttributesSchema.infer

export const WorkflowTaskTimedOutResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_TASK_TIMED_OUT'").describe('Event type discriminator.'),
  attributes: WorkflowTaskTimedOutAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a workflow task times out.\n\nThis indicates the workflow task (a unit of workflow execution) exceeded\nits configured timeout.',
)

export type WorkflowTaskTimedOutResponseSchema = typeof WorkflowTaskTimedOutResponseSchema.infer

export const WorkflowTaskFailedAttributesSchema = type({
  task_id: type('string').describe('Unique identifier for the task within the workflow execution.'),
  failure: FailureSchema.describe('Details about the failure that caused the task to fail.'),
}).describe('Attributes for workflow task failed events.')

export type WorkflowTaskFailedAttributesSchema = typeof WorkflowTaskFailedAttributesSchema.infer

export const WorkflowTaskFailedResponseSchema = type({
  event_id: type('string').describe('Unique identifier for this event instance.'),
  event_timestamp: type('number.integer').describe(
    'Unix timestamp in nanoseconds when the event was created.',
  ),
  root_workflow_exec_id: type('string').describe(
    'Execution ID of the root workflow that initiated this execution chain.',
  ),
  parent_workflow_exec_id: type('string | null').describe(
    'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
  ),
  'continued_run_id?': type('string | null').describe(
    'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
  ),
  'first_execution_run_id?': type('string | null').describe(
    'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
  ),
  'chain_run_id?': type('string | null').describe(
    'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
  ),
  'schedule_id?': type('string | null').describe(
    'Temporal schedule ID that triggered this execution, if any.',
  ),
  workflow_exec_id: type('string').describe(
    'Execution ID of the workflow that emitted this event.',
  ),
  workflow_run_id: type('string').describe(
    'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
  ),
  workflow_name: type('string').describe(
    'The registered name of the workflow that emitted this event.',
  ),
  event_type: type("'WORKFLOW_TASK_FAILED'").describe('Event type discriminator.'),
  attributes: WorkflowTaskFailedAttributesSchema.describe('Event-specific attributes.'),
}).describe(
  'Emitted when a workflow task fails.\n\nThis indicates an error occurred during workflow task execution,\nwhich may trigger a retry depending on configuration.',
)

export type WorkflowTaskFailedResponseSchema = typeof WorkflowTaskFailedResponseSchema.infer

export const ListWorkflowEventResponseSchema = type({
  events: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(WorkflowExecutionStartedResponseSchema).or(
                                    WorkflowExecutionCompletedResponseSchema,
                                  ),
                                ).or(WorkflowExecutionFailedResponseSchema),
                              ).or(WorkflowExecutionCanceledResponseSchema),
                            ).or(WorkflowExecutionContinuedAsNewResponseSchema),
                          ).or(WorkflowTaskTimedOutResponseSchema),
                        ).or(WorkflowTaskFailedResponseSchema),
                      ).or(CustomTaskStartedResponseSchema),
                    ).or(CustomTaskInProgressResponseSchema),
                  ).or(CustomTaskCompletedResponseSchema),
                ).or(CustomTaskFailedResponseSchema),
              ).or(CustomTaskTimedOutResponseSchema),
            ).or(CustomTaskCanceledResponseSchema),
          ).or(ActivityTaskStartedResponseSchema),
        ).or(ActivityTaskCompletedResponseSchema),
      ).or(ActivityTaskRetryingResponseSchema),
    ).or(ActivityTaskFailedResponseSchema),
  )
    .array()
    .describe('List of workflow events.'),
  'next_cursor?': type('string | null').describe('Cursor for pagination.'),
})

export type ListWorkflowEventResponseSchema = typeof ListWorkflowEventResponseSchema.infer

export const NetworkEncodedInputSchema = type({
  b64payload: type('string').describe('The encoded payload'),
  'encoding_options?': type(EncodedPayloadOptionsSchema)
    .array()
    .describe('The encoding of the payload'),
  'empty?': type('boolean').describe('Whether the payload is empty'),
})

export type NetworkEncodedInputSchema = typeof NetworkEncodedInputSchema.infer

export const ScheduleRangeSchema = type({
  start: 'number.integer',
  'end?': 'number.integer',
  'step?': 'number.integer',
})

export type ScheduleRangeSchema = typeof ScheduleRangeSchema.infer

export const ScheduleCalendarSchema = type({
  'second?': type(ScheduleRangeSchema).array(),
  'minute?': type(ScheduleRangeSchema).array(),
  'hour?': type(ScheduleRangeSchema).array(),
  'day_of_month?': type(ScheduleRangeSchema).array(),
  'month?': type(ScheduleRangeSchema).array(),
  'year?': type(ScheduleRangeSchema).array(),
  'day_of_week?': type(ScheduleRangeSchema).array(),
  'comment?': 'string | null',
})

export type ScheduleCalendarSchema = typeof ScheduleCalendarSchema.infer

export const ScheduleIntervalSchema = type({
  every: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
  'offset?': type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).or('null'),
})

export type ScheduleIntervalSchema = typeof ScheduleIntervalSchema.infer

export const ScheduleOverlapPolicySchema = type('1 | 2 | 3 | 4 | 5 | 6').describe(
  'Controls what happens when a workflow would be started by a schedule but\none is already running.',
)

export type ScheduleOverlapPolicySchema = typeof ScheduleOverlapPolicySchema.infer

export const SchedulePolicySchema = type({
  'catchup_window_seconds?': type('number.integer').describe(
    'After a Temporal server is unavailable, amount of time in seconds in the past to execute missed actions.',
  ),
  'overlap?': ScheduleOverlapPolicySchema.describe(
    'Policy controlling what to do when a workflow is already running.',
  ),
  'pause_on_failure?': type('boolean').describe(
    'Whether to pause the schedule after a workflow failure.',
  ),
})

export type SchedulePolicySchema = typeof SchedulePolicySchema.infer

export const PartialScheduleDefinitionSchema = type({
  'input?': type('unknown').describe('Input to provide to the workflow when starting it.'),
  'calendars?': type(ScheduleCalendarSchema)
    .array()
    .describe('Calendar-based specification of times.'),
  'intervals?': type(ScheduleIntervalSchema)
    .array()
    .describe('Interval-based specification of times.'),
  'cron_expressions?': type('string[]').describe('Cron-based specification of times.'),
  'skip?': type(ScheduleCalendarSchema).array().describe('Set of calendar times to skip.'),
  'start_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time after which the first action may be run.'),
  'end_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time after which no more actions will be run.'),
  'jitter?': type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe(
      "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
    ),
  'time_zone_name?': type('string | null').describe(
    'IANA time zone name, for example ``US/Central``.',
  ),
  'policy?': SchedulePolicySchema.describe('Policy for the schedule.'),
  'max_executions?': type('number.integer | null').describe(
    'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
  ),
}).describe(
  'Schedule definition for partial updates.\n\nAll fields are optional (inherited from _ScheduleRequestBase). Only explicitly-set\nfields are applied during an update; unset fields preserve the existing schedule values.',
)

export type PartialScheduleDefinitionSchema = typeof PartialScheduleDefinitionSchema.infer

export const QueryDefinitionSchema = type({
  name: type('string').describe('Name of the query'),
  'description?': type('string | null').describe('Description of the query'),
  input_schema: type('unknown').describe("Input JSON schema of the query's model"),
  'output_schema?': type('unknown | null').describe("Output JSON schema of the query's model"),
})

export type QueryDefinitionSchema = typeof QueryDefinitionSchema.infer

export const QueryInvocationBodySchema = type({
  name: type('string').describe('The name of the query to request'),
  'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
    .or('null')
    .describe('Input data for the query, matching its schema'),
})

export type QueryInvocationBodySchema = typeof QueryInvocationBodySchema.infer

export const QueryWorkflowResponseSchema = type({
  query_name: 'string',
  result: type('unknown').describe('The result of the Query workflow call'),
})

export type QueryWorkflowResponseSchema = typeof QueryWorkflowResponseSchema.infer

export const ResetInvocationBodySchema = type({
  event_id: type('number.integer').describe('The event ID to reset the workflow execution to'),
  'reason?': type('string | null').describe('Reason for resetting the workflow execution'),
  'exclude_signals?': type('boolean').describe(
    'Whether to exclude signals that happened after the reset point',
  ),
  'exclude_updates?': type('boolean').describe(
    'Whether to exclude updates that happened after the reset point',
  ),
})

export type ResetInvocationBodySchema = typeof ResetInvocationBodySchema.infer

export const ScalarMetricSchema = type({ value: 'number.integer | number' }).describe(
  'Scalar metric with a single value.',
)

export type ScalarMetricSchema = typeof ScalarMetricSchema.infer

export const ScheduleDefinitionSchema = type({
  input: type('unknown').describe('Input to provide to the workflow when starting it.'),
  'calendars?': type(ScheduleCalendarSchema)
    .array()
    .describe('Calendar-based specification of times.'),
  'intervals?': type(ScheduleIntervalSchema)
    .array()
    .describe('Interval-based specification of times.'),
  'cron_expressions?': type('string[]').describe('Cron-based specification of times.'),
  'skip?': type(ScheduleCalendarSchema).array().describe('Set of calendar times to skip.'),
  'start_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time after which the first action may be run.'),
  'end_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time after which no more actions will be run.'),
  'jitter?': type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe(
      "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
    ),
  'time_zone_name?': type('string | null').describe(
    'IANA time zone name, for example ``US/Central``.',
  ),
  'policy?': SchedulePolicySchema.describe('Policy for the schedule.'),
  'max_executions?': type('number.integer | null').describe(
    'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
  ),
  'schedule_id?': type('string | null').describe('Unique identifier for the schedule.'),
}).describe(
  'Specification of the times scheduled actions may occur.\n\nThe times are the union of :py:attr:`calendars`, :py:attr:`intervals`, and\n:py:attr:`cron_expressions` excluding anything in :py:attr:`skip`.\n\nUsed for input where schedule_id is optional (can be provided or auto-generated).',
)

export type ScheduleDefinitionSchema = typeof ScheduleDefinitionSchema.infer

export const ScheduleFutureExecutionSchema = type({
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the execution is scheduled to run.'),
})

export type ScheduleFutureExecutionSchema = typeof ScheduleFutureExecutionSchema.infer

export const ScheduleRecentExecutionSchema = type({
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the execution was scheduled to run.'),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Actual time the execution started.'),
  execution_id: type('string').describe('ID of the workflow execution that was started.'),
})

export type ScheduleRecentExecutionSchema = typeof ScheduleRecentExecutionSchema.infer

export const ScheduleDefinitionOutputSchema = type({
  input: type('unknown').describe('Input to provide to the workflow when starting it.'),
  'calendars?': type(ScheduleCalendarSchema)
    .array()
    .describe('Calendar-based specification of times.'),
  'intervals?': type(ScheduleIntervalSchema)
    .array()
    .describe('Interval-based specification of times.'),
  'cron_expressions?': type('string[]').describe('Cron-based specification of times.'),
  'skip?': type(ScheduleCalendarSchema).array().describe('Set of calendar times to skip.'),
  'start_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time after which the first action may be run.'),
  'end_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time after which no more actions will be run.'),
  'jitter?': type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe(
      "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
    ),
  'time_zone_name?': type('string | null').describe(
    'IANA time zone name, for example ``US/Central``.',
  ),
  'policy?': SchedulePolicySchema.describe('Policy for the schedule.'),
  schedule_id: type('string').describe('Unique identifier for the schedule.'),
  'remaining_executions?': type('number.integer | null').describe(
    'Remaining workflow executions before this schedule stops triggering automatically. null means unlimited; 0 means the limit has been reached and the schedule is exhausted.',
  ),
  workflow_name: type('string').describe('Name of the workflow this schedule triggers.'),
  'deployment_name?': type('string | null').describe(
    'Name of the deployment this schedule targets.',
  ),
  'user_id?': type('string | null').describe('ID of the user who created the schedule.'),
  paused: type('boolean').describe('Whether the schedule is currently paused.'),
  'note?': type('string | null').describe(
    'Human-readable note associated with the current pause or resume state.',
  ),
  'future_executions?': type(ScheduleFutureExecutionSchema)
    .array()
    .describe('Upcoming scheduled executions (10 next executions, earliest first).'),
  'recent_executions?': type(ScheduleRecentExecutionSchema)
    .array()
    .describe('Most recent scheduled executions (10 most recent, newest last).'),
}).describe(
  'Output representation of a schedule with required schedule_id.\n\nUsed when returning schedules from the API where schedule_id is always present.',
)

export type ScheduleDefinitionOutputSchema = typeof ScheduleDefinitionOutputSchema.infer

export const SignalDefinitionSchema = type({
  name: type('string').describe('Name of the signal'),
  'description?': type('string | null').describe('Description of the signal'),
  input_schema: type('unknown').describe("Input JSON schema of the signal's model"),
})

export type SignalDefinitionSchema = typeof SignalDefinitionSchema.infer

export const SignalInvocationBodySchema = type({
  name: type('string').describe('The name of the signal to send'),
  'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
    .or('null')
    .describe('Input data for the signal, matching its schema'),
  'call_context?': type(
    type({
      '[string]': type(
        type('boolean').or(
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        ),
      ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
    }).narrow((data) =>
      Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
    ),
  )
    .or('null')
    .describe(
      'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
    ),
})

export type SignalInvocationBodySchema = typeof SignalInvocationBodySchema.infer

export const SignalWorkflowResponseSchema = type({ 'message?': 'string' })

export type SignalWorkflowResponseSchema = typeof SignalWorkflowResponseSchema.infer

export const StreamEventSseErrorDataSchema = type({ error: 'string', reason: 'string' })

export type StreamEventSseErrorDataSchema = typeof StreamEventSseErrorDataSchema.infer

export const StreamEventWorkflowContextSchema = type({
  namespace: 'string',
  workflow_name: 'string',
  workflow_exec_id: 'string',
  'parent_workflow_exec_id?': 'string | null',
  'root_workflow_exec_id?': 'string | null',
})

export type StreamEventWorkflowContextSchema = typeof StreamEventWorkflowContextSchema.infer

export const StreamEventSsePayloadSchema = type({
  stream: 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  data: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(WorkflowExecutionStartedResponseSchema).or(
                                  WorkflowExecutionCompletedResponseSchema,
                                ),
                              ).or(WorkflowExecutionFailedResponseSchema),
                            ).or(WorkflowExecutionCanceledResponseSchema),
                          ).or(WorkflowExecutionContinuedAsNewResponseSchema),
                        ).or(WorkflowTaskTimedOutResponseSchema),
                      ).or(WorkflowTaskFailedResponseSchema),
                    ).or(CustomTaskStartedResponseSchema),
                  ).or(CustomTaskInProgressResponseSchema),
                ).or(CustomTaskCompletedResponseSchema),
              ).or(CustomTaskFailedResponseSchema),
            ).or(CustomTaskTimedOutResponseSchema),
          ).or(CustomTaskCanceledResponseSchema),
        ).or(ActivityTaskStartedResponseSchema),
      ).or(ActivityTaskCompletedResponseSchema),
    ).or(ActivityTaskRetryingResponseSchema),
  ).or(ActivityTaskFailedResponseSchema),
  workflow_context: StreamEventWorkflowContextSchema,
  'metadata?': 'unknown',
  broker_sequence: 'number.integer',
})

export type StreamEventSsePayloadSchema = typeof StreamEventSsePayloadSchema.infer

export const TempoTraceAttributeStringValueSchema = type({
  stringValue: type('string').describe('The string value of the attribute'),
})

export type TempoTraceAttributeStringValueSchema = typeof TempoTraceAttributeStringValueSchema.infer

export const TempoTraceAttributeIntValueSchema = type({
  intValue: type('string').describe('The integer value of the attribute'),
})

export type TempoTraceAttributeIntValueSchema = typeof TempoTraceAttributeIntValueSchema.infer

export const TempoTraceAttributeDoubleValueSchema = type({
  doubleValue: type('number').describe('The floating point value of the attribute'),
})

export type TempoTraceAttributeDoubleValueSchema = typeof TempoTraceAttributeDoubleValueSchema.infer

export const TempoTraceAttributeBoolValueSchema = type({
  boolValue: type('boolean').describe('The boolean value of the attribute'),
})

export type TempoTraceAttributeBoolValueSchema = typeof TempoTraceAttributeBoolValueSchema.infer

export const TempoTraceAttributeArrayElementSchema = type({
  'stringValue?': type('string | null').describe('A string element in the array'),
  'intValue?': type('string | null').describe('An integer element in the array'),
  'doubleValue?': type('number | null').describe('A floating point element in the array'),
  'boolValue?': type('boolean | null').describe('A boolean element in the array'),
})

export type TempoTraceAttributeArrayElementSchema =
  typeof TempoTraceAttributeArrayElementSchema.infer

export const TempoTraceAttributeArrayContainerSchema = type({
  'values?': type(TempoTraceAttributeArrayElementSchema)
    .array()
    .describe('The values of the array'),
})

export type TempoTraceAttributeArrayContainerSchema =
  typeof TempoTraceAttributeArrayContainerSchema.infer

export const TempoTraceAttributeArrayValueSchema = type({
  arrayValue: TempoTraceAttributeArrayContainerSchema.describe('The array value of the attribute'),
})

export type TempoTraceAttributeArrayValueSchema = typeof TempoTraceAttributeArrayValueSchema.infer

export const TempoTraceAttributeSchema = type({
  key: type('string').describe('The key of the attribute'),
  value: type(
    type(
      type(type(TempoTraceAttributeStringValueSchema).or(TempoTraceAttributeIntValueSchema)).or(
        TempoTraceAttributeDoubleValueSchema,
      ),
    ).or(TempoTraceAttributeBoolValueSchema),
  )
    .or(TempoTraceAttributeArrayValueSchema)
    .describe('The value of the attribute'),
})

export type TempoTraceAttributeSchema = typeof TempoTraceAttributeSchema.infer

export const TempoTraceResourceSchema = type({
  'attributes?': type(TempoTraceAttributeSchema).array().describe('The attributes of the resource'),
})

export type TempoTraceResourceSchema = typeof TempoTraceResourceSchema.infer

export const TempoTraceScopeSchema = type({ name: type('string').describe('The name of the span') })

export type TempoTraceScopeSchema = typeof TempoTraceScopeSchema.infer

export const TempoTraceScopeKindSchema = type(
  "'SPAN_KIND_INTERNAL' | 'SPAN_KIND_SERVER' | 'SPAN_KIND_CLIENT'",
)

export type TempoTraceScopeKindSchema = typeof TempoTraceScopeKindSchema.infer

export const TempoTraceEventSchema = type({
  name: type('string').describe('The name of the event'),
  timeUnixNano: type('string').describe('The time of the event in Unix nano'),
  'attributes?': type(TempoTraceAttributeSchema).array().describe('The attributes of the event'),
})

export type TempoTraceEventSchema = typeof TempoTraceEventSchema.infer

export const TempoTraceSpanSchema = type({
  traceId: type('string').describe('The trace ID of the scope'),
  spanId: type('string').describe('The span ID of the scope'),
  'parentSpanId?': type('string | null').describe('The parent span ID of the scope'),
  name: type('string').describe('The name of the scope'),
  kind: TempoTraceScopeKindSchema.describe('The kind of the scope'),
  startTimeUnixNano: type('string').describe('The start time of the scope in Unix nano'),
  endTimeUnixNano: type('string').describe('The end time of the scope in Unix nano'),
  'attributes?': type(TempoTraceAttributeSchema).array().describe('The attributes of the scope'),
  'events?': type(TempoTraceEventSchema).array().describe('The events of the scope'),
})

export type TempoTraceSpanSchema = typeof TempoTraceSpanSchema.infer

export const TempoTraceScopeSpanSchema = type({
  scope: TempoTraceScopeSchema.describe('The scope of the span'),
  'spans?': type(TempoTraceSpanSchema).array().describe('The spans of the scope'),
})

export type TempoTraceScopeSpanSchema = typeof TempoTraceScopeSpanSchema.infer

export const TempoTraceBatchSchema = type({
  resource: TempoTraceResourceSchema.describe('The resource of the batch'),
  'scopeSpans?': type(TempoTraceScopeSpanSchema).array().describe('The spans of the scope'),
})

export type TempoTraceBatchSchema = typeof TempoTraceBatchSchema.infer

export const TempoGetTraceResponseSchema = type({
  'batches?': type(TempoTraceBatchSchema).array().describe('The batches of the trace'),
}).describe(
  'Trace response in OpenTelemetry format.\n\nThis is the unified trace format used across all trace providers (Tempo, ClickHouse, etc.).\nRegardless of the underlying backend, all trace data is normalized to this Tempo-compatible\nOpenTelemetry format to ensure consistency in the API response structure.',
)

export type TempoGetTraceResponseSchema = typeof TempoGetTraceResponseSchema.infer

export const TimeSeriesMetricSchema = type({
  value: type(type(['number.integer', 'number.integer | number'])).array(),
}).describe('Time-series metric with timestamp-value pairs.')

export type TimeSeriesMetricSchema = typeof TimeSeriesMetricSchema.infer

export const UpdateDefinitionSchema = type({
  name: type('string').describe('Name of the update'),
  'description?': type('string | null').describe('Description of the update'),
  input_schema: type('unknown').describe("Input JSON schema of the update's model"),
  'output_schema?': type('unknown | null').describe("Output JSON schema of the update's model"),
})

export type UpdateDefinitionSchema = typeof UpdateDefinitionSchema.infer

export const WorkflowsWorkerSpecUpdateSchema = type({
  'github_url?': type('string | null').describe(
    "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
  ),
  'repository_url?': type('string | null').describe(
    "Rebuild the worker from this repository, on GitHub or the git server, dropping 'archive_id'.",
  ),
  'revision?': 'string | null',
  'archive_id?': type('string.uuid | null').describe(
    "Rebuild the worker from this archive, dropping 'repository_url' and 'revision'. Sending 'repository_url' instead moves it back to a repository.",
  ),
  'backend_spec?': type(DeploymentMistralCloudBackendSpecSchema)
    .or('null')
    .describe('Backend-specific configuration for the Mistral Cloud backend.'),
  'requested_roles?': type('string[] | null').describe(
    'The complete workspace-role set after the update, beyond `workflow_executor`. Replaces the current roles; omit it to leave them unchanged, send an empty list to drop all extras. Granted only if the deploying user holds them.',
  ),
})

export type WorkflowsWorkerSpecUpdateSchema = typeof WorkflowsWorkerSpecUpdateSchema.infer

export const UpdateDeploymentRequestSchema = type({
  'spec?': type(WorkflowsWorkerSpecUpdateSchema).or('null'),
  'resources?': type(DeploymentResourceConfigUpdateSchema).or('null'),
})

export type UpdateDeploymentRequestSchema = typeof UpdateDeploymentRequestSchema.infer

export const UpdateInvocationBodySchema = type({
  name: type('string').describe('The name of the update to request'),
  'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
    .or('null')
    .describe('Input data for the update, matching its schema'),
  'call_context?': type(
    type({
      '[string]': type(
        type('boolean').or(
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        ),
      ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
    }).narrow((data) =>
      Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
    ),
  )
    .or('null')
    .describe(
      'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
    ),
})

export type UpdateInvocationBodySchema = typeof UpdateInvocationBodySchema.infer

export const UpdateWorkflowResponseSchema = type({
  update_name: 'string',
  result: type('unknown').describe('The result of the Update workflow call'),
})

export type UpdateWorkflowResponseSchema = typeof UpdateWorkflowResponseSchema.infer

export const WorkflowTypeSchema = type("'code'")

export type WorkflowTypeSchema = typeof WorkflowTypeSchema.infer

export const WorkflowSchema = type({
  id: type('string.uuid').describe('Unique identifier of the workflow'),
  name: type('string').describe('Name of the workflow'),
  display_name: type('string').describe('Display name of the workflow'),
  type: WorkflowTypeSchema.describe('Type of the workflow'),
  'description?': type('string | null').describe('Description of the workflow'),
  customer_id: type('string.uuid').describe('Customer ID of the workflow'),
  workspace_id: type('string.uuid').describe('Workspace ID of the workflow'),
  'shared_namespace?': type('string | null').describe(
    "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
  ),
  'available_in_chat_assistant?': type('boolean').describe(
    'Whether the workflow is available in chat assistant',
  ),
  'is_technical?': type('boolean').describe('Whether the workflow is technical (e.g. SDK-managed)'),
  'archived?': type('boolean').describe('Whether the workflow is archived'),
  'tags?': type('string[]').describe('Tags for filtering and discovery'),
})

export type WorkflowSchema = typeof WorkflowSchema.infer

export const WorkflowArchiveResponseSchema = type({
  workflow: WorkflowSchema.describe('The workflow spec'),
})

export type WorkflowArchiveResponseSchema = typeof WorkflowArchiveResponseSchema.infer

export const WorkflowMetadataSchema = type({
  'shared_namespace?': type('string | null').describe(
    'Namespace for shared workflows, None if user-owned',
  ),
})

export type WorkflowMetadataSchema = typeof WorkflowMetadataSchema.infer

export const WorkflowBasicDefinitionSchema = type({
  id: 'string.uuid',
  name: type('string').describe('The name of the workflow'),
  display_name: type('string').describe('The display name of the workflow'),
  'description?': type('string | null').describe('A description of the workflow'),
  'metadata?': WorkflowMetadataSchema.describe('Workflow metadata'),
  archived: type('boolean').describe('Whether the workflow is archived'),
  'tags?': type('string[]').describe('Workflow tags'),
})

export type WorkflowBasicDefinitionSchema = typeof WorkflowBasicDefinitionSchema.infer

export const WorkflowBulkArchiveRequestSchema = type({
  workflow_ids: type('string.uuid[]')
    .and(type('unknown[] <= 100'))
    .describe('List of workflow IDs to archive'),
})

export type WorkflowBulkArchiveRequestSchema = typeof WorkflowBulkArchiveRequestSchema.infer

export const WorkflowBulkErrorSchema = type({
  workflow_id: type('string.uuid').describe('The requested workflow ID'),
  'workflow?': type(WorkflowSchema).or('null').describe('The workflow, if found'),
  message: type('string').describe('Error message describing why the operation failed'),
})

export type WorkflowBulkErrorSchema = typeof WorkflowBulkErrorSchema.infer

export const WorkflowBulkArchiveResponseSchema = type({
  archived: type(WorkflowSchema)
    .array()
    .describe('Workflows that were successfully archived or were already archived'),
  'errored?': type(WorkflowBulkErrorSchema)
    .array()
    .describe('Workflows that could not be archived and the corresponding error messages'),
})

export type WorkflowBulkArchiveResponseSchema = typeof WorkflowBulkArchiveResponseSchema.infer

export const WorkflowBulkUnarchiveRequestSchema = type({
  workflow_ids: type('string.uuid[]')
    .and(type('unknown[] <= 100'))
    .describe('List of workflow IDs to unarchive'),
})

export type WorkflowBulkUnarchiveRequestSchema = typeof WorkflowBulkUnarchiveRequestSchema.infer

export const WorkflowBulkUnarchiveResponseSchema = type({
  unarchived: type(WorkflowSchema)
    .array()
    .describe('Workflows that were successfully unarchived or were already unarchived'),
  'errored?': type(WorkflowBulkErrorSchema)
    .array()
    .describe('Workflows that could not be unarchived and the corresponding error messages'),
})

export type WorkflowBulkUnarchiveResponseSchema = typeof WorkflowBulkUnarchiveResponseSchema.infer

export const WorkflowCodeDefinitionSchema = type({
  input_schema: type('unknown').describe("Input schema of the workflow's run method"),
  'output_schema?': type('unknown | null').describe("Output schema of the workflow's run method"),
  'signals?': type(SignalDefinitionSchema)
    .array()
    .describe('Signal handlers defined by the workflow'),
  'queries?': type(QueryDefinitionSchema)
    .array()
    .describe('Query handlers defined by the workflow'),
  'updates?': type(UpdateDefinitionSchema)
    .array()
    .describe('Update handlers defined by the workflow'),
  'enforce_determinism?': type('boolean').describe(
    'Whether the workflow enforces deterministic execution',
  ),
  'on_behalf_of?': type('boolean').describe(
    "Whether the workflow must run associated to a user's identity",
  ),
  'execution_timeout?': type('number').describe(
    'Maximum total execution time including retries and continue-as-new',
  ),
  'plugin_metadata?': type('unknown | null').describe(
    'Plugin-specific metadata (e.g. connector declarations)',
  ),
})

export type WorkflowCodeDefinitionSchema = typeof WorkflowCodeDefinitionSchema.infer

export const WorkflowEventTypeSchema = type.enumerated(
  'WORKFLOW_EXECUTION_STARTED',
  'WORKFLOW_EXECUTION_COMPLETED',
  'WORKFLOW_EXECUTION_FAILED',
  'WORKFLOW_EXECUTION_CANCELED',
  'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
  'WORKFLOW_TASK_TIMED_OUT',
  'WORKFLOW_TASK_FAILED',
  'CUSTOM_TASK_STARTED',
  'CUSTOM_TASK_IN_PROGRESS',
  'CUSTOM_TASK_COMPLETED',
  'CUSTOM_TASK_FAILED',
  'CUSTOM_TASK_TIMED_OUT',
  'CUSTOM_TASK_CANCELED',
  'ACTIVITY_TASK_STARTED',
  'ACTIVITY_TASK_COMPLETED',
  'ACTIVITY_TASK_RETRYING',
  'ACTIVITY_TASK_FAILED',
)

export type WorkflowEventTypeSchema = typeof WorkflowEventTypeSchema.infer

export const WorkflowExecutionStatusSchema = type(
  "'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELED' | 'TERMINATED' | 'CONTINUED_AS_NEW' | 'TIMED_OUT' | 'RETRYING_AFTER_ERROR'",
)

export type WorkflowExecutionStatusSchema = typeof WorkflowExecutionStatusSchema.infer

export const WorkflowExecutionWithoutResultResponseSchema = type({
  workflow_name: type('string').describe('The name of the workflow'),
  'workflow_id?': type('string.uuid | null').describe('The ID of the workflow'),
  'deployment_name?': type('string | null').describe(
    'The name of the deployment that ran this execution',
  ),
  execution_id: type('string').describe('The ID of the workflow execution'),
  'parent_execution_id?': type('string | null').describe(
    'The parent execution ID of the workflow execution',
  ),
  root_execution_id: type('string').describe('The root execution ID of the workflow execution'),
  'run_id?': type('string | null').describe('The unique run identifier (database UUID)'),
  'user_id?': type('string | null').describe('The ID of the user who triggered the execution'),
  status: type(WorkflowExecutionStatusSchema)
    .or('null')
    .describe('The status of the workflow execution'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the workflow execution'),
  end_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the workflow execution, if available'),
  'total_duration_ms?': type('number.integer | null').describe(
    'The total duration of the trace in milliseconds',
  ),
})

export type WorkflowExecutionWithoutResultResponseSchema =
  typeof WorkflowExecutionWithoutResultResponseSchema.infer

export const WorkflowExecutionListResponseSchema = type({
  executions: type(WorkflowExecutionWithoutResultResponseSchema)
    .array()
    .describe('A list of workflow executions'),
  'next_page_token?': type('string | null').describe(
    'Token to use for fetching the next page of results. Null if this is the last page.',
  ),
}).describe(
  'Deprecated: use WorkflowRunListResponse instead. Will be removed in the next major version.',
)

export type WorkflowExecutionListResponseSchema = typeof WorkflowExecutionListResponseSchema.infer

export const WorkflowExecutionTraceSummaryAttributesValuesSchema = type(
  'string | number.integer | number | boolean | unknown[] | null',
)

export type WorkflowExecutionTraceSummaryAttributesValuesSchema =
  typeof WorkflowExecutionTraceSummaryAttributesValuesSchema.infer

export const WorkflowExecutionProgressTraceEventSchema = type({
  'type?': EventTypeSchema,
  name: type('string').describe('Name of the event'),
  id: type('string').describe('The ID of the event'),
  timestamp_unix_nano: type('number.integer').describe(
    'The timestamp of the event in nanoseconds since the Unix epoch',
  ),
  attributes: type({ '[string]': WorkflowExecutionTraceSummaryAttributesValuesSchema }).describe(
    'The attributes of the event',
  ),
  'internal?': type('boolean').describe('Whether the event is internal'),
  'status?': EventProgressStatusSchema.describe('The progress message'),
  start_time_unix_ms: type('number.integer').describe(
    'The start time of the event in milliseconds since the Unix epoch',
  ),
  'end_time_unix_ms?': type('number.integer | null').describe(
    'The end time of the event in milliseconds since the Unix epoch',
  ),
  'error?': type('string | null').describe('The error message, if any'),
})

export type WorkflowExecutionProgressTraceEventSchema =
  typeof WorkflowExecutionProgressTraceEventSchema.infer

export const WorkflowExecutionRequestSchema = type({
  'execution_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe(
      'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
    ),
  'input?': type(type('unknown').or(type({})))
    .or('null')
    .describe(
      "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
    ),
  'wait_for_result?': type('boolean').describe(
    'If true, wait for the workflow to complete and return the result directly.',
  ),
  'timeout_seconds?': type('number | null').describe(
    'Maximum time to wait for completion when wait_for_result is true.',
  ),
  'custom_tracing_attributes?': type(type({ '[string]': 'string' })).or('null'),
  'force_new_trace?': type('boolean').describe(
    "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
  ),
  'traceparent?': type('string | null').describe(
    "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
  ),
  'extensions?': type('unknown | null').describe(
    'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
  ),
  'call_context?': type(
    type({
      '[string]': type(
        type('boolean').or(
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        ),
      ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
    }).narrow((data) =>
      Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
    ),
  )
    .or('null')
    .describe(
      'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
    ),
  'task_queue?': type('string | null').describe('Deprecated. Use deployment_name instead.'),
  'deployment_name?': type('string | null').describe(
    'Name of the deployment to route this execution to',
  ),
})

export type WorkflowExecutionRequestSchema = typeof WorkflowExecutionRequestSchema.infer

export const WorkflowExecutionResponseSchema = type({
  workflow_name: type('string').describe('The name of the workflow'),
  'workflow_id?': type('string.uuid | null').describe('The ID of the workflow'),
  'deployment_name?': type('string | null').describe(
    'The name of the deployment that ran this execution',
  ),
  execution_id: type('string').describe('The ID of the workflow execution'),
  'parent_execution_id?': type('string | null').describe(
    'The parent execution ID of the workflow execution',
  ),
  root_execution_id: type('string').describe('The root execution ID of the workflow execution'),
  'run_id?': type('string | null').describe('The unique run identifier (database UUID)'),
  'user_id?': type('string | null').describe('The ID of the user who triggered the execution'),
  status: type(WorkflowExecutionStatusSchema)
    .or('null')
    .describe('The status of the workflow execution'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the workflow execution'),
  end_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the workflow execution, if available'),
  'total_duration_ms?': type('number.integer | null').describe(
    'The total duration of the trace in milliseconds',
  ),
  result: type('unknown | null').describe('The result of the workflow execution, if available'),
  'search_keys?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe("The execution's search keys (metadata), if requested via include_search_keys."),
})

export type WorkflowExecutionResponseSchema = typeof WorkflowExecutionResponseSchema.infer

export const WorkflowExecutionSyncResponseSchema = type({
  workflow_name: type('string').describe('Name of the workflow that was executed'),
  execution_id: type('string').describe('ID of the workflow execution'),
  result: type('unknown').describe('The result of the workflow execution'),
}).describe('Response model for synchronous workflow execution')

export type WorkflowExecutionSyncResponseSchema = typeof WorkflowExecutionSyncResponseSchema.infer

export const WorkflowExecutionTraceEventSchema = type({
  'type?': EventTypeSchema,
  name: type('string').describe('Name of the event'),
  id: type('string').describe('The ID of the event'),
  timestamp_unix_nano: type('number.integer').describe(
    'The timestamp of the event in nanoseconds since the Unix epoch',
  ),
  attributes: type({ '[string]': WorkflowExecutionTraceSummaryAttributesValuesSchema }).describe(
    'The attributes of the event',
  ),
  'internal?': type('boolean').describe('Whether the event is internal'),
})

export type WorkflowExecutionTraceEventSchema = typeof WorkflowExecutionTraceEventSchema.infer

export const WorkflowExecutionTraceEventsResponseSchema = type({
  workflow_name: type('string').describe('The name of the workflow'),
  'workflow_id?': type('string.uuid | null').describe('The ID of the workflow'),
  'deployment_name?': type('string | null').describe(
    'The name of the deployment that ran this execution',
  ),
  execution_id: type('string').describe('The ID of the workflow execution'),
  'parent_execution_id?': type('string | null').describe(
    'The parent execution ID of the workflow execution',
  ),
  root_execution_id: type('string').describe('The root execution ID of the workflow execution'),
  'run_id?': type('string | null').describe('The unique run identifier (database UUID)'),
  'user_id?': type('string | null').describe('The ID of the user who triggered the execution'),
  status: type(WorkflowExecutionStatusSchema)
    .or('null')
    .describe('The status of the workflow execution'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the workflow execution'),
  end_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the workflow execution, if available'),
  'total_duration_ms?': type('number.integer | null').describe(
    'The total duration of the trace in milliseconds',
  ),
  result: type('unknown | null').describe('The result of the workflow execution, if available'),
  'search_keys?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe("The execution's search keys (metadata), if requested via include_search_keys."),
  'events?': type(
    type(WorkflowExecutionTraceEventSchema).or(WorkflowExecutionProgressTraceEventSchema),
  )
    .array()
    .describe('The events of the workflow execution'),
})

export type WorkflowExecutionTraceEventsResponseSchema =
  typeof WorkflowExecutionTraceEventsResponseSchema.infer

export const WorkflowExecutionTraceOTelResponseSchema = type({
  workflow_name: type('string').describe('The name of the workflow'),
  'workflow_id?': type('string.uuid | null').describe('The ID of the workflow'),
  'deployment_name?': type('string | null').describe(
    'The name of the deployment that ran this execution',
  ),
  execution_id: type('string').describe('The ID of the workflow execution'),
  'parent_execution_id?': type('string | null').describe(
    'The parent execution ID of the workflow execution',
  ),
  root_execution_id: type('string').describe('The root execution ID of the workflow execution'),
  'run_id?': type('string | null').describe('The unique run identifier (database UUID)'),
  'user_id?': type('string | null').describe('The ID of the user who triggered the execution'),
  status: type(WorkflowExecutionStatusSchema)
    .or('null')
    .describe('The status of the workflow execution'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the workflow execution'),
  end_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the workflow execution, if available'),
  'total_duration_ms?': type('number.integer | null').describe(
    'The total duration of the trace in milliseconds',
  ),
  result: type('unknown | null').describe('The result of the workflow execution, if available'),
  'search_keys?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe("The execution's search keys (metadata), if requested via include_search_keys."),
  data_source: type('string').describe('The data source of the trace'),
  'otel_trace_id?': type('string | null').describe('The ID of the trace'),
  'otel_trace_data?': type(TempoGetTraceResponseSchema)
    .or('null')
    .describe('The raw OpenTelemetry trace data'),
})

export type WorkflowExecutionTraceOTelResponseSchema =
  typeof WorkflowExecutionTraceOTelResponseSchema.infer

export const WorkflowExecutionTraceSummarySpanSchema = scope({
  WorkflowExecutionTraceSummaryAttributesValuesSchema:
    WorkflowExecutionTraceSummaryAttributesValuesSchema,
  WorkflowExecutionTraceEventSchema: WorkflowExecutionTraceEventSchema,
  WorkflowExecutionTraceSummarySpanSchema: {
    span_id: ['string', '@', 'The ID of the span'],
    name: ['string', '@', 'The name of the span'],
    start_time_unix_nano: [
      'number.integer',
      '@',
      'The start time of the span in nanoseconds since the Unix epoch',
    ],
    end_time_unix_nano: [
      'number.integer | null',
      '@',
      'The end time of the span in nanoseconds since the Unix epoch',
    ],
    attributes: [
      { '[string]': 'WorkflowExecutionTraceSummaryAttributesValuesSchema' },
      '@',
      'The attributes of the span',
    ],
    events: ['WorkflowExecutionTraceEventSchema[]', '@', 'The events of the span'],
    'children?': ['WorkflowExecutionTraceSummarySpanSchema[]', '@', 'The child spans of the span'],
  },
}).export().WorkflowExecutionTraceSummarySpanSchema

export type WorkflowExecutionTraceSummarySpanSchema =
  typeof WorkflowExecutionTraceSummarySpanSchema.infer

export const WorkflowExecutionTraceSummaryResponseSchema = type({
  workflow_name: type('string').describe('The name of the workflow'),
  'workflow_id?': type('string.uuid | null').describe('The ID of the workflow'),
  'deployment_name?': type('string | null').describe(
    'The name of the deployment that ran this execution',
  ),
  execution_id: type('string').describe('The ID of the workflow execution'),
  'parent_execution_id?': type('string | null').describe(
    'The parent execution ID of the workflow execution',
  ),
  root_execution_id: type('string').describe('The root execution ID of the workflow execution'),
  'run_id?': type('string | null').describe('The unique run identifier (database UUID)'),
  'user_id?': type('string | null').describe('The ID of the user who triggered the execution'),
  status: type(WorkflowExecutionStatusSchema)
    .or('null')
    .describe('The status of the workflow execution'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the workflow execution'),
  end_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the workflow execution, if available'),
  'total_duration_ms?': type('number.integer | null').describe(
    'The total duration of the trace in milliseconds',
  ),
  result: type('unknown | null').describe('The result of the workflow execution, if available'),
  'search_keys?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe("The execution's search keys (metadata), if requested via include_search_keys."),
  'span_tree?': type(WorkflowExecutionTraceSummarySpanSchema)
    .or('null')
    .describe('The root span of the trace'),
})

export type WorkflowExecutionTraceSummaryResponseSchema =
  typeof WorkflowExecutionTraceSummaryResponseSchema.infer

export const WorkflowWithWorkerStatusSchema = type({
  id: type('string.uuid').describe('Unique identifier of the workflow'),
  name: type('string').describe('Name of the workflow'),
  display_name: type('string').describe('Display name of the workflow'),
  type: WorkflowTypeSchema.describe('Type of the workflow'),
  'description?': type('string | null').describe('Description of the workflow'),
  customer_id: type('string.uuid').describe('Customer ID of the workflow'),
  workspace_id: type('string.uuid').describe('Workspace ID of the workflow'),
  'shared_namespace?': type('string | null').describe(
    "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
  ),
  'available_in_chat_assistant?': type('boolean').describe(
    'Whether the workflow is available in chat assistant',
  ),
  'is_technical?': type('boolean').describe('Whether the workflow is technical (e.g. SDK-managed)'),
  'archived?': type('boolean').describe('Whether the workflow is archived'),
  'tags?': type('string[]').describe('Tags for filtering and discovery'),
  active: type('boolean').describe('Whether the workflow is active'),
})

export type WorkflowWithWorkerStatusSchema = typeof WorkflowWithWorkerStatusSchema.infer

export const WorkflowGetResponseSchema = type({
  workflow: WorkflowWithWorkerStatusSchema.describe('The workflow spec'),
})

export type WorkflowGetResponseSchema = typeof WorkflowGetResponseSchema.infer

export const WorkflowListResponseSchema = type({
  workflows: type(WorkflowBasicDefinitionSchema).array().describe('A list of workflows'),
  next_cursor: 'string | null',
})

export type WorkflowListResponseSchema = typeof WorkflowListResponseSchema.infer

export const WorkflowMetricsSchema = type({
  execution_count: ScalarMetricSchema,
  success_count: ScalarMetricSchema,
  error_count: ScalarMetricSchema,
  average_latency_ms: ScalarMetricSchema,
  latency_over_time: TimeSeriesMetricSchema,
  retry_rate: ScalarMetricSchema.describe(
    'Deprecated, always -1. Never measured retries; use error_count instead.',
  ),
}).describe(
  'Complete metrics for a specific workflow.\n\nThis type combines all metric categories.',
)

export type WorkflowMetricsSchema = typeof WorkflowMetricsSchema.infer

export const WorkflowRegistrationSchema = type({
  id: type('string.uuid').describe('Unique identifier of the workflow registration'),
  'deployment_id?': type('string.uuid | null').describe(
    'Deprecated. Use deployment_name instead. Will be removed in a future release.',
  ),
  'task_queue?': type('string | null').describe(
    'Deprecated. Use deployment_name instead. Will be removed in a future release.',
  ),
  definition: WorkflowCodeDefinitionSchema,
  workflow_id: type('string.uuid').describe('Workflow ID of the workflow'),
  'workflow?': type(WorkflowSchema).or('null').describe('Workflow of the workflow registration'),
  'deployment_name?': type('string | null').describe(
    'Name of the deployment this registration belongs to',
  ),
  'compatible_with_chat_assistant?': type('boolean').describe(
    'Whether the workflow is compatible with chat assistant',
  ),
})

export type WorkflowRegistrationSchema = typeof WorkflowRegistrationSchema.infer

export const WorkflowRegistrationWithWorkerStatusSchema = type({
  id: type('string.uuid').describe('Unique identifier of the workflow registration'),
  'deployment_id?': type('string.uuid | null').describe(
    'Deprecated. Use deployment_name instead. Will be removed in a future release.',
  ),
  'task_queue?': type('string | null').describe(
    'Deprecated. Use deployment_name instead. Will be removed in a future release.',
  ),
  definition: WorkflowCodeDefinitionSchema,
  workflow_id: type('string.uuid').describe('Workflow ID of the workflow'),
  'workflow?': type(WorkflowSchema).or('null').describe('Workflow of the workflow registration'),
  'deployment_name?': type('string | null').describe(
    'Name of the deployment this registration belongs to',
  ),
  'compatible_with_chat_assistant?': type('boolean').describe(
    'Whether the workflow is compatible with chat assistant',
  ),
  active: type('boolean').describe('Whether the workflow registration is active'),
})

export type WorkflowRegistrationWithWorkerStatusSchema =
  typeof WorkflowRegistrationWithWorkerStatusSchema.infer

export const WorkflowRegistrationGetResponseSchema = type({
  workflow_registration: WorkflowRegistrationWithWorkerStatusSchema.describe(
    'The workflow registration',
  ),
  workflow_version: WorkflowRegistrationWithWorkerStatusSchema.describe(
    'Deprecated: use workflow_registration',
  ),
})

export type WorkflowRegistrationGetResponseSchema =
  typeof WorkflowRegistrationGetResponseSchema.infer

export const WorkflowRegistrationListResponseSchema = type({
  workflow_registrations: type(WorkflowRegistrationSchema)
    .array()
    .describe('A list of workflow registrations'),
  next_cursor: 'string | null',
  workflow_versions: type(WorkflowRegistrationSchema)
    .array()
    .describe('Deprecated: use workflow_registrations'),
})

export type WorkflowRegistrationListResponseSchema =
  typeof WorkflowRegistrationListResponseSchema.infer

export const WorkflowScheduleListResponseSchema = type({
  schedules: type(ScheduleDefinitionOutputSchema).array().describe('A list of workflow schedules'),
  'next_page_token?': type('string | null').describe('Token for the next page of results'),
})

export type WorkflowScheduleListResponseSchema = typeof WorkflowScheduleListResponseSchema.infer

export const WorkflowSchedulePauseRequestSchema = type({
  'note?': type('string | null').describe(
    'Optional note recorded in Temporal when pausing or resuming a schedule',
  ),
})

export type WorkflowSchedulePauseRequestSchema = typeof WorkflowSchedulePauseRequestSchema.infer

export const WorkflowScheduleRequestSchema = type({
  schedule: ScheduleDefinitionSchema.describe('The schedule definition'),
  'workflow_registration_id?': type('string.uuid | null').describe(
    'The ID of the workflow registration to schedule',
  ),
  'workflow_version_id?': type('string.uuid | null').describe(
    'Deprecated: use workflow_registration_id',
  ),
  'workflow_identifier?': type('string | null').describe(
    'The name or ID of the workflow to schedule',
  ),
  'workflow_task_queue?': type('string | null').describe(
    'Deprecated. Use deployment_name instead.',
  ),
  'schedule_id?': type('string | null').describe(
    'Allows you to specify a custom schedule ID. If not provided, a random ID will be generated.',
  ),
  'deployment_name?': type('string | null').describe(
    'Name of the deployment to route this schedule to',
  ),
})

export type WorkflowScheduleRequestSchema = typeof WorkflowScheduleRequestSchema.infer

export const WorkflowScheduleResponseSchema = type({
  schedule_id: type('string').describe('The ID of the schedule'),
})

export type WorkflowScheduleResponseSchema = typeof WorkflowScheduleResponseSchema.infer

export const WorkflowScheduleTriggerRequestSchema = type({
  'overlap?': type(ScheduleOverlapPolicySchema)
    .or('null')
    .describe('Optional overlap policy override to use for the immediate trigger.'),
})

export type WorkflowScheduleTriggerRequestSchema = typeof WorkflowScheduleTriggerRequestSchema.infer

export const WorkflowScheduleUpdateRequestSchema = type({
  schedule: PartialScheduleDefinitionSchema.describe(
    'Partial schedule definition to update. Unset fields preserve existing values.',
  ),
})

export type WorkflowScheduleUpdateRequestSchema = typeof WorkflowScheduleUpdateRequestSchema.infer

export const WorkflowTagsAddRequestSchema = type({
  tags: type('string[]').describe('Tags to add to the workflow. Existing tags are kept.'),
})

export type WorkflowTagsAddRequestSchema = typeof WorkflowTagsAddRequestSchema.infer

export const WorkflowUnarchiveResponseSchema = type({
  workflow: WorkflowSchema.describe('The workflow spec'),
})

export type WorkflowUnarchiveResponseSchema = typeof WorkflowUnarchiveResponseSchema.infer

export const WorkflowUpdateRequestSchema = type({
  'display_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('New display name value'),
  'description?': type('string | null').describe('New description value'),
  'available_in_chat_assistant?': type('boolean | null').describe(
    'Whether to make the workflow available in the chat assistant',
  ),
  'tags?': type('string[] | null').describe('New tags. Replaces the existing tag list.'),
})

export type WorkflowUpdateRequestSchema = typeof WorkflowUpdateRequestSchema.infer

export const WorkflowUpdateResponseSchema = type({
  workflow: WorkflowSchema.describe('Updated workflow'),
})

export type WorkflowUpdateResponseSchema = typeof WorkflowUpdateResponseSchema.infer

export const StreamErrorSchema = type({ error: 'string', reason: 'string' })

export type StreamErrorSchema = typeof StreamErrorSchema.infer

export const AcceptedDocumentResponseSchema = type({
  'status?': "'accepted'",
  position: 'number.integer',
  document_id: 'string',
  chunk_count: 'number.integer',
})

export type AcceptedDocumentResponseSchema = typeof AcceptedDocumentResponseSchema.infer

export const EqualSchema = type({
  'type?': "'equal'",
  field: 'string',
  value: type(
    type(type('number.integer').or('number')).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).or('string'),
}).describe('Field equals a scalar value.')

export type EqualSchema = typeof EqualSchema.infer

export const RangeSchema = type({
  'type?': "'range'",
  field: 'string',
  'gt?': type(
    type(type('number.integer').or('number')).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).or('null'),
  'gte?': type(
    type(type('number.integer').or('number')).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).or('null'),
  'lt?': type(
    type(type('number.integer').or('number')).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).or('null'),
  'lte?': type(
    type(type('number.integer').or('number')).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).or('null'),
}).describe('Check that the given field falls in a range.\n\nRequires at least one operator.')

export type RangeSchema = typeof RangeSchema.infer

export const InSchema = type({
  'type?': "'in'",
  field: 'string',
  values: type(
    type(
      type(type('number.integer').or('number')).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).or('string'),
  ).array(),
}).describe('Field is one of a set of values.')

export type InSchema = typeof InSchema.infer

export const AndSchema = scope({
  EqualSchema: EqualSchema,
  RangeSchema: RangeSchema,
  InSchema: InSchema,
  OrSchema: [
    {
      'type?': "'or'",
      matches: [
        [
          [
            [
              [
                [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
                '|',
                ['NotSchema', '&', { type: "'not'" }],
              ],
              '|',
              ['EqualSchema', '&', { type: "'equal'" }],
            ],
            '|',
            ['RangeSchema', '&', { type: "'range'" }],
          ],
          '|',
          ['InSchema', '&', { type: "'in'" }],
        ],
        '[]',
      ],
    },
    '@',
    'Disjunction: rows must match at least one sub-filter.',
  ],
  NotSchema: [
    {
      'type?': "'not'",
      match: [
        [
          [
            [
              [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
              '|',
              ['NotSchema', '&', { type: "'not'" }],
            ],
            '|',
            ['EqualSchema', '&', { type: "'equal'" }],
          ],
          '|',
          ['RangeSchema', '&', { type: "'range'" }],
        ],
        '|',
        ['InSchema', '&', { type: "'in'" }],
      ],
    },
    '@',
    'Negate a filter: rows must not match.',
  ],
  AndSchema: [
    {
      'type?': "'and'",
      matches: [
        [
          [
            [
              [
                [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
                '|',
                ['NotSchema', '&', { type: "'not'" }],
              ],
              '|',
              ['EqualSchema', '&', { type: "'equal'" }],
            ],
            '|',
            ['RangeSchema', '&', { type: "'range'" }],
          ],
          '|',
          ['InSchema', '&', { type: "'in'" }],
        ],
        '[]',
      ],
    },
    '@',
    'Conjunction: rows must match every sub-filter.',
  ],
}).export().AndSchema

export type AndSchema = typeof AndSchema.infer

export const OrSchema = scope({
  EqualSchema: EqualSchema,
  RangeSchema: RangeSchema,
  InSchema: InSchema,
  OrSchema: [
    {
      'type?': "'or'",
      matches: [
        [
          [
            [
              [
                [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
                '|',
                ['NotSchema', '&', { type: "'not'" }],
              ],
              '|',
              ['EqualSchema', '&', { type: "'equal'" }],
            ],
            '|',
            ['RangeSchema', '&', { type: "'range'" }],
          ],
          '|',
          ['InSchema', '&', { type: "'in'" }],
        ],
        '[]',
      ],
    },
    '@',
    'Disjunction: rows must match at least one sub-filter.',
  ],
  NotSchema: [
    {
      'type?': "'not'",
      match: [
        [
          [
            [
              [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
              '|',
              ['NotSchema', '&', { type: "'not'" }],
            ],
            '|',
            ['EqualSchema', '&', { type: "'equal'" }],
          ],
          '|',
          ['RangeSchema', '&', { type: "'range'" }],
        ],
        '|',
        ['InSchema', '&', { type: "'in'" }],
      ],
    },
    '@',
    'Negate a filter: rows must not match.',
  ],
  AndSchema: [
    {
      'type?': "'and'",
      matches: [
        [
          [
            [
              [
                [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
                '|',
                ['NotSchema', '&', { type: "'not'" }],
              ],
              '|',
              ['EqualSchema', '&', { type: "'equal'" }],
            ],
            '|',
            ['RangeSchema', '&', { type: "'range'" }],
          ],
          '|',
          ['InSchema', '&', { type: "'in'" }],
        ],
        '[]',
      ],
    },
    '@',
    'Conjunction: rows must match every sub-filter.',
  ],
}).export().OrSchema

export type OrSchema = typeof OrSchema.infer

export const NotSchema = scope({
  EqualSchema: EqualSchema,
  RangeSchema: RangeSchema,
  InSchema: InSchema,
  OrSchema: [
    {
      'type?': "'or'",
      matches: [
        [
          [
            [
              [
                [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
                '|',
                ['NotSchema', '&', { type: "'not'" }],
              ],
              '|',
              ['EqualSchema', '&', { type: "'equal'" }],
            ],
            '|',
            ['RangeSchema', '&', { type: "'range'" }],
          ],
          '|',
          ['InSchema', '&', { type: "'in'" }],
        ],
        '[]',
      ],
    },
    '@',
    'Disjunction: rows must match at least one sub-filter.',
  ],
  NotSchema: [
    {
      'type?': "'not'",
      match: [
        [
          [
            [
              [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
              '|',
              ['NotSchema', '&', { type: "'not'" }],
            ],
            '|',
            ['EqualSchema', '&', { type: "'equal'" }],
          ],
          '|',
          ['RangeSchema', '&', { type: "'range'" }],
        ],
        '|',
        ['InSchema', '&', { type: "'in'" }],
      ],
    },
    '@',
    'Negate a filter: rows must not match.',
  ],
  AndSchema: [
    {
      'type?': "'and'",
      matches: [
        [
          [
            [
              [
                [['AndSchema', '&', { type: "'and'" }], '|', ['OrSchema', '&', { type: "'or'" }]],
                '|',
                ['NotSchema', '&', { type: "'not'" }],
              ],
              '|',
              ['EqualSchema', '&', { type: "'equal'" }],
            ],
            '|',
            ['RangeSchema', '&', { type: "'range'" }],
          ],
          '|',
          ['InSchema', '&', { type: "'in'" }],
        ],
        '[]',
      ],
    },
    '@',
    'Conjunction: rows must match every sub-filter.',
  ],
}).export().NotSchema

export type NotSchema = typeof NotSchema.infer

export const BoolArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'bool[]'",
  '+': 'reject',
})

export type BoolArrayFieldDefinitionSchema = typeof BoolArrayFieldDefinitionSchema.infer

export const BoolFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'bool'",
  '+': 'reject',
})

export type BoolFieldDefinitionSchema = typeof BoolFieldDefinitionSchema.infer

export const CreateIngestionPipelineConfigurationRequestSchema = type({
  name: 'string',
  'pipeline_composition?': type(type({ '[string]': 'string' })).or('null'),
})

export type CreateIngestionPipelineConfigurationRequestSchema =
  typeof CreateIngestionPipelineConfigurationRequestSchema.infer

export const TextFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'text'",
  '+': 'reject',
})

export type TextFieldDefinitionSchema = typeof TextFieldDefinitionSchema.infer

export const KeywordFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'keyword'",
  '+': 'reject',
})

export type KeywordFieldDefinitionSchema = typeof KeywordFieldDefinitionSchema.infer

export const IntFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'int'",
  '+': 'reject',
})

export type IntFieldDefinitionSchema = typeof IntFieldDefinitionSchema.infer

export const LongFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'long'",
  '+': 'reject',
})

export type LongFieldDefinitionSchema = typeof LongFieldDefinitionSchema.infer

export const FloatFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'float'",
  '+': 'reject',
})

export type FloatFieldDefinitionSchema = typeof FloatFieldDefinitionSchema.infer

export const TimestampFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'timestamp'",
  '+': 'reject',
})

export type TimestampFieldDefinitionSchema = typeof TimestampFieldDefinitionSchema.infer

export const JsonFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'json'",
  '+': 'reject',
})

export type JsonFieldDefinitionSchema = typeof JsonFieldDefinitionSchema.infer

export const DenseVectorFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'dense_vector'",
  '+': 'reject',
})

export type DenseVectorFieldDefinitionSchema = typeof DenseVectorFieldDefinitionSchema.infer

export const TextArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'text[]'",
  '+': 'reject',
})

export type TextArrayFieldDefinitionSchema = typeof TextArrayFieldDefinitionSchema.infer

export const KeywordArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'keyword[]'",
  '+': 'reject',
})

export type KeywordArrayFieldDefinitionSchema = typeof KeywordArrayFieldDefinitionSchema.infer

export const IntArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'int[]'",
  '+': 'reject',
})

export type IntArrayFieldDefinitionSchema = typeof IntArrayFieldDefinitionSchema.infer

export const LongArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'long[]'",
  '+': 'reject',
})

export type LongArrayFieldDefinitionSchema = typeof LongArrayFieldDefinitionSchema.infer

export const FloatArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'float[]'",
  '+': 'reject',
})

export type FloatArrayFieldDefinitionSchema = typeof FloatArrayFieldDefinitionSchema.infer

export const TimestampArrayFieldDefinitionSchema = type({
  'indexed?': 'boolean',
  'required?': 'boolean',
  'system?': 'boolean',
  'default?': 'unknown | null',
  'type?': "'timestamp[]'",
  '+': 'reject',
})

export type TimestampArrayFieldDefinitionSchema = typeof TimestampArrayFieldDefinitionSchema.infer

export const ManagedIndexFieldsSchema = type({
  'document_fields?': type({
    '[string]': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(type(TextFieldDefinitionSchema).and({ type: "'text'" })).or(
                                  type(KeywordFieldDefinitionSchema).and({ type: "'keyword'" }),
                                ),
                              ).or(type(IntFieldDefinitionSchema).and({ type: "'int'" })),
                            ).or(type(LongFieldDefinitionSchema).and({ type: "'long'" })),
                          ).or(type(FloatFieldDefinitionSchema).and({ type: "'float'" })),
                        ).or(type(BoolFieldDefinitionSchema).and({ type: "'bool'" })),
                      ).or(type(TimestampFieldDefinitionSchema).and({ type: "'timestamp'" })),
                    ).or(type(JsonFieldDefinitionSchema).and({ type: "'json'" })),
                  ).or(type(DenseVectorFieldDefinitionSchema).and({ type: "'dense_vector'" })),
                ).or(type(TextArrayFieldDefinitionSchema).and({ type: "'text[]'" })),
              ).or(type(KeywordArrayFieldDefinitionSchema).and({ type: "'keyword[]'" })),
            ).or(type(IntArrayFieldDefinitionSchema).and({ type: "'int[]'" })),
          ).or(type(LongArrayFieldDefinitionSchema).and({ type: "'long[]'" })),
        ).or(type(FloatArrayFieldDefinitionSchema).and({ type: "'float[]'" })),
      ).or(type(BoolArrayFieldDefinitionSchema).and({ type: "'bool[]'" })),
    ).or(type(TimestampArrayFieldDefinitionSchema).and({ type: "'timestamp[]'" })),
  }),
  'chunk_fields?': type({
    '[string]': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(type(TextFieldDefinitionSchema).and({ type: "'text'" })).or(
                                  type(KeywordFieldDefinitionSchema).and({ type: "'keyword'" }),
                                ),
                              ).or(type(IntFieldDefinitionSchema).and({ type: "'int'" })),
                            ).or(type(LongFieldDefinitionSchema).and({ type: "'long'" })),
                          ).or(type(FloatFieldDefinitionSchema).and({ type: "'float'" })),
                        ).or(type(BoolFieldDefinitionSchema).and({ type: "'bool'" })),
                      ).or(type(TimestampFieldDefinitionSchema).and({ type: "'timestamp'" })),
                    ).or(type(JsonFieldDefinitionSchema).and({ type: "'json'" })),
                  ).or(type(DenseVectorFieldDefinitionSchema).and({ type: "'dense_vector'" })),
                ).or(type(TextArrayFieldDefinitionSchema).and({ type: "'text[]'" })),
              ).or(type(KeywordArrayFieldDefinitionSchema).and({ type: "'keyword[]'" })),
            ).or(type(IntArrayFieldDefinitionSchema).and({ type: "'int[]'" })),
          ).or(type(LongArrayFieldDefinitionSchema).and({ type: "'long[]'" })),
        ).or(type(FloatArrayFieldDefinitionSchema).and({ type: "'float[]'" })),
      ).or(type(BoolArrayFieldDefinitionSchema).and({ type: "'bool[]'" })),
    ).or(type(TimestampArrayFieldDefinitionSchema).and({ type: "'timestamp[]'" })),
  }),
  '+': 'reject',
})

export type ManagedIndexFieldsSchema = typeof ManagedIndexFieldsSchema.infer

export const VectorDTypeSchema = type("'float16' | 'float32'")

export type VectorDTypeSchema = typeof VectorDTypeSchema.infer

export const DistanceMetricSchema = type("'cosine' | 'inner_product' | 'l2'")

export type DistanceMetricSchema = typeof DistanceMetricSchema.infer

export const MistralEmbeddingModelSchema = type({
  'type?': "'mistral'",
  name: 'string',
  'dtype?': VectorDTypeSchema,
  dimensions: 'number.integer >= 1 & number.integer <= 4096',
  'distance_metric?': DistanceMetricSchema,
})

export type MistralEmbeddingModelSchema = typeof MistralEmbeddingModelSchema.infer

export const CustomEmbeddingModelSchema = type({
  'type?': "'custom'",
  name: 'string',
  'dtype?': VectorDTypeSchema,
  dimensions: 'number.integer >= 1 & number.integer <= 4096',
  'distance_metric?': DistanceMetricSchema,
})

export type CustomEmbeddingModelSchema = typeof CustomEmbeddingModelSchema.infer

export const ManagedIndexConfigSchema = type({
  embedding: type(type(MistralEmbeddingModelSchema).and({ type: "'mistral'" })).or(
    type(CustomEmbeddingModelSchema).and({ type: "'custom'" }),
  ),
  '+': 'reject',
})

export type ManagedIndexConfigSchema = typeof ManagedIndexConfigSchema.infer

export const CreateManagedIndexRequestSchema = type({
  name: 'string',
  'schema?': ManagedIndexFieldsSchema,
  config: ManagedIndexConfigSchema,
  '+': 'reject',
})

export type CreateManagedIndexRequestSchema = typeof CreateManagedIndexRequestSchema.infer

export const DeleteDocumentsRequestSchema = type({
  document_ids: type('string[]').and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type DeleteDocumentsRequestSchema = typeof DeleteDocumentsRequestSchema.infer

export const DeleteDocumentsResponseSchema = type({
  deleted_document_ids: 'string[]',
  missing: 'string[]',
})

export type DeleteDocumentsResponseSchema = typeof DeleteDocumentsResponseSchema.infer

export const ManagedIndexStatusSchema = type(
  "'provisioning' | 'ready' | 'failed' | 'deleting'",
).describe('Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.')

export type ManagedIndexStatusSchema = typeof ManagedIndexStatusSchema.infer

export const DeleteManagedIndexResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  status: ManagedIndexStatusSchema,
  '+': 'reject',
}).describe('Wire representation returned when an index is deleted (id, name, status).')

export type DeleteManagedIndexResponseSchema = typeof DeleteManagedIndexResponseSchema.infer

export const DocumentFieldErrorResponseSchema = type({
  location: type('string | number.integer').array(),
  type: 'string',
  message: 'string',
}).describe('A single field-level validation failure within a rejected document.')

export type DocumentFieldErrorResponseSchema = typeof DocumentFieldErrorResponseSchema.infer

export const EmbeddingMismatchResponseSchema = type({
  'type?': "'embedding_mismatch'",
  expected: 'number.integer',
  received: 'number.integer',
})

export type EmbeddingMismatchResponseSchema = typeof EmbeddingMismatchResponseSchema.infer

export const SummaryStatusSchema = type("'handwritten' | 'generated' | 'generated_confirmed'")

export type SummaryStatusSchema = typeof SummaryStatusSchema.infer

export const GetSummaryResponseSummarySchema = type({
  content: 'string',
  status: SummaryStatusSchema,
  translated: 'boolean',
})

export type GetSummaryResponseSummarySchema = typeof GetSummaryResponseSummarySchema.infer

export const GrepModeSchema = type("'phrase' | 'term'")

export type GrepModeSchema = typeof GrepModeSchema.infer

export const GrepRequestSchema = type({
  source_id: 'string',
  pattern: 'string',
  'mode?': GrepModeSchema,
  'top_k?': 'number.integer >= 1',
  'content_type?': 'string',
  '+': 'reject',
})

export type GrepRequestSchema = typeof GrepRequestSchema.infer

export const IncorrectFieldTypeResponseSchema = type({
  'type?': "'incorrect_field_type'",
  name: 'string',
  expected_type: 'string',
  received_type: 'string',
})

export type IncorrectFieldTypeResponseSchema = typeof IncorrectFieldTypeResponseSchema.infer

export const IngestDocumentsRequestSchema = type({
  documents: type('unknown[]').and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type IngestDocumentsRequestSchema = typeof IngestDocumentsRequestSchema.infer

export const RejectedDocumentResponseSchema = type({
  'status?': "'rejected'",
  position: 'number.integer',
  errors: type(DocumentFieldErrorResponseSchema).array(),
})

export type RejectedDocumentResponseSchema = typeof RejectedDocumentResponseSchema.infer

export const IngestDocumentsResponseSchema = type({
  accepted: 'number.integer',
  rejected: 'number.integer',
  results: type(
    type(type(AcceptedDocumentResponseSchema).and({ status: "'accepted'" })).or(
      type(RejectedDocumentResponseSchema).and({ status: "'rejected'" }),
    ),
  ).array(),
})

export type IngestDocumentsResponseSchema = typeof IngestDocumentsResponseSchema.infer

export const IngestionPipelineConfigurationSchema = type({
  id: 'string.uuid',
  author_id: 'string',
  name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_run_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_run_chunks_count: 'number.integer',
  total_chunks_count: 'number.integer',
  pipeline_composition: type(type({ '[string]': 'string' })).or('null'),
})

export type IngestionPipelineConfigurationSchema = typeof IngestionPipelineConfigurationSchema.infer

export const KeywordRetrieverSchema = type({
  'top_k?': 'number.integer > 0 & number.integer <= 1000',
  'type?': "'keyword'",
  query: type('string').describe(
    'The query string from which to match keywords: at most 20 whitespace-separated words.',
  ),
  'operator?': "'or' | 'and'",
  'filter?': type(
    type(
      type(
        type(
          type(
            type(type(AndSchema).and({ type: "'and'" })).or(type(OrSchema).and({ type: "'or'" })),
          ).or(type(NotSchema).and({ type: "'not'" })),
        ).or(type(EqualSchema).and({ type: "'equal'" })),
      ).or(type(RangeSchema).and({ type: "'range'" })),
    ).or(type(InSchema).and({ type: "'in'" })),
  ).or('null'),
  'field?': 'string | null',
}).describe(
  'Retrieve document chunks with similar keywords to the given query.\n\nUses the default settings for the index on the field.',
)

export type KeywordRetrieverSchema = typeof KeywordRetrieverSchema.infer

export const ManagedIndexResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  creator_id: 'string',
  status: ManagedIndexStatusSchema,
  'status_message?': 'string | null',
  schema: ManagedIndexFieldsSchema,
  config: ManagedIndexConfigSchema,
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Wire representation of a managed index (decoupled from the domain model).')

export type ManagedIndexResponseSchema = typeof ManagedIndexResponseSchema.infer

export const ListManagedIndexesResponseSchema = type({
  data: type(ManagedIndexResponseSchema).array(),
  'next_page_token?': 'string | null',
}).describe('Paginated list of managed indexes.')

export type ListManagedIndexesResponseSchema = typeof ListManagedIndexesResponseSchema.infer

export const MaxCandidatesTooSmallResponseSchema = type({
  'type?': "'max_candidates_too_small'",
  max_candidates: 'number.integer',
  top_k: 'number.integer',
})

export type MaxCandidatesTooSmallResponseSchema = typeof MaxCandidatesTooSmallResponseSchema.infer

export const MissingEmbeddingResponseSchema = type({ 'type?': "'missing_embedding'" })

export type MissingEmbeddingResponseSchema = typeof MissingEmbeddingResponseSchema.infer

export const MissingFieldResponseSchema = type({ 'type?': "'missing_field'", name: 'string' })

export type MissingFieldResponseSchema = typeof MissingFieldResponseSchema.infer

export const NavigationDirectionSchema = type("'next' | 'previous'")

export type NavigationDirectionSchema = typeof NavigationDirectionSchema.infer

export const NavigateRequestSchema = type({
  source_id: 'string',
  start_offset: 'number.integer',
  end_offset: 'number.integer',
  direction: NavigationDirectionSchema,
  'top_k?': 'number.integer >= 1',
  'content_type?': 'string',
  '+': 'reject',
})

export type NavigateRequestSchema = typeof NavigateRequestSchema.infer

export const NavigationChunkResponseSchema = type({
  id: 'string',
  source_id: 'string',
  locator: 'string',
  start_offset: 'number.integer | null',
  end_offset: 'number.integer | null',
  chunk_type: 'string',
  'parent_ref?': 'string | null',
  content: 'string',
  'metadata?': 'unknown',
  '+': 'delete',
}).describe('Wire chunk for navigation: same atom fields as search, no rank fields.')

export type NavigationChunkResponseSchema = typeof NavigationChunkResponseSchema.infer

export const NavigationResponseSchema = type({
  chunks: type(NavigationChunkResponseSchema).array(),
}).describe('Unranked chunk list in reading order (ascending start_offset).')

export type NavigationResponseSchema = typeof NavigationResponseSchema.infer

export const NearestNeighbourRetrieverSchema = type({
  'top_k?': 'number.integer > 0 & number.integer <= 1000',
  'type?': "'nearest_neighbour'",
  'query?': 'string | null',
  'query_embedding?': type(type('number[]').and(type('unknown[] >= 1'))).or('null'),
  'field?': 'string | null',
  'filter?': type(
    type(
      type(
        type(
          type(
            type(type(AndSchema).and({ type: "'and'" })).or(type(OrSchema).and({ type: "'or'" })),
          ).or(type(NotSchema).and({ type: "'not'" })),
        ).or(type(EqualSchema).and({ type: "'equal'" })),
      ).or(type(RangeSchema).and({ type: "'range'" })),
    ).or(type(InSchema).and({ type: "'in'" })),
  ).or('null'),
  'max_candidates?': 'number.integer >= 1 & number.integer <= 1000 | null',
}).describe("Retrieve document chunks whose embeddings are closest to the query's.")

export type NearestNeighbourRetrieverSchema = typeof NearestNeighbourRetrieverSchema.infer

export const RRFRetrieverSchema = type({
  'top_k?': 'number.integer > 0 & number.integer <= 1000',
  'type?': "'rrf'",
  retrievers: type(
    type(
      type(type(KeywordRetrieverSchema).and({ type: "'keyword'" })).or(
        type(NearestNeighbourRetrieverSchema).and({ type: "'nearest_neighbour'" }),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 4')),
  'weights?': 'number[] | null',
  'rank_constant?': 'number.integer > 0',
  'filter?': type(
    type(
      type(
        type(
          type(
            type(type(AndSchema).and({ type: "'and'" })).or(type(OrSchema).and({ type: "'or'" })),
          ).or(type(NotSchema).and({ type: "'not'" })),
        ).or(type(EqualSchema).and({ type: "'equal'" })),
      ).or(type(RangeSchema).and({ type: "'range'" })),
    ).or(type(InSchema).and({ type: "'in'" })),
  ).or('null'),
}).describe('Fuse child retriever rankings via reciprocal rank fusion.')

export type RRFRetrieverSchema = typeof RRFRetrieverSchema.infer

export const ReadRequestSchema = type({
  source_id: 'string',
  'start_offset?': 'number.integer | null',
  'end_offset?': 'number.integer | null',
  'top_k?': 'number.integer >= 1',
  'content_type?': 'string',
  '+': 'reject',
})

export type ReadRequestSchema = typeof ReadRequestSchema.infer

export const SearchChunkResponseSchema = type({
  id: 'string',
  source_id: 'string',
  locator: 'string',
  start_offset: 'number.integer | null',
  end_offset: 'number.integer | null',
  chunk_type: 'string',
  'parent_ref?': 'string | null',
  content: 'string',
  'metadata?': 'unknown',
  '+': 'delete',
}).describe('Wire chunk: atom fields plus any custom fields (via ``extra``).')

export type SearchChunkResponseSchema = typeof SearchChunkResponseSchema.infer

export const SearchHitResponseSchema = type({
  chunk: SearchChunkResponseSchema,
  score: 'number',
  'distance?': 'number | null',
  index_name: 'string',
})

export type SearchHitResponseSchema = typeof SearchHitResponseSchema.infer

export const SearchRequestSchema = type({
  retriever: type(
    type(type(KeywordRetrieverSchema).and({ type: "'keyword'" })).or(
      type(NearestNeighbourRetrieverSchema).and({ type: "'nearest_neighbour'" }),
    ),
  ).or(type(RRFRetrieverSchema).and({ type: "'rrf'" })),
})

export type SearchRequestSchema = typeof SearchRequestSchema.infer

export const SearchResponseSchema = type({ hits: type(SearchHitResponseSchema).array() })

export type SearchResponseSchema = typeof SearchResponseSchema.infer

export const TopKTooLargeResponseSchema = type({
  'type?': "'top_k_too_large'",
  top_k: 'number.integer',
  limit: 'number.integer',
})

export type TopKTooLargeResponseSchema = typeof TopKTooLargeResponseSchema.infer

export const UpdateManagedIndexRequestSchema = type({
  schema: ManagedIndexFieldsSchema,
  '+': 'reject',
}).describe(
  'The schema an index should have. Sent whole, not as a patch.\n\nNo ``config``: the embedding configuration is fixed at creation, so there is\nnothing for a caller to send back.',
)

export type UpdateManagedIndexRequestSchema = typeof UpdateManagedIndexRequestSchema.infer

export const UpdateRunInfoSchema = type({
  execution_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  chunks_count: 'number.integer >= 0 & number.integer <= 2147483647',
})

export type UpdateRunInfoSchema = typeof UpdateRunInfoSchema.infer

export const UpdateSummaryRequestSummarySchema = type({
  content: 'string',
  status: "'handwritten' | 'generated_confirmed'",
  translated: 'boolean',
})

export type UpdateSummaryRequestSummarySchema = typeof UpdateSummaryRequestSummarySchema.infer

export const TriggerActionTypeSchema = type(
  "'start_workflow' | 'build_app' | 'deploy_app' | 'start_agent_session'",
)

export type TriggerActionTypeSchema = typeof TriggerActionTypeSchema.infer

export const TriggerHandlerSchema = type("'workflows' | 'agents' | 'spaces'")

export type TriggerHandlerSchema = typeof TriggerHandlerSchema.infer

export const TriggerStatusValueSchema = type(
  "'SUBMITTED' | 'SUBMISSION_FAILED' | 'TRIGGERED' | 'TRIGGER_FAILED' | 'SKIPPED'",
)

export type TriggerStatusValueSchema = typeof TriggerStatusValueSchema.infer

export const TriggersOwnerTypeSchema = type("'workspace' | 'user'")

export type TriggersOwnerTypeSchema = typeof TriggersOwnerTypeSchema.infer

export const WebhookProviderSchema = type(
  "'slack' | 'github' | 'notion' | 'lucca' | 'linear' | 'microsoft' | 'ashby' | 'whatsapp' | 'rootly' | 'custom'",
)

export type WebhookProviderSchema = typeof WebhookProviderSchema.infer

export const WebhookSignatureEncodingSchema = type("'hex' | 'base64'")

export type WebhookSignatureEncodingSchema = typeof WebhookSignatureEncodingSchema.infer

export const WebhookSignatureHashAlgorithmSchema = type("'sha256' | 'sha1'")

export type WebhookSignatureHashAlgorithmSchema = typeof WebhookSignatureHashAlgorithmSchema.infer

export const UserIdentityWorkspaceSchema = type({ id: 'string', name: 'string' })

export type UserIdentityWorkspaceSchema = typeof UserIdentityWorkspaceSchema.infer

export const UserIdentityOrganizationSchema = type({ id: 'string', name: 'string' })

export type UserIdentityOrganizationSchema = typeof UserIdentityOrganizationSchema.infer

export const UserIdentityApiKeySchema = type({ id: 'string', name: 'string | null' })

export type UserIdentityApiKeySchema = typeof UserIdentityApiKeySchema.infer

export const UserIdentitySchema = type({
  id: 'string',
  email: 'string | null',
  first_name: 'string | null',
  last_name: 'string | null',
  'workspace?': type(UserIdentityWorkspaceSchema).or('null'),
  'organization?': type(UserIdentityOrganizationSchema).or('null'),
  'api_key?': type(UserIdentityApiKeySchema).or('null'),
})

export type UserIdentitySchema = typeof UserIdentitySchema.infer

export const UserOrganizationSchema = type({
  id: type('string').describe("The organization's unique identifier."),
  name: type('string').describe("The organization's display name."),
})

export type UserOrganizationSchema = typeof UserOrganizationSchema.infer

export const ListOrganizationsResponseSchema = type({
  organizations: type(UserOrganizationSchema)
    .array()
    .describe('The organizations the authenticated user is a member of.'),
})

export type ListOrganizationsResponseSchema = typeof ListOrganizationsResponseSchema.infer

export const UserWorkspaceSchema = type({
  id: type('string').describe("The workspace's unique identifier."),
  name: type('string').describe("The workspace's display name."),
  organization_id: type('string').describe(
    'The identifier of the organization this workspace belongs to.',
  ),
})

export type UserWorkspaceSchema = typeof UserWorkspaceSchema.infer

export const ListWorkspacesResponseSchema = type({
  workspaces: type(UserWorkspaceSchema)
    .array()
    .describe(
      'The workspaces the authenticated user is a member of, each tagged with the organization it belongs to.',
    ),
})

export type ListWorkspacesResponseSchema = typeof ListWorkspacesResponseSchema.infer

export const WhoamiOrganizationSchema = type({
  id: type('string').describe("The organization's unique identifier."),
  name: type('string').describe("The organization's display name."),
  'org_tier?': type('string | null').describe(
    "The organization's billing tier (e.g. 'E' for Enterprise). Null when not set.",
  ),
  'internal?': type('boolean').describe('Whether this is a Mistral-internal organization.'),
  'kind?': type('string').describe(
    "The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding).",
  ),
}).describe('Organization identity and context for the authenticated caller.')

export type WhoamiOrganizationSchema = typeof WhoamiOrganizationSchema.infer

export const WhoamiUserPrincipalSchema = type({
  'principal_type?': type("'user'").describe('Discriminator identifying a human user principal.'),
  id: type('string').describe("The user's unique identifier."),
  'email?': type('string | null').describe("The user's email address, when known."),
  'first_name?': type('string | null').describe("The user's first name, when known."),
  'last_name?': type('string | null').describe("The user's last name, when known."),
}).describe(
  'Identity of a human user principal.\n\nCarries user-only fields. The ``principal_type`` discriminator makes this\nvariant mutually exclusive with the service-account variant, so a payload can\nnever carry both a user id and a service-account id.',
)

export type WhoamiUserPrincipalSchema = typeof WhoamiUserPrincipalSchema.infer

export const WhoamiServiceAccountPrincipalSchema = type({
  'principal_type?': type("'service_account'").describe(
    'Discriminator identifying a service-account principal.',
  ),
  service_account_id: type('string').describe("The service account's unique identifier."),
  'name?': type('string | null').describe("The service account's display name, when known."),
}).describe(
  "Identity of a service-account principal.\n\nCarries service-account-only fields. Service accounts have no user profile\n(no email or name of a person); ``name`` is the service account's own display\nname. Resolved independently of the authentication mechanism.",
)

export type WhoamiServiceAccountPrincipalSchema = typeof WhoamiServiceAccountPrincipalSchema.infer

export const WhoamiResponseSchema = type({
  principal: type(type(WhoamiUserPrincipalSchema).and({ principal_type: "'user'" }))
    .or(type(WhoamiServiceAccountPrincipalSchema).and({ principal_type: "'service_account'" }))
    .describe('The authenticated principal: either a user or a service account.'),
  'customer_id?': type('string | null').describe(
    'The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected.',
  ),
  'organization?': type(WhoamiOrganizationSchema)
    .or('null')
    .describe("The organization the caller's session is scoped to, when set."),
  'workspace?': type(UserIdentityWorkspaceSchema)
    .or('null')
    .describe("The workspace the caller's session is scoped to, when set."),
}).describe(
  'Principal-agnostic identity of the authenticated caller.\n\nSupersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by\nresolving any principal (user or service account) through a single call. The\n``principal`` field is a discriminated union; the remaining fields are the\nshared session context and apply to either principal kind.',
)

export type WhoamiResponseSchema = typeof WhoamiResponseSchema.infer

export const AdminUsageQueryFilterSchema = type({
  field: type(
    "'usage_type' | 'billing_metric' | 'billing_display_name' | 'billing_group' | 'workspace_id' | 'organization_id' | 'user_id' | 'service_account_id' | 'api_key_id' | 'api_zone' | 'service_tier' | 'call_source' | 'call_type' | 'user_agent' | 'resource_id' | 'resource_version'",
  ).describe('Usage dimension to filter.'),
  operator: type("'is' | 'is_not'").describe(
    'Whether rows must match or must not match the supplied values.',
  ),
  values: type(type('string | null').array())
    .and(type('unknown[] >= 1'))
    .describe('Accepted or excluded values. Use null to filter missing dimension values.'),
})

export type AdminUsageQueryFilterSchema = typeof AdminUsageQueryFilterSchema.infer

export const UsageQueryAggregatesOUTSchema = type({
  total_value: type('number').describe('Total usage value across all matching rows.'),
  total_count: type('number.integer').describe('Total number of matching usage records.'),
  total_api_calls: type('number.integer').describe('Total number of distinct API calls.'),
  customer_count: type('number.integer').describe('Number of matching customers.'),
  usage_type_count: type('number.integer').describe('Number of matching usage types.'),
})

export type UsageQueryAggregatesOUTSchema = typeof UsageQueryAggregatesOUTSchema.infer

export const UsageTypeSchema = type
  .enumerated(
    'usage',
    'codestral',
    'document_library',
    'document_library_api',
    'libraries_pages',
    'libraries_tokens',
    'libraries_audio',
    'chat',
    'rlhf',
    'ocr',
    'audio_seconds',
    'audio_characters',
    'audio_agents',
    'connectors',
    'workflow_executions',
    'skill_activations',
    'managed_index_storage_bytes',
    'managed_index_written_bytes',
    'managed_index_searches',
    'vibe',
    'vibe_connectors',
    'vibe_ocr',
    'vibe_audio_seconds',
    'vibe_audio_characters',
  )
  .describe(
    'The UsageType maps a recorded usage to a billable metric in Lago.\n\nFor example `UsageType.COMPLETION` maps to `api_tokens` in Lago. A new UsageType is billed only once it is added to\n`USAGE_TYPE_TO_LAGO_EVENT_TYPE_MAP` in kazekit.usage, which the job reporting the usage relies on. Types left out of\nit, such as `WORKFLOW_EXECUTIONS`, are recorded but not reported to Lago.',
  )

export type UsageTypeSchema = typeof UsageTypeSchema.infer

export const UsageQueryINSchema = type({
  'usage_type?': type(type(UsageTypeSchema).array())
    .or('null')
    .describe('Usage event types to include.'),
  'billing_metric?': type('string[] | null').describe('Billing metric identifiers to include.'),
  'billing_display_name?': type('string[] | null').describe(
    'Customer-facing billing metric names to include.',
  ),
  'billing_group?': type('string[] | null').describe('Billing metric components to include.'),
  'workspace_ids?': type(type('string | null').array())
    .or('null')
    .describe('Workspace IDs to include. Use null to include usage without a workspace.'),
  'organization_id?': type('string[] | null').describe(
    'Organization IDs to include within the authenticated customer.',
  ),
  'user_id?': type('string[] | null').describe('User IDs to include.'),
  'service_account_id?': type('string[] | null').describe('Service account IDs to include.'),
  'api_key_id?': type('string[] | null').describe('API key IDs to include.'),
  'api_zone?': type('string[] | null').describe('Inference regions to include.'),
  'service_tier?': type('string[] | null').describe('Service tiers to include.'),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Inclusive start of the usage interval.'),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Exclusive end of the usage interval.'),
  'filters?': type(type(AdminUsageQueryFilterSchema).array())
    .or('null')
    .describe('Additional inclusion or exclusion filters applied alongside the dimension fields.'),
  'group_by?': type(
    type(
      type.enumerated(
        'api_zone',
        'service_tier',
        'customer_id',
        'usage_type',
        'billing_metric',
        'billing_group',
        'billing_display_name',
        'workspace_id',
        'organization_id',
        'user_id',
        'service_account_id',
        'api_key_id',
        'untracked',
        'call_source',
        'call_type',
        'user_agent',
        'customer_tier',
        'resource_id',
        'resource_version',
      ),
    ).array(),
  )
    .or('null')
    .describe('Dimensions used to group the returned usage rows.'),
  'time_bucket?': type(
    "'second' | '1min' | '5min' | '15min' | '30min' | 'hour' | '4hours' | 'day' | 'week' | 'month' | null",
  ).describe('Time interval used to bucket grouped rows.'),
  'untracked?': type('boolean | null').describe(
    'Filter by attribution status. Omit or use null to include both tracked and untracked usage.',
  ),
  'limit?': type('number.integer >= 1 & number.integer <= 50000 | null').describe(
    'Maximum number of grouped rows to return.',
  ),
  'offset?': type('number.integer >= 0 & number.integer <= 100000 | null').describe(
    'Number of grouped rows to skip.',
  ),
  'include_aggregates?': type('boolean').describe(
    'Return aggregates computed over the complete filtered result set.',
  ),
  'include_nb_api_calls?': type('boolean').describe(
    'Include the number of distinct API calls in grouped rows and aggregates.',
  ),
})

export type UsageQueryINSchema = typeof UsageQueryINSchema.infer

export const UsageQueryParamsOUTSchema = type({
  'usage_type?': type(type(UsageTypeSchema).array())
    .or('null')
    .describe('Usage event types to include.'),
  'billing_metric?': type('string[] | null').describe('Billing metric identifiers to include.'),
  'billing_display_name?': type('string[] | null').describe(
    'Customer-facing billing metric names to include.',
  ),
  'billing_group?': type('string[] | null').describe('Billing metric components to include.'),
  'workspace_ids?': type(type('string | null').array())
    .or('null')
    .describe('Workspace IDs to include. Use null to include usage without a workspace.'),
  'organization_id?': type('string[] | null').describe(
    'Organization IDs to include within the authenticated customer.',
  ),
  'user_id?': type('string[] | null').describe('User IDs to include.'),
  'service_account_id?': type('string[] | null').describe('Service account IDs to include.'),
  'api_key_id?': type('string[] | null').describe('API key IDs to include.'),
  'api_zone?': type('string[] | null').describe('Inference regions to include.'),
  'service_tier?': type('string[] | null').describe('Service tiers to include.'),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Inclusive start of the queried interval.'),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Exclusive end of the queried interval.'),
  'customer_id?': type('string | null').describe(
    'Customer scope derived from the authenticated Admin API key.',
  ),
  'filters?': type(type(AdminUsageQueryFilterSchema).array())
    .or('null')
    .describe('Additional inclusion or exclusion filters applied to the query.'),
  'group_by?': type(
    type(
      type.enumerated(
        'api_zone',
        'service_tier',
        'customer_id',
        'usage_type',
        'billing_metric',
        'billing_group',
        'billing_display_name',
        'workspace_id',
        'organization_id',
        'user_id',
        'service_account_id',
        'api_key_id',
        'untracked',
        'call_source',
        'call_type',
        'user_agent',
        'customer_tier',
        'resource_id',
        'resource_version',
      ),
    ).array(),
  )
    .or('null')
    .describe('Dimensions used to group the returned usage rows.'),
  'time_bucket?': type(
    "'second' | '1min' | '5min' | '15min' | '30min' | 'hour' | '4hours' | 'day' | 'week' | 'month' | null",
  ).describe('Time interval used to bucket grouped rows.'),
  'limit?': type('number.integer | null').describe('Applied row limit.'),
  'offset?': type('number.integer | null').describe('Applied row offset.'),
  'untracked?': type('boolean | null').describe('Applied attribution filter.'),
  'include_nb_api_calls?': type('boolean').describe(
    'Whether distinct API-call counts were requested.',
  ),
})

export type UsageQueryParamsOUTSchema = typeof UsageQueryParamsOUTSchema.infer

export const UsageQueryMetadataOUTSchema = type({
  query_params: UsageQueryParamsOUTSchema.describe(
    'Normalized parameters used by the usage service.',
  ),
  has_more: type('boolean').describe('Whether another page of grouped rows is available.'),
})

export type UsageQueryMetadataOUTSchema = typeof UsageQueryMetadataOUTSchema.infer

export const UsageQueryRowOUTSchema = type({
  'customer_id?': type('string | null').describe('Customer ID for this row.'),
  'usage_type?': type('string | null').describe('Usage event type.'),
  'billing_metric?': type('string | null').describe('Billing metric identifier.'),
  'billing_group?': type('string | null').describe('Billing metric component.'),
  'workspace_id?': type('string | null').describe('Workspace ID.'),
  'organization_id?': type('string | null').describe('Organization ID.'),
  'user_id?': type('string | null').describe('User ID.'),
  'service_account_id?': type('string | null').describe('Service account ID.'),
  'api_key_id?': type('string | null').describe('API key ID.'),
  'api_zone?': type('string | null').describe('Inference region.'),
  'service_tier?': type('string | null').describe('Service tier.'),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Timestamp of an unbucketed usage row, expressed using the request start timestamp's UTC offset.",
    ),
  'time_bucket?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Start of the UTC time bucket, expressed using the request start timestamp's UTC offset.",
    ),
  'value?': type('number.integer | null').describe('Total usage value for this row.'),
  'count?': type('number.integer | null').describe('Number of usage records in this row.'),
  'nb_api_calls?': type('number.integer | null').describe('Number of distinct API calls.'),
  'billing_display_name?': type('string | null').describe('Customer-facing billing metric name.'),
  'customer_tier?': type('string | null').describe('Customer tier.'),
  'untracked?': type('boolean | null').describe('Whether attribution was unavailable.'),
  'call_source?': type('string | null').describe('Product source of the call.'),
  'call_type?': type('string | null').describe('Type of call within its source.'),
  'user_agent?': type('string | null').describe(
    'Harness identified from the request User-Agent header.',
  ),
  'resource_id?': type('string | null').describe(
    'ID of the resource the usage is attributed to, such as a workflow ID.',
  ),
  'resource_version?': type('string | null').describe(
    'Version of the resource the usage is attributed to, when the resource is versioned.',
  ),
})

export type UsageQueryRowOUTSchema = typeof UsageQueryRowOUTSchema.infer

export const UsageQueryOUTSchema = type({
  groups: type(UsageQueryRowOUTSchema).array().describe('Grouped usage rows.'),
  'aggregates?': type(UsageQueryAggregatesOUTSchema)
    .or('null')
    .describe('Aggregates over the complete filtered result set when requested.'),
  metadata: UsageQueryMetadataOUTSchema.describe('Query parameters and pagination metadata.'),
})

export type UsageQueryOUTSchema = typeof UsageQueryOUTSchema.infer

export const ActorTypeSchema = type(
  "'HUMAN' | 'API_KEY' | 'ADMIN_API_KEY' | 'SERVICE_ACCOUNT' | 'OTHER'",
)

export type ActorTypeSchema = typeof ActorTypeSchema.infer

export const LimitScopeSchema = type("'org' | 'workspace' | 'user_group' | 'user' | 'api_key'")

export type LimitScopeSchema = typeof LimitScopeSchema.infer

export const AdminHeldByOutSchema = type({
  amount: type('number.integer | null').describe('`null` for an exemption.'),
  limit_id: type('string').describe('The limit that holds the user or key instead.'),
  scope: LimitScopeSchema.describe('`user`, `api_key` or `user_group`.'),
  used: type('number | null').describe(
    'What it counts for the user or key in its window, in its currency.',
  ),
})

export type AdminHeldByOutSchema = typeof AdminHeldByOutSchema.infer

export const AdminApiKeyUsageOutSchema = type({
  api_key_id: type('string').describe('The API key.'),
  held_by: type(AdminHeldByOutSchema)
    .or('null')
    .describe(
      'For the default: the limit that holds this user or key instead of it, when one does.',
    ),
  products: type('string[]').describe('The products `used` counts.'),
  resets_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this window ends, for windows from first use.'),
  used: type('number').describe("Spent in the current window, in the limit's currency."),
})

export type AdminApiKeyUsageOutSchema = typeof AdminApiKeyUsageOutSchema.infer

export const AdminApiKeysUsageOutSchema = type({
  api_keys: type(AdminApiKeyUsageOutSchema).array().describe('This page, largest spend first.'),
  page: type('number.integer').describe('The page returned.'),
  page_size: type('number.integer').describe('The most API keys on a page.'),
  total: type('number.integer').describe('How many API keys spent in the window.'),
})

export type AdminApiKeysUsageOutSchema = typeof AdminApiKeysUsageOutSchema.infer

export const LimitErrorCodeSchema = type
  .enumerated(
    40001,
    40002,
    40003,
    40004,
    40005,
    40006,
    40007,
    40008,
    40009,
    40010,
    40011,
    40012,
    40020,
    40021,
    40030,
    40031,
  )
  .describe(
    "What the Admin API's `error_code` says went wrong, so a script can rely on it when the message changes.\n\nBilling's own range on `/v1/admin`, apart from Dashboard's `ErrorCode`. Never reuse or renumber one.",
  )

export type LimitErrorCodeSchema = typeof LimitErrorCodeSchema.infer

export const AdminLimitErrorOutSchema = type({
  detail: type('string').describe('What went wrong. The wording may change: rely on `error_code`.'),
  error_code: LimitErrorCodeSchema.describe('What went wrong, as a stable code.'),
  'limit_id?': type('string | null').describe(
    'On a 409: the limit the subject already has on that product and window.',
  ),
})

export type AdminLimitErrorOutSchema = typeof AdminLimitErrorOutSchema.infer

export const LimitAnchorSchema = type("'calendar' | 'start' | 'first_use'").describe(
  "Where a limit's windows are counted from.",
)

export type LimitAnchorSchema = typeof LimitAnchorSchema.infer

export const GroupLimitKindSchema = type("'pool' | 'per_member'")

export type GroupLimitKindSchema = typeof GroupLimitKindSchema.infer

export const LimitPeriodSchema = type(
  "'hour' | 'day' | 'week' | 'month' | 'year' | 'none'",
).describe(
  "The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter\nmonth×3).",
)

export type LimitPeriodSchema = typeof LimitPeriodSchema.infer

export const LimitProductSchema = type("'all' | 'api' | 'vibe_code'")

export type LimitProductSchema = typeof LimitProductSchema.infer

export const AdminLimitInSchema = type({
  amount: type('number.integer | null').describe(
    "The limit, a whole amount in the organization's currency. `null` exempts a user from the default and their groups' allowances, an API key from the default, or a group's members (`per_member`) from the default; an exemption is on `all` usage with period `none`.",
  ),
  'anchor?': type(LimitAnchorSchema)
    .or('null')
    .describe(
      "Where windows start: `calendar` (on the hour, at midnight, on Monday, on the 1st, on January 1, in UTC), `start` (from `anchor_at`), or `first_use` (each subject's first spend after its last window ended). Left out: `calendar`.",
    ),
  'anchor_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'With anchor `start` only: when the first window starts. Left out: when the limit is saved.',
    ),
  'email_admins?': type('boolean | null').describe(
    "Whether the organization's admins (a workspace's admins, for a workspace limit) get an email at 90% and 100% of the limit. Left out: false for a user's limit and a group's allowance for each member, true for the others.",
  ),
  'email_user?': type('boolean | null').describe(
    "Whether the user gets an email at 90% and 100% of the limit. A user's limit and a group's allowance for each member only. Left out: true for those.",
  ),
  'group_kind?': type(GroupLimitKindSchema)
    .or('null')
    .describe(
      'User group limits only: `pool` when the members share the limit, `per_member` when each member gets it.',
    ),
  period: LimitPeriodSchema.describe(
    "The unit of the limit's window. `none` is a fixed amount, counted from when it's saved and never reset.",
  ),
  'period_count?': type('number.integer | null').describe(
    'How many periods a window lasts, for example 6 with `hour` for six hours. Left out: 1. A fixed amount takes none.',
  ),
  'product?': LimitProductSchema.describe(
    'The usage the limit counts: `api`, `vibe_code`, or `all` of it. The default every API key gets is on `api` only.',
  ),
  scope: LimitScopeSchema.describe(
    'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
  ),
  'subject_id?': type('string | null').describe(
    'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
  ),
})

export type AdminLimitInSchema = typeof AdminLimitInSchema.infer

export const CurrencySchema = type("'EUR' | 'USD'")

export type CurrencySchema = typeof CurrencySchema.infer

export const AdminLimitOutSchema = type({
  amount: type('number.integer | null').describe(
    'The limit, in `currency`. `null` for an exemption.',
  ),
  anchor: LimitAnchorSchema.describe('Where windows start.'),
  anchor_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('With anchor `start`: when windows start.'),
  currency: CurrencySchema.describe("The limit's currency."),
  email_admins: type('boolean').describe("Whether the admins get the limit's emails."),
  email_user: type('boolean').describe("Whether the user gets the limit's emails."),
  group_kind: type(GroupLimitKindSchema).or('null').describe('User group limits only.'),
  id: type('string').describe("The limit's ID."),
  period: LimitPeriodSchema.describe("The unit of the limit's window."),
  period_count: type('number.integer').describe('How many periods a window lasts.'),
  product: LimitProductSchema.describe('The usage the limit counts.'),
  resets_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "When the current window ends. `null` for a fixed amount, which never resets, and for windows from first use that aren't one subject's.",
    ),
  scope: LimitScopeSchema.describe(
    'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
  ),
  set_by_actor_metadata: type({ '[string]': 'string' }).describe(
    'Who last saved the limit: their IDs.',
  ),
  set_by_actor_type: ActorTypeSchema.describe('Who last saved the limit.'),
  starts_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the limit was saved: spend from before may not count toward it.'),
  subject_id: type('string | null').describe(
    'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the limit was last saved.'),
  used: type('number | null').describe(
    "Spent in the current window, in `currency`. `null` when each user or key is counted on their own (the defaults, a group's allowance for each member) and for an exemption.",
  ),
})

export type AdminLimitOutSchema = typeof AdminLimitOutSchema.infer

export const AdminLimitUpdateInSchema = type({
  'amount?': type('number.integer | null').describe(
    "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
  ),
  'email_admins?': type('boolean | null').describe('Left out: unchanged.'),
  'email_user?': type('boolean | null').describe('Left out: unchanged.'),
})

export type AdminLimitUpdateInSchema = typeof AdminLimitUpdateInSchema.infer

export const AdminLimitsOutSchema = type({
  limits: type(AdminLimitOutSchema).array().describe('The limits on this page.'),
  page: type('number.integer').describe('The page returned.'),
  page_size: type('number.integer').describe('The most limits on a page.'),
  total: type('number.integer').describe('How many limits match the request.'),
})

export type AdminLimitsOutSchema = typeof AdminLimitsOutSchema.infer

export const AdminUserUsageOutSchema = type({
  held_by: type(AdminHeldByOutSchema)
    .or('null')
    .describe(
      'For the default: the limit that holds this user or key instead of it, when one does.',
    ),
  products: type('string[]').describe('The products `used` counts.'),
  resets_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this window ends, for windows from first use.'),
  used: type('number').describe("Spent in the current window, in the limit's currency."),
  user_id: type('string').describe('The user.'),
})

export type AdminUserUsageOutSchema = typeof AdminUserUsageOutSchema.infer

export const AdminUsersUsageOutSchema = type({
  page: type('number.integer').describe('The page returned.'),
  page_size: type('number.integer').describe('The most users on a page.'),
  total: type('number.integer').describe('How many users spent in the window.'),
  users: type(AdminUserUsageOutSchema).array().describe('This page, largest spend first.'),
})

export type AdminUsersUsageOutSchema = typeof AdminUsersUsageOutSchema.infer

export const AppliedLimitsOutSchema = type({
  limits: type(AdminLimitOutSchema)
    .array()
    .describe(
      "The limits that hold the user, with the user's own usage: their own limits (or exemption), else their groups' allowances for each member, else the default every user gets, window by window.",
    ),
})

export type AppliedLimitsOutSchema = typeof AppliedLimitsOutSchema.infer

export const APIPlanSchema = type("'FREE' | 'PAY_AS_YOU_GO'")

export type APIPlanSchema = typeof APIPlanSchema.infer

export const StaticWorkspaceRolesSchema = type(
  "'48436751-ee56-44bd-8a2d-712233977821' | '578584f1-4319-4c88-9948-38a5184483b6' | '252a0825-40b9-4b98-be80-7658956f13e9' | '17aa61c5-1c61-477e-a40a-e52c8ccd74b9' | 'b23cd6e0-91cd-4a8a-9869-b30366bf3966' | '731eb2be-a74f-4070-b797-35bf7009e553'",
)

export type StaticWorkspaceRolesSchema = typeof StaticWorkspaceRolesSchema.infer

export const MemberWorkspaceInfoSchema = type({
  uuid: type('string.uuid').describe('Workspace ID.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Workspace name.'),
  is_default: type('boolean').describe(
    'Whether this is the default Workspace for the Organization.',
  ),
  raw_roles: type(type(StaticWorkspaceRolesSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Workspace roles assigned to the member.'),
  raw_role: StaticWorkspaceRolesSchema.describe(
    "Deprecated single workspace role. Use 'raw_roles' instead.",
  ),
})

export type MemberWorkspaceInfoSchema = typeof MemberWorkspaceInfoSchema.infer

export const PlanTypeSchema = type("'API' | 'CHAT' | 'ON_PREMISE' | 'LICENSE' | 'MISTRAL_CODE'")

export type PlanTypeSchema = typeof PlanTypeSchema.infer

export const ChatPlanSchema = type("'INDIVIDUAL' | 'EDU' | 'TEAM'")

export type ChatPlanSchema = typeof ChatPlanSchema.infer

export const CodePlanSchema = type("'ENTERPRISE'")

export type CodePlanSchema = typeof CodePlanSchema.infer

export const SubscriptionStatusSchema = type(
  "'NS' | 'S' | 'IC' | 'A' | 'CF' | 'CG' | 'C' | 'PC' | 'GP'",
)

export type SubscriptionStatusSchema = typeof SubscriptionStatusSchema.infer

export const MemberSubscriptionOUTSchema = type({
  type: PlanTypeSchema.describe('Type of subscription assigned to the member.'),
  'plan?': type(type(type(APIPlanSchema).or(ChatPlanSchema)).or(CodePlanSchema))
    .or('null')
    .describe('Plan assigned to the member.'),
  'status?': type(SubscriptionStatusSchema)
    .or('null')
    .describe('Current status of the member subscription.'),
  'user?': type('string | null').describe('User ID associated with the subscription.'),
  'self_service?': type('boolean | null').describe(
    'Whether the subscription was created through self-service.',
  ),
  'member_has_access?': type('boolean | null').describe(
    'Whether the member currently has access to the plan.',
  ),
})

export type MemberSubscriptionOUTSchema = typeof MemberSubscriptionOUTSchema.infer

export const StaticOrganizationRolesSchema = type(
  "'0d48f530-095c-43fe-8aea-6673bcacabe6' | 'c955f4e1-9477-43f0-8349-6fbc629fccc9' | '7bde5959-d676-47d2-b779-35b64323d278'",
)

export type StaticOrganizationRolesSchema = typeof StaticOrganizationRolesSchema.infer

export const MemberStatusSchema = type("'active' | 'deactivated' | 'blocked'")

export type MemberStatusSchema = typeof MemberStatusSchema.infer

export const AdminOrganizationMemberOUTSchema = type({
  uuid: type('string.uuid').describe('Organization member ID.'),
  oid_id: type('string.uuid | null').describe('Identity provider ID for the member.'),
  name: type('string | null').describe('Name of the Organization member.'),
  email: type('string | null').describe('Email address of the Organization member.'),
  'is_sso_outsider?': type('boolean | null').describe(
    'Whether the member is outside the SSO domain.',
  ),
  'workspaces?': type(type(MemberWorkspaceInfoSchema).array())
    .or('null')
    .describe(
      'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
    ),
  'subscriptions?': type(MemberSubscriptionOUTSchema)
    .array()
    .describe('Subscriptions assigned to the member.'),
  raw_roles: type(type(StaticOrganizationRolesSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Organization roles assigned to the member.'),
  raw_role: StaticOrganizationRolesSchema.describe(
    "Deprecated single organization role. Use 'raw_roles' instead.",
  ),
  'subscription_types?': type(type("'CHAT' | 'MISTRAL_CODE'").array())
    .or('null')
    .describe('Product seats assigned to the member.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the member was added to the Organization.'),
  'last_login_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
    ),
  'status?': MemberStatusSchema.describe(
    'Account status of the member. Deactivated and blocked members cannot access the Organization.',
  ),
  'workspaces_total?': type('number.integer | null').describe(
    "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
  ),
})

export type AdminOrganizationMemberOUTSchema = typeof AdminOrganizationMemberOUTSchema.infer

export const OrganizationInviteOUTSchema = type({
  uuid: type('string.uuid').describe('Organization invitation ID.'),
  raw_roles: type(type(StaticOrganizationRolesSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Organization roles assigned by the invite.'),
  raw_role: StaticOrganizationRolesSchema.describe(
    "Deprecated single invite role. Use 'raw_roles' instead.",
  ),
  email: type('string').describe('Email address invited to the Organization.'),
  expired: type('boolean').describe('Whether the invitation has expired.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the invitation was created.'),
  'workspace_uuids?': type('string.uuid[]').describe('Workspace IDs the invited user will join.'),
})

export type OrganizationInviteOUTSchema = typeof OrganizationInviteOUTSchema.infer

export const OrganizationAdminUsersOUTSchema = type({
  members: type(AdminOrganizationMemberOUTSchema)
    .array()
    .describe('Organization members on this page.'),
  invites: type(OrganizationInviteOUTSchema)
    .array()
    .describe('Pending Organization invitations on this page.'),
  total: type('number.integer | null').describe(
    'Total number of users and invitations that match the request.',
  ),
  page: type('number.integer | null').describe('Page number returned.'),
  page_size: type('number.integer | null').describe('Maximum number of results per page.'),
})

export type OrganizationAdminUsersOUTSchema = typeof OrganizationAdminUsersOUTSchema.infer

export const OrganizationUsersCreateOUTSchema = type({
  invalid_emails: type('string[]').describe('Email addresses that could not be created.'),
  email_to_user_id: type({ '[string]': 'string' }).describe(
    'Mapping from created user email to user identifier.',
  ),
})

export type OrganizationUsersCreateOUTSchema = typeof OrganizationUsersCreateOUTSchema.infer

export const UserRoleSchema = type("'A' | 'M' | 'B'")

export type UserRoleSchema = typeof UserRoleSchema.infer

export const OrganizationMemberCreateSchema = type({
  'role_names?': type(
    type(type("'member' | 'billing_manager' | 'organization_admin'").array()).and(
      type('unknown[] >= 1'),
    ),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(UserRoleSchema).array()).and(type('unknown[] >= 1'))).or(
      type(type(StaticOrganizationRolesSchema).array()).and(type('unknown[] >= 1')),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role_name?': type("'member' | 'billing_manager' | 'organization_admin' | null").describe(
    "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
  ),
  'role?': type(type(UserRoleSchema).or(StaticOrganizationRolesSchema))
    .or('null')
    .describe(
      "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
    ),
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Email address of the user to create.'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('First name of the user to create.'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Last name of the user to create.'),
  'subscription_types?': type(type(PlanTypeSchema).array())
    .or('null')
    .describe('Product seats to assign to the user.'),
})

export type OrganizationMemberCreateSchema = typeof OrganizationMemberCreateSchema.infer

export const OrganizationInvitesCreateOUTSchema = type({
  invalid_emails: type('string[]').describe('Email addresses that could not be invited.'),
  already_members: type('string[]').describe(
    'Email addresses that already belong to the Organization.',
  ),
  'invited_members_count?': type('number.integer | null').describe(
    'Number of invitations successfully created.',
  ),
})

export type OrganizationInvitesCreateOUTSchema = typeof OrganizationInvitesCreateOUTSchema.infer

export const OrganizationInviteINSchema = type({
  'role_names?': type(
    type(type("'member' | 'billing_manager' | 'organization_admin'").array()).and(
      type('unknown[] >= 1'),
    ),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(UserRoleSchema).array()).and(type('unknown[] >= 1'))).or(
      type(type(StaticOrganizationRolesSchema).array()).and(type('unknown[] >= 1')),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role_name?': type("'member' | 'billing_manager' | 'organization_admin' | null").describe(
    "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
  ),
  'role?': type(type(UserRoleSchema).or(StaticOrganizationRolesSchema))
    .or('null')
    .describe(
      "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
    ),
  email: type('string').describe(
    'Email address, comma-separated emails, or newline-separated emails to invite.',
  ),
  'subscription_type?': type(PlanTypeSchema)
    .or('null')
    .describe('Deprecated single product seat to assign.'),
  'subscription_types?': type(type(PlanTypeSchema).array())
    .or('null')
    .describe('Product seats to assign to invited users.'),
  'subscription_seat_automatic_granting?': type('boolean').describe(
    'Whether to grant subscription seats automatically.',
  ),
  'email_language?': type(
    "'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl' | 'ko' | null",
  ).describe('Language used for invitation emails.'),
  'workspace_uuids?': type('string.uuid[] | null').describe(
    'Workspace IDs the invited users should join.',
  ),
})

export type OrganizationInviteINSchema = typeof OrganizationInviteINSchema.infer

export const OrganizationUserInviteOUTSchema = type({
  invite_uuid: type('string.uuid').describe('Organization invitation ID.'),
  email: type('string | null').describe('Email address invited to the Organization.'),
  roles: type(type(StaticOrganizationRolesSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Organization roles assigned by the invite.'),
  role: StaticOrganizationRolesSchema.describe(
    "Deprecated single invite role. Use 'roles' instead.",
  ),
})

export type OrganizationUserInviteOUTSchema = typeof OrganizationUserInviteOUTSchema.infer

export const DeleteOUTSchema = type({
  message: type('string').describe('Deletion result message.'),
})

export type DeleteOUTSchema = typeof DeleteOUTSchema.infer

export const AdminOrganizationMemberUpdateSchema = type({
  'role_names?': type(
    type(type("'member' | 'billing_manager' | 'organization_admin'").array()).and(
      type('unknown[] >= 1'),
    ),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(UserRoleSchema).array()).and(type('unknown[] >= 1'))).or(
      type(type(StaticOrganizationRolesSchema).array()).and(type('unknown[] >= 1')),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role_name?': type("'member' | 'billing_manager' | 'organization_admin' | null").describe(
    "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
  ),
  'role?': type(type(UserRoleSchema).or(StaticOrganizationRolesSchema))
    .or('null')
    .describe(
      "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
    ),
  'subscription_types?': type(type("'CHAT' | 'MISTRAL_CODE'").array())
    .or('null')
    .describe('Product seats to assign to the member.'),
})

export type AdminOrganizationMemberUpdateSchema = typeof AdminOrganizationMemberUpdateSchema.infer

export const AdminUserOUTSchema = type({
  uuid: type('string.uuid').describe('Organization member ID.'),
  oid_id: type('string.uuid | null').describe('Identity provider ID for the member.'),
  name: type('string | null').describe('Name of the Organization member.'),
  email: type('string | null').describe('Email address of the Organization member.'),
  'is_sso_outsider?': type('boolean | null').describe(
    'Whether the member is outside the SSO domain.',
  ),
  'workspaces?': type(type(MemberWorkspaceInfoSchema).array())
    .or('null')
    .describe(
      'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
    ),
  'subscriptions?': type(MemberSubscriptionOUTSchema)
    .array()
    .describe('Subscriptions assigned to the member.'),
  raw_roles: type(type(StaticOrganizationRolesSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Organization roles assigned to the member.'),
  raw_role: StaticOrganizationRolesSchema.describe(
    "Deprecated single organization role. Use 'raw_roles' instead.",
  ),
  'subscription_types?': type(type("'CHAT' | 'MISTRAL_CODE'").array())
    .or('null')
    .describe('Product seats assigned to the member.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the member was added to the Organization.'),
  'last_login_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
    ),
  'status?': MemberStatusSchema.describe(
    'Account status of the member. Deactivated and blocked members cannot access the Organization.',
  ),
  'workspaces_total?': type('number.integer | null').describe(
    "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
  ),
  first_name: type('string | null').describe('User first name.'),
  last_name: type('string | null').describe('User last name.'),
})

export type AdminUserOUTSchema = typeof AdminUserOUTSchema.infer

export const DeactivateUserOUTSchema = type({
  message: type('string').describe('Deactivation result message.'),
})

export type DeactivateUserOUTSchema = typeof DeactivateUserOUTSchema.infer

export const ReactivateUserOUTSchema = type({
  message: type('string').describe('Reactivation result message.'),
})

export type ReactivateUserOUTSchema = typeof ReactivateUserOUTSchema.infer

export const AdminUserWorkspacesOUTSchema = type({
  items: type(MemberWorkspaceInfoSchema)
    .array()
    .describe('Workspaces the member belongs to on this page, ordered by name.'),
  total: type('number.integer').describe('Total number of Workspaces the member belongs to.'),
  page: type('number.integer').describe('Page number returned.'),
  page_size: type('number.integer').describe('Maximum number of results per page.'),
})

export type AdminUserWorkspacesOUTSchema = typeof AdminUserWorkspacesOUTSchema.infer

export const RoleOutSchema = type({
  name: type('string').describe('Role name.'),
  uuid: type('string.uuid').describe('Role UUID.'),
  description: type('string').describe('Short description of the role.'),
  is_custom_role: type('boolean').describe('Whether this role is custom-defined.'),
})

export type RoleOutSchema = typeof RoleOutSchema.infer

export const RolesOutSchema = type({
  workspace_roles: type(RoleOutSchema)
    .array()
    .describe('Workspace roles available to the Organization.'),
  organization_roles: type(RoleOutSchema)
    .array()
    .describe('Organization roles available to the Organization.'),
})

export type RolesOutSchema = typeof RolesOutSchema.infer

export const ApiObjectTypeSchema = type("'list'").describe(
  'Type of API object for pagination responses.',
)

export type ApiObjectTypeSchema = typeof ApiObjectTypeSchema.infer

export const WorkspaceSpendLimitOUTSchema = type({
  value: type('number | null').describe('Monthly spending limit for the Workspace.'),
  currency: type('string | null').describe('Currency used for the Workspace spending limit.'),
  no_monthly_limit: type('boolean | null').describe(
    'Whether the Workspace has no monthly spending limit.',
  ),
})

export type WorkspaceSpendLimitOUTSchema = typeof WorkspaceSpendLimitOUTSchema.infer

export const WorkspaceOUTSchema = type({
  uuid: type('string.uuid').describe('Workspace ID.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Workspace name.'),
  description: type('string | null').describe('Workspace description.'),
  icon: type('string | null').describe('Workspace icon.'),
  'members_count?': type('number.integer | null').describe('Number of members in the Workspace.'),
  'groups_count?': type('number.integer | null').describe(
    'Number of groups assigned to the Workspace.',
  ),
  'spend_limit?': type(WorkspaceSpendLimitOUTSchema)
    .or('null')
    .describe('Workspace spending limit.'),
  is_default: type('boolean').describe(
    'Whether this is the default Workspace for the Organization.',
  ),
})

export type WorkspaceOUTSchema = typeof WorkspaceOUTSchema.infer

export const WorkspacesOutSchema = type({
  total: type('number.integer').describe('Total number of Workspaces that match the request.'),
  items: type(WorkspaceOUTSchema).array().describe('Workspaces on this page.'),
  'object?': ApiObjectTypeSchema.describe('Type of paginated API object.'),
  page: type('number.integer').describe('Page number returned.'),
  page_size: type('number.integer').describe('Maximum number of results per page.'),
})

export type WorkspacesOutSchema = typeof WorkspacesOutSchema.infer

export const WorkspaceEnrichedOUTSchema = type({
  uuid: type('string.uuid').describe('Workspace ID.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Workspace name.'),
  description: type('string | null').describe('Workspace description.'),
  icon: type('string | null').describe('Workspace icon.'),
  'members_count?': type('number.integer | null').describe('Number of members in the Workspace.'),
  'groups_count?': type('number.integer | null').describe(
    'Number of groups assigned to the Workspace.',
  ),
  'spend_limit?': type(WorkspaceSpendLimitOUTSchema)
    .or('null')
    .describe('Workspace spending limit.'),
  is_default: type('boolean').describe(
    'Whether this is the default Workspace for the Organization.',
  ),
  raw_roles: type(type(type(StaticWorkspaceRolesSchema).or(StaticOrganizationRolesSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('Roles granted for the Workspace.'),
  raw_role: type(StaticWorkspaceRolesSchema)
    .or(StaticOrganizationRolesSchema)
    .describe("Deprecated single role for the Workspace. Use 'raw_roles' instead."),
})

export type WorkspaceEnrichedOUTSchema = typeof WorkspaceEnrichedOUTSchema.infer

export const AdminWorkspaceInSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Workspace name.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Workspace description.'),
  'icon?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('Workspace icon.'),
  'add_all_org_members?': type('boolean').describe(
    'Whether to add all Organization members to the Workspace.',
  ),
  admin_user_id: type('string.uuid').describe('User ID to grant the Workspace Admin role to.'),
})

export type AdminWorkspaceInSchema = typeof AdminWorkspaceInSchema.infer

export const UpdateWorkspaceINSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Updated Workspace name.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Updated Workspace description.'),
  'icon?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('Updated Workspace icon.'),
})

export type UpdateWorkspaceINSchema = typeof UpdateWorkspaceINSchema.infer

export const AdminWorkspaceGroupGrantOUTSchema = type({
  group_id: type('string.uuid').describe('ID of the group assigned to the Workspace.'),
  group_name: type('string').describe('Name of the group assigned to the Workspace.'),
  roles: type(
    "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
  )
    .array()
    .describe('Names of the Workspace roles the group assignment grants.'),
})

export type AdminWorkspaceGroupGrantOUTSchema = typeof AdminWorkspaceGroupGrantOUTSchema.infer

export const AdminWorkspaceMemberOUTSchema = type({
  user_id: type('string.uuid').describe('User ID of the Workspace member.'),
  name: type('string | null').describe('Name of the Workspace member.'),
  email: type('string | null').describe('Email address of the Workspace member.'),
  direct_member: type('boolean').describe(
    'Whether the user is a direct member of the Workspace. Members who only belong to it through a group are managed by changing the group.',
  ),
  roles: type(
    "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
  )
    .array()
    .describe('Names of the Workspace roles assigned directly to the member.'),
  group_grants: type(AdminWorkspaceGroupGrantOUTSchema)
    .array()
    .describe(
      'Groups assigned to the Workspace that grant the member roles, with the roles each one grants.',
    ),
  externally_managed: type('boolean').describe(
    'Whether the member is managed by an external identity provider, through SSO or SCIM.',
  ),
  status: MemberStatusSchema.describe('Account status of the member.'),
})

export type AdminWorkspaceMemberOUTSchema = typeof AdminWorkspaceMemberOUTSchema.infer

export const AdminWorkspaceUsersOUTSchema = type({
  items: type(AdminWorkspaceMemberOUTSchema)
    .array()
    .describe('Members of the Workspace on this page, direct or through a group.'),
  total: type('number.integer').describe('Total number of members of the Workspace.'),
  page: type('number.integer').describe('Page number returned.'),
  page_size: type('number.integer').describe('Maximum number of results per page.'),
})

export type AdminWorkspaceUsersOUTSchema = typeof AdminWorkspaceUsersOUTSchema.infer

export const AddOrUpdateUsersToWorkspaceOUTSchema = type({
  added_members_count: type('number.integer').describe('Number of users added to the Workspace.'),
  updated_members_count: type('number.integer').describe('Number of Workspace members updated.'),
})

export type AddOrUpdateUsersToWorkspaceOUTSchema = typeof AddOrUpdateUsersToWorkspaceOUTSchema.infer

export const WorkspaceRoleSchema = type("'A' | 'M'")

export type WorkspaceRoleSchema = typeof WorkspaceRoleSchema.infer

export const AdminWorkspaceMemberUpsertSingleINSchema = type({
  'add_roles?': type(type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
    ),
  'add_role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
    ),
  'remove_roles?': type(type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
    ),
  'remove_role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
    ),
  'role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(WorkspaceRoleSchema).array()).and(type('unknown[] >= 1'))).or(
      type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role_name?': type(
    "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin' | null",
  ).describe(
    "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
  ),
  'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
    .or('null')
    .describe(
      "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
    ),
  user_uuid: type('string.uuid').describe('User ID of the Workspace member.'),
}).describe(
  'Workspace member to add or update, either by setting its roles or by adding and removing some.',
)

export type AdminWorkspaceMemberUpsertSingleINSchema =
  typeof AdminWorkspaceMemberUpsertSingleINSchema.infer

export const AdminWorkspaceMemberUpsertINSchema = type({
  'members?': type(type(AdminWorkspaceMemberUpsertSingleINSchema).array())
    .or('null')
    .describe(
      "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
    ),
})

export type AdminWorkspaceMemberUpsertINSchema = typeof AdminWorkspaceMemberUpsertINSchema.infer

export const AddUsersToWorkspaceOUTSchema = type({
  added_members_count: type('number.integer').describe('Number of users added to the Workspace.'),
})

export type AddUsersToWorkspaceOUTSchema = typeof AddUsersToWorkspaceOUTSchema.infer

export const AdminWorkspaceMemberSingleINSchema = type({
  'role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(WorkspaceRoleSchema).array()).and(type('unknown[] >= 1'))).or(
      type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role_name?': type(
    "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin' | null",
  ).describe(
    "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
  ),
  'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
    .or('null')
    .describe(
      "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
    ),
  user_uuid: type('string.uuid').describe('User ID of the Workspace member.'),
})

export type AdminWorkspaceMemberSingleINSchema = typeof AdminWorkspaceMemberSingleINSchema.infer

export const AdminWorkspaceMemberINSchema = type({
  'members?': type(type(AdminWorkspaceMemberSingleINSchema).array())
    .or('null')
    .describe('Workspace members to add or update.'),
})

export type AdminWorkspaceMemberINSchema = typeof AdminWorkspaceMemberINSchema.infer

export const RemoveWorkspaceMembersOUTSchema = type({
  deleted_members_count: type('number.integer').describe('Number of Workspace members removed.'),
  'not_deleted_members?': type('string.uuid[] | null').describe('Users that could not be removed.'),
})

export type RemoveWorkspaceMembersOUTSchema = typeof RemoveWorkspaceMembersOUTSchema.infer

export const BaseWorkspaceMemberINSchema = type({
  user_uuid: type('string.uuid').describe('User ID of the Workspace member.'),
})

export type BaseWorkspaceMemberINSchema = typeof BaseWorkspaceMemberINSchema.infer

export const RemoveWorkspaceMembersINSchema = type({
  members: type(BaseWorkspaceMemberINSchema).array().describe('Workspace members to remove.'),
})

export type RemoveWorkspaceMembersINSchema = typeof RemoveWorkspaceMembersINSchema.infer

export const TokenLimitsByModelSchema = type({
  tokens_per_minute: type('number.integer').describe('Maximum tokens allowed per minute.'),
  tokens_per_month: type('number.integer').describe('Maximum tokens allowed per month.'),
})

export type TokenLimitsByModelSchema = typeof TokenLimitsByModelSchema.infer

export const RateLimitsOUTSchema = type({
  requests_per_second: type('number.integer').describe('Maximum API requests allowed per second.'),
  tokens_limits_by_model: type({ '[string]': TokenLimitsByModelSchema }).describe(
    'Token limits for each model.',
  ),
})

export type RateLimitsOUTSchema = typeof RateLimitsOUTSchema.infer

export const UsageLimitsSchema = type({
  'no_monthly_limit?': type('boolean').describe('Whether no monthly usage limit is configured.'),
  monthly_limit_reached: type('boolean').describe(
    'Whether the monthly usage limit has been reached.',
  ),
  'usage?': type('number | null').describe('Current usage counted against the limit.'),
  'vibe_usage?': type('number | null').describe('Current Vibe usage counted against the limit.'),
  'total_usage?': type('number | null').describe('Total current usage counted against the limit.'),
  'usage_limit?': type('number | null').describe('Current usage limit.'),
})

export type UsageLimitsSchema = typeof UsageLimitsSchema.infer

export const LimitsContextSchema = type({
  completion: UsageLimitsSchema.describe('Completion usage and rate limits.'),
  last_payment_failure: type('boolean').describe('Whether the latest payment attempt failed.'),
  last_payment_failure_protection: type('boolean | null').describe(
    'Whether payment failure protection is enabled.',
  ),
  currency: type('string').describe('Currency used for usage and limit amounts.'),
})

export type LimitsContextSchema = typeof LimitsContextSchema.infer

export const LimitsOUTSchema = type({
  limits: LimitsContextSchema.describe('Usage, rate, and job limits for the Organization.'),
})

export type LimitsOUTSchema = typeof LimitsOUTSchema.infer

export const NewUsageLimitINSchema = type({
  amount: type('number.integer').describe(
    'The monthly cap on what the organization is billed beyond its included usage.',
  ),
  'no_monthly_limit?': type('boolean').describe('Whether to remove the monthly cap.'),
})

export type NewUsageLimitINSchema = typeof NewUsageLimitINSchema.infer

export const ApiZoneSchema = type("'global' | 'us' | 'eu'")

export type ApiZoneSchema = typeof ApiZoneSchema.infer

export const BasicModelUsageDataJSONSchema = type({
  models: type({ '[string]': type({ '[string]': 'unknown[]' }) }).describe(
    'Usage data grouped by model.',
  ),
})

export type BasicModelUsageDataJSONSchema = typeof BasicModelUsageDataJSONSchema.infer

export const FineTuningDataJSONSchema = type({
  training: type({ '[string]': type({ '[string]': 'unknown[]' }) }).describe(
    'Fine-tuning training usage.',
  ),
  storage: type({ '[string]': 'number.integer' }).describe('Fine-tuning storage usage.'),
})

export type FineTuningDataJSONSchema = typeof FineTuningDataJSONSchema.infer

export const LagoEventTypeSchema = type.enumerated(
  'api_tokens',
  'api_pages',
  'api_audio_seconds',
  'api_audio_characters',
  'api_connectors',
  'api_libraries_tokens',
  'api_libraries_pages',
  'api_libraries_audio',
  'api_managed_index_storage_bytes',
  'api_managed_index_written_bytes',
  'api_managed_index_searches',
  'deployment_tokens',
  'gpu_hour',
  'reserved_instance',
  'vibe_tokens',
  'vibe_connectors',
  'vibe_pages',
  'vibe_audio_seconds',
  'vibe_audio_characters',
)

export type LagoEventTypeSchema = typeof LagoEventTypeSchema.infer

export const LibrariesAPIUsageDataJSONSchema = type({
  pages: BasicModelUsageDataJSONSchema.describe('Page usage for Libraries API.'),
  tokens: BasicModelUsageDataJSONSchema.describe('Token usage for Libraries API.'),
  audio_seconds: BasicModelUsageDataJSONSchema.describe('Audio usage for Libraries API.'),
})

export type LibrariesAPIUsageDataJSONSchema = typeof LibrariesAPIUsageDataJSONSchema.infer

export const ServiceTierSchema = type("'standard' | 'priority'").describe(
  'The service tier a request is resolved to and routed on.',
)

export type ServiceTierSchema = typeof ServiceTierSchema.infer

export const PriceDataSchema = type({
  event_type: type(LagoEventTypeSchema).or('null').describe('Billing event type for the price.'),
  billing_metric: type('string').describe('Billing metric this price applies to.'),
  billing_group: type('string').describe('Billing metric group this price applies to.'),
  api_zone: ApiZoneSchema.describe('API zone this price applies to.'),
  service_tier: ServiceTierSchema.describe('Service tier this price applies to.'),
  price: type('number | string').describe('Unit price for the billing metric.'),
})

export type PriceDataSchema = typeof PriceDataSchema.infer

export const VibeCodeUsageDataJSONSchema = type({
  completion: BasicModelUsageDataJSONSchema.describe('Vibe Code completion (token) usage data.'),
  ocr: BasicModelUsageDataJSONSchema.describe('Vibe Code OCR usage data.'),
  connectors: BasicModelUsageDataJSONSchema.describe('Vibe Code connectors usage data.'),
  audio: BasicModelUsageDataJSONSchema.describe('Vibe Code audio transcription usage data.'),
  audio_characters: BasicModelUsageDataJSONSchema.describe('Vibe Code text-to-speech usage data.'),
})

export type VibeCodeUsageDataJSONSchema = typeof VibeCodeUsageDataJSONSchema.infer

export const UsageOUTJSONSchema = type({
  completion: BasicModelUsageDataJSONSchema.describe('Completion usage data.'),
  ocr: BasicModelUsageDataJSONSchema.describe('OCR usage data.'),
  connectors: BasicModelUsageDataJSONSchema.describe('Connector usage data.'),
  libraries_api: LibrariesAPIUsageDataJSONSchema.describe('Libraries API usage data.'),
  fine_tuning: FineTuningDataJSONSchema.describe('Fine-tuning usage data.'),
  audio: BasicModelUsageDataJSONSchema.describe('Audio usage data.'),
  audio_characters: BasicModelUsageDataJSONSchema.describe(
    'Text-to-speech (audio characters) usage data.',
  ),
  audio_agents: BasicModelUsageDataJSONSchema.describe('Audio Agent session duration usage data.'),
  vibe_usage: type('number').describe(
    'Legacy Vibe usage field. Always 0; use the Vibe usage API instead.',
  ),
  vibe_code: VibeCodeUsageDataJSONSchema.describe(
    'Vibe Code usage data, broken down by sub-usage type.',
  ),
  chat: BasicModelUsageDataJSONSchema.describe('Chat usage data.'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Reference date for the usage period.'),
  previous_month: type('string | null').describe('Previous month in the usage report.'),
  next_month: type('string | null').describe('Next month in the usage report.'),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the usage period.'),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End of the usage period.'),
  currency: type('string | null').describe('Currency used for usage prices.'),
  currency_symbol: type('string | null').describe('Currency symbol used for usage prices.'),
  prices: type(type(PriceDataSchema).array())
    .or('null')
    .describe('Prices used to calculate usage amounts.'),
})

export type UsageOUTJSONSchema = typeof UsageOUTJSONSchema.infer

export const TargetTypeSchema = type.enumerated(
  'USER',
  'USER_GROUP',
  'ORGANIZATION',
  'ENTERPRISE_ACCOUNT',
  'WORKSPACE',
  'API_KEY',
  'ADMIN_API_KEY',
  'API_KEY_POLICY',
  'SERVICE_ACCOUNT',
  'AGENT',
  'SKILL',
  'PLUGIN',
  'PROMPT',
  'KNOWLEDGE_BASE',
  'CUSTOM_VOICE',
  'CAPABILITY_REGISTRY',
  'CAPABILITY',
  'DATASET',
  'FINE_TUNING_JOB',
  'BATCH_JOB',
  'DATA_CAPTURE_EXTRACT_JOB',
  'LE_CHAT_CONVERSATION',
  'LE_CHAT_MEMORIES',
  'LE_CHAT_FLASH_ANSWERS',
  'LE_CHAT_LOCALISATION',
  'LE_CHAT_DATA',
  'INVOICE',
  'WALLET',
  'MONTHLY_LIMIT',
  'WORKSPACE_MONTHLY_LIMIT',
  'SPENDING_LIMIT',
  'SHARED_BUDGET',
  'AUTO_RECHARGE',
  'PAYMENT_METHOD',
  'SUBSCRIPTION',
  'BILLING_INFO',
  'LIBRARY',
  'LIBRARY_DOCUMENT',
  'INTEGRATION',
  'CONNECTORS_GATEWAY',
  'CONNECTORS_DEBUGGER',
  'FEATURE_PERMISSION',
  'SECRET_STORE_ENTRY',
  'CRAWLER_CONFIG',
  'WEB_SEARCH_FILTER',
  'WEB_FILTERS',
  'SHARED_RESOURCE',
  'RATE_LIMIT_RULE',
  'APP',
  'DEPLOYMENT',
  'DOMAIN',
  'PERSISTENT_VOLUME',
  'SECRET',
  'SERVICE',
  'TRUSTED_ISSUER',
  'WORKFLOW',
  'SCHEDULE',
  'OBSERVABILITY_DESTINATION',
)

export type TargetTypeSchema = typeof TargetTypeSchema.infer

export const AuditLogEventTypeSchema = type.enumerated(
  'user.create',
  'user.delete',
  'user.log_in',
  'user.info.update',
  'user.password.update',
  'user.phone_number.verify',
  'user.deactivate',
  'user.reactivate',
  'user.organization.leave',
  'user.organization.role.update',
  'user.organization.delete',
  'user.organization.join',
  'organization.create',
  'organization.delete',
  'organization.update',
  'organization.members.export',
  'organization.invite.send',
  'organization.invite.resend',
  'organization.invite.accepted',
  'organization.invite.revoked',
  'organization.join_by_email_domain',
  'organization.domain_verification.disable',
  'organization.domain_verification.enable',
  'organization.email_domain_authentication.enable',
  'organization.email_domain_authentication.disable',
  'organization.saml_authentication.enable',
  'organization.saml_authentication.disable',
  'organization.saml_authentication.sso_user_provisioning.update',
  'organization.scim_sync.trigger',
  'organization.scim.secret.rotate',
  'organization.seat_auto_assign.enable',
  'organization.seat_auto_assign.disable',
  'organization.kind.update',
  'organization.sso_seat_auto_assign.enable',
  'organization.sso_seat_auto_assign.disable',
  'workspace.create',
  'workspace.update',
  'workspace.delete',
  'workspace.members.export',
  'workspace.member.add',
  'workspace.member.remove',
  'workspace.member.role.update',
  'user_group.create',
  'user_group.update',
  'user_group.delete',
  'user_group.member.add',
  'user_group.member.remove',
  'user_group.workspace.provision',
  'user_group.workspace.deprovision',
  'user_group.workspace.update',
  'enterprise_account.user.added',
  'enterprise_account.user.removed',
  'billing.information.updated',
  'billing.payment_method.added',
  'billing.payment_method.removed',
  'billing.payment_method.default_changed',
  'billing.invoice.retried',
  'billing.subscription.subscribe',
  'billing.subscription.unsubscribe',
  'billing.subscription.cancel_unsubscribe',
  'billing.subscription.add_seats',
  'billing.subscription.remove_seats',
  'billing.subscription.termination_date.updated',
  'billing.credits.added',
  'billing.gift_code.used',
  'billing.credit_coupon.used',
  'billing.subscription_coupon.used',
  'billing.monthly_limit.updated',
  'billing.workspace_monthly_limit.updated',
  'billing.shared_budget_override.updated',
  'billing.spending_limit.created',
  'billing.spending_limit.updated',
  'billing.spending_limit.deleted',
  'billing.auto_recharge.updated',
  'billing.seat.grant',
  'billing.seat.revoke',
  'billing.priority_service_tier.updated',
  'billing.priority_service_tier.removed',
  'le_chat.conversation.created',
  'le_chat.temporary_conversation.created',
  'le_chat.temporary_conversation.converted',
  'le_chat.conversation.deleted',
  'le_chat.conversation_batch.deleted',
  'le_chat.conversation.public_sharing.enabled',
  'le_chat.conversation.public_sharing.disabled',
  'le_chat.flash_answers.enabled',
  'le_chat.flash_answers.disabled',
  'le_chat.localisation_sharing.enabled',
  'le_chat.localisation_sharing.disabled',
  'le_chat.memories.enabled',
  'le_chat.memories.disabled',
  'le_chat.data.training_enabled',
  'le_chat.data.training_disabled',
  'le_chat.actions.external_link',
  'admin_api_key.created',
  'admin_api_key.delete',
  'api_key.create',
  'api_key.rotate',
  'api_key.delete',
  'api_key.expiration.update',
  'api_key_policy.update',
  'secret_store.entry.create',
  'secret_store.entry.update',
  'secret_store.entry.delete',
  'service_account.create',
  'service_account.update',
  'service_account.delete',
  'service_account.client_secret.create',
  'service_account.client_secret.delete',
  'service_account.roles.set',
  'workload_identity.credential_registration.create',
  'workload_identity.credential.create',
  'trusted_issuer.create',
  'trusted_issuer.update',
  'trusted_issuer.delete',
  'agent.create',
  'agent.delete',
  'agent.update',
  'skill.create',
  'skill.delete',
  'skill.enable',
  'skill.disable',
  'skill.update',
  'skill.share',
  'skill.unshare',
  'skill.load',
  'skill.force_load',
  'skill.version.create',
  'plugin.create',
  'plugin.update',
  'plugin.delete',
  'prompt.create',
  'prompt.delete',
  'prompt.update',
  'prompt.version.create',
  'knowledge_base.create',
  'knowledge_base.delete',
  'knowledge_base.update',
  'knowledge_base.load',
  'knowledge_base.version.create',
  'custom_voice.create',
  'custom_voice.update',
  'custom_voice.delete',
  'capability_registry.create',
  'capability_registry.default_workspace_access.enable',
  'capability_registry.default_workspace_access.disable',
  'capability_registry.workspace_access.enable',
  'capability_registry.workspace_access.disable',
  'capability_registry.workspace_access.remove',
  'capability.version.create',
  'capability.version.disable',
  'capability.version.enable',
  'capability.disable',
  'capability.enable',
  'feature_permission.override.created',
  'feature_permission.override.deleted',
  'resource.share',
  'resource.unshare',
  'la_plateforme.training.enabled',
  'la_plateforme.training.disabled',
  'cloud_runtime.app.created',
  'cloud_runtime.app.updated',
  'cloud_runtime.app.deleted',
  'cloud_runtime.app.paused',
  'cloud_runtime.app.resumed',
  'cloud_runtime.deployment.created',
  'cloud_runtime.deployment.succeeded',
  'cloud_runtime.deployment.canceled',
  'cloud_runtime.deployment.stopped',
  'cloud_runtime.deployment.failed',
  'cloud_runtime.deployment.autoscaled',
  'cloud_runtime.domain.created',
  'cloud_runtime.domain.updated',
  'cloud_runtime.domain.deleted',
  'cloud_runtime.secret.created',
  'cloud_runtime.secret.updated',
  'cloud_runtime.secret.deleted',
  'cloud_runtime.service.created',
  'cloud_runtime.service.paused',
  'cloud_runtime.service.resumed',
  'cloud_runtime.service.deleted',
  'cloud_runtime.service.manually_scaled',
  'cloud_runtime.service.manual_scaling_deleted',
  'cloud_runtime.persistent_volume.created',
  'cloud_runtime.persistent_volume.deleted',
  'cloud_runtime.persistent_volume.attached',
  'cloud_runtime.persistent_volume.detached',
  'fine_tuning_job.create',
  'fine_tuning_job.cancel',
  'batch_job.create',
  'batch_job.cancel',
  'batch_job.delete',
  'data_capture.extract_job.create',
  'data_capture.extract_job.cancel',
  'dataset.create',
  'dataset.delete',
  'library.create',
  'library.delete',
  'library.update',
  'library.share',
  'library.unshare',
  'library.document.create',
  'library.document.delete',
  'library.document.bulk_delete',
  'library.document.update',
  'library.document.reprocess',
  'integration.connected',
  'integration.disconnected',
  'indexing.workflow.completed',
  'indexing.deleted',
  'connection.admin.setup_index',
  'connection.admin.deleted',
  'integration.activated_for_org',
  'integration.deactivated_for_org',
  'integration.activated_for_workspace',
  'integration.deactivated_for_workspace',
  'integration.activated_for_user',
  'integration.deactivated_for_user',
  'integration.created',
  'integration.updated',
  'integration.deleted',
  'integration.tool_called',
  'integration.tool_activated',
  'integration.tool_deactivated',
  'integration.credentials.created_or_updated',
  'integration.credentials.deleted',
  'integration.credentials.revoked',
  'integration.credentials.revocation_failed',
  'integration.preferences.created_or_updated',
  'integration.preferences.deleted',
  'integration.authentication_method.created_or_updated',
  'integration.connection.created',
  'integration.shared',
  'integration.unshared',
  'connectors_gateway.tool_called',
  'connectors_debugger.tool_called',
  'crawler.config.create',
  'crawler.config.update',
  'crawler.config.delete',
  'crawler.run.create',
  'crawler.run.cancel',
  'web_search.filter_config.update',
  'web_search.filter_domain.add',
  'web_search.filter_domain.remove',
  'web_filters.config.update',
  'web_filters.domain.add',
  'web_filters.domain.remove',
  'secrets_manager.secret.created',
  'secrets_manager.secret.updated',
  'secrets_manager.secret.revealed',
  'secrets_manager.secret.metadata_updated',
  'secrets_manager.secret.deleted',
  'secrets_manager.secret.destroyed',
  'secrets_manager.secret.version.deleted',
  'secrets_manager.secret.version.restored',
  'rate_limit.rule.create',
  'rate_limit.rule.update',
  'rate_limit.rule.delete',
  'workflow.execution.started',
  'workflow.execution.canceled',
  'workflow.execution.terminated',
  'workflow.execution.completed',
  'workflow.execution.failed',
  'workflow.execution.signal',
  'workflow.execution.query',
  'workflow.execution.update',
  'workflow.worker.registered',
  'workflow.schedule.created',
  'workflow.schedule.updated',
  'workflow.schedule.paused',
  'workflow.schedule.resumed',
  'workflow.schedule.deleted',
  'workflow.schedule.triggered',
  'workflow.archived',
  'workflow.unarchived',
  'workflow.deployment.authorized_credential.granted',
  'workflow.deployment.authorized_credential.revoked',
  'workflow.managed_deployment.created',
  'workflow.managed_deployment.updated',
  'workflow.managed_deployment.stopped',
  'workflow.managed_deployment.started',
  'workflow.managed_deployment.restarted',
  'workflow.managed_deployment.deleted',
  'workflow.managed_deployment.credential.provisioned',
  'workflow.managed_deployment.credential.revoked',
  'workflow.managed_deployment.status.changed',
  'observability.destination.created',
  'observability.destination.updated',
  'observability.destination.deleted',
)

export type AuditLogEventTypeSchema = typeof AuditLogEventTypeSchema.infer

export const AuditLogOutSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the audit log entry was created.'),
  actor_type: ActorTypeSchema.describe('Type of actor that performed the action.'),
  actor_metadata: type({ '[string]': 'string' }).describe(
    'Details about who performed the action.',
  ),
  event_type: AuditLogEventTypeSchema.describe('Type of action recorded in the audit log.'),
  event_metadata: type({ '[string]': 'string' }).describe('Details about the recorded action.'),
  target_type: TargetTypeSchema.describe('Type of resource affected by the action.'),
  target_metadata: type({ '[string]': 'string' }).describe('Details about the affected resource.'),
  log_id: type('number.integer').describe('Audit log entry ID.'),
  'organization_uuid?': type('string.uuid | null').describe(
    'Organization ID for the audit log entry.',
  ),
  'workspace_uuid?': type('string.uuid | null').describe('Workspace ID for the audit log entry.'),
})

export type AuditLogOutSchema = typeof AuditLogOutSchema.infer

export const AdminUserGroupOutSchema = type({
  uuid: type('string.uuid').describe('User group ID.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Name of the user group.'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional description of the user group.'),
  'externally_managed?': type('boolean | null').describe(
    'Whether the group is managed by an external system.',
  ),
  'organization_role?': type('string | null').describe('Organization role assigned to the group.'),
})

export type AdminUserGroupOutSchema = typeof AdminUserGroupOutSchema.infer

export const AdminUserGroupsOutSchema = type({
  total: type('number.integer').describe('Total number of user groups that match the request.'),
  items: type(AdminUserGroupOutSchema).array().describe('User groups on this page.'),
  page: type('number.integer').describe('Page number returned.'),
  page_size: type('number.integer').describe('Maximum number of results per page.'),
})

export type AdminUserGroupsOutSchema = typeof AdminUserGroupsOutSchema.infer

export const AdminUserGroupInSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Name of the user group.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional description of the user group.'),
})

export type AdminUserGroupInSchema = typeof AdminUserGroupInSchema.infer

export const AdminProvisionGroupToWorkspaceInSchema = type({
  user_group_uuid: type('string.uuid').describe('User group ID to provision.'),
  workspace_uuid: type('string.uuid').describe('Workspace ID where the group is provisioned.'),
  'workspace_role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
    .or('null')
    .describe(
      "Workspace role value to assign to the group. Mutually exclusive with 'workspace_role_name'.",
    ),
  'workspace_role_name?': type(
    "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin' | null",
  ).describe(
    "Workspace role name to assign to the group. Mutually exclusive with 'workspace_role'.",
  ),
})

export type AdminProvisionGroupToWorkspaceInSchema =
  typeof AdminProvisionGroupToWorkspaceInSchema.infer

export const AdminUpdateUserGroupInSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Updated name of the user group.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
    ),
})

export type AdminUpdateUserGroupInSchema = typeof AdminUpdateUserGroupInSchema.infer

export const AdminUserGroupMemberOutSchema = type({
  user_uuid: type('string.uuid').describe('User ID of the group member.'),
  name: type('string | null').describe('Name of the group member.'),
  email: type('string | null').describe('Email address of the group member.'),
})

export type AdminUserGroupMemberOutSchema = typeof AdminUserGroupMemberOutSchema.infer

export const AdminUserGroupMembersOutSchema = type({
  total: type('number.integer').describe('Total number of group members that match the request.'),
  members: type(AdminUserGroupMemberOutSchema).array().describe('Group members on this page.'),
  page: type('number.integer').describe('Page number returned.'),
  page_size: type('number.integer').describe('Maximum number of results per page.'),
})

export type AdminUserGroupMembersOutSchema = typeof AdminUserGroupMembersOutSchema.infer

export const AdminAssignUsersToGroupInSchema = type({
  user_uuids: type('string.uuid[]').describe('User IDs to add to the group.'),
})

export type AdminAssignUsersToGroupInSchema = typeof AdminAssignUsersToGroupInSchema.infer

export const WorkspaceRoleRefSchema = type({ name: 'string', uuid: 'string.uuid' })

export type WorkspaceRoleRefSchema = typeof WorkspaceRoleRefSchema.infer

export const GroupWorkspaceAssignmentOutSchema = type({
  roles: type(WorkspaceRoleRefSchema).array(),
  'role_uuid?': type('string.uuid | null').describe(
    'Deprecated: Workspace assignments now support multiple roles. This field only contains the UUID of the first entry in `roles`; use `roles` instead.',
  ),
  'role_name?': type('string | null').describe(
    'Deprecated: Workspace assignments now support multiple roles. This field only contains the name of the first entry in `roles`; use `roles` instead.',
  ),
  workspace_uuid: 'string.uuid',
  workspace_name: type('string').describe('Name of the Workspace.'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type GroupWorkspaceAssignmentOutSchema = typeof GroupWorkspaceAssignmentOutSchema.infer

export const GroupWorkspaceAssignmentsOutSchema = type({
  total: type('number.integer').describe(
    'Total number of Workspace assignments that match the request.',
  ),
  items: type(GroupWorkspaceAssignmentOutSchema)
    .array()
    .describe('Workspace assignments on this page.'),
  page: type('number.integer').describe('Page number returned.'),
  page_size: type('number.integer').describe('Maximum number of results per page.'),
})

export type GroupWorkspaceAssignmentsOutSchema = typeof GroupWorkspaceAssignmentsOutSchema.infer

export const AdminAssignGroupToWorkspaceInSchema = type({
  'role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema)).array()).and(
      type('unknown[] >= 1'),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
    .or('null')
    .describe("Deprecated single role value. Use 'role_names' instead."),
  workspace_uuid: 'string.uuid',
})

export type AdminAssignGroupToWorkspaceInSchema = typeof AdminAssignGroupToWorkspaceInSchema.infer

export const AdminUpdateGroupWorkspaceAssignmentInSchema = type({
  'add_roles?': type(type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
    ),
  'add_role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
    ),
  'remove_roles?': type(type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
    ),
  'remove_role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
    ),
  'role_names?': type(
    type(
      type(
        "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
  'roles?': type(
    type(type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema)).array()).and(
      type('unknown[] >= 1'),
    ),
  )
    .or('null')
    .describe("Role values to assign. Mutually exclusive with 'role_names'."),
  'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
    .or('null')
    .describe("Deprecated single role value. Use 'role_names' instead."),
}).describe("Either set the group's roles on the Workspace, or add and remove some of them.")

export type AdminUpdateGroupWorkspaceAssignmentInSchema =
  typeof AdminUpdateGroupWorkspaceAssignmentInSchema.infer

export const AdminUpdateUserGroupOrganizationRoleInSchema = type({
  organization_role: type(
    type("'member' | 'billing_manager' | 'organization_admin'").or(UserRoleSchema),
  )
    .or(StaticOrganizationRolesSchema)
    .describe(
      'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
    ),
})

export type AdminUpdateUserGroupOrganizationRoleInSchema =
  typeof AdminUpdateUserGroupOrganizationRoleInSchema.infer

export const ActionAvailableSchema = type({ 'status?': "'available'" }).describe(
  'The viewer may perform the action on the resource.',
)

export type ActionAvailableSchema = typeof ActionAvailableSchema.infer

export const RotateUnavailableReasonSchema = type(
  "'unsupported_scope' | 'key_expired' | 'not_allowed'",
).describe(
  'Machine-readable reason why an API key cannot be rotated.\n\nThis is the single field shared across services to describe rotation eligibility. An absent\nreason (None) means the key can be rotated; any value means it cannot, and identifies why so\nconsumers (e.g. the dashboard rotate button) can show an appropriate message without hardcoding\nthe rules. Consumers should treat unknown values as "rotation unavailable".\n\nKey-state reasons depend on the key\'s own state (e.g. expiry) and are determined where the key\nlives, e.g. Albe. Permission-based reasons are request-scoped (they depend on who is asking) and can\nonly be determined where the acting user is known, e.g. the dashboard. When both apply, the\nkey-state reason wins.',
)

export type RotateUnavailableReasonSchema = typeof RotateUnavailableReasonSchema.infer

export const ActionUnavailableRotateUnavailableReasonSchema = type({
  'status?': "'unavailable'",
  'reason?': type(RotateUnavailableReasonSchema).or('null'),
})

export type ActionUnavailableRotateUnavailableReasonSchema =
  typeof ActionUnavailableRotateUnavailableReasonSchema.infer

export const DeleteUnavailableReasonSchema = type("'not_allowed'").describe(
  'Machine-readable reason why an API key cannot be deleted.\n\nDeletion eligibility currently turns on a single request-scoped permission: whether the acting\nuser may delete (archive) the key. The reason is therefore determined where the acting user is\nknown (e.g. the dashboard), not from the key\'s scope or state. Consumers should treat unknown\nvalues as "delete unavailable".',
)

export type DeleteUnavailableReasonSchema = typeof DeleteUnavailableReasonSchema.infer

export const ActionUnavailableDeleteUnavailableReasonSchema = type({
  'status?': "'unavailable'",
  'reason?': type(DeleteUnavailableReasonSchema).or('null'),
})

export type ActionUnavailableDeleteUnavailableReasonSchema =
  typeof ActionUnavailableDeleteUnavailableReasonSchema.infer

export const APIKeyActionsSchema = type({
  'rotate?': type(
    type(type(ActionAvailableSchema).and({ status: "'available'" })).or(
      type(ActionUnavailableRotateUnavailableReasonSchema).and({ status: "'unavailable'" }),
    ),
  ).or('null'),
  'delete?': type(
    type(type(ActionAvailableSchema).and({ status: "'available'" })).or(
      type(ActionUnavailableDeleteUnavailableReasonSchema).and({ status: "'unavailable'" }),
    ),
  ).or('null'),
}).describe(
  'Per-action availability for an API key, keyed by action name.\n\nThis is the generic, reusable shape for surfacing what a viewer may do with a resource on\nget/list endpoints: each action maps to a value that is either available or unavailable with an\noptional reason code. Add fields here as more actions are exposed.\n\nEvery action is opt-in: fields default to ``None`` (the action is absent), and an absent action\nmeans "unavailable, with no specified reason". An action is only available when a producer\nexplicitly sets it to ``ActionAvailable``. This keeps permissions opt-in rather than opt-out, so\nforgetting to populate an action can never accidentally expose it.',
)

export type APIKeyActionsSchema = typeof APIKeyActionsSchema.infer

export const APIKeyProductSchema = type("'API' | 'Mistral Code' | 'Vibe'")

export type APIKeyProductSchema = typeof APIKeyProductSchema.infer

export const APIKeyExtendedOUTSchema = type({
  key_id: type('string.uuid').describe('API key ID.'),
  key: type('string | null').describe('Plaintext API key value. Only returned at creation time.'),
  name: type('string | null').describe('Name of the API key.'),
  hidden_key: type('string').describe('Masked API key value for display.'),
  created_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the API key was created.'),
  expiration_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date when the API key expires.'),
  actions: APIKeyActionsSchema.describe(
    'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
  ),
  workspace_id: type('string.uuid | null').describe('Workspace ID for the API key.'),
  workspace_name: type('string | null').describe('Name of the Workspace for the API key.'),
  created_by: type('string | null').describe('User or API key that created this API key.'),
  'user_id?': type('string.uuid | null').describe(
    'ID of the user who owns the API key. Null for keys not owned by a user.',
  ),
  'service_account_id?': type('string.uuid | null').describe(
    'ID of the service account that owns the API key. Null for keys not owned by a service account.',
  ),
  product: type(APIKeyProductSchema).or('null').describe('Product the API key belongs to.'),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date when the API key was last used.'),
  can_delete: type('boolean | null').describe('Whether you can delete this API key.'),
})

export type APIKeyExtendedOUTSchema = typeof APIKeyExtendedOUTSchema.infer

export const APIKeysExtendedOUTSchema = type({
  keys: type(APIKeyExtendedOUTSchema).array().describe('API keys for the Organization.'),
})

export type APIKeysExtendedOUTSchema = typeof APIKeysExtendedOUTSchema.infer

export const APIKeyOUTSchema = type({
  key_id: type('string.uuid').describe('API key ID.'),
  key: type('string | null').describe('Plaintext API key value. Only returned at creation time.'),
  name: type('string | null').describe('Name of the API key.'),
  hidden_key: type('string').describe('Masked API key value for display.'),
  created_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the API key was created.'),
  expiration_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date when the API key expires.'),
  actions: APIKeyActionsSchema.describe(
    'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
  ),
})

export type APIKeyOUTSchema = typeof APIKeyOUTSchema.infer

export const AdminCreateAPIKeyINSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional name for the API key.'),
  'expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date when the API key should expire.'),
  workspace_uuid: type('string.uuid').describe('Workspace ID for the API key.'),
  user_id: type('string.uuid').describe('ID of the user the API key is created for.'),
})

export type AdminCreateAPIKeyINSchema = typeof AdminCreateAPIKeyINSchema.infer

export const DeleteAPIKeyOUTSchema = type({
  detail: type('string').describe('API key deletion result message.'),
})

export type DeleteAPIKeyOUTSchema = typeof DeleteAPIKeyOUTSchema.infer

export const AdminScimSyncTriggerOUTSchema = type({
  run_id: type('string.uuid').describe(
    'Unique identifier of the created SCIM synchronization run.',
  ),
})

export type AdminScimSyncTriggerOUTSchema = typeof AdminScimSyncTriggerOUTSchema.infer

export const ScimSyncRunStatusSchema = type(
  "'PENDING' | 'RUNNING' | 'SUCCESS' | 'SKIPPED' | 'FAILED'",
)

export type ScimSyncRunStatusSchema = typeof ScimSyncRunStatusSchema.infer

export const AdminScimSyncActiveRunOUTSchema = type({
  run_id: type('string.uuid').describe(
    'Unique identifier of the already active SCIM synchronization run.',
  ),
  status: ScimSyncRunStatusSchema.describe(
    'Current lifecycle status of the active synchronization run.',
  ),
})

export type AdminScimSyncActiveRunOUTSchema = typeof AdminScimSyncActiveRunOUTSchema.infer

export const AdminScimSyncConfigSchema = type({
  'delete_missing_groups?': type('boolean').describe(
    'Delete Organization groups that are absent from the SCIM provider.',
  ),
  'deprovision_users?': type('boolean').describe(
    'Remove Organization users that are inactive or absent from the SCIM provider.',
  ),
  sync_users: type('boolean').describe('Add users found in the SCIM provider to the Organization.'),
  sync_groups: type('boolean').describe('Synchronize group metadata from the SCIM provider.'),
  sync_memberships: type('boolean').describe(
    'Synchronize additions and removals of users in SCIM groups.',
  ),
})

export type AdminScimSyncConfigSchema = typeof AdminScimSyncConfigSchema.infer

export const AdminScimSyncTriggerINSchema = type({
  'dry_run?': type('boolean').describe(
    'Preview all synchronization changes without applying them.',
  ),
  'sync_config?': type(AdminScimSyncConfigSchema)
    .or('null')
    .describe('Categories to synchronize. Required when dry_run is false; ignored for dry runs.'),
})

export type AdminScimSyncTriggerINSchema = typeof AdminScimSyncTriggerINSchema.infer

export const ScimSyncUserRefOutSchema = type({ uuid: 'string', 'userName?': 'string' })

export type ScimSyncUserRefOutSchema = typeof ScimSyncUserRefOutSchema.infer

export const ScimSyncUserActionOutSchema = type({ user: ScimSyncUserRefOutSchema })

export type ScimSyncUserActionOutSchema = typeof ScimSyncUserActionOutSchema.infer

export const ScimSyncUsersSummaryOutSchema = type({
  provision: type(ScimSyncUserActionOutSchema).array(),
  deprovision: type(ScimSyncUserActionOutSchema).array(),
})

export type ScimSyncUsersSummaryOutSchema = typeof ScimSyncUsersSummaryOutSchema.infer

export const ScimSyncGroupRefOutSchema = type({ uuid: 'string', groupName: 'string' })

export type ScimSyncGroupRefOutSchema = typeof ScimSyncGroupRefOutSchema.infer

export const ScimSyncGroupActionOutSchema = type({ group: ScimSyncGroupRefOutSchema })

export type ScimSyncGroupActionOutSchema = typeof ScimSyncGroupActionOutSchema.infer

export const ScimSyncGroupUpdateActionOutSchema = type({
  group: ScimSyncGroupRefOutSchema,
  previous_groupName: 'string',
})

export type ScimSyncGroupUpdateActionOutSchema = typeof ScimSyncGroupUpdateActionOutSchema.infer

export const ScimSyncGroupsSummaryOutSchema = type({
  create: type(ScimSyncGroupActionOutSchema).array(),
  update: type(ScimSyncGroupUpdateActionOutSchema).array(),
  delete: type(ScimSyncGroupActionOutSchema).array(),
})

export type ScimSyncGroupsSummaryOutSchema = typeof ScimSyncGroupsSummaryOutSchema.infer

export const ScimSyncMembershipActionOutSchema = type({
  group: ScimSyncGroupRefOutSchema,
  users_added: type(ScimSyncUserRefOutSchema).array(),
  users_removed: type(ScimSyncUserRefOutSchema).array(),
})

export type ScimSyncMembershipActionOutSchema = typeof ScimSyncMembershipActionOutSchema.infer

export const ScimSyncSummaryOutSchema = type({
  users: ScimSyncUsersSummaryOutSchema,
  groups: ScimSyncGroupsSummaryOutSchema,
  memberships: type(ScimSyncMembershipActionOutSchema).array(),
})

export type ScimSyncSummaryOutSchema = typeof ScimSyncSummaryOutSchema.infer

export const AdminScimSyncRunOUTSchema = type({
  run_id: type('string.uuid').describe('Unique identifier of the SCIM synchronization run.'),
  status: ScimSyncRunStatusSchema.describe('Current lifecycle status of the synchronization run.'),
  dry_run: type('boolean').describe('Whether the run only previewed changes.'),
  sync_config: type(AdminScimSyncConfigSchema)
    .or('null')
    .describe('Categories selected for this synchronization run.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time at which the synchronization run was created.'),
  started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time at which processing started, if it has started.'),
  finished_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time at which processing finished, if it has finished.'),
  summary: type(ScimSyncSummaryOutSchema)
    .or('null')
    .describe('Preview or result summary, available after the synchronization plan is built.'),
  error_message: type('string | null').describe(
    'Failure detail when the synchronization run could not complete.',
  ),
})

export type AdminScimSyncRunOUTSchema = typeof AdminScimSyncRunOUTSchema.infer

export const VibeActiveUsersStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  nb_active_users_total: 'number.integer',
  nb_active_users_cli: 'number.integer',
  nb_active_users_acp: 'number.integer',
  nb_active_users_programmatic: 'number.integer',
})

export type VibeActiveUsersStatSchema = typeof VibeActiveUsersStatSchema.infer

export const VibeConsumedTokensStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  model: 'string',
  cached_tokens: 'number.integer',
  input_tokens: 'number.integer',
  output_tokens: 'number.integer',
})

export type VibeConsumedTokensStatSchema = typeof VibeConsumedTokensStatSchema.infer

export const VibeNextEditActiveUsersStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  nb_active_users: 'number.integer',
})

export type VibeNextEditActiveUsersStatSchema = typeof VibeNextEditActiveUsersStatSchema.infer

export const VibeNextEditModifiedLOCStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  lines_inserted: 'number.integer',
  lines_deleted: 'number.integer',
  lines_unchanged: 'number.integer',
  lines_total: 'number.integer',
})

export type VibeNextEditModifiedLOCStatSchema = typeof VibeNextEditModifiedLOCStatSchema.infer

export const VibeNextEditSuggestionStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  total_suggestions: 'number.integer',
  outcome_accepted: 'number.integer',
  outcome_rejected: 'number.integer',
  outcome_timeout: 'number.integer',
  outcome_aborted: 'number.integer',
  outcome_dismissed: 'number.integer',
  force_generated_true: 'number.integer',
  force_generated_false: 'number.integer',
  surface_widget: 'number.integer',
  surface_ghost_text: 'number.integer',
})

export type VibeNextEditSuggestionStatSchema = typeof VibeNextEditSuggestionStatSchema.infer

export const VibeOrganizationStatsOUTSchema = type({
  start_time: type('number.integer').describe(
    'Start of the queried window, as a Unix timestamp in seconds.',
  ),
  end_time: type('number.integer').describe(
    'End of the queried window, as a Unix timestamp in seconds.',
  ),
  next_edit_suggestions: type(VibeNextEditSuggestionStatSchema).array(),
  next_edit_active_users: type(VibeNextEditActiveUsersStatSchema).array(),
  next_edit_modified_loc: type(VibeNextEditModifiedLOCStatSchema).array(),
})

export type VibeOrganizationStatsOUTSchema = typeof VibeOrganizationStatsOUTSchema.infer

export const VibeSessionDurationStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  total_duration_hours: 'number',
})

export type VibeSessionDurationStatSchema = typeof VibeSessionDurationStatSchema.infer

export const VibeSessionStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  nb_sessions: 'number.integer',
  nb_sessions_cli: 'number.integer',
  nb_sessions_acp: 'number.integer',
  nb_sessions_programmatic: 'number.integer',
})

export type VibeSessionStatSchema = typeof VibeSessionStatSchema.infer

export const VibeToolCallsByNameStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  tool_name: 'string',
  count: 'number.integer',
})

export type VibeToolCallsByNameStatSchema = typeof VibeToolCallsByNameStatSchema.infer

export const VibeToolCallsStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  total: 'number.integer',
  status_success: 'number.integer',
  status_failure: 'number.integer',
  status_skipped: 'number.integer',
  approval_ask: 'number.integer',
  approval_always: 'number.integer',
  approval_never: 'number.integer',
})

export type VibeToolCallsStatSchema = typeof VibeToolCallsStatSchema.infer

export const VibeUserPromptsStatSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  nb_prompts_total: 'number.integer',
  nb_prompts_cli: 'number.integer',
  nb_prompts_acp: 'number.integer',
  nb_prompts_programmatic: 'number.integer',
})

export type VibeUserPromptsStatSchema = typeof VibeUserPromptsStatSchema.infer

export const VibeWorkByAgentStatSchema = type({
  messages_count: 'number.integer',
  files_count: 'number.integer',
  images_count: 'number.integer',
  spreadsheets_count: 'number.integer',
  unique_conversations_count: 'number.integer',
  agent_id: 'string',
  last_message_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  unique_users_count: 'number.integer',
})

export type VibeWorkByAgentStatSchema = typeof VibeWorkByAgentStatSchema.infer

export const VibeWorkByAgentStatsOUTSchema = type({
  start_time: type('number.integer').describe(
    'Start of the queried window, as a Unix timestamp in seconds.',
  ),
  end_time: type('number.integer').describe(
    'End of the queried window, as a Unix timestamp in seconds.',
  ),
  data: type(VibeWorkByAgentStatSchema).array(),
})

export type VibeWorkByAgentStatsOUTSchema = typeof VibeWorkByAgentStatsOUTSchema.infer

export const VibeWorkByTimeStatSchema = type({
  messages_count: 'number.integer',
  files_count: 'number.integer',
  images_count: 'number.integer',
  spreadsheets_count: 'number.integer',
  unique_conversations_count: 'number.integer',
  time_bucket: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  unique_users_count: 'number.integer',
  messages_to_agents_count: 'number.integer',
  unique_agents_count: 'number.integer',
})

export type VibeWorkByTimeStatSchema = typeof VibeWorkByTimeStatSchema.infer

export const VibeWorkByTimeStatsOUTSchema = type({
  start_time: type('number.integer').describe(
    'Start of the queried window, as a Unix timestamp in seconds.',
  ),
  end_time: type('number.integer').describe(
    'End of the queried window, as a Unix timestamp in seconds.',
  ),
  data: type(VibeWorkByTimeStatSchema).array(),
})

export type VibeWorkByTimeStatsOUTSchema = typeof VibeWorkByTimeStatsOUTSchema.infer

export const VibeWorkByUserStatSchema = type({
  messages_count: 'number.integer',
  files_count: 'number.integer',
  images_count: 'number.integer',
  spreadsheets_count: 'number.integer',
  unique_conversations_count: 'number.integer',
  user_id: 'string',
  last_message_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  unique_agents_count: 'number.integer',
  messages_to_agents_count: 'number.integer',
})

export type VibeWorkByUserStatSchema = typeof VibeWorkByUserStatSchema.infer

export const VibeWorkByUserStatsOUTSchema = type({
  start_time: type('number.integer').describe(
    'Start of the queried window, as a Unix timestamp in seconds.',
  ),
  end_time: type('number.integer').describe(
    'End of the queried window, as a Unix timestamp in seconds.',
  ),
  data: type(VibeWorkByUserStatSchema).array(),
})

export type VibeWorkByUserStatsOUTSchema = typeof VibeWorkByUserStatsOUTSchema.infer

export const VibeWorkspaceStatsOUTSchema = type({
  start_time: type('number.integer').describe(
    'Start of the queried window, as a Unix timestamp in seconds.',
  ),
  end_time: type('number.integer').describe(
    'End of the queried window, as a Unix timestamp in seconds.',
  ),
  sessions: type(VibeSessionStatSchema).array(),
  user_prompts: type(VibeUserPromptsStatSchema).array(),
  active_users: type(VibeActiveUsersStatSchema).array(),
  consumed_tokens: type(VibeConsumedTokensStatSchema).array(),
  tool_calls: type(VibeToolCallsStatSchema).array(),
  tool_calls_by_name: type(VibeToolCallsByNameStatSchema).array(),
  session_durations: type(VibeSessionDurationStatSchema).array(),
})

export type VibeWorkspaceStatsOUTSchema = typeof VibeWorkspaceStatsOUTSchema.infer

export const ResponseBaseSchema = type({
  'id?': 'string',
  'object?': 'string',
  'model?': 'string',
  'usage?': UsageInfoSchema,
})

export type ResponseBaseSchema = typeof ResponseBaseSchema.infer

export const DeltaMessageSchema = type({
  'role?': 'string | null',
  'content?': type(type('string').or('null')).or(type(ContentChunkSchema).array()),
  'tool_calls?': type('null').or(type(ToolCallSchema).array()),
  'tool_call_id?': 'string | null',
  'index?': type('number.integer >= 0 | null').describe(
    'If the completion returns multiple messages, this is to specify which message this delta is for.',
  ),
  'metadata?': 'unknown | null',
})

export type DeltaMessageSchema = typeof DeltaMessageSchema.infer

export const ChatCompletionResponseTokenLogprobsSchema = type({
  token: 'string',
  logprob: 'number',
  bytes: 'number.integer[]',
  token_id: 'number.integer',
})

export type ChatCompletionResponseTokenLogprobsSchema =
  typeof ChatCompletionResponseTokenLogprobsSchema.infer

export const ChatCompletionResponseTokenLogprobsTopKSchema = type({
  token: 'string',
  logprob: 'number',
  bytes: 'number.integer[]',
  token_id: 'number.integer',
  'top_logprobs?': type(type(ChatCompletionResponseTokenLogprobsSchema).array()).or('null'),
})

export type ChatCompletionResponseTokenLogprobsTopKSchema =
  typeof ChatCompletionResponseTokenLogprobsTopKSchema.infer

export const ChatCompletionResponseChoiceLogprobsSchema = type({
  content: type(ChatCompletionResponseTokenLogprobsTopKSchema).array(),
})

export type ChatCompletionResponseChoiceLogprobsSchema =
  typeof ChatCompletionResponseChoiceLogprobsSchema.infer

export const ChatCompletionChoiceSchema = type({
  index: 'number.integer',
  'message?': AssistantMessageSchema,
  'messages?': type(DeltaMessageSchema).array(),
  finish_reason: "'stop' | 'length' | 'model_length' | 'error' | 'tool_calls'",
  'logprobs?': type(ChatCompletionResponseChoiceLogprobsSchema).or('null'),
  'prompt_logprobs?': type(ChatCompletionResponseChoiceLogprobsSchema).or('null'),
})

export type ChatCompletionChoiceSchema = typeof ChatCompletionChoiceSchema.infer

export const ChatCompletionResponseBaseSchema = type(ResponseBaseSchema).and(
  type({ 'created?': 'number.integer' }),
)

export type ChatCompletionResponseBaseSchema = typeof ChatCompletionResponseBaseSchema.infer

export const ChatCompletionResponseSchema = type(ChatCompletionResponseBaseSchema).and(
  type({
    choices: type(ChatCompletionChoiceSchema).array(),
    id: 'unknown',
    object: 'unknown',
    data: 'unknown',
    model: 'unknown',
    usage: 'unknown',
    created: 'unknown',
  }),
)

export type ChatCompletionResponseSchema = typeof ChatCompletionResponseSchema.infer

export const FIMCompletionResponseSchema = type(ChatCompletionResponseSchema).and(
  type({ 'model?': 'string' }),
)

export type FIMCompletionResponseSchema = typeof FIMCompletionResponseSchema.infer

export const EmbeddingResponseDataSchema = type({
  'object?': 'string',
  'embedding?': 'number[]',
  'index?': 'number.integer',
})

export type EmbeddingResponseDataSchema = typeof EmbeddingResponseDataSchema.infer

export const EmbeddingResponseSchema = type(ResponseBaseSchema).and(
  type({
    data: type(EmbeddingResponseDataSchema).array(),
    id: 'unknown',
    object: 'unknown',
    model: 'unknown',
    usage: 'unknown',
  }),
)

export type EmbeddingResponseSchema = typeof EmbeddingResponseSchema.infer

export const CompletionResponseStreamChoiceSchema = type({
  index: 'number.integer',
  delta: DeltaMessageSchema,
  finish_reason: "'stop' | 'length' | 'error' | 'tool_calls' | null",
  'logprobs?': type(ChatCompletionResponseChoiceLogprobsSchema).or('null'),
  'prompt_logprobs?': type(ChatCompletionResponseChoiceLogprobsSchema).or('null'),
})

export type CompletionResponseStreamChoiceSchema = typeof CompletionResponseStreamChoiceSchema.infer

export const CompletionChunkSchema = type({
  id: 'string',
  'object?': 'string',
  'created?': 'number.integer',
  model: 'string',
  'usage?': UsageInfoSchema,
  choices: type(CompletionResponseStreamChoiceSchema).array(),
})

export type CompletionChunkSchema = typeof CompletionChunkSchema.infer

export const CompletionEventSchema = type({ data: CompletionChunkSchema })

export type CompletionEventSchema = typeof CompletionEventSchema.infer

export const SpeechStreamEventTypesSchema = type("'speech.audio.delta' | 'speech.audio.done'")

export type SpeechStreamEventTypesSchema = typeof SpeechStreamEventTypesSchema.infer

export const SummaryChunkSchema = type({ content: 'string' }).describe('Regular content.')

export type SummaryChunkSchema = typeof SummaryChunkSchema.infer

export const SummaryErrorSchema = type({ error: 'string' }).describe(
  'If an error is encountered while streaming responses this is returned.',
)

export type SummaryErrorSchema = typeof SummaryErrorSchema.infer

export const SummaryStatus1Schema = type("'handwritten' | 'generated' | 'generated_confirmed'")

export type SummaryStatus1Schema = typeof SummaryStatus1Schema.infer

export const SummaryMetadataSchema = type({
  status: SummaryStatus1Schema,
  translated: 'boolean',
}).describe('Summary content. Expected to be the first value returned.')

export type SummaryMetadataSchema = typeof SummaryMetadataSchema.infer

export const DeleteModelResponseSchema = type({
  id: type('string').describe('The ID of the deleted model.'),
  'object?': type('string').describe('The object type that was deleted.'),
  'deleted?': type('boolean').describe('The deletion status.'),
})

export type DeleteModelResponseSchema = typeof DeleteModelResponseSchema.infer

export const CreateRealtimeSessionResponseSchema = type({
  'object?': "'client.session'",
  purpose: ClientSessionPurposeSchema,
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  client_secret: ClientSecretSchema,
})

export type CreateRealtimeSessionResponseSchema = typeof CreateRealtimeSessionResponseSchema.infer

export const CreateRealtimeSessionRequestSchema = type({
  'purpose?': "'realtime'",
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'ttl_seconds?': 'number.integer > 0 | null',
  'metadata?': type(MetadataDictSchema)
    .or('null')
    .describe(
      'Request metadata applied to the realtime session, as if sent in the `x-metadata` header.',
    ),
}).describe('Payload used to create realtime client sessions.')

export type CreateRealtimeSessionRequestSchema = typeof CreateRealtimeSessionRequestSchema.infer

export const CreateServiceAccountRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  workspace_id: 'string.uuid',
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'role_ids?': type('string.uuid[]')
    .and(type('unknown[] <= 16'))
    .describe(
      'Workspace role UUIDs to assign. Omitted or empty lists default to member, which grants no role permissions. Workspace-wide sharing may still grant access.',
    ),
})

export type CreateServiceAccountRequestSchema = typeof CreateServiceAccountRequestSchema.infer

export const AssignableServiceAccountRoleSchema = type({
  uuid: 'string.uuid',
  name: 'string',
  description: 'string',
  is_custom_role: 'boolean',
}).describe('A workspace role that may be assigned to a service account.')

export type AssignableServiceAccountRoleSchema = typeof AssignableServiceAccountRoleSchema.infer

export const ListAssignableServiceAccountRolesResponseSchema = type({
  items: type(AssignableServiceAccountRoleSchema).array(),
})

export type ListAssignableServiceAccountRolesResponseSchema =
  typeof ListAssignableServiceAccountRolesResponseSchema.infer

export const ServiceAccountSchema = type({
  id: 'string.uuid',
  name: 'string',
  customer_id: 'string.uuid',
  organization_id: 'string.uuid',
  workspace_id: 'string.uuid',
  description: 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type ServiceAccountSchema = typeof ServiceAccountSchema.infer

export const ListServiceAccountsResponseSchema = type({ items: type(ServiceAccountSchema).array() })

export type ListServiceAccountsResponseSchema = typeof ListServiceAccountsResponseSchema.infer

export const ServiceAccountRoleSchema = type({ role_id: 'string.uuid' }).describe(
  'A single workspace-role binding held by a service account.',
)

export type ServiceAccountRoleSchema = typeof ServiceAccountRoleSchema.infer

export const ListServiceAccountRolesResponseSchema = type({
  items: type(ServiceAccountRoleSchema).array(),
})

export type ListServiceAccountRolesResponseSchema =
  typeof ListServiceAccountRolesResponseSchema.infer

export const SetServiceAccountRolesRequestSchema = type({
  role_ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 16'))
    .describe(
      'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
    ),
}).describe('Request body for replacing the workspace roles assigned to a service account.')

export type SetServiceAccountRolesRequestSchema = typeof SetServiceAccountRolesRequestSchema.infer

export const UpdateServiceAccountRequestSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
})

export type UpdateServiceAccountRequestSchema = typeof UpdateServiceAccountRequestSchema.infer

export const CreateAgentRequestSchema = type({
  'instructions?': type('string | null').describe(
    'Instruction prompt the model will follow during the conversation.',
  ),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                type(WebSearchToolSchema).and({ type: "'web_search'" }),
              ),
            ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
          ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
        ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
      ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
    ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
  )
    .array()
    .describe('List of tools which are available to the model during the conversation.'),
  'completion_args?': CompletionArgsSchema.describe(
    'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  model: 'string',
  name: 'string',
  'description?': 'string | null',
  'handoffs?': type(type('string[]').and(type('unknown[] >= 1'))).or('null'),
  'metadata?': type(MetadataDictSchema).or('null'),
  'version_message?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type CreateAgentRequestSchema = typeof CreateAgentRequestSchema.infer

export const UpdateAgentRequestSchema = type({
  'instructions?': type('string | null').describe(
    'Instruction prompt the model will follow during the conversation.',
  ),
  'tools?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                type(WebSearchToolSchema).and({ type: "'web_search'" }),
              ),
            ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
          ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
        ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
      ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
    ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
  )
    .array()
    .describe('List of tools which are available to the model during the conversation.'),
  'completion_args?': CompletionArgsSchema.describe(
    'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
  ),
  'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
  'model?': 'string | null',
  'name?': 'string | null',
  'description?': 'string | null',
  'handoffs?': type(type('string[]').and(type('unknown[] >= 1'))).or('null'),
  'deployment_chat?': 'boolean | null',
  'metadata?': type(MetadataDictSchema).or('null'),
  'version_message?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type UpdateAgentRequestSchema = typeof UpdateAgentRequestSchema.infer

export const CreateFileResponseSchema = type({
  id: type('string.uuid').describe('The unique identifier of the file.'),
  object: type('string').describe('The object type, which is always "file".'),
  bytes: type('number.integer').describe('The size of the file, in bytes.'),
  created_at: type('number.integer').describe('The UNIX timestamp (in seconds) of the event.'),
  filename: type('string').describe('The name of the uploaded file.'),
  purpose: FilePurposeSchema.describe(
    'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
  ),
  sample_type: SampleTypeSchema,
  'num_lines?': 'number.integer | null',
  'mimetype?': 'string | null',
  source: SourceSchema,
  'signature?': 'string | null',
  'expires_at?': 'number.integer | null',
  'visibility?': type(FileVisibilitySchema).or('null'),
})

export type CreateFileResponseSchema = typeof CreateFileResponseSchema.infer

export const ListFilesResponseSchema = type({
  data: type(FileSchemaSchema).array(),
  object: 'string',
  'total?': 'number.integer | null',
})

export type ListFilesResponseSchema = typeof ListFilesResponseSchema.infer

export const GetFileResponseSchema = type({
  id: type('string.uuid').describe('The unique identifier of the file.'),
  object: type('string').describe('The object type, which is always "file".'),
  bytes: type('number.integer').describe('The size of the file, in bytes.'),
  created_at: type('number.integer').describe('The UNIX timestamp (in seconds) of the event.'),
  filename: type('string').describe('The name of the uploaded file.'),
  purpose: FilePurposeSchema.describe(
    'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
  ),
  sample_type: SampleTypeSchema,
  'num_lines?': 'number.integer | null',
  'mimetype?': 'string | null',
  source: SourceSchema,
  'signature?': 'string | null',
  'expires_at?': 'number.integer | null',
  'visibility?': type(FileVisibilitySchema).or('null'),
  deleted: 'boolean',
})

export type GetFileResponseSchema = typeof GetFileResponseSchema.infer

export const DeleteFileResponseSchema = type({
  id: type('string.uuid').describe('The ID of the deleted file.'),
  object: type('string').describe('The object type that was deleted'),
  deleted: type('boolean').describe('The deletion status.'),
})

export type DeleteFileResponseSchema = typeof DeleteFileResponseSchema.infer

export const GetSignedUrlResponseSchema = type({ url: 'string' })

export type GetSignedUrlResponseSchema = typeof GetSignedUrlResponseSchema.infer

export const FineTunedModelCapabilitiesSchema = type({
  'completion_chat?': 'boolean',
  'completion_fim?': 'boolean',
  'function_calling?': 'boolean',
  'fine_tuning?': 'boolean',
  'classification?': 'boolean',
})

export type FineTunedModelCapabilitiesSchema = typeof FineTunedModelCapabilitiesSchema.infer

export const ClassifierTargetResultSchema = type({
  name: 'string',
  labels: 'string[]',
  weight: 'number',
  loss_function: FTClassifierLossFunctionSchema,
})

export type ClassifierTargetResultSchema = typeof ClassifierTargetResultSchema.infer

export const ClassifierFineTunedModelSchema = type({
  id: 'string',
  'object?': "'model'",
  created: 'number.integer',
  owned_by: 'string',
  workspace_id: 'string',
  root: 'string',
  root_version: 'string',
  archived: 'boolean',
  'name?': 'string | null',
  'description?': 'string | null',
  capabilities: FineTunedModelCapabilitiesSchema,
  'max_context_length?': 'number.integer',
  'aliases?': 'string[]',
  'job?': 'string.uuid | null',
  classifier_targets: type(ClassifierTargetResultSchema).array(),
  'model_type?': "'classifier'",
})

export type ClassifierFineTunedModelSchema = typeof ClassifierFineTunedModelSchema.infer

export const CompletionFineTunedModelSchema = type({
  id: 'string',
  'object?': "'model'",
  created: 'number.integer',
  owned_by: 'string',
  workspace_id: 'string',
  root: 'string',
  root_version: 'string',
  archived: 'boolean',
  'name?': 'string | null',
  'description?': 'string | null',
  capabilities: FineTunedModelCapabilitiesSchema,
  'max_context_length?': 'number.integer',
  'aliases?': 'string[]',
  'job?': 'string.uuid | null',
  'model_type?': "'completion'",
})

export type CompletionFineTunedModelSchema = typeof CompletionFineTunedModelSchema.infer

export const UpdateModelRequestSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
})

export type UpdateModelRequestSchema = typeof UpdateModelRequestSchema.infer

export const ArchiveModelResponseSchema = type({
  id: 'string',
  'object?': "'model'",
  'archived?': 'boolean',
})

export type ArchiveModelResponseSchema = typeof ArchiveModelResponseSchema.infer

export const UnarchiveModelResponseSchema = type({
  id: 'string',
  'object?': "'model'",
  'archived?': 'boolean',
})

export type UnarchiveModelResponseSchema = typeof UnarchiveModelResponseSchema.infer

export const BatchJobSchema = type({
  id: 'string',
  'object?': "'batch'",
  input_files: 'string.uuid[]',
  'metadata?': 'unknown | null',
  endpoint: 'string',
  'model?': 'string | null',
  'agent_id?': 'string | null',
  'output_file?': 'string.uuid | null',
  'error_file?': 'string.uuid | null',
  errors: type(BatchErrorSchema).array(),
  'outputs?': 'unknown[] | null',
  status: BatchJobStatusSchema,
  created_at: 'number.integer',
  total_requests: 'number.integer',
  completed_requests: 'number.integer',
  succeeded_requests: 'number.integer',
  failed_requests: 'number.integer',
  'started_at?': 'number.integer | null',
  'completed_at?': 'number.integer | null',
})

export type BatchJobSchema = typeof BatchJobSchema.infer

export const ListBatchJobsResponseSchema = type({
  'data?': type(BatchJobSchema).array(),
  'object?': "'list'",
  total: 'number.integer',
})

export type ListBatchJobsResponseSchema = typeof ListBatchJobsResponseSchema.infer

export const CreateBatchJobRequestSchema = type({
  'input_files?': type('string.uuid[] | null').describe(
    'A list of `.jsonl` files for batch inference.\nEach line must be a JSON object with a `body` field containing the request payload:\n```json\n{"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n{"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}}\n```',
  ),
  'requests?': type(type(type(BatchRequestSchema).array()).and(type('unknown[] <= 10000'))).or(
    'null',
  ),
  endpoint: ApiEndpointSchema.describe('The endpoint to be used for batch inference.'),
  'model?': type('string | null').describe('The model to be used for batch inference.'),
  'agent_id?': type('string | null').describe(
    'In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here.',
  ),
  'metadata?': type(
    type({
      '[string]': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    }),
  )
    .or('null')
    .describe('The metadata of your choice to be associated with the batch inference job.'),
  'timeout_hours?': type('number.integer >= 1 & number.integer <= 168').describe(
    'The timeout in hours for the batch inference job.',
  ),
})

export type CreateBatchJobRequestSchema = typeof CreateBatchJobRequestSchema.infer

export const DeleteBatchJobResponseSchema = type({
  id: 'string',
  'object?': "'batch'",
  'deleted?': 'boolean',
})

export type DeleteBatchJobResponseSchema = typeof DeleteBatchJobResponseSchema.infer

export const DocumentSchema = type({
  id: 'string.uuid',
  library_id: 'string.uuid',
  hash: 'string | null',
  mime_type: 'string | null',
  extension: 'string | null',
  size: 'number.integer | null',
  name: 'string',
  'summary?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_processed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'number_of_pages?': 'number.integer | null',
  process_status: ProcessStatusSchema.describe('Processing status of the document. '),
  uploaded_by_id: 'string.uuid | null',
  uploaded_by_type: 'string',
  'tokens_processing_main_content?': 'number.integer | null',
  'tokens_processing_summary?': 'number.integer | null',
  'url?': 'string | null',
  'attributes?': 'unknown | null',
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('If set, the document will be automatically deleted after this date.'),
  processing_status: 'string',
  tokens_processing_total: 'number.integer',
})

export type DocumentSchema = typeof DocumentSchema.infer

export const UpdateDocumentRequestSchema = type({
  'name?': 'string',
  'attributes?': type(
    type({
      '[string]': type(
        type(
          type(
            type(
              type(type(type(type('boolean').or('string')).or('number.integer')).or('number')).or(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).or('string[]'),
          ).or('number.integer[]'),
        ).or('number[]'),
      ).or('boolean[]'),
    }),
  ).or('null'),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('If set, the document will be automatically deleted after this date.'),
})

export type UpdateDocumentRequestSchema = typeof UpdateDocumentRequestSchema.infer

export const CreateLibraryRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  'chunk_size?': type('number.integer >= 256 & number.integer <= 32768 | null').describe(
    'The size of the chunks (in characters) to split document text into. Must be between 256 and 32768.',
  ),
  'owner_type?': type("'User' | 'Workspace' | null").describe(
    "Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries.",
  ),
})

export type CreateLibraryRequestSchema = typeof CreateLibraryRequestSchema.infer

export const UpdateLibraryRequestSchema = type({
  'name?': 'string',
  'description?': 'string | null',
})

export type UpdateLibraryRequestSchema = typeof UpdateLibraryRequestSchema.infer

export const LibrarySchema = type({
  id: 'string.uuid',
  name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner_id: 'string.uuid | null',
  owner_type: 'string',
  total_size: 'number.integer',
  nb_documents: 'number.integer',
  chunk_size: 'number.integer | null',
  'emoji?': 'string | null',
  'description?': 'string | null',
  'generated_description?': 'string | null',
  'explicit_user_members_count?': 'number.integer | null',
  'explicit_workspace_members_count?': 'number.integer | null',
  'org_sharing_role?': 'string | null',
  'generated_name?': type('string | null').describe('Generated Name'),
})

export type LibrarySchema = typeof LibrarySchema.infer

export const ListDocumentsResponseSchema = type({
  pagination: PaginationInfoSchema,
  data: type(DocumentSchema).array(),
})

export type ListDocumentsResponseSchema = typeof ListDocumentsResponseSchema.infer

export const ListLibrariesResponseSchema = type({
  'pagination?': type(PaginationInfoSchema)
    .or('null')
    .describe(
      'Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired.',
    ),
  data: type(LibrarySchema).array(),
  'next_page_token?': type('string | null').describe(
    'Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter.',
  ),
})

export type ListLibrariesResponseSchema = typeof ListLibrariesResponseSchema.infer

export const SharingSchema = type({
  library_id: 'string.uuid',
  'user_id?': 'string.uuid | null',
  org_id: 'string.uuid',
  role: 'string',
  share_with_type: 'string',
  share_with_uuid: 'string.uuid | null',
})

export type SharingSchema = typeof SharingSchema.infer

export const ListSharingResponseSchema = type({ data: type(SharingSchema).array() })

export type ListSharingResponseSchema = typeof ListSharingResponseSchema.infer

export const ProcessingStatusSchema = type({
  document_id: 'string.uuid',
  process_status: ProcessStatusSchema.describe('Processing status of the document.'),
  processing_status: 'string',
})

export type ProcessingStatusSchema = typeof ProcessingStatusSchema.infer

export const SharingRequestSchema = type({
  'org_id?': 'string.uuid | null',
  level: ShareEnumSchema,
  share_with_uuid: type('string.uuid').describe('The id of the user or workspace to share with'),
  share_with_type: EntityTypeSchema,
})

export type SharingRequestSchema = typeof SharingRequestSchema.infer

export const AggregationRequestSchema = type({
  metric: MetricDefinitionSchema,
  'dimensions?': 'string[]',
  'time_dimension?': type(TimeDimensionSchema).or('null'),
  'search_expression?': 'string | null',
  'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
  'limit?': 'number.integer >= 1 & number.integer <= 10000',
})

export type AggregationRequestSchema = typeof AggregationRequestSchema.infer

export const ExportDatasetResponseSchema = type({ file_url: 'string' })

export type ExportDatasetResponseSchema = typeof ExportDatasetResponseSchema.infer

export const PaginatedResultDatasetImportTaskSchema = type({
  'results?': type(DatasetImportTaskSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultDatasetImportTaskSchema =
  typeof PaginatedResultDatasetImportTaskSchema.infer

export const ListDatasetImportTasksResponseSchema = type({
  tasks: PaginatedResultDatasetImportTaskSchema,
})

export type ListDatasetImportTasksResponseSchema = typeof ListDatasetImportTasksResponseSchema.infer

export const PaginatedResultDatasetPreviewSchema = type({
  'results?': type(DatasetPreviewSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultDatasetPreviewSchema = typeof PaginatedResultDatasetPreviewSchema.infer

export const ListDatasetsResponseSchema = type({ datasets: PaginatedResultDatasetPreviewSchema })

export type ListDatasetsResponseSchema = typeof ListDatasetsResponseSchema.infer

export const CreateDatasetRecordsResponseSchema = type({
  records: type(DatasetRecordSchema).array().describe('The created records, in the request order.'),
})

export type CreateDatasetRecordsResponseSchema = typeof CreateDatasetRecordsResponseSchema.infer

export const PaginatedResultDatasetRecordSchema = type({
  'results?': type(DatasetRecordSchema).array(),
  count: 'number.integer',
  'next?': 'string | null',
  'previous?': 'string | null',
})

export type PaginatedResultDatasetRecordSchema = typeof PaginatedResultDatasetRecordSchema.infer

export const ListDatasetRecordsResponseSchema = type({
  records: PaginatedResultDatasetRecordSchema,
})

export type ListDatasetRecordsResponseSchema = typeof ListDatasetRecordsResponseSchema.infer

export const DeleteDatasetRecordsRequestSchema = type({
  dataset_record_ids: type('string.uuid[]').and(type('1 <= unknown[] <= 500')),
})

export type DeleteDatasetRecordsRequestSchema = typeof DeleteDatasetRecordsRequestSchema.infer

export const LogsRequestSchema = type({
  'search_expression?': 'string | null',
  'order?': "'asc' | 'desc'",
})

export type LogsRequestSchema = typeof LogsRequestSchema.infer

export const PipelineResultsRequestSchema = type({
  pipeline_config_slugs: type('string[]').and(type('1 <= unknown[] <= 100')),
  'search_expression?': 'string | null',
})

export type PipelineResultsRequestSchema = typeof PipelineResultsRequestSchema.infer

export const SpanEvaluationsRequestSchema = type({ 'search_expression?': 'string | null' })

export type SpanEvaluationsRequestSchema = typeof SpanEvaluationsRequestSchema.infer

export const SpansRequestSchema = type({ 'search_expression?': 'string | null' })

export type SpansRequestSchema = typeof SpansRequestSchema.infer

export const TracesRequestSchema = type({
  'search_expression?': type('string | null').describe(
    "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
  ),
})

export type TracesRequestSchema = typeof TracesRequestSchema.infer

export const UpdateDatasetRequestSchema = type({
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  ).or('null'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ).or('null'),
  'metadata?': type(type({ '[string]': JsonValueSchema })).or('null'),
})

export type UpdateDatasetRequestSchema = typeof UpdateDatasetRequestSchema.infer

export const ImportDatasetFromDatasetRequestSchema = type({
  dataset_record_ids: type('string.uuid[]').and(type('1 <= unknown[] <= 10000')),
})

export type ImportDatasetFromDatasetRequestSchema =
  typeof ImportDatasetFromDatasetRequestSchema.infer

export const ImportDatasetFromFileRequestSchema = type({ file_id: 'string' })

export type ImportDatasetFromFileRequestSchema = typeof ImportDatasetFromFileRequestSchema.infer

export const ImportDatasetFromSpansRequestSchema = type({
  span_references: type(type(TelemetrySpanReferenceSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe(
      'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
    ),
  mapping_contract: SpanDatasetMappingContractSchema.describe(
    'Versioned rules for mapping span or resource attributes into top-level payload keys.',
  ),
})

export type ImportDatasetFromSpansRequestSchema = typeof ImportDatasetFromSpansRequestSchema.infer

export const CreateDatasetRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'metadata?': type({ '[string]': JsonValueSchema }),
})

export type CreateDatasetRequestSchema = typeof CreateDatasetRequestSchema.infer

export const CreateDatasetRecordRequestSchema = type({
  payload: DatasetRecordPayloadSchema,
  'properties?': 'unknown',
  'source?': type("'DIRECT_INPUT' | 'TELEMETRY_SPAN'").describe(
    'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
  ),
})

export type CreateDatasetRecordRequestSchema = typeof CreateDatasetRecordRequestSchema.infer

export const CreateDatasetRecordsItemSchema = type({
  payload: DatasetRecordPayloadSchema,
  'properties?': 'unknown',
  'source?': type("'DIRECT_INPUT' | 'TELEMETRY_SPAN'").describe(
    'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
  ),
  'id?': type('string.uuid | null').describe(
    'Optional client-generated record ID, to retry safely: a record with this ID that already exists in the dataset is returned as is instead of being created again.',
  ),
})

export type CreateDatasetRecordsItemSchema = typeof CreateDatasetRecordsItemSchema.infer

export const CreateDatasetRecordsRequestSchema = type({
  records: type(type(CreateDatasetRecordsItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('Records to add. They are created together: if one is invalid, none is created.'),
})

export type CreateDatasetRecordsRequestSchema = typeof CreateDatasetRecordsRequestSchema.infer

export const UpdateDatasetRecordPayloadRequestSchema = type({ payload: DatasetRecordPayloadSchema })

export type UpdateDatasetRecordPayloadRequestSchema =
  typeof UpdateDatasetRecordPayloadRequestSchema.infer

export const UpdateDatasetRecordPropertiesRequestSchema = type({ properties: 'unknown' })

export type UpdateDatasetRecordPropertiesRequestSchema =
  typeof UpdateDatasetRecordPropertiesRequestSchema.infer

export const ScorerVersionSchema = type({
  version: 'number.integer',
  config: LlmJudgeConfigSchema,
  variables: 'string[]',
  creator_id: 'string.uuid',
  'creator_type?': PrincipalTypeSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ScorerVersionSchema = typeof ScorerVersionSchema.infer

export const ScorerSchema = type({
  slug: 'string',
  name: 'string',
  description: 'string | null',
  kind: ScorerKindSchema,
  latest_version: ScorerVersionSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ScorerSchema = typeof ScorerSchema.infer

export const CreateConnectorRequestSchema = type({
  'headers?': type('unknown | null').describe(
    'Optional scoped credentials to be sent with connector requests.',
  ),
  'global_headers?': type({ '[string]': GlobalHeaderValueSchema }).describe(
    'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
  ),
  'oauth2_server_metadata?': type(ExtendedOAuthServerMetadataSchema)
    .or('null')
    .describe(
      'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
    ),
  'oauth2_server_metadata_url?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  )
    .or('null')
    .describe(
      'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
    ),
  name: type('string').describe(
    'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
  ),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional human-readable title for the connector.'),
  description: type('string').describe('The description of the connector.'),
  'icon_url?': type('string | null').describe(
    'The optional url of the icon you want to associate to the connector.',
  ),
  server: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The URL of the connector server.'),
  'visibility?': PublicResourceVisibilitySchema.describe(
    "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
  ),
  'auth_methods?': type(
    type(
      type(
        type(type(OAuth2AuthMethodSchema).and({ method_type: "'oauth2'" })).or(
          type(BearerAuthMethodSchema).and({ method_type: "'bearer'" }),
        ),
      ).or(type(NoneAuthMethodSchema).and({ method_type: "'none'" })),
    ).array(),
  )
    .or('null')
    .describe('Authentication methods supported by the connector.'),
  'system_prompt?': type('string | null').describe('Optional system prompt for the connector.'),
  'protocol?': type("'mcp'").describe("Protocol of the connector. Use 'mcp' for MCP connectors."),
})

export type CreateConnectorRequestSchema = typeof CreateConnectorRequestSchema.infer

export const CreateHTTPConnectorRequestSchema = type({
  'headers?': type('unknown | null').describe(
    'Optional scoped credentials to be sent with connector requests.',
  ),
  'global_headers?': type({ '[string]': GlobalHeaderValueSchema }).describe(
    'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
  ),
  'oauth2_server_metadata?': type(ExtendedOAuthServerMetadataSchema)
    .or('null')
    .describe(
      'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
    ),
  'oauth2_server_metadata_url?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  )
    .or('null')
    .describe(
      'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
    ),
  name: type('string').describe(
    'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
  ),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional human-readable title for the connector.'),
  description: type('string').describe('The description of the connector.'),
  'icon_url?': type('string | null').describe(
    'The optional url of the icon you want to associate to the connector.',
  ),
  server: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The URL of the connector server.'),
  'visibility?': PublicResourceVisibilitySchema.describe(
    "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
  ),
  'auth_methods?': type(
    type(
      type(
        type(type(OAuth2AuthMethodSchema).and({ method_type: "'oauth2'" })).or(
          type(BearerAuthMethodSchema).and({ method_type: "'bearer'" }),
        ),
      ).or(type(NoneAuthMethodSchema).and({ method_type: "'none'" })),
    ).array(),
  )
    .or('null')
    .describe('Authentication methods supported by the connector.'),
  'system_prompt?': type('string | null').describe('Optional system prompt for the connector.'),
  protocol: "'http'",
})

export type CreateHTTPConnectorRequestSchema = typeof CreateHTTPConnectorRequestSchema.infer

export const UpdateHTTPConnectorRequestSchema = type({
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Optional human-readable title for the connector.'),
  'name?': type('string | null').describe('The name of the connector.'),
  'description?': type('string | null').describe('The description of the connector.'),
  'icon_url?': type('string | null').describe(
    'The optional url of the icon you want to associate to the connector.',
  ),
  'server?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  )
    .or('null')
    .describe(
      'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
    ),
  'auth_methods?': type(
    type(
      type(
        type(
          type(type(OAuth2AuthMethodSchema).and({ method_type: "'oauth2'" })).or(
            type(BearerAuthMethodSchema).and({ method_type: "'bearer'" }),
          ),
        ).or(type(NoneAuthMethodSchema).and({ method_type: "'none'" })),
      ).or(AuthenticationMethodCreateOrUpdateRequestSchema),
    ).array(),
  )
    .or('null')
    .describe('Authentication methods supported by the connector.'),
  protocol: "'http'",
  '+': 'reject',
})

export type UpdateHTTPConnectorRequestSchema = typeof UpdateHTTPConnectorRequestSchema.infer

export const ConnectorToolResultMetadataSchema = type({
  'isError?': 'boolean',
  'structuredContent?': 'unknown | null',
  '_meta?': 'unknown | null',
  '+': 'delete',
}).describe('MCP-specific result metadata (isError, structuredContent, _meta).')

export type ConnectorToolResultMetadataSchema = typeof ConnectorToolResultMetadataSchema.infer

export const ConnectorToolCallMetadataSchema = type({
  'mcp_meta?': type(ConnectorToolResultMetadataSchema).or('null'),
  '+': 'delete',
}).describe(
  "Metadata wrapper for MCP tool call responses.\n\nNests MCP-specific fields under `mcp_meta` to avoid collisions with other\nmetadata keys (e.g. `tool_call_result`) in Harmattan's streaming deltas.",
)

export type ConnectorToolCallMetadataSchema = typeof ConnectorToolCallMetadataSchema.infer

export const ConnectorCallToolRequestSchema = type({ 'arguments?': 'unknown' }).describe(
  'Request body for calling an MCP tool.',
)

export type ConnectorCallToolRequestSchema = typeof ConnectorCallToolRequestSchema.infer

export const ConnectorToolCallResponseSchema = type({
  content: type(
    type(
      type(
        type(
          type(type(TextContentSchema).and({ type: "'text'" })).or(
            type(ImageContentSchema).and({ type: "'image'" }),
          ),
        ).or(type(AudioContentSchema).and({ type: "'audio'" })),
      ).or(type(ResourceLinkSchema).and({ type: "'resource_link'" })),
    ).or(type(EmbeddedResourceSchema).and({ type: "'resource'" })),
  ).array(),
  'metadata?': type(ConnectorToolCallMetadataSchema).or('null'),
  '+': 'delete',
}).describe(
  'Response from calling an MCP tool.\n\nWe override mcp_types.CallToolResult because:\n- Models only support `content`, not `structuredContent` at top level\n- Downstream consumers (le-chat, etc.) need structuredContent/isError/_meta via metadata\n\nSYNC: Keep in sync with Harmattan (orchestrator) for harmonized tool result processing.',
)

export type ConnectorToolCallResponseSchema = typeof ConnectorToolCallResponseSchema.infer

export const CreateTriggerActionSchema = type({
  primitive_id: type('string').describe('ID of the target primitive (workflow, agent, or app)'),
  type: TriggerActionTypeSchema.describe('Action to execute'),
})

export type CreateTriggerActionSchema = typeof CreateTriggerActionSchema.infer

export const TriggerActionSchema = type({ primitive_id: 'string', type: TriggerActionTypeSchema })

export type TriggerActionSchema = typeof TriggerActionSchema.infer

export const CreateTriggerSchema = type({
  event_source_id: type('string.uuid').describe('ID of the event source that fires this trigger'),
  handler: TriggerHandlerSchema.describe('workflows, agents, or spaces'),
  action: CreateTriggerActionSchema.describe('Action to execute when the trigger fires'),
  'filters?': type('string | null').describe(
    "jmespath expression to filter events, e.g. event_type == 'push' && repository.name == 'dashboard'",
  ),
  owner_type: TriggersOwnerTypeSchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable title of the trigger'),
})

export type CreateTriggerSchema = typeof CreateTriggerSchema.infer

export const CreateWebhookSchema = type({
  provider: WebhookProviderSchema,
  'owner_type?': TriggersOwnerTypeSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for this webhook'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('What this webhook is used for'),
  'secret?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Signing secret provided by the third-party provider'),
  'encryption_key?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
  )
    .or('null')
    .describe('Encryption key used to decrypt webhook payloads'),
  'url_verification_token?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe(
      'Token the provider echoes back when verifying the URL. Required for WhatsApp (paste the same value in the Verify token field of the Meta App Dashboard), forbidden for other providers',
    ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'signature_hash_algorithm?': type(WebhookSignatureHashAlgorithmSchema).or('null'),
  'signature_header_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'validity_period_second?': type('number.integer > 0 & number.integer <= 604800 | null').describe(
    'Maximum allowed drift in seconds between the signed timestamp and reception time, eg 300',
  ),
  'signature_extractor_regex?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Regex to extract signature, eg sha256=(.*)'),
  'timestamp_extractor_regex?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'Regex to extract the timestamp from the rendered timestamp_pattern (the signature header by default), used as {timestamp}, eg t=([^,]+). Defaults to the whole value when timestamp_pattern is set',
    ),
  'timestamp_pattern?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'Pattern for the timestamp used as {timestamp}, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {headers.X-Slack-Request-Timestamp} or {body.webhookTimestamp}. Defaults to the signature header when timestamp_extractor_regex is set',
    ),
  'signature_payload_pattern?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Pattern for signature payload, eg {body} or {timestamp}.{body}'),
  'signature_encoding?': type(WebhookSignatureEncodingSchema).or('null'),
  'success_status_code?': type('number.integer >= 200 & number.integer <= 299 | null').describe(
    'HTTP status code returned for accepted deliveries, eg 200',
  ),
  'event_type_pattern?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'Pattern for the event type, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.type} or {headers.X-GitHub-Event}',
    ),
  'event_id_pattern?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'Pattern for a unique event identifier used to deduplicate deliveries, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.id} or {body.event_id}.{headers.X-Delivery-Id}. Defaults to a hash of the request body',
    ),
})

export type CreateWebhookSchema = typeof CreateWebhookSchema.infer

export const TriggerEventSchema = type({
  event_id: 'string.uuid',
  trigger_id: 'string.uuid',
  source_id: 'string.uuid',
  status: TriggerStatusValueSchema,
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  submitted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  triggered_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  detail: 'string | null',
  url: 'string | null',
})

export type TriggerEventSchema = typeof TriggerEventSchema.infer

export const TriggerEventListSchema = type({ data: type(TriggerEventSchema).array() })

export type TriggerEventListSchema = typeof TriggerEventListSchema.infer

export const WebhookSchema = type({
  id: 'string.uuid',
  creator_id: 'string.uuid',
  organization_id: 'string.uuid',
  workspace_id: 'string.uuid',
  owner_type: TriggersOwnerTypeSchema,
  provider: WebhookProviderSchema,
  name: 'string',
  'description?': 'string | null',
  url: 'string',
  http_method: 'string',
  url_verified: 'boolean | null',
  'url_verification_token?': type('string | null').describe(
    'Token the provider echoes back when verifying the URL (WhatsApp: the Verify token)',
  ),
  signature_hash_algorithm: type(WebhookSignatureHashAlgorithmSchema).or('null'),
  signature_header_name: 'string | null',
  validity_period_second: 'number.integer | null',
  signature_extractor_regex: 'string | null',
  timestamp_extractor_regex: 'string | null',
  signature_payload_pattern: 'string | null',
  signature_encoding: type(WebhookSignatureEncodingSchema).or('null'),
  success_status_code: 'number.integer | null',
  'event_type_path?': 'string | null',
  'event_type_pattern?': 'string | null',
  'event_id_pattern?': 'string | null',
  'timestamp_pattern?': 'string | null',
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type WebhookSchema = typeof WebhookSchema.infer

export const TriggerSchema = type({
  id: 'string.uuid',
  creator_id: 'string.uuid',
  workspace_id: 'string.uuid',
  organization_id: 'string.uuid',
  customer_id: 'string.uuid',
  owner_type: TriggersOwnerTypeSchema,
  event_source: WebhookSchema,
  handler: TriggerHandlerSchema,
  action: TriggerActionSchema,
  filters: 'string | null',
  title: 'string',
})

export type TriggerSchema = typeof TriggerSchema.infer

export const WebhookSigningSecretSchema = type({ signing_secret: 'string' }).describe(
  'Signing secret for a Notion webhook, returned to complete URL verification',
)

export type WebhookSigningSecretSchema = typeof WebhookSigningSecretSchema.infer

export const BudgetDetailSchema = type({
  usage_percentage: type('number').describe(
    'Percentage of the budget consumed for the requested billing period (0-100).',
  ),
  initial_budget: type('number').describe(
    'Initial budget allocated for the billing period, expressed in the budget currency.',
  ),
  'currency?': type('string | null').describe(
    'ISO 4217 currency code of the budget (e.g. EUR, USD). The applicable budget is lazily materialized for the requested period, so this is only null when no budget could be derived.',
  ),
  reset_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the requested billing period resets (start of the next period).'),
  'payg_enabled?': type('boolean').describe(
    'Whether pay-as-you-go overage is enabled for this budget type. Only meaningful for the Vibe budget.',
  ),
})

export type BudgetDetailSchema = typeof BudgetDetailSchema.infer

export const GetBudgetResponseSchema = type({
  vibe_budget: BudgetDetailSchema.describe('Vibe-specific budget usage details.'),
  api_budget: BudgetDetailSchema.describe('API budget usage details.'),
})

export type GetBudgetResponseSchema = typeof GetBudgetResponseSchema.infer

export const GetSubscriptionResponseSchema = type({
  plan_name: type('string').describe(
    'Unified plan name. One of: FREE, INDIVIDUAL, EDU, TEAM. Reflects the active Mistral licence (chat subscription) or FREE when no subscription exists.',
  ),
  payg_enabled: type('boolean').describe(
    'Whether pay-as-you-go is active (an API subscription is active).',
  ),
  vibe_payg_enabled: type('boolean').describe(
    'Whether pay-as-you-go is enabled for Vibe Code specifically.',
  ),
  enterprise: type('boolean').describe(
    'Whether the organization is on the Enterprise tier (org_tier == ENTERPRISE).',
  ),
})

export type GetSubscriptionResponseSchema = typeof GetSubscriptionResponseSchema.infer
