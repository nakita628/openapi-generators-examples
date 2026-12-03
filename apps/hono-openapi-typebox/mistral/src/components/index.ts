import { Type, type Static } from 'typebox'

export const ListSortDirectionSchema = Type.Union(
  [
    Type.Literal('list_sort_direction_unspecified'),
    Type.Literal('list_sort_direction_asc'),
    Type.Literal('list_sort_direction_desc'),
  ],
  { ref: 'ListSortDirection' },
)

export type ListSortDirection = Static<typeof ListSortDirectionSchema>

export const ListSortFieldSchema = Type.Union(
  [
    Type.Literal('list_sort_field_unspecified'),
    Type.Literal('list_sort_field_created_at'),
    Type.Literal('list_sort_field_last_modified_at'),
    Type.Literal('list_sort_field_name'),
    Type.Literal('list_sort_field_title'),
  ],
  { ref: 'ListSortField' },
)

export type ListSortField = Static<typeof ListSortFieldSchema>

export const ShareRelationSchema = Type.Union(
  [Type.Literal('share_relation_unspecified'), Type.Literal('reader'), Type.Literal('writer')],
  { ref: 'ShareRelation', description: 'Relation a subject holds on a shared registry object.' },
)

export type ShareRelation = Static<typeof ShareRelationSchema>

export const RegistrySharingScopeSchema = Type.Union(
  [Type.Literal('sharing_scope_unspecified'), Type.Literal('private'), Type.Literal('workspace')],
  { ref: 'RegistrySharingScope' },
)

export type RegistrySharingScope = Static<typeof RegistrySharingScopeSchema>

export const AliasListSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'AliasList',
    additionalProperties: false,
    description:
      'Presence wrapper for a set of alias labels on update RPCs. As a message field it carries presence, so callers can distinguish "leave aliases unchanged" (field omitted) from "clear all aliases" (field set, empty ``values``).',
  },
)

export type AliasList = Static<typeof AliasListSchema>

export const PromptVariableSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Stable object name.' })) },
  { ref: 'PromptVariable', additionalProperties: false },
)

export type PromptVariable = Static<typeof PromptVariableSchema>

export const PromptDefinitionSchema = Type.Object(
  {
    content: Type.String({ description: 'Prompt template content.' }),
    variables: Type.Optional(
      Type.Array(PromptVariableSchema, { description: 'Variables used by the prompt.' }),
    ),
  },
  {
    ref: 'PromptDefinition',
    additionalProperties: false,
    description: 'Versioned prompt content.',
  },
)

export type PromptDefinition = Static<typeof PromptDefinitionSchema>

export const CreatePromptRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Stable object name.' }),
    definition: PromptDefinitionSchema,
    title: Type.Optional(Type.Union([Type.String({ description: 'Display title.' }), Type.Null()])),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Display description.' }), Type.Null()]),
    ),
    notes: Type.Optional(
      Type.Union([Type.String({ description: 'Notes for this version.' }), Type.Null()]),
    ),
    sharingScope: Type.Optional(Type.Union([RegistrySharingScopeSchema, Type.Null()])),
    aliases: Type.Optional(
      Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
    ),
    workspaceRelation: Type.Optional(Type.Union([ShareRelationSchema, Type.Null()])),
  },
  { ref: 'CreatePromptRequest', additionalProperties: false },
)

export type CreatePromptRequest = Static<typeof CreatePromptRequestSchema>

export const CreatePromptVersionResponseSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ examples: [1] })),
    deduplicated: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'CreatePromptVersionResponse', additionalProperties: false },
)

export type CreatePromptVersionResponse = Static<typeof CreatePromptVersionResponseSchema>

export const DeletePromptResponseSchema = Type.Object(
  {},
  { ref: 'DeletePromptResponse', additionalProperties: false },
)

export type DeletePromptResponse = Static<typeof DeletePromptResponseSchema>

export const TimestampSchema = Type.String({
  ref: 'Timestamp',
  format: 'date-time',
  description: 'RFC 3339 timestamp.',
  examples: ['1s', '1.000340012s'],
})

export type Timestamp = Static<typeof TimestampSchema>

export const PromptVersionSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ examples: [1] })),
    definition: Type.Optional(PromptDefinitionSchema),
    notes: Type.Optional(Type.String({ description: 'Notes for this version.' })),
    aliases: Type.Optional(
      Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
    ),
    createdAt: Type.Optional(TimestampSchema),
  },
  { ref: 'PromptVersion', additionalProperties: false },
)

export type PromptVersion = Static<typeof PromptVersionSchema>

export const ListPromptVersionsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(PromptVersionSchema)) },
  { ref: 'ListPromptVersionsResponse', additionalProperties: false },
)

export type ListPromptVersionsResponse = Static<typeof ListPromptVersionsResponseSchema>

export const PromptSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'Stable object name.' })),
    definition: Type.Optional(PromptDefinitionSchema),
    version: Type.Optional(Type.Integer({ examples: [1] })),
    notes: Type.Optional(Type.String({ description: 'Notes for this version.' })),
    aliases: Type.Optional(
      Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
    ),
    sharingScope: Type.Optional(RegistrySharingScopeSchema),
    createdAt: Type.Optional(TimestampSchema),
    updatedAt: Type.Optional(TimestampSchema),
    latestVersion: Type.Optional(
      Type.Integer({ description: 'Latest version number.', examples: [1] }),
    ),
    title: Type.Optional(Type.String({ description: 'Display title.' })),
    description: Type.Optional(Type.String({ description: 'Display description.' })),
    createdBy: Type.Optional(Type.String()),
    versionCreatedAt: Type.Optional(TimestampSchema),
  },
  { ref: 'Prompt', additionalProperties: false },
)

export type Prompt = Static<typeof PromptSchema>

export const ListPromptsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(PromptSchema)), nextPageToken: Type.Optional(Type.String()) },
  { ref: 'ListPromptsResponse', additionalProperties: false },
)

export type ListPromptsResponse = Static<typeof ListPromptsResponseSchema>

export const SkillAssetContentSchema = Type.Union(
  [Type.Object({ rawContent: Type.String() }), Type.Object({ textContent: Type.String() })],
  { ref: 'SkillAssetContent' },
)

export type SkillAssetContent = Static<typeof SkillAssetContentSchema>

export const SkillDefinitionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Model-facing trigger and usage description.' }),
    ),
    body: Type.Optional(Type.String({ description: 'Skill body content.' })),
    assets: Type.Optional(
      Type.Record(Type.String(), SkillAssetContentSchema, {
        description: 'Additional files available to the skill.',
      }),
    ),
  },
  { ref: 'SkillDefinition', additionalProperties: false, description: 'Versioned skill content.' },
)

export type SkillDefinition = Static<typeof SkillDefinitionSchema>

export const CreateSkillRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Stable object name.' }),
    definition: SkillDefinitionSchema,
    notes: Type.Optional(
      Type.Union([Type.String({ description: 'Notes for this version.' }), Type.Null()]),
    ),
    sharingScope: Type.Optional(Type.Union([RegistrySharingScopeSchema, Type.Null()])),
    aliases: Type.Optional(
      Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
    ),
    workspaceRelation: Type.Optional(Type.Union([ShareRelationSchema, Type.Null()])),
  },
  { ref: 'CreateSkillRequest', additionalProperties: false },
)

export type CreateSkillRequest = Static<typeof CreateSkillRequestSchema>

export const CreateSkillVersionResponseSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ examples: [1] })),
    deduplicated: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'CreateSkillVersionResponse', additionalProperties: false },
)

export type CreateSkillVersionResponse = Static<typeof CreateSkillVersionResponseSchema>

export const DeleteSkillResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSkillResponse', additionalProperties: false },
)

export type DeleteSkillResponse = Static<typeof DeleteSkillResponseSchema>

export const SkillVersionSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ examples: [1] })),
    definition: Type.Optional(SkillDefinitionSchema),
    notes: Type.Optional(Type.String({ description: 'Notes for this version.' })),
    aliases: Type.Optional(
      Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
    ),
    createdAt: Type.Optional(TimestampSchema),
  },
  { ref: 'SkillVersion', additionalProperties: false },
)

export type SkillVersion = Static<typeof SkillVersionSchema>

export const ListSkillVersionsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(SkillVersionSchema)) },
  { ref: 'ListSkillVersionsResponse', additionalProperties: false },
)

export type ListSkillVersionsResponse = Static<typeof ListSkillVersionsResponseSchema>

export const SkillSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'Stable object name.' })),
    definition: Type.Optional(SkillDefinitionSchema),
    version: Type.Optional(Type.Integer({ examples: [1] })),
    notes: Type.Optional(Type.String({ description: 'Notes for this version.' })),
    aliases: Type.Optional(
      Type.Array(Type.String(), { description: 'Aliases pointing to this version.' }),
    ),
    sharingScope: Type.Optional(RegistrySharingScopeSchema),
    createdAt: Type.Optional(TimestampSchema),
    updatedAt: Type.Optional(TimestampSchema),
    latestVersion: Type.Optional(
      Type.Integer({ description: 'Latest version number.', examples: [1] }),
    ),
  },
  { ref: 'Skill', additionalProperties: false },
)

export type Skill = Static<typeof SkillSchema>

export const ListSkillsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(SkillSchema)), nextPageToken: Type.Optional(Type.String()) },
  { ref: 'ListSkillsResponse', additionalProperties: false },
)

export type ListSkillsResponse = Static<typeof ListSkillsResponseSchema>

export const AudioSpeechCapabilitiesSchema = Type.Object(
  {
    modes: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported modes: `offline` and/or `realtime`.' }),
    ),
    instruction: Type.Optional(Type.Boolean({ default: false })),
    response_formats: Type.Optional(
      Type.Array(Type.String(), { description: 'Accepted `response_format` values.' }),
    ),
  },
  { ref: 'AudioSpeechCapabilities' },
)

export type AudioSpeechCapabilities = Static<typeof AudioSpeechCapabilitiesSchema>

export const StreamingDelayRangeSchema = Type.Object(
  { min: Type.Integer(), max: Type.Integer() },
  { ref: 'StreamingDelayRange' },
)

export type StreamingDelayRange = Static<typeof StreamingDelayRangeSchema>

export const AudioTranscriptionCapabilitiesSchema = Type.Object(
  {
    modes: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported modes: `offline` and/or `realtime`.' }),
    ),
    diarization: Type.Optional(Type.Boolean({ default: false })),
    context_bias: Type.Optional(Type.Boolean({ default: false })),
    turn_detection: Type.Optional(Type.Boolean({ description: 'Realtime only.', default: false })),
    timestamp_granularities: Type.Optional(
      Type.Array(Type.String(), { description: 'Offline only: `segment` and/or `word`.' }),
    ),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'ISO 639-1 codes accepted by `language`. Empty if it cannot be set.',
      }),
    ),
    streaming_delays_ms: Type.Optional(
      Type.Array(StreamingDelayRangeSchema, {
        description: 'Realtime only: inclusive ranges of accepted target streaming delays.',
      }),
    ),
  },
  { ref: 'AudioTranscriptionCapabilities' },
)

export type AudioTranscriptionCapabilities = Static<typeof AudioTranscriptionCapabilitiesSchema>

export const ModelCapabilitiesSchema = Type.Object(
  {
    completion_chat: Type.Optional(Type.Boolean({ default: false })),
    function_calling: Type.Optional(Type.Boolean({ default: false })),
    reasoning: Type.Optional(Type.Boolean({ default: false })),
    completion_fim: Type.Optional(Type.Boolean({ default: false })),
    fine_tuning: Type.Optional(Type.Boolean({ default: false })),
    vision: Type.Optional(Type.Boolean({ default: false })),
    ocr: Type.Optional(Type.Boolean({ default: false })),
    classification: Type.Optional(Type.Boolean({ default: false })),
    moderation: Type.Optional(Type.Boolean({ default: false })),
    embedding: Type.Optional(Type.Boolean({ default: false })),
    audio: Type.Optional(Type.Boolean({ default: false })),
    audio_transcription: Type.Optional(Type.Boolean({ default: false })),
    audio_transcription_realtime: Type.Optional(Type.Boolean({ default: false })),
    audio_speech: Type.Optional(Type.Boolean({ default: false })),
    unified_resources: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'ModelCapabilities',
    description:
      "This is populated by Harmattan, but some fields have a name\nthat we don't want to expose in the API.",
  },
)

export type ModelCapabilities = Static<typeof ModelCapabilitiesSchema>

export const BaseModelCardSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.String({ default: 'model' })),
    created: Type.Optional(Type.Integer()),
    owned_by: Type.Optional(Type.String({ default: 'mistralai' })),
    capabilities: ModelCapabilitiesSchema,
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    max_context_length: Type.Optional(Type.Integer({ default: 32768 })),
    aliases: Type.Optional(Type.Array(Type.String(), { default: [] })),
    deprecation: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    deprecation_replacement_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    default_model_temperature: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    internal: Type.Optional(Type.Boolean({ default: false })),
    billing_model_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Literal('base', { default: 'base' })),
    audio_transcription_capabilities: Type.Optional(
      Type.Union([AudioTranscriptionCapabilitiesSchema, Type.Null()]),
    ),
    audio_speech_capabilities: Type.Optional(
      Type.Union([AudioSpeechCapabilitiesSchema, Type.Null()]),
    ),
  },
  { ref: 'BaseModelCard' },
)

export type BaseModelCard = Static<typeof BaseModelCardSchema>

export const FTModelCardSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.String({ default: 'model' })),
    created: Type.Optional(Type.Integer()),
    owned_by: Type.Optional(Type.String({ default: 'mistralai' })),
    capabilities: ModelCapabilitiesSchema,
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    max_context_length: Type.Optional(Type.Integer({ default: 32768 })),
    aliases: Type.Optional(Type.Array(Type.String(), { default: [] })),
    deprecation: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    deprecation_replacement_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    default_model_temperature: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    internal: Type.Optional(Type.Boolean({ default: false })),
    billing_model_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Literal('fine-tuned', { default: 'fine-tuned' })),
    job: Type.String(),
    root: Type.String(),
    archived: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'FTModelCard', description: 'Extra fields for fine-tuned models.' },
)

export type FTModelCard = Static<typeof FTModelCardSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
    input: Type.Optional(Type.Any()),
    ctx: Type.Optional(Type.Object({})),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const IPAPhonemeSchema = Type.Union(
  [
    Type.Literal('a'),
    Type.Literal('aɪ'),
    Type.Literal('aʊ'),
    Type.Literal('b'),
    Type.Literal('d'),
    Type.Literal('dʒ'),
    Type.Literal('e'),
    Type.Literal('eɪ'),
    Type.Literal('f'),
    Type.Literal('g'),
    Type.Literal('h'),
    Type.Literal('i'),
    Type.Literal('j'),
    Type.Literal('k'),
    Type.Literal('l'),
    Type.Literal('m'),
    Type.Literal('n'),
    Type.Literal('o'),
    Type.Literal('oʊ'),
    Type.Literal('p'),
    Type.Literal('s'),
    Type.Literal('t'),
    Type.Literal('tʃ'),
    Type.Literal('u'),
    Type.Literal('v'),
    Type.Literal('w'),
    Type.Literal('z'),
    Type.Literal('æ'),
    Type.Literal('ð'),
    Type.Literal('ŋ'),
    Type.Literal('ɑ'),
    Type.Literal('ɔ'),
    Type.Literal('ɔɪ'),
    Type.Literal('ɖ'),
    Type.Literal('ə'),
    Type.Literal('ɚ'),
    Type.Literal('ɛ'),
    Type.Literal('ɜ'),
    Type.Literal('ɪ'),
    Type.Literal('ɱ'),
    Type.Literal('ɹ'),
    Type.Literal('ɾ'),
    Type.Literal('ʃ'),
    Type.Literal('ʈ'),
    Type.Literal('ʊ'),
    Type.Literal('ʋ'),
    Type.Literal('ʌ'),
    Type.Literal('ʒ'),
    Type.Literal('ʔ'),
    Type.Literal('θ'),
    Type.Literal('ʁ'),
    Type.Literal('r'),
    Type.Literal('ɑ̃'),
    Type.Literal('ʀ'),
    Type.Literal('x'),
    Type.Literal('y'),
    Type.Literal('ɔ̃'),
    Type.Literal('ɐ'),
    Type.Literal('œ'),
    Type.Literal('ɛ̃'),
    Type.Literal('ʝ'),
    Type.Literal('ɲ'),
    Type.Literal('ts'),
    Type.Literal('ɥ'),
    Type.Literal('ʏ'),
    Type.Literal('ø'),
    Type.Literal('β'),
    Type.Literal('ɦ'),
    Type.Literal('pf'),
    Type.Literal('ʎ'),
    Type.Literal('ɣ'),
    Type.Literal('ɳ'),
    Type.Literal('ɔʏ'),
    Type.Literal('œ̃'),
    Type.Literal('ɟʝ'),
    Type.Literal('ɬ'),
    Type.Literal('q'),
  ],
  {
    ref: 'IPAPhoneme',
    description:
      "The IPA phone inventory usable in pronunciation hints.\n\n``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS\nthe IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating\nat the API boundary (pydantic rejects any phone outside this set). **Append-only**: never\nreorder or remove entries, only add new phones (e.g. for future languages) at the end.",
  },
)

export type IPAPhoneme = Static<typeof IPAPhonemeSchema>

export const MetadataDictSchema = Type.Object(
  {},
  { ref: 'MetadataDict', description: 'Custom type for metadata with embedded validation.' },
)

export type MetadataDict = Static<typeof MetadataDictSchema>

export const ModelListSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ default: 'list' })),
    data: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([BaseModelCardSchema, Type.Object({ type: Type.Literal('base') })]),
          Type.Intersect([FTModelCardSchema, Type.Object({ type: Type.Literal('fine-tuned') })]),
        ]),
      ),
    ),
  },
  { ref: 'ModelList' },
)

export type ModelList = Static<typeof ModelListSchema>

export const RawAudioSchema = Type.Object(
  { data: Type.Union([Type.String(), Type.String()]) },
  { ref: 'RawAudio', additionalProperties: false },
)

export type RawAudio = Static<typeof RawAudioSchema>

export const SpeechAssistantTurnSchema = Type.Object(
  {
    role: Type.Literal('assistant'),
    text: Type.String({ description: 'Text the assistant spoke on this turn.' }),
    audio: RawAudioSchema,
  },
  { ref: 'SpeechAssistantTurn', additionalProperties: false },
)

export type SpeechAssistantTurn = Static<typeof SpeechAssistantTurnSchema>

export const SpeechOutputFormatSchema = Type.Union(
  [
    Type.Literal('pcm'),
    Type.Literal('wav'),
    Type.Literal('mp3'),
    Type.Literal('flac'),
    Type.Literal('opus'),
  ],
  { ref: 'SpeechOutputFormat' },
)

export type SpeechOutputFormat = Static<typeof SpeechOutputFormatSchema>

export const SpeechUserTurnSchema = Type.Object(
  { role: Type.Literal('user'), audio: RawAudioSchema },
  { ref: 'SpeechUserTurn', additionalProperties: false },
)

export type SpeechUserTurn = Static<typeof SpeechUserTurnSchema>

export const SpeechRequestSchema = Type.Object(
  {
    model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([MetadataDictSchema, Type.Null()])),
    stream: Type.Optional(Type.Boolean({ default: false })),
    prompt_cache_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    voice_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The preset or custom voice to use for generating the speech.',
      }),
    ),
    ref_audio: Type.Optional(
      Type.Union([Type.String(), Type.String(), Type.Null()], {
        description: 'The audio reference for generating the speech.',
      }),
    ),
    input: Type.String({ description: 'Text to generate a speech from' }),
    expressiveness: Type.Optional(
      Type.Union([Type.Number({ minimum: 1, maximum: 5 }), Type.Null()], {
        description:
          'Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0.',
      }),
    ),
    phoneme_hints: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Array(IPAPhonemeSchema)), Type.Null()], {
        description:
          'Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones.',
      }),
    ),
    conversation_history: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([SpeechUserTurnSchema, Type.Object({ role: Type.Literal('user') })]),
              Type.Intersect([
                SpeechAssistantTurnSchema,
                Type.Object({ role: Type.Literal('assistant') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        {
          description:
            'Prior turns, oldest first, alternating and ending on a user turn: `input` is the assistant reply to it. Conditions delivery, not speaker: set `voice_id` to choose the speaker. Requires `voice_id` to be a preset voice whose `kind` is `pvc`. Cannot be combined with `ref_audio`.',
        },
      ),
    ),
    response_format: Type.Optional(Type.Intersect([SpeechOutputFormatSchema], { default: 'mp3' })),
  },
  { ref: 'SpeechRequest' },
)

export type SpeechRequest = Static<typeof SpeechRequestSchema>

export const ResponsesAnnotationContainerFileCitationSchema = Type.Object(
  {
    container_id: Type.String(),
    end_index: Type.Integer(),
    file_id: Type.String(),
    filename: Type.String(),
    start_index: Type.Integer(),
    type: Type.Literal('container_file_citation'),
  },
  { ref: 'ResponsesAnnotationContainerFileCitation' },
)

export type ResponsesAnnotationContainerFileCitation = Static<
  typeof ResponsesAnnotationContainerFileCitationSchema
>

export const ResponsesAnnotationFileCitationSchema = Type.Object(
  {
    file_id: Type.String(),
    filename: Type.String(),
    index: Type.Integer(),
    type: Type.Literal('file_citation'),
  },
  { ref: 'ResponsesAnnotationFileCitation' },
)

export type ResponsesAnnotationFileCitation = Static<typeof ResponsesAnnotationFileCitationSchema>

export const ResponsesAnnotationFilePathSchema = Type.Object(
  { file_id: Type.String(), index: Type.Integer(), type: Type.Literal('file_path') },
  { ref: 'ResponsesAnnotationFilePath' },
)

export type ResponsesAnnotationFilePath = Static<typeof ResponsesAnnotationFilePathSchema>

export const ResponsesAnnotationURLCitationSchema = Type.Object(
  {
    end_index: Type.Integer(),
    start_index: Type.Integer(),
    title: Type.String(),
    type: Type.Literal('url_citation'),
    url: Type.String(),
  },
  { ref: 'ResponsesAnnotationURLCitation' },
)

export type ResponsesAnnotationURLCitation = Static<typeof ResponsesAnnotationURLCitationSchema>

export const ResponsesCallerDirectSchema = Type.Object(
  { type: Type.Literal('direct') },
  { ref: 'ResponsesCallerDirect' },
)

export type ResponsesCallerDirect = Static<typeof ResponsesCallerDirectSchema>

export const ResponsesCallerProgramSchema = Type.Object(
  { caller_id: Type.String(), type: Type.Literal('program') },
  { ref: 'ResponsesCallerProgram' },
)

export type ResponsesCallerProgram = Static<typeof ResponsesCallerProgramSchema>

export const ResponsesContentSchema = Type.Object(
  { text: Type.String(), type: Type.Literal('reasoning_text') },
  { ref: 'ResponsesContent' },
)

export type ResponsesContent = Static<typeof ResponsesContentSchema>

export const ResponsesTextSchema = Type.Object(
  { type: Type.Literal('text') },
  { ref: 'ResponsesText' },
)

export type ResponsesText = Static<typeof ResponsesTextSchema>

export const ResponsesGrammarSchema = Type.Object(
  {
    definition: Type.String(),
    syntax: Type.Union([Type.Literal('lark'), Type.Literal('regex')]),
    type: Type.Literal('grammar'),
  },
  { ref: 'ResponsesGrammar' },
)

export type ResponsesGrammar = Static<typeof ResponsesGrammarSchema>

export const ResponsesCustomToolSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('custom'),
    allowed_callers: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Union([Type.Literal('direct'), Type.Literal('programmatic')])),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    defer_loading: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    format: Type.Optional(
      Type.Union([ResponsesTextSchema, ResponsesGrammarSchema, Type.Null()], { default: null }),
    ),
  },
  { ref: 'ResponsesCustomTool' },
)

export type ResponsesCustomTool = Static<typeof ResponsesCustomToolSchema>

export const ResponsesPromptCacheBreakpointSchema = Type.Object(
  {
    mode: Type.Literal('explicit'),
    ttl: Type.Optional(
      Type.Union([Type.Union([Type.Literal('30m'), Type.Literal('12h')]), Type.Null()]),
    ),
  },
  { ref: 'ResponsesPromptCacheBreakpoint' },
)

export type ResponsesPromptCacheBreakpoint = Static<typeof ResponsesPromptCacheBreakpointSchema>

export const ResponsesInputTextSchema = Type.Object(
  {
    text: Type.String(),
    type: Type.Literal('input_text'),
    prompt_cache_breakpoint: Type.Optional(
      Type.Union([ResponsesPromptCacheBreakpointSchema, Type.Null()]),
    ),
  },
  { ref: 'ResponsesInputText' },
)

export type ResponsesInputText = Static<typeof ResponsesInputTextSchema>

export const ResponsesInputImageSchema = Type.Object(
  {
    detail: Type.Union([
      Type.Literal('low'),
      Type.Literal('high'),
      Type.Literal('auto'),
      Type.Literal('original'),
    ]),
    type: Type.Literal('input_image'),
    file_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prompt_cache_breakpoint: Type.Optional(
      Type.Union([ResponsesPromptCacheBreakpointSchema, Type.Null()]),
    ),
  },
  { ref: 'ResponsesInputImage' },
)

export type ResponsesInputImage = Static<typeof ResponsesInputImageSchema>

export const ResponsesInputFileSchema = Type.Object(
  {
    type: Type.Literal('input_file'),
    detail: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('auto'), Type.Literal('low'), Type.Literal('high')]),
        Type.Null(),
      ]),
    ),
    file_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prompt_cache_breakpoint: Type.Optional(
      Type.Union([ResponsesPromptCacheBreakpointSchema, Type.Null()]),
    ),
  },
  { ref: 'ResponsesInputFile' },
)

export type ResponsesInputFile = Static<typeof ResponsesInputFileSchema>

export const ResponsesEasyInputMessageSchema = Type.Object(
  {
    content: Type.Union([
      Type.String(),
      Type.Array(
        Type.Union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
      ),
    ]),
    role: Type.Union([
      Type.Literal('user'),
      Type.Literal('assistant'),
      Type.Literal('system'),
      Type.Literal('developer'),
    ]),
    phase: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('commentary'), Type.Literal('final_answer')]),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(Type.Union([Type.Literal('message'), Type.Null()])),
  },
  { ref: 'ResponsesEasyInputMessage' },
)

export type ResponsesEasyInputMessage = Static<typeof ResponsesEasyInputMessageSchema>

export const ResponsesFunctionCallOutputCallerDirectSchema = Type.Object(
  { type: Type.Literal('direct') },
  { ref: 'ResponsesFunctionCallOutputCallerDirect' },
)

export type ResponsesFunctionCallOutputCallerDirect = Static<
  typeof ResponsesFunctionCallOutputCallerDirectSchema
>

export const ResponsesFunctionCallOutputCallerProgramSchema = Type.Object(
  { caller_id: Type.String(), type: Type.Literal('program') },
  { ref: 'ResponsesFunctionCallOutputCallerProgram' },
)

export type ResponsesFunctionCallOutputCallerProgram = Static<
  typeof ResponsesFunctionCallOutputCallerProgramSchema
>

export const ResponsesFunctionToolSchema = Type.Object(
  {
    name: Type.String(),
    parameters: Type.Optional(Type.Union([Type.Any(), Type.Null()], { default: null })),
    strict: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    type: Type.Literal('function'),
    allowed_callers: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Union([Type.Literal('direct'), Type.Literal('programmatic')])),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    defer_loading: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    output_schema: Type.Optional(Type.Union([Type.Any(), Type.Null()], { default: null })),
  },
  { ref: 'ResponsesFunctionTool' },
)

export type ResponsesFunctionTool = Static<typeof ResponsesFunctionToolSchema>

export const ResponsesIncompleteDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('max_output_tokens'),
            Type.Literal('max_messages'),
            Type.Literal('content_filter'),
            Type.Literal('steered'),
          ]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  },
  { ref: 'ResponsesIncompleteDetails' },
)

export type ResponsesIncompleteDetails = Static<typeof ResponsesIncompleteDetailsSchema>

export const CountResponseInputTokensResponseSchema = Type.Object(
  { input_tokens: Type.Integer(), object: Type.Literal('response.input_tokens') },
  { ref: 'CountResponseInputTokensResponse' },
)

export type CountResponseInputTokensResponse = Static<typeof CountResponseInputTokensResponseSchema>

export const ResponsesInputTokensDetailsSchema = Type.Object(
  { cache_write_tokens: Type.Integer(), cached_tokens: Type.Integer() },
  { ref: 'ResponsesInputTokensDetails' },
)

export type ResponsesInputTokensDetails = Static<typeof ResponsesInputTokensDetailsSchema>

export const ResponsesMessageSchema = Type.Object(
  {
    content: Type.Array(
      Type.Union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
    ),
    role: Type.Union([Type.Literal('user'), Type.Literal('system'), Type.Literal('developer')]),
    status: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('incomplete'),
        ]),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(Type.Union([Type.Literal('message'), Type.Null()])),
  },
  { ref: 'ResponsesMessage' },
)

export type ResponsesMessage = Static<typeof ResponsesMessageSchema>

export const ResponsesMisalignmentSteerSchema = Type.Object(
  { message: Type.String() },
  { ref: 'ResponsesMisalignmentSteer' },
)

export type ResponsesMisalignmentSteer = Static<typeof ResponsesMisalignmentSteerSchema>

export const ResponsesMisalignmentSchema = Type.Object(
  {
    detailed_explanation: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { default: null }),
    ),
    error_type: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    review_target: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    steer: Type.Optional(
      Type.Union([ResponsesMisalignmentSteerSchema, Type.Null()], { default: null }),
    ),
  },
  { ref: 'ResponsesMisalignment' },
)

export type ResponsesMisalignment = Static<typeof ResponsesMisalignmentSchema>

export const ResponsesErrorSchema = Type.Object(
  {
    code: Type.Union([
      Type.Literal('server_error'),
      Type.Literal('rate_limit_exceeded'),
      Type.Literal('invalid_prompt'),
      Type.Literal('data_residency_mismatch'),
      Type.Literal('bio_policy'),
      Type.Literal('misalignment_policy_violation'),
      Type.Literal('vector_store_timeout'),
      Type.Literal('invalid_image'),
      Type.Literal('invalid_image_format'),
      Type.Literal('invalid_base64_image'),
      Type.Literal('invalid_image_url'),
      Type.Literal('image_too_large'),
      Type.Literal('image_too_small'),
      Type.Literal('image_parse_error'),
      Type.Literal('image_content_policy_violation'),
      Type.Literal('invalid_image_mode'),
      Type.Literal('image_file_too_large'),
      Type.Literal('unsupported_image_media_type'),
      Type.Literal('empty_image_file'),
      Type.Literal('failed_to_download_image'),
      Type.Literal('image_file_not_found'),
    ]),
    message: Type.String(),
    misalignment: Type.Optional(
      Type.Union([ResponsesMisalignmentSchema, Type.Null()], { default: null }),
    ),
    param: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    reason: Type.Union([
      Type.Literal('invalid_output_format'),
      Type.Literal('generation_failed'),
      Type.Literal('missing_finish_reason'),
    ]),
  },
  { ref: 'ResponsesError' },
)

export type ResponsesError = Static<typeof ResponsesErrorSchema>

export const ResponsesOutputTextLogprobTopLogprobSchema = Type.Object(
  { token: Type.String(), bytes: Type.Array(Type.Integer()), logprob: Type.Number() },
  { ref: 'ResponsesOutputTextLogprobTopLogprob' },
)

export type ResponsesOutputTextLogprobTopLogprob = Static<
  typeof ResponsesOutputTextLogprobTopLogprobSchema
>

export const ResponsesOutputTextLogprobSchema = Type.Object(
  {
    token: Type.String(),
    bytes: Type.Array(Type.Integer()),
    logprob: Type.Number(),
    top_logprobs: Type.Array(ResponsesOutputTextLogprobTopLogprobSchema),
  },
  { ref: 'ResponsesOutputTextLogprob' },
)

export type ResponsesOutputTextLogprob = Static<typeof ResponsesOutputTextLogprobSchema>

export const ResponsesOutputTextSchema = Type.Object(
  {
    annotations: Type.Array(
      Type.Union([
        ResponsesAnnotationFileCitationSchema,
        ResponsesAnnotationURLCitationSchema,
        ResponsesAnnotationContainerFileCitationSchema,
        ResponsesAnnotationFilePathSchema,
      ]),
    ),
    text: Type.String(),
    type: Type.Literal('output_text'),
    logprobs: Type.Optional(
      Type.Union([Type.Array(ResponsesOutputTextLogprobSchema), Type.Null()], { default: null }),
    ),
  },
  { ref: 'ResponsesOutputText' },
)

export type ResponsesOutputText = Static<typeof ResponsesOutputTextSchema>

export const ResponsesOutputRefusalSchema = Type.Object(
  { refusal: Type.String(), type: Type.Literal('refusal') },
  { ref: 'ResponsesOutputRefusal' },
)

export type ResponsesOutputRefusal = Static<typeof ResponsesOutputRefusalSchema>

export const ResponsesOutputMessageSchema = Type.Object(
  {
    id: Type.String(),
    content: Type.Array(Type.Union([ResponsesOutputTextSchema, ResponsesOutputRefusalSchema])),
    role: Type.Literal('assistant'),
    status: Type.Union([
      Type.Literal('in_progress'),
      Type.Literal('completed'),
      Type.Literal('incomplete'),
    ]),
    type: Type.Literal('message'),
    phase: Type.Optional(
      Type.Union(
        [Type.Union([Type.Literal('commentary'), Type.Literal('final_answer')]), Type.Null()],
        { default: null },
      ),
    ),
  },
  { ref: 'ResponsesOutputMessage' },
)

export type ResponsesOutputMessage = Static<typeof ResponsesOutputMessageSchema>

export const ResponsesFunctionToolCallSchema = Type.Object(
  {
    arguments: Type.String(),
    call_id: Type.String(),
    name: Type.String(),
    type: Type.Literal('function_call'),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    caller: Type.Optional(
      Type.Union([ResponsesCallerDirectSchema, ResponsesCallerProgramSchema, Type.Null()], {
        default: null,
      }),
    ),
    namespace: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('in_progress'),
            Type.Literal('completed'),
            Type.Literal('incomplete'),
          ]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  },
  { ref: 'ResponsesFunctionToolCall' },
)

export type ResponsesFunctionToolCall = Static<typeof ResponsesFunctionToolCallSchema>

export const ResponsesSummarySchema = Type.Object(
  { text: Type.String(), type: Type.Literal('summary_text') },
  { ref: 'ResponsesSummary' },
)

export type ResponsesSummary = Static<typeof ResponsesSummarySchema>

export const ResponsesReasoningItemSchema = Type.Object(
  {
    id: Type.String(),
    summary: Type.Array(ResponsesSummarySchema),
    type: Type.Literal('reasoning'),
    content: Type.Optional(
      Type.Union([Type.Array(ResponsesContentSchema), Type.Null()], { default: null }),
    ),
    encrypted_content: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('in_progress'),
            Type.Literal('completed'),
            Type.Literal('incomplete'),
          ]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  },
  { ref: 'ResponsesReasoningItem' },
)

export type ResponsesReasoningItem = Static<typeof ResponsesReasoningItemSchema>

export const ResponsesToolChoiceFunctionSchema = Type.Object(
  { name: Type.String(), type: Type.Literal('function') },
  { ref: 'ResponsesToolChoiceFunction' },
)

export type ResponsesToolChoiceFunction = Static<typeof ResponsesToolChoiceFunctionSchema>

export const ResponsesToolFunctionSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('function'),
    allowed_callers: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Union([Type.Literal('direct'), Type.Literal('programmatic')])),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    defer_loading: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    output_schema: Type.Optional(Type.Union([Type.Any(), Type.Null()], { default: null })),
    parameters: Type.Optional(Type.Union([Type.Any(), Type.Null()], { default: null })),
    strict: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
  },
  { ref: 'ResponsesToolFunction' },
)

export type ResponsesToolFunction = Static<typeof ResponsesToolFunctionSchema>

export const ResponsesNamespaceToolSchema = Type.Object(
  {
    description: Type.String(),
    name: Type.String(),
    tools: Type.Array(Type.Union([ResponsesToolFunctionSchema, ResponsesCustomToolSchema])),
    type: Type.Literal('namespace'),
  },
  { ref: 'ResponsesNamespaceTool' },
)

export type ResponsesNamespaceTool = Static<typeof ResponsesNamespaceToolSchema>

export const ResponsesSupportedReasoningSchema = Type.Object(
  {
    effort: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('none'),
            Type.Literal('minimal'),
            Type.Literal('low'),
            Type.Literal('medium'),
            Type.Literal('high'),
            Type.Literal('xhigh'),
            Type.Literal('max'),
          ]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  },
  { ref: 'ResponsesSupportedReasoning' },
)

export type ResponsesSupportedReasoning = Static<typeof ResponsesSupportedReasoningSchema>

export const ResponsesFormatTextSchema = Type.Object(
  { type: Type.Literal('text') },
  { ref: 'ResponsesFormatText' },
)

export type ResponsesFormatText = Static<typeof ResponsesFormatTextSchema>

export const ResponsesFormatTextJSONSchemaConfigSchema = Type.Object(
  {
    name: Type.String(),
    schema: Type.Any(),
    type: Type.Literal('json_schema'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    strict: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
  },
  { ref: 'ResponsesFormatTextJSONSchemaConfig' },
)

export type ResponsesFormatTextJSONSchemaConfig = Static<
  typeof ResponsesFormatTextJSONSchemaConfigSchema
>

export const ResponsesFormatJSONObjectSchema = Type.Object(
  { type: Type.Literal('json_object') },
  { ref: 'ResponsesFormatJSONObject' },
)

export type ResponsesFormatJSONObject = Static<typeof ResponsesFormatJSONObjectSchema>

export const ResponsesTextConfigSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          ResponsesFormatTextSchema,
          ResponsesFormatTextJSONSchemaConfigSchema,
          ResponsesFormatJSONObjectSchema,
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    verbosity: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  },
  { ref: 'ResponsesTextConfig' },
)

export type ResponsesTextConfig = Static<typeof ResponsesTextConfigSchema>

export const ResponsesOutputTokensDetailsSchema = Type.Object(
  { reasoning_tokens: Type.Integer() },
  { ref: 'ResponsesOutputTokensDetails' },
)

export type ResponsesOutputTokensDetails = Static<typeof ResponsesOutputTokensDetailsSchema>

export const ResponsesUsageSchema = Type.Object(
  {
    input_tokens: Type.Integer(),
    input_tokens_details: ResponsesInputTokensDetailsSchema,
    output_tokens: Type.Integer(),
    output_tokens_details: ResponsesOutputTokensDetailsSchema,
    total_tokens: Type.Integer(),
  },
  { ref: 'ResponsesUsage' },
)

export type ResponsesUsage = Static<typeof ResponsesUsageSchema>

export const CreateResponseResponseSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.Number(),
    error: Type.Optional(Type.Union([ResponsesErrorSchema, Type.Null()], { default: null })),
    incomplete_details: Type.Optional(
      Type.Union([ResponsesIncompleteDetailsSchema, Type.Null()], { default: null }),
    ),
    instructions: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    metadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()], { default: null }),
    ),
    model: Type.String(),
    object: Type.Literal('response'),
    output: Type.Array(
      Type.Union([
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesReasoningItemSchema,
      ]),
    ),
    parallel_tool_calls: Type.Boolean(),
    temperature: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    tool_choice: Type.Union([
      Type.Union([Type.Literal('none'), Type.Literal('auto'), Type.Literal('required')]),
      ResponsesToolChoiceFunctionSchema,
    ]),
    tools: Type.Array(Type.Union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
    top_p: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    background: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    completed_at: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    max_output_tokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()], { default: null })),
    max_tool_calls: Type.Optional(Type.Union([Type.Integer(), Type.Null()], { default: null })),
    previous_response_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { default: null }),
    ),
    prompt_cache_key: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    prompt_cache_retention: Type.Optional(
      Type.Union([Type.Union([Type.Literal('in_memory'), Type.Literal('24h')]), Type.Null()], {
        default: null,
      }),
    ),
    reasoning: Type.Optional(
      Type.Union([ResponsesSupportedReasoningSchema, Type.Null()], { default: null }),
    ),
    safety_identifier: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    service_tier: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('auto'),
            Type.Literal('default'),
            Type.Literal('flex'),
            Type.Literal('scale'),
            Type.Literal('priority'),
            Type.Literal('fast'),
            Type.Literal('ultrafast'),
          ]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('in_progress'),
            Type.Literal('cancelled'),
            Type.Literal('queued'),
            Type.Literal('incomplete'),
          ]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    text: Type.Optional(Type.Union([ResponsesTextConfigSchema, Type.Null()], { default: null })),
    top_logprobs: Type.Optional(Type.Union([Type.Integer(), Type.Null()], { default: null })),
    truncation: Type.Optional(
      Type.Union([Type.Union([Type.Literal('auto'), Type.Literal('disabled')]), Type.Null()], {
        default: null,
      }),
    ),
    usage: Type.Optional(Type.Union([ResponsesUsageSchema, Type.Null()], { default: null })),
    user: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
  },
  { ref: 'CreateResponseResponse' },
)

export type CreateResponseResponse = Static<typeof CreateResponseResponseSchema>

export const ResponsesPartReasoningTextSchema = Type.Object(
  { text: Type.String(), type: Type.Literal('reasoning_text') },
  { ref: 'ResponsesPartReasoningText' },
)

export type ResponsesPartReasoningText = Static<typeof ResponsesPartReasoningTextSchema>

export const ResponsesContentPartAddedEventSchema = Type.Object(
  {
    content_index: Type.Integer(),
    item_id: Type.String(),
    output_index: Type.Integer(),
    part: Type.Union([
      ResponsesOutputTextSchema,
      ResponsesOutputRefusalSchema,
      ResponsesPartReasoningTextSchema,
    ]),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.content_part.added'),
  },
  { ref: 'ResponsesContentPartAddedEvent' },
)

export type ResponsesContentPartAddedEvent = Static<typeof ResponsesContentPartAddedEventSchema>

export const ResponsesContentPartDoneEventSchema = Type.Object(
  {
    content_index: Type.Integer(),
    item_id: Type.String(),
    output_index: Type.Integer(),
    part: Type.Union([
      ResponsesOutputTextSchema,
      ResponsesOutputRefusalSchema,
      ResponsesPartReasoningTextSchema,
    ]),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.content_part.done'),
  },
  { ref: 'ResponsesContentPartDoneEvent' },
)

export type ResponsesContentPartDoneEvent = Static<typeof ResponsesContentPartDoneEventSchema>

export const ResponsesErrorEventSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    message: Type.String(),
    param: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    sequence_number: Type.Integer(),
    type: Type.Literal('error'),
  },
  { ref: 'ResponsesErrorEvent' },
)

export type ResponsesErrorEvent = Static<typeof ResponsesErrorEventSchema>

export const ResponsesFunctionCallArgumentsDeltaEventSchema = Type.Object(
  {
    delta: Type.String(),
    item_id: Type.String(),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.function_call_arguments.delta'),
  },
  { ref: 'ResponsesFunctionCallArgumentsDeltaEvent' },
)

export type ResponsesFunctionCallArgumentsDeltaEvent = Static<
  typeof ResponsesFunctionCallArgumentsDeltaEventSchema
>

export const ResponsesFunctionCallArgumentsDoneEventSchema = Type.Object(
  {
    arguments: Type.String(),
    item_id: Type.String(),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.function_call_arguments.done'),
  },
  { ref: 'ResponsesFunctionCallArgumentsDoneEvent' },
)

export type ResponsesFunctionCallArgumentsDoneEvent = Static<
  typeof ResponsesFunctionCallArgumentsDoneEventSchema
>

export const ResponsesInputFileContentSchema = Type.Object(
  {
    type: Type.Literal('input_file'),
    detail: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('auto'), Type.Literal('low'), Type.Literal('high')]),
        Type.Null(),
      ]),
    ),
    file_data: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prompt_cache_breakpoint: Type.Optional(
      Type.Union([ResponsesPromptCacheBreakpointSchema, Type.Null()]),
    ),
  },
  { ref: 'ResponsesInputFileContent' },
)

export type ResponsesInputFileContent = Static<typeof ResponsesInputFileContentSchema>

export const ResponsesInputImageContentSchema = Type.Object(
  {
    type: Type.Literal('input_image'),
    detail: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('low'),
          Type.Literal('high'),
          Type.Literal('auto'),
          Type.Literal('original'),
        ]),
        Type.Null(),
      ]),
    ),
    file_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prompt_cache_breakpoint: Type.Optional(
      Type.Union([ResponsesPromptCacheBreakpointSchema, Type.Null()]),
    ),
  },
  { ref: 'ResponsesInputImageContent' },
)

export type ResponsesInputImageContent = Static<typeof ResponsesInputImageContentSchema>

export const ResponsesInputTextContentSchema = Type.Object(
  {
    text: Type.String(),
    type: Type.Literal('input_text'),
    prompt_cache_breakpoint: Type.Optional(
      Type.Union([ResponsesPromptCacheBreakpointSchema, Type.Null()]),
    ),
  },
  { ref: 'ResponsesInputTextContent' },
)

export type ResponsesInputTextContent = Static<typeof ResponsesInputTextContentSchema>

export const ResponsesReasoningTextDeltaEventSchema = Type.Object(
  {
    content_index: Type.Integer(),
    delta: Type.String(),
    item_id: Type.String(),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.reasoning_text.delta'),
  },
  { ref: 'ResponsesReasoningTextDeltaEvent' },
)

export type ResponsesReasoningTextDeltaEvent = Static<typeof ResponsesReasoningTextDeltaEventSchema>

export const ResponsesReasoningTextDoneEventSchema = Type.Object(
  {
    content_index: Type.Integer(),
    item_id: Type.String(),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    text: Type.String(),
    type: Type.Literal('response.reasoning_text.done'),
  },
  { ref: 'ResponsesReasoningTextDoneEvent' },
)

export type ResponsesReasoningTextDoneEvent = Static<typeof ResponsesReasoningTextDoneEventSchema>

export const ResponsesTextDeltaEventLogprobTopLogprobSchema = Type.Object(
  {
    token: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    logprob: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
  },
  { ref: 'ResponsesTextDeltaEventLogprobTopLogprob' },
)

export type ResponsesTextDeltaEventLogprobTopLogprob = Static<
  typeof ResponsesTextDeltaEventLogprobTopLogprobSchema
>

export const ResponsesTextDeltaEventLogprobSchema = Type.Object(
  {
    token: Type.String(),
    logprob: Type.Number(),
    top_logprobs: Type.Optional(
      Type.Union([Type.Array(ResponsesTextDeltaEventLogprobTopLogprobSchema), Type.Null()], {
        default: null,
      }),
    ),
  },
  { ref: 'ResponsesTextDeltaEventLogprob' },
)

export type ResponsesTextDeltaEventLogprob = Static<typeof ResponsesTextDeltaEventLogprobSchema>

export const ResponsesTextDeltaEventSchema = Type.Object(
  {
    content_index: Type.Integer(),
    delta: Type.String(),
    item_id: Type.String(),
    logprobs: Type.Array(ResponsesTextDeltaEventLogprobSchema),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.output_text.delta'),
  },
  { ref: 'ResponsesTextDeltaEvent' },
)

export type ResponsesTextDeltaEvent = Static<typeof ResponsesTextDeltaEventSchema>

export const ResponsesTextDoneEventLogprobTopLogprobSchema = Type.Object(
  {
    token: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    logprob: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
  },
  { ref: 'ResponsesTextDoneEventLogprobTopLogprob' },
)

export type ResponsesTextDoneEventLogprobTopLogprob = Static<
  typeof ResponsesTextDoneEventLogprobTopLogprobSchema
>

export const ResponsesTextDoneEventLogprobSchema = Type.Object(
  {
    token: Type.String(),
    logprob: Type.Number(),
    top_logprobs: Type.Optional(
      Type.Union([Type.Array(ResponsesTextDoneEventLogprobTopLogprobSchema), Type.Null()], {
        default: null,
      }),
    ),
  },
  { ref: 'ResponsesTextDoneEventLogprob' },
)

export type ResponsesTextDoneEventLogprob = Static<typeof ResponsesTextDoneEventLogprobSchema>

export const ResponsesTextDoneEventSchema = Type.Object(
  {
    content_index: Type.Integer(),
    item_id: Type.String(),
    logprobs: Type.Array(ResponsesTextDoneEventLogprobSchema),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    text: Type.String(),
    type: Type.Literal('response.output_text.done'),
  },
  { ref: 'ResponsesTextDoneEvent' },
)

export type ResponsesTextDoneEvent = Static<typeof ResponsesTextDoneEventSchema>

export const ResponsesCompletedEventSchema = Type.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: Type.Integer(),
    type: Type.Literal('response.completed'),
  },
  { ref: 'ResponsesCompletedEvent' },
)

export type ResponsesCompletedEvent = Static<typeof ResponsesCompletedEventSchema>

export const ResponsesCreatedEventSchema = Type.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: Type.Integer(),
    type: Type.Literal('response.created'),
  },
  { ref: 'ResponsesCreatedEvent' },
)

export type ResponsesCreatedEvent = Static<typeof ResponsesCreatedEventSchema>

export const ResponsesFailedEventSchema = Type.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: Type.Integer(),
    type: Type.Literal('response.failed'),
  },
  { ref: 'ResponsesFailedEvent' },
)

export type ResponsesFailedEvent = Static<typeof ResponsesFailedEventSchema>

export const ResponsesInProgressEventSchema = Type.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: Type.Integer(),
    type: Type.Literal('response.in_progress'),
  },
  { ref: 'ResponsesInProgressEvent' },
)

export type ResponsesInProgressEvent = Static<typeof ResponsesInProgressEventSchema>

export const ResponsesIncompleteEventSchema = Type.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: Type.Integer(),
    type: Type.Literal('response.incomplete'),
  },
  { ref: 'ResponsesIncompleteEvent' },
)

export type ResponsesIncompleteEvent = Static<typeof ResponsesIncompleteEventSchema>

export const ResponsesFunctionCallOutputSchema = Type.Object(
  {
    output: Type.Union([
      Type.String(),
      Type.Array(
        Type.Union([
          ResponsesInputTextContentSchema,
          ResponsesInputImageContentSchema,
          ResponsesInputFileContentSchema,
        ]),
      ),
    ]),
    type: Type.Literal('function_call_output'),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    call_id: Type.String({ minLength: 1 }),
    caller: Type.Optional(
      Type.Union([
        ResponsesFunctionCallOutputCallerDirectSchema,
        ResponsesFunctionCallOutputCallerProgramSchema,
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('incomplete'),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ResponsesFunctionCallOutput' },
)

export type ResponsesFunctionCallOutput = Static<typeof ResponsesFunctionCallOutputSchema>

export const CountResponseInputTokensRequestSchema = Type.Object(
  {
    model: Type.String({ minLength: 1 }),
    input: Type.Union([
      Type.String(),
      Type.Array(
        Type.Union([
          ResponsesEasyInputMessageSchema,
          ResponsesMessageSchema,
          ResponsesOutputMessageSchema,
          ResponsesFunctionToolCallSchema,
          ResponsesFunctionCallOutputSchema,
          ResponsesReasoningItemSchema,
        ]),
      ),
    ]),
    instructions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parallel_tool_calls: Type.Optional(Type.Boolean({ default: true })),
    previous_response_id: Type.Optional(Type.Null()),
    truncation: Type.Optional(Type.Literal('disabled', { default: 'disabled' })),
    tools: Type.Optional(
      Type.Array(Type.Union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
    ),
    tool_choice: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.Literal('none'), Type.Literal('auto'), Type.Literal('required')]),
          ResponsesToolChoiceFunctionSchema,
        ],
        { default: 'auto' },
      ),
    ),
    reasoning: Type.Optional(Type.Union([ResponsesSupportedReasoningSchema, Type.Null()])),
    conversation: Type.Optional(Type.Null()),
    prompt: Type.Optional(Type.Null()),
    text: Type.Optional(Type.Union([ResponsesTextConfigSchema, Type.Null()])),
  },
  { ref: 'CountResponseInputTokensRequest' },
)

export type CountResponseInputTokensRequest = Static<typeof CountResponseInputTokensRequestSchema>

export const ResponsesOutputItemAddedEventSchema = Type.Object(
  {
    item: Type.Union([
      ResponsesOutputMessageSchema,
      ResponsesFunctionToolCallSchema,
      ResponsesReasoningItemSchema,
    ]),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.output_item.added'),
  },
  { ref: 'ResponsesOutputItemAddedEvent' },
)

export type ResponsesOutputItemAddedEvent = Static<typeof ResponsesOutputItemAddedEventSchema>

export const ResponsesOutputItemDoneEventSchema = Type.Object(
  {
    item: Type.Union([
      ResponsesOutputMessageSchema,
      ResponsesFunctionToolCallSchema,
      ResponsesReasoningItemSchema,
    ]),
    output_index: Type.Integer(),
    sequence_number: Type.Integer(),
    type: Type.Literal('response.output_item.done'),
  },
  { ref: 'ResponsesOutputItemDoneEvent' },
)

export type ResponsesOutputItemDoneEvent = Static<typeof ResponsesOutputItemDoneEventSchema>

export const CreateResponseRequestSchema = Type.Object(
  {
    model: Type.String({ minLength: 1 }),
    input: Type.Union([
      Type.String(),
      Type.Array(
        Type.Union([
          ResponsesEasyInputMessageSchema,
          ResponsesMessageSchema,
          ResponsesOutputMessageSchema,
          ResponsesFunctionToolCallSchema,
          ResponsesFunctionCallOutputSchema,
          ResponsesReasoningItemSchema,
        ]),
      ),
    ]),
    instructions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parallel_tool_calls: Type.Optional(Type.Boolean({ default: true })),
    previous_response_id: Type.Optional(Type.Null()),
    truncation: Type.Optional(Type.Literal('disabled', { default: 'disabled' })),
    tools: Type.Optional(
      Type.Array(Type.Union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
    ),
    tool_choice: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.Literal('none'), Type.Literal('auto'), Type.Literal('required')]),
          ResponsesToolChoiceFunctionSchema,
        ],
        { default: 'auto' },
      ),
    ),
    reasoning: Type.Optional(Type.Union([ResponsesSupportedReasoningSchema, Type.Null()])),
    conversation: Type.Optional(Type.Null()),
    prompt: Type.Optional(Type.Null()),
    text: Type.Optional(Type.Union([ResponsesTextConfigSchema, Type.Null()])),
    background: Type.Optional(Type.Literal(false, { default: false })),
    stream: Type.Optional(Type.Boolean({ default: false })),
    store: Type.Optional(Type.Union([Type.Literal(false), Type.Null()], { default: false })),
    max_output_tokens: Type.Optional(
      Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()]),
    ),
    temperature: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1.5 }), Type.Null()]),
    ),
    top_p: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()]),
    ),
    metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    prompt_cache_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    max_tool_calls: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    moderation: Type.Optional(Type.Null()),
    top_logprobs: Type.Optional(Type.Union([Type.Literal(0), Type.Null()])),
  },
  { ref: 'CreateResponseRequest' },
)

export type CreateResponseRequest = Static<typeof CreateResponseRequestSchema>

export const ResponsesStreamFrameSchema = Type.Object(
  {
    event: Type.String(),
    data: Type.Union([
      Type.Intersect([
        ResponsesCreatedEventSchema,
        Type.Object({ type: Type.Literal('response.created') }),
      ]),
      Type.Intersect([
        ResponsesInProgressEventSchema,
        Type.Object({ type: Type.Literal('response.in_progress') }),
      ]),
      Type.Intersect([
        ResponsesCompletedEventSchema,
        Type.Object({ type: Type.Literal('response.completed') }),
      ]),
      Type.Intersect([
        ResponsesIncompleteEventSchema,
        Type.Object({ type: Type.Literal('response.incomplete') }),
      ]),
      Type.Intersect([
        ResponsesFailedEventSchema,
        Type.Object({ type: Type.Literal('response.failed') }),
      ]),
      Type.Intersect([ResponsesErrorEventSchema, Type.Object({ type: Type.Literal('error') })]),
      Type.Intersect([
        ResponsesOutputItemAddedEventSchema,
        Type.Object({ type: Type.Literal('response.output_item.added') }),
      ]),
      Type.Intersect([
        ResponsesOutputItemDoneEventSchema,
        Type.Object({ type: Type.Literal('response.output_item.done') }),
      ]),
      Type.Intersect([
        ResponsesContentPartAddedEventSchema,
        Type.Object({ type: Type.Literal('response.content_part.added') }),
      ]),
      Type.Intersect([
        ResponsesContentPartDoneEventSchema,
        Type.Object({ type: Type.Literal('response.content_part.done') }),
      ]),
      Type.Intersect([
        ResponsesTextDeltaEventSchema,
        Type.Object({ type: Type.Literal('response.output_text.delta') }),
      ]),
      Type.Intersect([
        ResponsesTextDoneEventSchema,
        Type.Object({ type: Type.Literal('response.output_text.done') }),
      ]),
      Type.Intersect([
        ResponsesReasoningTextDeltaEventSchema,
        Type.Object({ type: Type.Literal('response.reasoning_text.delta') }),
      ]),
      Type.Intersect([
        ResponsesReasoningTextDoneEventSchema,
        Type.Object({ type: Type.Literal('response.reasoning_text.done') }),
      ]),
      Type.Intersect([
        ResponsesFunctionCallArgumentsDeltaEventSchema,
        Type.Object({ type: Type.Literal('response.function_call_arguments.delta') }),
      ]),
      Type.Intersect([
        ResponsesFunctionCallArgumentsDoneEventSchema,
        Type.Object({ type: Type.Literal('response.function_call_arguments.done') }),
      ]),
    ]),
  },
  { ref: 'ResponsesStreamFrame' },
)

export type ResponsesStreamFrame = Static<typeof ResponsesStreamFrameSchema>

export const ClientSecretSchema = Type.Object(
  { value: Type.String(), expires_at: Type.String({ format: 'date-time' }) },
  { ref: 'ClientSecret' },
)

export type ClientSecret = Static<typeof ClientSecretSchema>

export const ClientSessionPurposeSchema = Type.Literal('realtime', {
  ref: 'ClientSessionPurpose',
  description: 'Supported purposes for client sessions.',
})

export type ClientSessionPurpose = Static<typeof ClientSessionPurposeSchema>

export const SortOrderSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'SortOrder',
  description: 'Direction to sort a service-account listing by creation time.',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const APIKeyAuthSchema = Type.Object(
  { type: Type.Optional(Type.Literal('api-key', { default: 'api-key' })), value: Type.String() },
  { ref: 'APIKeyAuth', additionalProperties: false },
)

export type APIKeyAuth = Static<typeof APIKeyAuthSchema>

export const FunctionSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String({ default: '' })),
    strict: Type.Optional(Type.Boolean({ default: false })),
    parameters: Type.Any(),
  },
  { ref: 'Function', additionalProperties: false },
)

export type Function = Static<typeof FunctionSchema>

export const FunctionToolSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('function', { default: 'function' })),
    function: FunctionSchema,
  },
  { ref: 'FunctionTool', additionalProperties: false },
)

export type FunctionTool = Static<typeof FunctionToolSchema>

export const ToolConfigurationSchema = Type.Object(
  {
    exclude: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    include: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    requires_confirmation: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ToolConfiguration', additionalProperties: false },
)

export type ToolConfiguration = Static<typeof ToolConfigurationSchema>

export const WebSearchToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('web_search', { default: 'web_search' })),
  },
  { ref: 'WebSearchTool', additionalProperties: false },
)

export type WebSearchTool = Static<typeof WebSearchToolSchema>

export const WebSearchPremiumToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('web_search_premium', { default: 'web_search_premium' })),
  },
  { ref: 'WebSearchPremiumTool', additionalProperties: false },
)

export type WebSearchPremiumTool = Static<typeof WebSearchPremiumToolSchema>

export const CodeInterpreterToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('code_interpreter', { default: 'code_interpreter' })),
  },
  { ref: 'CodeInterpreterTool', additionalProperties: false },
)

export type CodeInterpreterTool = Static<typeof CodeInterpreterToolSchema>

export const ImageGenerationToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('image_generation', { default: 'image_generation' })),
  },
  { ref: 'ImageGenerationTool', additionalProperties: false },
)

export type ImageGenerationTool = Static<typeof ImageGenerationToolSchema>

export const DocumentLibraryToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('document_library', { default: 'document_library' })),
    library_ids: Type.Array(Type.String(), {
      minItems: 1,
      description: 'Ids of the library in which to search.',
    }),
  },
  { ref: 'DocumentLibraryTool', additionalProperties: false },
)

export type DocumentLibraryTool = Static<typeof DocumentLibraryToolSchema>

export const OAuth2TokenAuthSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('oauth2-token', { default: 'oauth2-token' })),
    value: Type.String(),
  },
  { ref: 'OAuth2TokenAuth', additionalProperties: false },
)

export type OAuth2TokenAuth = Static<typeof OAuth2TokenAuthSchema>

export const CustomConnectorSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('connector', { default: 'connector' })),
    connector_id: Type.String(),
    authorization: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Intersect([
              OAuth2TokenAuthSchema,
              Type.Object({ type: Type.Literal('oauth2-token') }),
            ]),
            Type.Intersect([APIKeyAuthSchema, Type.Object({ type: Type.Literal('api-key') })]),
          ]),
          Type.Null(),
        ],
        {
          description:
            'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
          deprecated: true,
        },
      ),
    ),
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
  },
  { ref: 'CustomConnector', additionalProperties: false },
)

export type CustomConnector = Static<typeof CustomConnectorSchema>

export const CompletionArgsStopSchema = Type.Union(
  [Type.String(), Type.Array(Type.String()), Type.Null()],
  { ref: 'CompletionArgsStop' },
)

export type CompletionArgsStop = Static<typeof CompletionArgsStopSchema>

export const PredictionSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('content', { default: 'content' })),
    content: Type.Optional(Type.String({ default: '' })),
  },
  {
    ref: 'Prediction',
    additionalProperties: false,
    description:
      'Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content.',
  },
)

export type Prediction = Static<typeof PredictionSchema>

export const ResponseFormatsSchema = Type.Union(
  [Type.Literal('text'), Type.Literal('json_object'), Type.Literal('json_schema')],
  { ref: 'ResponseFormats' },
)

export type ResponseFormats = Static<typeof ResponseFormatsSchema>

export const JsonSchemaSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: Type.Any(),
    strict: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'JsonSchema', additionalProperties: false },
)

export type JsonSchema = Static<typeof JsonSchemaSchema>

export const ResponseFormatSchema = Type.Object(
  {
    type: Type.Optional(Type.Intersect([ResponseFormatsSchema], { default: 'text' })),
    json_schema: Type.Optional(Type.Union([JsonSchemaSchema, Type.Null()])),
  },
  {
    ref: 'ResponseFormat',
    additionalProperties: false,
    description:
      'Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt.',
    examples: [
      { type: 'text' },
      { type: 'json_object' },
      {
        type: 'json_schema',
        json_schema: {
          schema: {
            properties: {
              name: { title: 'Name', type: 'string' },
              authors: { items: { type: 'string' }, title: 'Authors', type: 'array' },
            },
            required: ['name', 'authors'],
            title: 'Book',
            type: 'object',
            additionalProperties: false,
          },
          name: 'book',
          strict: true,
        },
      },
    ],
  },
)

export type ResponseFormat = Static<typeof ResponseFormatSchema>

export const ToolChoiceEnumSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('none'), Type.Literal('any'), Type.Literal('required')],
  { ref: 'ToolChoiceEnum' },
)

export type ToolChoiceEnum = Static<typeof ToolChoiceEnumSchema>

export const ReasoningEffortSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('minimal'),
    Type.Literal('low'),
    Type.Literal('medium'),
    Type.Literal('high'),
    Type.Literal('xhigh'),
    Type.Literal('max'),
  ],
  { ref: 'ReasoningEffort' },
)

export type ReasoningEffort = Static<typeof ReasoningEffortSchema>

export const CompletionArgsSchema = Type.Object(
  {
    stop: Type.Optional(CompletionArgsStopSchema),
    presence_penalty: Type.Optional(
      Type.Union([Type.Number({ minimum: -2, maximum: 2 }), Type.Null()]),
    ),
    frequency_penalty: Type.Optional(
      Type.Union([Type.Number({ minimum: -2, maximum: 2 }), Type.Null()]),
    ),
    temperature: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
    top_p: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
    max_tokens: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    random_seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    prediction: Type.Optional(Type.Union([PredictionSchema, Type.Null()])),
    response_format: Type.Optional(Type.Union([ResponseFormatSchema, Type.Null()])),
    tool_choice: Type.Optional(Type.Intersect([ToolChoiceEnumSchema], { default: 'auto' })),
    reasoning_effort: Type.Optional(Type.Union([ReasoningEffortSchema, Type.Null()])),
  },
  {
    ref: 'CompletionArgs',
    additionalProperties: false,
    description: 'White-listed arguments from the completion API',
  },
)

export type CompletionArgs = Static<typeof CompletionArgsSchema>

export const ModerationLLMV1CategoryThresholdsSchema = Type.Object(
  {
    sexual: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    hate_and_discrimination: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    violence_and_threats: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    dangerous_and_criminal_content: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    selfharm: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    health: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    financial: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    law: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    pii: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'ModerationLLMV1CategoryThresholds' },
)

export type ModerationLLMV1CategoryThresholds = Static<
  typeof ModerationLLMV1CategoryThresholdsSchema
>

export const ModerationLLMActionSchema = Type.Union([Type.Literal('none'), Type.Literal('block')], {
  ref: 'ModerationLLMAction',
})

export type ModerationLLMAction = Static<typeof ModerationLLMActionSchema>

export const ModerationLLMV1ConfigSchema = Type.Object(
  {
    model_name: Type.Optional(
      Type.String({
        description: 'Override model name. Should be omitted in general.',
        default: 'mistral-moderation-2411',
      }),
    ),
    custom_category_thresholds: Type.Optional(
      Type.Union([ModerationLLMV1CategoryThresholdsSchema, Type.Null()]),
    ),
    ignore_other_categories: Type.Optional(
      Type.Boolean({
        description:
          'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
        default: false,
      }),
    ),
    action: Type.Optional(Type.Intersect([ModerationLLMActionSchema], { default: 'none' })),
  },
  { ref: 'ModerationLLMV1Config' },
)

export type ModerationLLMV1Config = Static<typeof ModerationLLMV1ConfigSchema>

export const ModerationLLMV2CategoryThresholdsSchema = Type.Object(
  {
    sexual: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    hate_and_discrimination: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    violence_and_threats: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    dangerous: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    criminal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    selfharm: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    health: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    financial: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    law: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    pii: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    jailbreaking: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'ModerationLLMV2CategoryThresholds' },
)

export type ModerationLLMV2CategoryThresholds = Static<
  typeof ModerationLLMV2CategoryThresholdsSchema
>

export const ModerationLLMV2ConfigSchema = Type.Object(
  {
    model_name: Type.Optional(
      Type.String({
        description: 'Override model name. Should be omitted in general.',
        default: 'mistral-moderation-2603',
      }),
    ),
    custom_category_thresholds: Type.Optional(
      Type.Union([ModerationLLMV2CategoryThresholdsSchema, Type.Null()]),
    ),
    ignore_other_categories: Type.Optional(
      Type.Boolean({
        description:
          'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
        default: false,
      }),
    ),
    action: Type.Optional(Type.Intersect([ModerationLLMActionSchema], { default: 'none' })),
  },
  { ref: 'ModerationLLMV2Config' },
)

export type ModerationLLMV2Config = Static<typeof ModerationLLMV2ConfigSchema>

export const GuardrailConfigSchema = Type.Object(
  {
    block_on_error: Type.Optional(
      Type.Boolean({
        description:
          'If true, return HTTP 403 and block request in the event of a server-side error',
        default: false,
      }),
    ),
    moderation_llm_v1: Type.Optional(Type.Union([ModerationLLMV1ConfigSchema, Type.Null()])),
    moderation_llm_v2: Type.Optional(Type.Union([ModerationLLMV2ConfigSchema, Type.Null()])),
  },
  { ref: 'GuardrailConfig' },
)

export type GuardrailConfig = Static<typeof GuardrailConfigSchema>

export const AgentSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([FunctionToolSchema, Type.Object({ type: Type.Literal('function') })]),
          Type.Intersect([WebSearchToolSchema, Type.Object({ type: Type.Literal('web_search') })]),
          Type.Intersect([
            WebSearchPremiumToolSchema,
            Type.Object({ type: Type.Literal('web_search_premium') }),
          ]),
          Type.Intersect([
            CodeInterpreterToolSchema,
            Type.Object({ type: Type.Literal('code_interpreter') }),
          ]),
          Type.Intersect([
            ImageGenerationToolSchema,
            Type.Object({ type: Type.Literal('image_generation') }),
          ]),
          Type.Intersect([
            DocumentLibraryToolSchema,
            Type.Object({ type: Type.Literal('document_library') }),
          ]),
          Type.Intersect([CustomConnectorSchema, Type.Object({ type: Type.Literal('connector') })]),
        ]),
        { description: 'List of tools which are available to the model during the conversation.' },
      ),
    ),
    completion_args: Type.Optional(CompletionArgsSchema),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    model: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    handoffs: Type.Optional(Type.Union([Type.Array(Type.String(), { minItems: 1 }), Type.Null()])),
    metadata: Type.Optional(Type.Union([MetadataDictSchema, Type.Null()])),
    object: Type.Optional(Type.Literal('agent', { default: 'agent' })),
    id: Type.String(),
    version: Type.Integer(),
    versions: Type.Array(Type.Integer()),
    owner_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deployment_chat: Type.Boolean(),
    source: Type.String(),
    version_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Agent', additionalProperties: false },
)

export type Agent = Static<typeof AgentSchema>

export const AgentAliasResponseSchema = Type.Object(
  {
    alias: Type.String(),
    version: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'AgentAliasResponse', additionalProperties: false },
)

export type AgentAliasResponse = Static<typeof AgentAliasResponseSchema>

export const AgentConversationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Name given to the conversation.' }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Description of the what the conversation is about.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([MetadataDictSchema, Type.Null()], {
        description: 'Custom metadata for the conversation.',
      }),
    ),
    object: Type.Optional(Type.Literal('conversation', { default: 'conversation' })),
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    agent_id: Type.String(),
    agent_version: Type.Optional(Type.Union([Type.String(), Type.Integer(), Type.Null()])),
  },
  { ref: 'AgentConversation', additionalProperties: false },
)

export type AgentConversation = Static<typeof AgentConversationSchema>

export const AgentHandoffEntrySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('entry', { default: 'entry' })),
    type: Type.Optional(Type.Literal('agent.handoff', { default: 'agent.handoff' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.String()),
    previous_agent_id: Type.String(),
    previous_agent_name: Type.String(),
    next_agent_id: Type.String(),
    next_agent_name: Type.String(),
  },
  { ref: 'AgentHandoffEntry', additionalProperties: false },
)

export type AgentHandoffEntry = Static<typeof AgentHandoffEntrySchema>

export const AgentListPageSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('list', { default: 'list' })),
    data: Type.Array(AgentSchema),
    next_page_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AgentListPage', additionalProperties: false },
)

export type AgentListPage = Static<typeof AgentListPageSchema>

export const BuiltInConnectorsSchema = Type.Union(
  [
    Type.Literal('web_search'),
    Type.Literal('web_search_premium'),
    Type.Literal('code_interpreter'),
    Type.Literal('image_generation'),
    Type.Literal('document_library'),
    Type.Literal('mistral_mcp'),
  ],
  { ref: 'BuiltInConnectors' },
)

export type BuiltInConnectors = Static<typeof BuiltInConnectorsSchema>

export const TextChunkSchema = Type.Object(
  { type: Type.Optional(Type.Literal('text', { default: 'text' })), text: Type.String() },
  { ref: 'TextChunk', additionalProperties: false },
)

export type TextChunk = Static<typeof TextChunkSchema>

export const ImageDetailSchema = Type.Union(
  [Type.Literal('low'), Type.Literal('auto'), Type.Literal('high')],
  { ref: 'ImageDetail' },
)

export type ImageDetail = Static<typeof ImageDetailSchema>

export const ImageURLSchema = Type.Object(
  { url: Type.String(), detail: Type.Optional(Type.Union([ImageDetailSchema, Type.Null()])) },
  { ref: 'ImageURL', additionalProperties: false },
)

export type ImageURL = Static<typeof ImageURLSchema>

export const ImageURLChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('image_url', { default: 'image_url' })),
    image_url: Type.Union([ImageURLSchema, Type.String()]),
  },
  {
    ref: 'ImageURLChunk',
    additionalProperties: false,
    description: '{"type":"image_url","image_url":"data:image/png;base64,iVBORw0"}',
  },
)

export type ImageURLChunk = Static<typeof ImageURLChunkSchema>

export const ToolFileChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('tool_file', { default: 'tool_file' })),
    tool: Type.Union([BuiltInConnectorsSchema, Type.String()]),
    file_id: Type.String(),
    file_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ToolFileChunk', additionalProperties: false },
)

export type ToolFileChunk = Static<typeof ToolFileChunkSchema>

export const DocumentURLChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('document_url', { default: 'document_url' })),
    document_url: Type.String(),
    document_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'The filename of the document' }),
    ),
  },
  { ref: 'DocumentURLChunk', additionalProperties: false },
)

export type DocumentURLChunk = Static<typeof DocumentURLChunkSchema>

export const ToolReferenceChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('tool_reference', { default: 'tool_reference' })),
    tool: Type.Union([BuiltInConnectorsSchema, Type.String()]),
    title: Type.String(),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    favicon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ToolReferenceChunk', additionalProperties: false },
)

export type ToolReferenceChunk = Static<typeof ToolReferenceChunkSchema>

export const ReferenceChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('reference', { default: 'reference' })),
    reference_ids: Type.Array(Type.Union([Type.Integer(), Type.String()])),
  },
  { ref: 'ReferenceChunk', additionalProperties: false },
)

export type ReferenceChunk = Static<typeof ReferenceChunkSchema>

export const ThinkChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('thinking', { default: 'thinking' })),
    thinking: Type.Array(
      Type.Union([TextChunkSchema, ToolReferenceChunkSchema, ReferenceChunkSchema]),
    ),
    signature: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Signature to replay some reasoning blocks across turns.',
      }),
    ),
    closed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the thinking chunk is closed or not. Currently only used for prefixing.',
        default: true,
      }),
    ),
  },
  { ref: 'ThinkChunk', additionalProperties: false },
)

export type ThinkChunk = Static<typeof ThinkChunkSchema>

export const MessageInputContentChunksSchema = Type.Array(
  Type.Union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
  ]),
  { ref: 'MessageInputContentChunks' },
)

export type MessageInputContentChunks = Static<typeof MessageInputContentChunksSchema>

export const MessageInputEntrySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('entry', { default: 'entry' })),
    type: Type.Optional(Type.Literal('message.input', { default: 'message.input' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.String()),
    role: Type.Union([Type.Literal('assistant'), Type.Literal('user')]),
    content: Type.Union([Type.String(), MessageInputContentChunksSchema]),
    prefix: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'MessageInputEntry',
    additionalProperties: false,
    description: 'Representation of an input message inside the conversation.',
  },
)

export type MessageInputEntry = Static<typeof MessageInputEntrySchema>

export const MessageOutputContentChunksSchema = Type.Array(
  Type.Union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ]),
  { ref: 'MessageOutputContentChunks' },
)

export type MessageOutputContentChunks = Static<typeof MessageOutputContentChunksSchema>

export const MessageOutputEntrySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('entry', { default: 'entry' })),
    type: Type.Optional(Type.Literal('message.output', { default: 'message.output' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.String()),
    role: Type.Optional(Type.Literal('assistant', { default: 'assistant' })),
    content: Type.Union([Type.String(), MessageOutputContentChunksSchema]),
  },
  { ref: 'MessageOutputEntry', additionalProperties: false },
)

export type MessageOutputEntry = Static<typeof MessageOutputEntrySchema>

export const FunctionResultEntrySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('entry', { default: 'entry' })),
    type: Type.Optional(Type.Literal('function.result', { default: 'function.result' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.String()),
    tool_call_id: Type.String(),
    result: Type.String(),
  },
  { ref: 'FunctionResultEntry', additionalProperties: false },
)

export type FunctionResultEntry = Static<typeof FunctionResultEntrySchema>

export const FunctionCallEntryArgumentsSchema = Type.Union([Type.Any(), Type.String()], {
  ref: 'FunctionCallEntryArguments',
})

export type FunctionCallEntryArguments = Static<typeof FunctionCallEntryArgumentsSchema>

export const FunctionCallEntrySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('entry', { default: 'entry' })),
    type: Type.Optional(Type.Literal('function.call', { default: 'function.call' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.String()),
    tool_call_id: Type.String(),
    name: Type.String(),
    arguments: FunctionCallEntryArgumentsSchema,
    confirmation_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('pending'), Type.Literal('allowed'), Type.Literal('denied')]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FunctionCallEntry', additionalProperties: false },
)

export type FunctionCallEntry = Static<typeof FunctionCallEntrySchema>

export const ToolExecutionInfoSchema = Type.Any({ ref: 'ToolExecutionInfo' })

export type ToolExecutionInfo = Static<typeof ToolExecutionInfoSchema>

export const ToolExecutionEntrySchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('entry', { default: 'entry' })),
    type: Type.Optional(Type.Literal('tool.execution', { default: 'tool.execution' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.String()),
    name: Type.Union([BuiltInConnectorsSchema, Type.String()]),
    arguments: Type.String(),
    info: Type.Optional(ToolExecutionInfoSchema),
  },
  { ref: 'ToolExecutionEntry', additionalProperties: false },
)

export type ToolExecutionEntry = Static<typeof ToolExecutionEntrySchema>

export const InputEntriesSchema = Type.Array(
  Type.Union([
    MessageInputEntrySchema,
    MessageOutputEntrySchema,
    FunctionResultEntrySchema,
    FunctionCallEntrySchema,
    ToolExecutionEntrySchema,
    AgentHandoffEntrySchema,
  ]),
  { ref: 'InputEntries' },
)

export type InputEntries = Static<typeof InputEntriesSchema>

export const ConversationInputsSchema = Type.Union([Type.String(), InputEntriesSchema], {
  ref: 'ConversationInputs',
})

export type ConversationInputs = Static<typeof ConversationInputsSchema>

export const ToolCallConfirmationSchema = Type.Object(
  {
    tool_call_id: Type.String(),
    confirmation: Type.Union([Type.Literal('allow'), Type.Literal('deny')]),
  },
  { ref: 'ToolCallConfirmation', additionalProperties: false },
)

export type ToolCallConfirmation = Static<typeof ToolCallConfirmationSchema>

export const AppendConversationRequestSchema = Type.Object(
  {
    inputs: Type.Optional(ConversationInputsSchema),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    store: Type.Optional(
      Type.Boolean({
        description: 'Whether to store the results into our servers or not.',
        default: true,
      }),
    ),
    handoff_execution: Type.Optional(
      Type.Union([Type.Literal('client'), Type.Literal('server')], { default: 'server' }),
    ),
    completion_args: Type.Optional(CompletionArgsSchema),
    tool_confirmations: Type.Optional(
      Type.Union([Type.Array(ToolCallConfirmationSchema), Type.Null()]),
    ),
  },
  { ref: 'AppendConversationRequest', additionalProperties: false },
)

export type AppendConversationRequest = Static<typeof AppendConversationRequestSchema>

export const ConversationAppendRequestSchema = Type.Intersect(
  [
    AppendConversationRequestSchema,
    Type.Object({ stream: Type.Optional(Type.Literal(false, { default: false })) }),
  ],
  { ref: 'ConversationAppendRequest' },
)

export type ConversationAppendRequest = Static<typeof ConversationAppendRequestSchema>

export const ConversationHistorySchema = Type.Object(
  {
    object: Type.Optional(
      Type.Literal('conversation.history', { default: 'conversation.history' }),
    ),
    conversation_id: Type.String(),
    entries: Type.Array(
      Type.Union([
        MessageInputEntrySchema,
        MessageOutputEntrySchema,
        FunctionResultEntrySchema,
        FunctionCallEntrySchema,
        ToolExecutionEntrySchema,
        AgentHandoffEntrySchema,
      ]),
    ),
  },
  {
    ref: 'ConversationHistory',
    additionalProperties: false,
    description: 'Retrieve all entries in a conversation.',
  },
)

export type ConversationHistory = Static<typeof ConversationHistorySchema>

export const MessageEntriesSchema = Type.Array(
  Type.Union([MessageInputEntrySchema, MessageOutputEntrySchema]),
  { ref: 'MessageEntries' },
)

export type MessageEntries = Static<typeof MessageEntriesSchema>

export const ConversationMessagesSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Literal('conversation.messages', { default: 'conversation.messages' }),
    ),
    conversation_id: Type.String(),
    messages: MessageEntriesSchema,
  },
  {
    ref: 'ConversationMessages',
    additionalProperties: false,
    description: 'Similar to the conversation history but only keep the messages',
  },
)

export type ConversationMessages = Static<typeof ConversationMessagesSchema>

export const RestartConversationRequestSchema = Type.Object(
  {
    inputs: Type.Optional(ConversationInputsSchema),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    store: Type.Optional(
      Type.Boolean({
        description: 'Whether to store the results into our servers or not.',
        default: true,
      }),
    ),
    handoff_execution: Type.Optional(
      Type.Union([Type.Literal('client'), Type.Literal('server')], { default: 'server' }),
    ),
    completion_args: Type.Optional(CompletionArgsSchema),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([MetadataDictSchema, Type.Null()], {
        description: 'Custom metadata for the conversation.',
      }),
    ),
    from_entry_id: Type.String(),
    agent_version: Type.Optional(
      Type.Union([Type.String(), Type.Integer(), Type.Null()], {
        description:
          'Specific version of the agent to use when restarting. If not provided, uses the current version.',
      }),
    ),
  },
  {
    ref: 'RestartConversationRequest',
    additionalProperties: false,
    description: 'Request to restart a new conversation from a given entry in the conversation.',
  },
)

export type RestartConversationRequest = Static<typeof RestartConversationRequestSchema>

export const ConversationRestartRequestSchema = Type.Intersect(
  [
    RestartConversationRequestSchema,
    Type.Object({ stream: Type.Optional(Type.Literal(false, { default: false })) }),
  ],
  { ref: 'ConversationRestartRequest' },
)

export type ConversationRestartRequest = Static<typeof ConversationRestartRequestSchema>

export const ModelConversationSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([FunctionToolSchema, Type.Object({ type: Type.Literal('function') })]),
          Type.Intersect([WebSearchToolSchema, Type.Object({ type: Type.Literal('web_search') })]),
          Type.Intersect([
            WebSearchPremiumToolSchema,
            Type.Object({ type: Type.Literal('web_search_premium') }),
          ]),
          Type.Intersect([
            CodeInterpreterToolSchema,
            Type.Object({ type: Type.Literal('code_interpreter') }),
          ]),
          Type.Intersect([
            ImageGenerationToolSchema,
            Type.Object({ type: Type.Literal('image_generation') }),
          ]),
          Type.Intersect([
            DocumentLibraryToolSchema,
            Type.Object({ type: Type.Literal('document_library') }),
          ]),
          Type.Intersect([CustomConnectorSchema, Type.Object({ type: Type.Literal('connector') })]),
        ]),
        { description: 'List of tools which are available to the model during the conversation.' },
      ),
    ),
    completion_args: Type.Optional(CompletionArgsSchema),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Name given to the conversation.' }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Description of the what the conversation is about.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([MetadataDictSchema, Type.Null()], {
        description: 'Custom metadata for the conversation.',
      }),
    ),
    object: Type.Optional(Type.Literal('conversation', { default: 'conversation' })),
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    model: Type.String(),
  },
  { ref: 'ModelConversation', additionalProperties: false },
)

export type ModelConversation = Static<typeof ModelConversationSchema>

export const RequestSourceSchema = Type.Union(
  [Type.Literal('api'), Type.Literal('playground'), Type.Literal('agent_builder_v1')],
  { ref: 'RequestSource' },
)

export type RequestSource = Static<typeof RequestSourceSchema>

export const ConversationUsageInfoSchema = Type.Object(
  {
    prompt_tokens: Type.Optional(Type.Integer({ default: 0 })),
    completion_tokens: Type.Optional(Type.Integer({ default: 0 })),
    total_tokens: Type.Optional(Type.Integer({ default: 0 })),
    connector_tokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()], { default: null })),
    connectors: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Integer()), Type.Null()], { default: null }),
    ),
  },
  { ref: 'ConversationUsageInfo', additionalProperties: false },
)

export type ConversationUsageInfo = Static<typeof ConversationUsageInfoSchema>

export const ConversationResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Literal('conversation.response', { default: 'conversation.response' }),
    ),
    conversation_id: Type.String(),
    outputs: Type.Array(
      Type.Union([
        MessageOutputEntrySchema,
        ToolExecutionEntrySchema,
        FunctionCallEntrySchema,
        AgentHandoffEntrySchema,
      ]),
    ),
    usage: ConversationUsageInfoSchema,
    guardrails: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()], { default: null })),
  },
  {
    ref: 'ConversationResponse',
    additionalProperties: false,
    description: 'The response after appending new entries to the conversation.',
  },
)

export type ConversationResponse = Static<typeof ConversationResponseSchema>

export const ConversationRequestBaseSchema = Type.Object(
  {
    inputs: ConversationInputsSchema,
    stream: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    store: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
    handoff_execution: Type.Optional(
      Type.Union([Type.Union([Type.Literal('client'), Type.Literal('server')]), Type.Null()], {
        default: null,
      }),
    ),
    instructions: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    tools: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([FunctionToolSchema, Type.Object({ type: Type.Literal('function') })]),
              Type.Intersect([
                WebSearchToolSchema,
                Type.Object({ type: Type.Literal('web_search') }),
              ]),
              Type.Intersect([
                WebSearchPremiumToolSchema,
                Type.Object({ type: Type.Literal('web_search_premium') }),
              ]),
              Type.Intersect([
                CodeInterpreterToolSchema,
                Type.Object({ type: Type.Literal('code_interpreter') }),
              ]),
              Type.Intersect([
                ImageGenerationToolSchema,
                Type.Object({ type: Type.Literal('image_generation') }),
              ]),
              Type.Intersect([
                DocumentLibraryToolSchema,
                Type.Object({ type: Type.Literal('document_library') }),
              ]),
              Type.Intersect([
                CustomConnectorSchema,
                Type.Object({ type: Type.Literal('connector') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
    completion_args: Type.Optional(
      Type.Union([CompletionArgsSchema, Type.Null()], { default: null }),
    ),
    guardrails: Type.Optional(
      Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()], { default: null }),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    metadata: Type.Optional(Type.Union([MetadataDictSchema, Type.Null()], { default: null })),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    agent_version: Type.Optional(
      Type.Union([Type.String(), Type.Integer(), Type.Null()], { default: null }),
    ),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
  },
  { ref: 'ConversationRequestBase' },
)

export type ConversationRequestBase = Static<typeof ConversationRequestBaseSchema>

export const ConversationRequestSchema = Type.Intersect(
  [
    ConversationRequestBaseSchema,
    Type.Object({ stream: Type.Optional(Type.Literal(false, { default: false })) }),
  ],
  { ref: 'ConversationRequest' },
)

export type ConversationRequest = Static<typeof ConversationRequestSchema>

export const AgentHandoffDoneEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('agent.handoff.done', { default: 'agent.handoff.done' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    next_agent_id: Type.String(),
    next_agent_name: Type.String(),
  },
  { ref: 'AgentHandoffDoneEvent', additionalProperties: false },
)

export type AgentHandoffDoneEvent = Static<typeof AgentHandoffDoneEventSchema>

export const AgentHandoffStartedEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('agent.handoff.started', { default: 'agent.handoff.started' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    previous_agent_id: Type.String(),
    previous_agent_name: Type.String(),
  },
  { ref: 'AgentHandoffStartedEvent', additionalProperties: false },
)

export type AgentHandoffStartedEvent = Static<typeof AgentHandoffStartedEventSchema>

export const FunctionCallEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('function.call.delta', { default: 'function.call.delta' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    name: Type.String(),
    tool_call_id: Type.String(),
    arguments: Type.String(),
    confirmation_status: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.Literal('pending'), Type.Literal('allowed'), Type.Literal('denied')]),
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  },
  { ref: 'FunctionCallEvent', additionalProperties: false },
)

export type FunctionCallEvent = Static<typeof FunctionCallEventSchema>

export const OutputContentChunksSchema = Type.Union(
  [
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ],
  { ref: 'OutputContentChunks' },
)

export type OutputContentChunks = Static<typeof OutputContentChunksSchema>

export const MessageOutputEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('message.output.delta', { default: 'message.output.delta' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    content_index: Type.Optional(Type.Integer({ default: 0 })),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    role: Type.Optional(Type.Literal('assistant', { default: 'assistant' })),
    content: Type.Union([Type.String(), OutputContentChunksSchema]),
  },
  { ref: 'MessageOutputEvent', additionalProperties: false },
)

export type MessageOutputEvent = Static<typeof MessageOutputEventSchema>

export const ResponseDoneEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation.response.done', { default: 'conversation.response.done' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    usage: ConversationUsageInfoSchema,
  },
  { ref: 'ResponseDoneEvent', additionalProperties: false },
)

export type ResponseDoneEvent = Static<typeof ResponseDoneEventSchema>

export const ResponseErrorEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation.response.error', { default: 'conversation.response.error' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    message: Type.String(),
    code: Type.Integer(),
  },
  { ref: 'ResponseErrorEvent', additionalProperties: false },
)

export type ResponseErrorEvent = Static<typeof ResponseErrorEventSchema>

export const ResponseStartedEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation.response.started', { default: 'conversation.response.started' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    conversation_id: Type.String(),
  },
  { ref: 'ResponseStartedEvent', additionalProperties: false },
)

export type ResponseStartedEvent = Static<typeof ResponseStartedEventSchema>

export const SSETypesSchema = Type.Union(
  [
    Type.Literal('conversation.response.started'),
    Type.Literal('conversation.response.done'),
    Type.Literal('conversation.response.error'),
    Type.Literal('message.output.delta'),
    Type.Literal('tool.execution.started'),
    Type.Literal('tool.execution.delta'),
    Type.Literal('tool.execution.done'),
    Type.Literal('agent.handoff.started'),
    Type.Literal('agent.handoff.done'),
    Type.Literal('function.call.delta'),
  ],
  {
    ref: 'SSETypes',
    description: 'Server side events sent when streaming a conversation response.',
  },
)

export type SSETypes = Static<typeof SSETypesSchema>

export const ToolExecutionDeltaEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('tool.execution.delta', { default: 'tool.execution.delta' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    name: Type.Union([BuiltInConnectorsSchema, Type.String()]),
    arguments: Type.String(),
  },
  { ref: 'ToolExecutionDeltaEvent', additionalProperties: false },
)

export type ToolExecutionDeltaEvent = Static<typeof ToolExecutionDeltaEventSchema>

export const ToolExecutionDoneEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('tool.execution.done', { default: 'tool.execution.done' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    name: Type.Union([BuiltInConnectorsSchema, Type.String()]),
    info: Type.Optional(ToolExecutionInfoSchema),
  },
  { ref: 'ToolExecutionDoneEvent', additionalProperties: false },
)

export type ToolExecutionDoneEvent = Static<typeof ToolExecutionDoneEventSchema>

export const ToolExecutionStartedEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('tool.execution.started', { default: 'tool.execution.started' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    output_index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.String(),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    name: Type.Union([BuiltInConnectorsSchema, Type.String()]),
    arguments: Type.String(),
  },
  { ref: 'ToolExecutionStartedEvent', additionalProperties: false },
)

export type ToolExecutionStartedEvent = Static<typeof ToolExecutionStartedEventSchema>

export const ConversationEventsSchema = Type.Object(
  {
    event: SSETypesSchema,
    data: Type.Union([
      Type.Intersect([
        ResponseStartedEventSchema,
        Type.Object({ type: Type.Literal('conversation.response.started') }),
      ]),
      Type.Intersect([
        ResponseDoneEventSchema,
        Type.Object({ type: Type.Literal('conversation.response.done') }),
      ]),
      Type.Intersect([
        ResponseErrorEventSchema,
        Type.Object({ type: Type.Literal('conversation.response.error') }),
      ]),
      Type.Intersect([
        ToolExecutionStartedEventSchema,
        Type.Object({ type: Type.Literal('tool.execution.started') }),
      ]),
      Type.Intersect([
        ToolExecutionDeltaEventSchema,
        Type.Object({ type: Type.Literal('tool.execution.delta') }),
      ]),
      Type.Intersect([
        ToolExecutionDoneEventSchema,
        Type.Object({ type: Type.Literal('tool.execution.done') }),
      ]),
      Type.Intersect([
        MessageOutputEventSchema,
        Type.Object({ type: Type.Literal('message.output.delta') }),
      ]),
      Type.Intersect([
        FunctionCallEventSchema,
        Type.Object({ type: Type.Literal('function.call.delta') }),
      ]),
      Type.Intersect([
        AgentHandoffStartedEventSchema,
        Type.Object({ type: Type.Literal('agent.handoff.started') }),
      ]),
      Type.Intersect([
        AgentHandoffDoneEventSchema,
        Type.Object({ type: Type.Literal('agent.handoff.done') }),
      ]),
    ]),
  },
  { ref: 'ConversationEvents' },
)

export type ConversationEvents = Static<typeof ConversationEventsSchema>

export const ConversationStreamRequestSchema = Type.Intersect(
  [
    ConversationRequestBaseSchema,
    Type.Object({ stream: Type.Optional(Type.Literal(true, { default: true })) }),
  ],
  { ref: 'ConversationStreamRequest' },
)

export type ConversationStreamRequest = Static<typeof ConversationStreamRequestSchema>

export const ConversationAppendStreamRequestSchema = Type.Intersect(
  [
    AppendConversationRequestSchema,
    Type.Object({ stream: Type.Optional(Type.Literal(true, { default: true })) }),
  ],
  { ref: 'ConversationAppendStreamRequest' },
)

export type ConversationAppendStreamRequest = Static<typeof ConversationAppendStreamRequestSchema>

export const ConversationRestartStreamRequestSchema = Type.Intersect(
  [
    RestartConversationRequestSchema,
    Type.Object({ stream: Type.Optional(Type.Literal(true, { default: true })) }),
  ],
  { ref: 'ConversationRestartStreamRequest' },
)

export type ConversationRestartStreamRequest = Static<typeof ConversationRestartStreamRequestSchema>

export const FilePurposeSchema = Type.Union(
  [
    Type.Literal('fine-tune'),
    Type.Literal('batch'),
    Type.Literal('ocr'),
    Type.Literal('agentic_safety'),
  ],
  { ref: 'FilePurpose' },
)

export type FilePurpose = Static<typeof FilePurposeSchema>

export const FileVisibilitySchema = Type.Union([Type.Literal('workspace'), Type.Literal('user')], {
  ref: 'FileVisibility',
})

export type FileVisibility = Static<typeof FileVisibilitySchema>

export const SampleTypeSchema = Type.Union(
  [
    Type.Literal('pretrain'),
    Type.Literal('instruct'),
    Type.Literal('batch_request'),
    Type.Literal('batch_result'),
    Type.Literal('batch_error'),
  ],
  { ref: 'SampleType' },
)

export type SampleType = Static<typeof SampleTypeSchema>

export const SourceSchema = Type.Union(
  [Type.Literal('upload'), Type.Literal('repository'), Type.Literal('mistral')],
  { ref: 'Source' },
)

export type Source = Static<typeof SourceSchema>

export const FileSchemaSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
    object: Type.String({
      description: 'The object type, which is always "file".',
      examples: ['file'],
    }),
    bytes: Type.Integer({ description: 'The size of the file, in bytes.', examples: [13000] }),
    created_at: Type.Integer({
      description: 'The UNIX timestamp (in seconds) of the event.',
      examples: [1716963433],
    }),
    filename: Type.String({
      description: 'The name of the uploaded file.',
      examples: ['files_upload.jsonl'],
    }),
    purpose: FilePurposeSchema,
    sample_type: SampleTypeSchema,
    num_lines: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mimetype: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: SourceSchema,
    signature: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expires_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    visibility: Type.Optional(Type.Union([FileVisibilitySchema, Type.Null()])),
  },
  { ref: 'FileSchema' },
)

export type FileSchema = Static<typeof FileSchemaSchema>

export const FTClassifierLossFunctionSchema = Type.Union(
  [Type.Literal('single_class'), Type.Literal('multi_class')],
  { ref: 'FTClassifierLossFunction' },
)

export type FTClassifierLossFunction = Static<typeof FTClassifierLossFunctionSchema>

export const BatchJobStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TIMEOUT_EXCEEDED'),
    Type.Literal('CANCELLATION_REQUESTED'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'BatchJobStatus' },
)

export type BatchJobStatus = Static<typeof BatchJobStatusSchema>

export const BatchErrorSchema = Type.Object(
  { message: Type.String(), count: Type.Optional(Type.Integer({ default: 1 })) },
  { ref: 'BatchError' },
)

export type BatchError = Static<typeof BatchErrorSchema>

export const ApiEndpointSchema = Type.Union(
  [
    Type.Literal('/v1/chat/completions'),
    Type.Literal('/v1/embeddings'),
    Type.Literal('/v1/fim/completions'),
    Type.Literal('/v1/moderations'),
    Type.Literal('/v1/chat/moderations'),
    Type.Literal('/v1/ocr'),
    Type.Literal('/v1/classifications'),
    Type.Literal('/v1/chat/classifications'),
    Type.Literal('/v1/conversations'),
    Type.Literal('/v1/audio/transcriptions'),
  ],
  { ref: 'ApiEndpoint' },
)

export type ApiEndpoint = Static<typeof ApiEndpointSchema>

export const BatchRequestSchema = Type.Object(
  { custom_id: Type.Optional(Type.Union([Type.String(), Type.Null()])), body: Type.Any() },
  { ref: 'BatchRequest' },
)

export type BatchRequest = Static<typeof BatchRequestSchema>

export const FileChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('file', { default: 'file' })),
    file_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'FileChunk', additionalProperties: false },
)

export type FileChunk = Static<typeof FileChunkSchema>

export const AudioChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('input_audio', { default: 'input_audio' })),
    input_audio: Type.Union([Type.String(), Type.String()]),
  },
  { ref: 'AudioChunk', additionalProperties: false },
)

export type AudioChunk = Static<typeof AudioChunkSchema>

export const ResourceChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('resource', { default: 'resource' })),
    uri: Type.String(),
    content: Type.Union([
      Type.Intersect([TextChunkSchema, Type.Object({ type: Type.Literal('text') })]),
      Type.Intersect([ImageURLChunkSchema, Type.Object({ type: Type.Literal('image_url') })]),
    ]),
  },
  { ref: 'ResourceChunk', additionalProperties: false },
)

export type ResourceChunk = Static<typeof ResourceChunkSchema>

export const ResourceLinkChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('resource_link', { default: 'resource_link' })),
    uri: Type.String(),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean()]),
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ResourceLinkChunk', additionalProperties: false },
)

export type ResourceLinkChunk = Static<typeof ResourceLinkChunkSchema>

export const ContentChunkSchema = Type.Union(
  [
    Type.Intersect([TextChunkSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([ImageURLChunkSchema, Type.Object({ type: Type.Literal('image_url') })]),
    Type.Intersect([DocumentURLChunkSchema, Type.Object({ type: Type.Literal('document_url') })]),
    Type.Intersect([ReferenceChunkSchema, Type.Object({ type: Type.Literal('reference') })]),
    Type.Intersect([FileChunkSchema, Type.Object({ type: Type.Literal('file') })]),
    Type.Intersect([ThinkChunkSchema, Type.Object({ type: Type.Literal('thinking') })]),
    Type.Intersect([AudioChunkSchema, Type.Object({ type: Type.Literal('input_audio') })]),
    Type.Intersect([ResourceChunkSchema, Type.Object({ type: Type.Literal('resource') })]),
    Type.Intersect([ResourceLinkChunkSchema, Type.Object({ type: Type.Literal('resource_link') })]),
  ],
  { ref: 'ContentChunk' },
)

export type ContentChunk = Static<typeof ContentChunkSchema>

export const ToolTypesSchema = Type.Literal('function', { ref: 'ToolTypes' })

export type ToolTypes = Static<typeof ToolTypesSchema>

export const FunctionCallSchema = Type.Object(
  { name: Type.String(), arguments: Type.Union([Type.Any(), Type.String()]) },
  { ref: 'FunctionCall', additionalProperties: false },
)

export type FunctionCall = Static<typeof FunctionCallSchema>

export const ToolCallSchema = Type.Object(
  {
    type: Type.Optional(Type.Intersect([ToolTypesSchema], { default: 'function' })),
    function: FunctionCallSchema,
    index: Type.Optional(Type.Integer({ default: 0 })),
    id: Type.Optional(Type.String()),
  },
  { ref: 'ToolCall', additionalProperties: false },
)

export type ToolCall = Static<typeof ToolCallSchema>

export const AssistantMessageSchema = Type.Object(
  {
    role: Type.Optional(Type.Literal('assistant', { default: 'assistant' })),
    content: Type.Optional(
      Type.Union([Type.String(), Type.Null(), Type.Array(ContentChunkSchema)]),
    ),
    tool_calls: Type.Optional(Type.Union([Type.Array(ToolCallSchema), Type.Null()])),
    prefix: Type.Optional(
      Type.Boolean({
        description:
          'Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message.',
        default: false,
      }),
    ),
  },
  { ref: 'AssistantMessage', additionalProperties: false },
)

export type AssistantMessage = Static<typeof AssistantMessageSchema>

export const SystemMessageContentChunksSchema = Type.Union(
  [
    Type.Intersect([TextChunkSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([ThinkChunkSchema, Type.Object({ type: Type.Literal('thinking') })]),
  ],
  { ref: 'SystemMessageContentChunks' },
)

export type SystemMessageContentChunks = Static<typeof SystemMessageContentChunksSchema>

export const SystemMessageSchema = Type.Object(
  {
    role: Type.Optional(Type.Literal('system', { default: 'system' })),
    content: Type.Union([Type.String(), Type.Array(SystemMessageContentChunksSchema)]),
  },
  { ref: 'SystemMessage', additionalProperties: false },
)

export type SystemMessage = Static<typeof SystemMessageSchema>

export const UserMessageSchema = Type.Object(
  {
    role: Type.Optional(Type.Literal('user', { default: 'user' })),
    content: Type.Union([Type.String(), Type.Null(), Type.Array(ContentChunkSchema)]),
  },
  { ref: 'UserMessage', additionalProperties: false },
)

export type UserMessage = Static<typeof UserMessageSchema>

export const ToolMessageSchema = Type.Object(
  {
    role: Type.Optional(Type.Literal('tool', { default: 'tool' })),
    content: Type.Union([Type.String(), Type.Null(), Type.Array(ContentChunkSchema)]),
    tool_call_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ToolMessage', additionalProperties: false },
)

export type ToolMessage = Static<typeof ToolMessageSchema>

export const ToolSchema = Type.Object(
  {
    type: Type.Optional(Type.Intersect([ToolTypesSchema], { default: 'function' })),
    function: FunctionSchema,
  },
  { ref: 'Tool', additionalProperties: false },
)

export type Tool = Static<typeof ToolSchema>

export const FunctionNameSchema = Type.Object(
  { name: Type.String() },
  {
    ref: 'FunctionName',
    additionalProperties: false,
    description: 'this restriction of `Function` is used to select a specific function to call',
  },
)

export type FunctionName = Static<typeof FunctionNameSchema>

export const NamedToolChoiceSchema = Type.Object(
  {
    type: Type.Optional(Type.Intersect([ToolTypesSchema], { default: 'function' })),
    function: FunctionNameSchema,
  },
  { ref: 'NamedToolChoice', additionalProperties: false },
)

export type NamedToolChoice = Static<typeof NamedToolChoiceSchema>

export const MistralPromptModeSchema = Type.Literal('reasoning', {
  ref: 'MistralPromptMode',
  description:
    'Available options to the prompt_mode argument on the chat completion endpoint.\nValues represent high-level intent. Assignment to actual SPs is handled internally.\nSystem prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc.',
})

export type MistralPromptMode = Static<typeof MistralPromptModeSchema>

export const RequestedServiceTierSchema = Type.Union(
  [
    Type.Literal('auto'),
    Type.Literal('priority'),
    Type.Literal('fast'),
    Type.Literal('standard_only'),
  ],
  { ref: 'RequestedServiceTier' },
)

export type RequestedServiceTier = Static<typeof RequestedServiceTierSchema>

export const ChatCompletionRequestSchema = Type.Object(
  {
    model: Type.String({
      description:
        'ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions.',
      examples: ['mistral-large-latest'],
    }),
    temperature: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1.5 }), Type.Null()], {
        description:
          'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
      }),
    ),
    top_p: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()], {
        description:
          'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
      }),
    ),
    max_tokens: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description:
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    stop: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()], {
        description:
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      }),
    ),
    random_seed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()], {
        description:
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      }),
    ),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    messages: Type.Array(
      Type.Union([
        Type.Intersect([SystemMessageSchema, Type.Object({ role: Type.Literal('system') })]),
        Type.Intersect([UserMessageSchema, Type.Object({ role: Type.Literal('user') })]),
        Type.Intersect([AssistantMessageSchema, Type.Object({ role: Type.Literal('assistant') })]),
        Type.Intersect([ToolMessageSchema, Type.Object({ role: Type.Literal('tool') })]),
      ]),
      {
        description:
          'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
        examples: [
          [
            {
              role: 'user',
              content: 'Who is the best French painter? Answer in one short sentence.',
            },
          ],
        ],
      },
    ),
    response_format: Type.Optional(ResponseFormatSchema),
    tools: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([ToolSchema, Type.Object({ type: Type.Literal('function') })]),
              Type.Intersect([
                ImageGenerationToolSchema,
                Type.Object({ type: Type.Literal('image_generation') }),
              ]),
              Type.Intersect([
                DocumentLibraryToolSchema,
                Type.Object({ type: Type.Literal('document_library') }),
              ]),
              Type.Intersect([
                CustomConnectorSchema,
                Type.Object({ type: Type.Literal('connector') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        {
          description:
            'A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for.',
        },
      ),
    ),
    tool_choice: Type.Optional(
      Type.Union([ToolChoiceEnumSchema, NamedToolChoiceSchema], {
        description:
          'Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool.',
        default: 'auto',
      }),
    ),
    presence_penalty: Type.Optional(
      Type.Union([Type.Number({ minimum: -2, maximum: 2 }), Type.Null()], {
        description:
          'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
      }),
    ),
    frequency_penalty: Type.Optional(
      Type.Union([Type.Number({ minimum: -2, maximum: 2 }), Type.Null()], {
        description:
          'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
      }),
    ),
    min_tokens: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    repetition_penalty: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2 }), Type.Null()]),
    ),
    top_k: Type.Optional(Type.Union([Type.Integer({ minimum: -1 }), Type.Null()])),
    logprobs: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    top_logprobs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    prompt_logprobs: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    top_prompt_logprobs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    n: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1 }), Type.Null()], {
        description:
          'Number of completions to return for each request, input tokens are only billed once.',
      }),
    ),
    prediction: Type.Optional(PredictionSchema),
    parallel_tool_calls: Type.Optional(
      Type.Boolean({
        description:
          'Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel.',
        default: true,
      }),
    ),
    reasoning_effort: Type.Optional(Type.Union([ReasoningEffortSchema, Type.Null()])),
    prompt_mode: Type.Optional(
      Type.Union([MistralPromptModeSchema, Type.Null()], {
        description:
          'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
      }),
    ),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    prompt_cache_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    service_tier: Type.Optional(
      Type.Union([RequestedServiceTierSchema, Type.Null()], {
        description:
          'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
      }),
    ),
    safe_prompt: Type.Optional(
      Type.Boolean({
        description: 'Whether to inject a safety prompt before all conversations.',
        default: false,
      }),
    ),
  },
  { ref: 'ChatCompletionRequest', additionalProperties: false },
)

export type ChatCompletionRequest = Static<typeof ChatCompletionRequestSchema>

export const ChatModerationRequestSchema = Type.Object(
  {
    input: Type.Union(
      [
        Type.Array(
          Type.Union([
            Type.Intersect([SystemMessageSchema, Type.Object({ role: Type.Literal('system') })]),
            Type.Intersect([UserMessageSchema, Type.Object({ role: Type.Literal('user') })]),
            Type.Intersect([
              AssistantMessageSchema,
              Type.Object({ role: Type.Literal('assistant') }),
            ]),
            Type.Intersect([ToolMessageSchema, Type.Object({ role: Type.Literal('tool') })]),
          ]),
        ),
        Type.Array(
          Type.Array(
            Type.Union([
              Type.Intersect([SystemMessageSchema, Type.Object({ role: Type.Literal('system') })]),
              Type.Intersect([UserMessageSchema, Type.Object({ role: Type.Literal('user') })]),
              Type.Intersect([
                AssistantMessageSchema,
                Type.Object({ role: Type.Literal('assistant') }),
              ]),
              Type.Intersect([ToolMessageSchema, Type.Object({ role: Type.Literal('tool') })]),
            ]),
          ),
        ),
      ],
      { description: 'Chat to classify.' },
    ),
    model: Type.String(),
  },
  { ref: 'ChatModerationRequest', additionalProperties: false },
)

export type ChatModerationRequest = Static<typeof ChatModerationRequestSchema>

export const ClassificationRequestSchema = Type.Object(
  {
    model: Type.String({
      description: 'ID of the model to use.',
      examples: ['mistral-moderation-latest'],
    }),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    input: Type.Union([Type.String(), Type.Array(Type.String())], {
      description: 'Text to classify.',
    }),
  },
  { ref: 'ClassificationRequest', additionalProperties: false },
)

export type ClassificationRequest = Static<typeof ClassificationRequestSchema>

export const EmbeddingDtypeSchema = Type.Union(
  [
    Type.Literal('float'),
    Type.Literal('int8'),
    Type.Literal('uint8'),
    Type.Literal('binary'),
    Type.Literal('ubinary'),
  ],
  { ref: 'EmbeddingDtype' },
)

export type EmbeddingDtype = Static<typeof EmbeddingDtypeSchema>

export const EncodingFormatSchema = Type.Union([Type.Literal('float'), Type.Literal('base64')], {
  ref: 'EncodingFormat',
})

export type EncodingFormat = Static<typeof EncodingFormatSchema>

export const EmbeddingInputSchema = Type.Union(
  [Type.String(), ImageURLChunkSchema, AudioChunkSchema],
  { ref: 'EmbeddingInput' },
)

export type EmbeddingInput = Static<typeof EmbeddingInputSchema>

export const EmbeddingRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'ID of the model to use.', examples: ['mistral-embed'] }),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    output_dimension: Type.Optional(
      Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()], {
        description:
          'The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used.',
      }),
    ),
    output_dtype: Type.Optional(Type.Intersect([EmbeddingDtypeSchema], { default: 'float' })),
    encoding_format: Type.Optional(Type.Intersect([EncodingFormatSchema], { default: 'float' })),
    input: Type.Union(
      [
        Type.String(),
        ImageURLChunkSchema,
        AudioChunkSchema,
        Type.Array(Type.String()),
        Type.Array(EmbeddingInputSchema, { minItems: 1 }),
      ],
      {
        description: 'Text to embed.',
        examples: [['Embed this sentence.', 'As well as this one.']],
      },
    ),
  },
  { ref: 'EmbeddingRequest', additionalProperties: false },
)

export type EmbeddingRequest = Static<typeof EmbeddingRequestSchema>

export const FIMCompletionRequestSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description: 'ID of the model with FIM to use.',
        examples: ['codestral-latest'],
        default: 'codestral-2404',
      }),
    ),
    temperature: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1.5 }), Type.Null()], {
        description:
          'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
      }),
    ),
    top_p: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()], {
        description:
          'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
      }),
    ),
    max_tokens: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description:
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    stop: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()], {
        description:
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      }),
    ),
    random_seed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()], {
        description:
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      }),
    ),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    prompt: Type.String({ description: 'The text/code to complete.', examples: ['def'] }),
    suffix: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`.',
        examples: ['return a+b'],
        default: '',
      }),
    ),
    min_tokens: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description: 'The minimum number of tokens to generate in the completion.',
      }),
    ),
    prompt_cache_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FIMCompletionRequest', additionalProperties: false },
)

export type FIMCompletionRequest = Static<typeof FIMCompletionRequestSchema>

export const ModerationRequestSchema = Type.Object(
  {
    model: Type.String({
      description: 'ID of the model to use.',
      examples: ['mistral-moderation-latest'],
    }),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    queries: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String(), { minProperties: 1 }), Type.Null()], {
        description: 'Named moderation queries to evaluate.',
      }),
    ),
    input: Type.Union([Type.String(), Type.Array(Type.String())], {
      description: 'Text to moderate.',
    }),
  },
  { ref: 'ModerationRequest', additionalProperties: false },
)

export type ModerationRequest = Static<typeof ModerationRequestSchema>

export const OCRBlockConfidenceScoresSchema = Type.Object(
  {
    average_content_confidence_score: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
        description:
          "Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry).",
      }),
    ),
    minimum_content_confidence_score: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
        description:
          'Minimum per-word content confidence in the block. None when the block has no textual content.',
      }),
    ),
    block_type_confidence_score: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()], {
        description:
          "Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located.",
      }),
    ),
  },
  {
    ref: 'OCRBlockConfidenceScores',
    description:
      "Per-block confidence scores, computed per-word from model logprobs.\n\nAll fields ``None`` when the block couldn't be scored.\nIndividual fields ``None`` when that signal is absent — e.g. an image-only block has\nno caption, so content scores are ``None``.",
  },
)

export type OCRBlockConfidenceScores = Static<typeof OCRBlockConfidenceScoresSchema>

export const OCRAsideTextBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('aside_text', { default: 'aside_text' })),
  },
  { ref: 'OCRAsideTextBlock' },
)

export type OCRAsideTextBlock = Static<typeof OCRAsideTextBlockSchema>

export const OCRCaptionBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('caption', { default: 'caption' })),
  },
  { ref: 'OCRCaptionBlock' },
)

export type OCRCaptionBlock = Static<typeof OCRCaptionBlockSchema>

export const OCRCodeBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('code', { default: 'code' })),
  },
  { ref: 'OCRCodeBlock' },
)

export type OCRCodeBlock = Static<typeof OCRCodeBlockSchema>

export const OCRConfidenceScoreSchema = Type.Object(
  {
    text: Type.String({ description: 'The word or text segment' }),
    confidence: Type.Number({ minimum: 0, maximum: 1, description: 'Confidence score (0-1)' }),
    start_index: Type.Integer({
      minimum: 0,
      description: 'Start index of the text in the page markdown string',
    }),
  },
  { ref: 'OCRConfidenceScore', description: 'Confidence score for a token or word in OCR output.' },
)

export type OCRConfidenceScore = Static<typeof OCRConfidenceScoreSchema>

export const OCREquationBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('equation', { default: 'equation' })),
  },
  { ref: 'OCREquationBlock' },
)

export type OCREquationBlock = Static<typeof OCREquationBlockSchema>

export const OCRFooterBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('footer', { default: 'footer' })),
  },
  { ref: 'OCRFooterBlock' },
)

export type OCRFooterBlock = Static<typeof OCRFooterBlockSchema>

export const OCRHeaderBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('header', { default: 'header' })),
  },
  { ref: 'OCRHeaderBlock' },
)

export type OCRHeaderBlock = Static<typeof OCRHeaderBlockSchema>

export const OCRImageBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('image', { default: 'image' })),
    image_id: Type.String({
      description: 'References the corresponding entry in OCRPageObject.images',
    }),
  },
  { ref: 'OCRImageBlock' },
)

export type OCRImageBlock = Static<typeof OCRImageBlockSchema>

export const OCRImageObjectSchema = Type.Object(
  {
    id: Type.String({ description: 'Image ID for extracted image in a page' }),
    top_left_x: Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
      description: 'X coordinate of top-left corner of the extracted image',
    }),
    top_left_y: Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
      description: 'Y coordinate of top-left corner of the extracted image',
    }),
    bottom_right_x: Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
      description: 'X coordinate of bottom-right corner of the extracted image',
    }),
    bottom_right_y: Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
      description: 'Y coordinate of bottom-right corner of the extracted image',
    }),
    image_base64: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Base64 string of the extracted image',
      }),
    ),
    image_annotation: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Annotation of the extracted image in json str',
      }),
    ),
  },
  { ref: 'OCRImageObject' },
)

export type OCRImageObject = Static<typeof OCRImageObjectSchema>

export const OCRListBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('list', { default: 'list' })),
  },
  { ref: 'OCRListBlock' },
)

export type OCRListBlock = Static<typeof OCRListBlockSchema>

export const OCRPageConfidenceScoresSchema = Type.Object(
  {
    word_confidence_scores: Type.Optional(
      Type.Array(OCRConfidenceScoreSchema, {
        description: "Word-level confidence scores (populated only for 'word' granularity)",
      }),
    ),
    average_page_confidence_score: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Average confidence score for the page',
    }),
    minimum_page_confidence_score: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Minimum confidence score for the page',
    }),
  },
  {
    ref: 'OCRPageConfidenceScores',
    description:
      "Confidence scores for an OCR page at various granularities.\n\nNote on page-level stats:\n- For 'page' and 'block' granularity: average/minimum are computed from per-token\n  exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.\n  Per-block scores are attached to response blocks separately for 'block' granularity.\n- For 'word' granularity: average/minimum are computed from per-word confidence, where\n  each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the\n  word's subword tokens. ``word_confidence_scores`` is populated.\n- For 'token' granularity (internal): average/minimum are computed from\n  ``token_scores``; ``token_scores`` is populated.",
  },
)

export type OCRPageConfidenceScores = Static<typeof OCRPageConfidenceScoresSchema>

export const OCRPageDimensionsSchema = Type.Object(
  {
    dpi: Type.Integer({ minimum: 0, description: 'Dots per inch of the page-image' }),
    height: Type.Integer({ minimum: 0, description: 'Height of the image in pixels' }),
    width: Type.Integer({ minimum: 0, description: 'Width of the image in pixels' }),
  },
  { ref: 'OCRPageDimensions' },
)

export type OCRPageDimensions = Static<typeof OCRPageDimensionsSchema>

export const OCRTableObjectSchema = Type.Object(
  {
    id: Type.String({ description: 'Table ID for extracted table in a page' }),
    content: Type.String({ description: 'Content of the table in the given format' }),
    format: Type.Union([Type.Literal('markdown'), Type.Literal('html')], {
      description: 'Format of the table',
    }),
    word_confidence_scores: Type.Optional(
      Type.Union([Type.Array(OCRConfidenceScoreSchema), Type.Null()], {
        description:
          "Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'.",
      }),
    ),
  },
  { ref: 'OCRTableObject' },
)

export type OCRTableObject = Static<typeof OCRTableObjectSchema>

export const OCRTextBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('text', { default: 'text' })),
  },
  { ref: 'OCRTextBlock' },
)

export type OCRTextBlock = Static<typeof OCRTextBlockSchema>

export const OCRTableBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('table', { default: 'table' })),
    table_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'References the corresponding entry in OCRPageObject.tables, when tables are extracted',
      }),
    ),
  },
  { ref: 'OCRTableBlock' },
)

export type OCRTableBlock = Static<typeof OCRTableBlockSchema>

export const OCRTitleBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('title', { default: 'title' })),
  },
  { ref: 'OCRTitleBlock' },
)

export type OCRTitleBlock = Static<typeof OCRTitleBlockSchema>

export const OCRReferencesBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('references', { default: 'references' })),
  },
  { ref: 'OCRReferencesBlock' },
)

export type OCRReferencesBlock = Static<typeof OCRReferencesBlockSchema>

export const OCRSignatureBlockSchema = Type.Object(
  {
    top_left_x: Type.Integer({ minimum: 0 }),
    top_left_y: Type.Integer({ minimum: 0 }),
    bottom_right_x: Type.Integer({ minimum: 0 }),
    bottom_right_y: Type.Integer({ minimum: 0 }),
    content: Type.String({ description: 'Text/markdown/html content of this block' }),
    confidence_scores: Type.Optional(
      Type.Union([OCRBlockConfidenceScoresSchema, Type.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: Type.Optional(Type.Literal('signature', { default: 'signature' })),
  },
  {
    ref: 'OCRSignatureBlock',
    description: 'Signature region. ``content`` is the transcribed name when legible, else ``""``.',
  },
)

export type OCRSignatureBlock = Static<typeof OCRSignatureBlockSchema>

export const OCRPageObjectSchema = Type.Object(
  {
    index: Type.Integer({
      minimum: 0,
      description: 'The page index in a pdf document starting from 0',
    }),
    markdown: Type.String({ description: 'The markdown string response of the page' }),
    images: Type.Array(OCRImageObjectSchema, {
      description: 'List of all extracted images in the page',
    }),
    tables: Type.Optional(
      Type.Array(OCRTableObjectSchema, { description: 'List of all extracted tables in the page' }),
    ),
    hyperlinks: Type.Optional(
      Type.Array(Type.String(), { description: 'List of all hyperlinks in the page' }),
    ),
    header: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Header of the page' }),
    ),
    footer: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Footer of the page' }),
    ),
    dimensions: Type.Union([OCRPageDimensionsSchema, Type.Null()], {
      description: "The dimensions of the PDF Page's screenshot image",
    }),
    confidence_scores: Type.Optional(
      Type.Union([OCRPageConfidenceScoresSchema, Type.Null()], {
        description:
          'Confidence scores for the OCR page (populated when confidence_scores_granularity is set)',
      }),
    ),
    blocks: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([OCRTextBlockSchema, Type.Object({ type: Type.Literal('text') })]),
              Type.Intersect([OCRListBlockSchema, Type.Object({ type: Type.Literal('list') })]),
              Type.Intersect([OCRImageBlockSchema, Type.Object({ type: Type.Literal('image') })]),
              Type.Intersect([OCRTableBlockSchema, Type.Object({ type: Type.Literal('table') })]),
              Type.Intersect([OCRTitleBlockSchema, Type.Object({ type: Type.Literal('title') })]),
              Type.Intersect([
                OCREquationBlockSchema,
                Type.Object({ type: Type.Literal('equation') }),
              ]),
              Type.Intersect([
                OCRCaptionBlockSchema,
                Type.Object({ type: Type.Literal('caption') }),
              ]),
              Type.Intersect([OCRCodeBlockSchema, Type.Object({ type: Type.Literal('code') })]),
              Type.Intersect([
                OCRReferencesBlockSchema,
                Type.Object({ type: Type.Literal('references') }),
              ]),
              Type.Intersect([
                OCRAsideTextBlockSchema,
                Type.Object({ type: Type.Literal('aside_text') }),
              ]),
              Type.Intersect([OCRHeaderBlockSchema, Type.Object({ type: Type.Literal('header') })]),
              Type.Intersect([OCRFooterBlockSchema, Type.Object({ type: Type.Literal('footer') })]),
              Type.Intersect([
                OCRSignatureBlockSchema,
                Type.Object({ type: Type.Literal('signature') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        {
          description:
            'Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True)',
        },
      ),
    ),
  },
  { ref: 'OCRPageObject' },
)

export type OCRPageObject = Static<typeof OCRPageObjectSchema>

export const OCRRequestSchema = Type.Object(
  {
    model: Type.Union([Type.String(), Type.Null()]),
    document: Type.Union([FileChunkSchema, DocumentURLChunkSchema, ImageURLChunkSchema], {
      description: 'Document to run OCR on',
    }),
    pages: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.Integer()), Type.Null()], {
        description:
          "Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0.",
      }),
    ),
    include_image_base64: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], { description: 'Include image URLs in response' }),
    ),
    image_limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], { description: 'Max images to extract' }),
    ),
    image_min_size: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Minimum height and width of image to extract',
      }),
    ),
    bbox_annotation_format: Type.Optional(
      Type.Union([ResponseFormatSchema, Type.Null()], {
        description:
          'Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field',
      }),
    ),
    document_annotation_format: Type.Optional(
      Type.Union([ResponseFormatSchema, Type.Null()], {
        description:
          'Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field',
      }),
    ),
    document_annotation_prompt: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided.',
      }),
    ),
    table_format: Type.Optional(
      Type.Union([Type.Union([Type.Literal('markdown'), Type.Literal('html')]), Type.Null()]),
    ),
    extract_header: Type.Optional(
      Type.Boolean({
        description:
          "Extract the page header into the response's `header` field and remove it from the markdown content",
        default: false,
      }),
    ),
    extract_footer: Type.Optional(
      Type.Boolean({
        description:
          "Extract the page footer into the response's `footer` field and remove it from the markdown content",
        default: false,
      }),
    ),
    include_blocks: Type.Optional(
      Type.Boolean({
        description: 'Return paragraph-level bounding boxes for all content blocks in the response',
        default: true,
      }),
    ),
    confidence_scores_granularity: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.Literal('word'), Type.Literal('page'), Type.Literal('block')]),
          Type.Null(),
        ],
        {
          description:
            "Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small.",
        },
      ),
    ),
  },
  { ref: 'OCRRequest', additionalProperties: false },
)

export type OCRRequest = Static<typeof OCRRequestSchema>

export const OCRUsageInfoSchema = Type.Object(
  {
    pages_processed: Type.Integer({ minimum: 0, description: 'Number of pages processed' }),
    doc_size_bytes: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], { description: 'Document size in bytes' }),
    ),
  },
  { ref: 'OCRUsageInfo' },
)

export type OCRUsageInfo = Static<typeof OCRUsageInfoSchema>

export const OCRResponseSchema = Type.Object(
  {
    pages: Type.Array(OCRPageObjectSchema, { description: 'List of OCR info for pages.' }),
    model: Type.String({ description: 'The model used to generate the OCR.' }),
    document_annotation: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Formatted response in the request_format if provided in json str',
      }),
    ),
    usage_info: OCRUsageInfoSchema,
  },
  { ref: 'OCRResponse' },
)

export type OCRResponse = Static<typeof OCRResponseSchema>

export const PromptTokensDetailsSchema = Type.Object(
  {
    cached_tokens: Type.Optional(Type.Integer({ default: 0 })),
    audio_tokens: Type.Optional(Type.Integer({ default: 0 })),
  },
  {
    ref: 'PromptTokensDetails',
    additionalProperties: false,
    description: 'Token usage details for the prompt.',
  },
)

export type PromptTokensDetails = Static<typeof PromptTokensDetailsSchema>

export const TranscriptionSegmentChunkSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('transcription_segment', { default: 'transcription_segment' }),
    ),
    text: Type.String(),
    start: Type.Union([Type.Number(), Type.Null()]),
    end: Type.Union([Type.Number(), Type.Null()]),
    score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    speaker_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TranscriptionSegmentChunk', additionalProperties: false },
)

export type TranscriptionSegmentChunk = Static<typeof TranscriptionSegmentChunkSchema>

export const UsageInfoSchema = Type.Object(
  {
    prompt_tokens: Type.Optional(Type.Integer({ default: 0 })),
    completion_tokens: Type.Optional(Type.Integer({ default: 0 })),
    total_tokens: Type.Optional(Type.Integer({ default: 0 })),
    prompt_audio_seconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    prompt_tokens_details: Type.Optional(Type.Union([PromptTokensDetailsSchema, Type.Null()])),
    service_tier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The service tier at which the request was processed: standard or priority.',
      }),
    ),
  },
  { ref: 'UsageInfo', additionalProperties: false },
)

export type UsageInfo = Static<typeof UsageInfoSchema>

export const TranscriptionResponseSchema = Type.Object(
  {
    model: Type.String(),
    text: Type.String(),
    language: Type.Union([
      Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }),
      Type.Null(),
    ]),
    segments: Type.Optional(Type.Array(TranscriptionSegmentChunkSchema)),
    usage: UsageInfoSchema,
  },
  { ref: 'TranscriptionResponse', additionalProperties: false },
)

export type TranscriptionResponse = Static<typeof TranscriptionResponseSchema>

export const FileSchema = Type.String({
  ref: 'File',
  description:
    'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
})

export type File = Static<typeof FileSchema>

export const TimestampGranularitySchema = Type.Union(
  [Type.Literal('segment'), Type.Literal('word')],
  { ref: 'TimestampGranularity' },
)

export type TimestampGranularity = Static<typeof TimestampGranularitySchema>

export const AudioTranscriptionRequestSchema = Type.Object(
  {
    model: Type.String({
      description: 'ID of the model to be used.',
      examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
    }),
    file: Type.Optional(Type.Union([FileSchema, Type.Null()], { default: null })),
    file_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
        description: 'Url of a file to be transcribed',
        default: null,
      }),
    ),
    file_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ID of a file uploaded to /v1/files',
        default: null,
      }),
    ),
    language: Type.Optional(
      Type.Union([Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), Type.Null()], {
        description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
        default: null,
      }),
    ),
    temperature: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    stream: Type.Optional(Type.Literal(false, { default: false })),
    diarize: Type.Optional(Type.Boolean({ default: false })),
    context_bias: Type.Optional(Type.Array(Type.String(), { default: [] })),
    speaker_references: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      }),
    ),
    timestamp_granularities: Type.Optional(
      Type.Array(TimestampGranularitySchema, {
        description: 'Granularities of timestamps to include in the response.',
      }),
    ),
  },
  { ref: 'AudioTranscriptionRequest' },
)

export type AudioTranscriptionRequest = Static<typeof AudioTranscriptionRequestSchema>

export const AudioTranscriptionRequestStreamSchema = Type.Object(
  {
    model: Type.String(),
    file: Type.Optional(Type.Union([FileSchema, Type.Null()], { default: null })),
    file_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
        description: 'Url of a file to be transcribed',
        default: null,
      }),
    ),
    file_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ID of a file uploaded to /v1/files',
        default: null,
      }),
    ),
    language: Type.Optional(
      Type.Union([Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), Type.Null()], {
        description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
        default: null,
      }),
    ),
    temperature: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    stream: Type.Optional(Type.Literal(true, { default: true })),
    diarize: Type.Optional(Type.Boolean({ default: false })),
    context_bias: Type.Optional(Type.Array(Type.String(), { default: [] })),
    speaker_references: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      }),
    ),
    timestamp_granularities: Type.Optional(
      Type.Array(TimestampGranularitySchema, {
        description: 'Granularities of timestamps to include in the response.',
      }),
    ),
  },
  { ref: 'AudioTranscriptionRequestStream' },
)

export type AudioTranscriptionRequestStream = Static<typeof AudioTranscriptionRequestStreamSchema>

export const TranscriptionStreamLanguageSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('transcription.language', { default: 'transcription.language' }),
    ),
    audio_language: Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }),
  },
  { ref: 'TranscriptionStreamLanguage', additionalProperties: false },
)

export type TranscriptionStreamLanguage = Static<typeof TranscriptionStreamLanguageSchema>

export const TranscriptionStreamSegmentDeltaSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('transcription.segment', { default: 'transcription.segment' }),
    ),
    text: Type.String(),
    start: Type.Union([Type.Number(), Type.Null()]),
    end: Type.Union([Type.Number(), Type.Null()]),
    speaker_id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
  },
  { ref: 'TranscriptionStreamSegmentDelta', additionalProperties: false },
)

export type TranscriptionStreamSegmentDelta = Static<typeof TranscriptionStreamSegmentDeltaSchema>

export const TranscriptionStreamTextDeltaSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('transcription.text.delta', { default: 'transcription.text.delta' }),
    ),
    text: Type.String(),
  },
  { ref: 'TranscriptionStreamTextDelta', additionalProperties: false },
)

export type TranscriptionStreamTextDelta = Static<typeof TranscriptionStreamTextDeltaSchema>

export const TranscriptionStreamDoneSchema = Type.Object(
  {
    model: Type.String(),
    text: Type.String(),
    language: Type.Union([
      Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }),
      Type.Null(),
    ]),
    segments: Type.Optional(Type.Array(TranscriptionSegmentChunkSchema)),
    usage: UsageInfoSchema,
    type: Type.Optional(Type.Literal('transcription.done', { default: 'transcription.done' })),
  },
  { ref: 'TranscriptionStreamDone', additionalProperties: false },
)

export type TranscriptionStreamDone = Static<typeof TranscriptionStreamDoneSchema>

export const TranscriptionStreamEventTypesSchema = Type.Union(
  [
    Type.Literal('transcription.language'),
    Type.Literal('transcription.segment'),
    Type.Literal('transcription.text.delta'),
    Type.Literal('transcription.done'),
    Type.Literal('turn.start'),
    Type.Literal('turn.eager_end'),
    Type.Literal('turn.resume'),
    Type.Literal('turn.end'),
  ],
  { ref: 'TranscriptionStreamEventTypes' },
)

export type TranscriptionStreamEventTypes = Static<typeof TranscriptionStreamEventTypesSchema>

export const TurnDetectionStartEventSchema = Type.Object(
  {
    time_s: Type.Number({ minimum: 0 }),
    type: Type.Optional(Type.Literal('turn.start', { default: 'turn.start' })),
  },
  { ref: 'TurnDetectionStartEvent', additionalProperties: false },
)

export type TurnDetectionStartEvent = Static<typeof TurnDetectionStartEventSchema>

export const TurnDetectionEagerEndEventSchema = Type.Object(
  {
    time_s: Type.Number({ minimum: 0 }),
    type: Type.Optional(Type.Literal('turn.eager_end', { default: 'turn.eager_end' })),
  },
  { ref: 'TurnDetectionEagerEndEvent', additionalProperties: false },
)

export type TurnDetectionEagerEndEvent = Static<typeof TurnDetectionEagerEndEventSchema>

export const TurnDetectionResumeEventSchema = Type.Object(
  {
    time_s: Type.Number({ minimum: 0 }),
    type: Type.Optional(Type.Literal('turn.resume', { default: 'turn.resume' })),
  },
  { ref: 'TurnDetectionResumeEvent', additionalProperties: false },
)

export type TurnDetectionResumeEvent = Static<typeof TurnDetectionResumeEventSchema>

export const TurnDetectionEndReasonSchema = Type.Union(
  [Type.Literal('threshold'), Type.Literal('timeout')],
  { ref: 'TurnDetectionEndReason' },
)

export type TurnDetectionEndReason = Static<typeof TurnDetectionEndReasonSchema>

export const TurnDetectionEndEventSchema = Type.Object(
  {
    time_s: Type.Number({ minimum: 0 }),
    type: Type.Optional(Type.Literal('turn.end', { default: 'turn.end' })),
    end_reason: TurnDetectionEndReasonSchema,
  },
  { ref: 'TurnDetectionEndEvent', additionalProperties: false },
)

export type TurnDetectionEndEvent = Static<typeof TurnDetectionEndEventSchema>

export const TranscriptionStreamEventsSchema = Type.Object(
  {
    event: TranscriptionStreamEventTypesSchema,
    data: Type.Union([
      Type.Intersect([
        TranscriptionStreamTextDeltaSchema,
        Type.Object({ type: Type.Literal('transcription.text.delta') }),
      ]),
      Type.Intersect([
        TranscriptionStreamLanguageSchema,
        Type.Object({ type: Type.Literal('transcription.language') }),
      ]),
      Type.Intersect([
        TranscriptionStreamSegmentDeltaSchema,
        Type.Object({ type: Type.Literal('transcription.segment') }),
      ]),
      Type.Intersect([
        TranscriptionStreamDoneSchema,
        Type.Object({ type: Type.Literal('transcription.done') }),
      ]),
      Type.Intersect([
        TurnDetectionStartEventSchema,
        Type.Object({ type: Type.Literal('turn.start') }),
      ]),
      Type.Intersect([
        TurnDetectionEagerEndEventSchema,
        Type.Object({ type: Type.Literal('turn.eager_end') }),
      ]),
      Type.Intersect([
        TurnDetectionResumeEventSchema,
        Type.Object({ type: Type.Literal('turn.resume') }),
      ]),
      Type.Intersect([
        TurnDetectionEndEventSchema,
        Type.Object({ type: Type.Literal('turn.end') }),
      ]),
    ]),
  },
  { ref: 'TranscriptionStreamEvents', additionalProperties: false },
)

export type TranscriptionStreamEvents = Static<typeof TranscriptionStreamEventsSchema>

export const SpeechStreamAudioDeltaSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('speech.audio.delta', { default: 'speech.audio.delta' })),
    audio_data: Type.String(),
  },
  { ref: 'SpeechStreamAudioDelta', additionalProperties: false },
)

export type SpeechStreamAudioDelta = Static<typeof SpeechStreamAudioDeltaSchema>

export const SpeechStreamDoneSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('speech.audio.done', { default: 'speech.audio.done' })),
    usage: UsageInfoSchema,
  },
  { ref: 'SpeechStreamDone', additionalProperties: false },
)

export type SpeechStreamDone = Static<typeof SpeechStreamDoneSchema>

export const InstructRequestSchema = Type.Object(
  {
    messages: Type.Array(
      Type.Union([
        Type.Intersect([SystemMessageSchema, Type.Object({ role: Type.Literal('system') })]),
        Type.Intersect([UserMessageSchema, Type.Object({ role: Type.Literal('user') })]),
        Type.Intersect([AssistantMessageSchema, Type.Object({ role: Type.Literal('assistant') })]),
        Type.Intersect([ToolMessageSchema, Type.Object({ role: Type.Literal('tool') })]),
      ]),
    ),
  },
  { ref: 'InstructRequest', additionalProperties: false },
)

export type InstructRequest = Static<typeof InstructRequestSchema>

export const AgentsCompletionRequestSchema = Type.Object(
  {
    max_tokens: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description:
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    stop: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()], {
        description:
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      }),
    ),
    random_seed: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9223372036854776000 }), Type.Null()], {
        description:
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      }),
    ),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    messages: Type.Array(
      Type.Union([
        Type.Intersect([SystemMessageSchema, Type.Object({ role: Type.Literal('system') })]),
        Type.Intersect([UserMessageSchema, Type.Object({ role: Type.Literal('user') })]),
        Type.Intersect([AssistantMessageSchema, Type.Object({ role: Type.Literal('assistant') })]),
        Type.Intersect([ToolMessageSchema, Type.Object({ role: Type.Literal('tool') })]),
      ]),
      {
        description:
          'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
        examples: [
          [
            {
              role: 'user',
              content: 'Who is the best French painter? Answer in one short sentence.',
            },
          ],
        ],
      },
    ),
    response_format: Type.Optional(ResponseFormatSchema),
    tools: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([ToolSchema, Type.Object({ type: Type.Literal('function') })]),
            Type.Intersect([
              ImageGenerationToolSchema,
              Type.Object({ type: Type.Literal('image_generation') }),
            ]),
            Type.Intersect([
              DocumentLibraryToolSchema,
              Type.Object({ type: Type.Literal('document_library') }),
            ]),
            Type.Intersect([
              CustomConnectorSchema,
              Type.Object({ type: Type.Literal('connector') }),
            ]),
          ]),
        ),
        Type.Null(),
      ]),
    ),
    tool_choice: Type.Optional(
      Type.Union([ToolChoiceEnumSchema, NamedToolChoiceSchema], { default: 'auto' }),
    ),
    presence_penalty: Type.Optional(
      Type.Union([Type.Number({ minimum: -2, maximum: 2 }), Type.Null()], {
        description:
          'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
      }),
    ),
    frequency_penalty: Type.Optional(
      Type.Union([Type.Number({ minimum: -2, maximum: 2 }), Type.Null()], {
        description:
          'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
      }),
    ),
    min_tokens: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    repetition_penalty: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2 }), Type.Null()]),
    ),
    top_k: Type.Optional(Type.Union([Type.Integer({ minimum: -1 }), Type.Null()])),
    logprobs: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    top_logprobs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    prompt_logprobs: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    top_prompt_logprobs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    n: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1 }), Type.Null()], {
        description:
          'Number of completions to return for each request, input tokens are only billed once.',
      }),
    ),
    prediction: Type.Optional(PredictionSchema),
    parallel_tool_calls: Type.Optional(Type.Boolean({ default: true })),
    reasoning_effort: Type.Optional(Type.Union([ReasoningEffortSchema, Type.Null()])),
    prompt_mode: Type.Optional(
      Type.Union([MistralPromptModeSchema, Type.Null()], {
        description:
          'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
      }),
    ),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    prompt_cache_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    service_tier: Type.Optional(
      Type.Union([RequestedServiceTierSchema, Type.Null()], {
        description:
          'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
      }),
    ),
    agent_id: Type.String({ description: 'The ID of the agent to use for this completion.' }),
  },
  { ref: 'AgentsCompletionRequest', additionalProperties: false },
)

export type AgentsCompletionRequest = Static<typeof AgentsCompletionRequestSchema>

export const ChatClassificationRequestInputsSchema = Type.Union(
  [InstructRequestSchema, Type.Array(InstructRequestSchema)],
  { ref: 'ChatClassificationRequestInputs', description: 'Chat to classify' },
)

export type ChatClassificationRequestInputs = Static<typeof ChatClassificationRequestInputsSchema>

export const ChatClassificationRequestSchema = Type.Object(
  { model: Type.String(), input: ChatClassificationRequestInputsSchema },
  { ref: 'ChatClassificationRequest', additionalProperties: false },
)

export type ChatClassificationRequest = Static<typeof ChatClassificationRequestSchema>

export const ClassificationTargetResultSchema = Type.Object(
  { scores: Type.Record(Type.String(), Type.Number()) },
  { ref: 'ClassificationTargetResult' },
)

export type ClassificationTargetResult = Static<typeof ClassificationTargetResultSchema>

export const ClassificationResponseSchema = Type.Object(
  {
    id: Type.String({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] }),
    model: Type.String(),
    results: Type.Array(Type.Record(Type.String(), ClassificationTargetResultSchema)),
  },
  { ref: 'ClassificationResponse' },
)

export type ClassificationResponse = Static<typeof ClassificationResponseSchema>

export const ModerationObjectSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), { description: 'Moderation result thresholds' }),
    ),
    category_scores: Type.Optional(
      Type.Record(Type.String(), Type.Number(), { description: 'Moderation result' }),
    ),
  },
  { ref: 'ModerationObject' },
)

export type ModerationObject = Static<typeof ModerationObjectSchema>

export const ModerationResponseSchema = Type.Object(
  {
    id: Type.String({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] }),
    model: Type.String(),
    results: Type.Array(ModerationObjectSchema),
  },
  { ref: 'ModerationResponse' },
)

export type ModerationResponse = Static<typeof ModerationResponseSchema>

export const DocumentTextContentSchema = Type.Object(
  { text: Type.String() },
  { ref: 'DocumentTextContent' },
)

export type DocumentTextContent = Static<typeof DocumentTextContentSchema>

export const PaginationInfoSchema = Type.Object(
  {
    total_items: Type.Integer(),
    total_pages: Type.Integer(),
    current_page: Type.Integer(),
    page_size: Type.Integer(),
    has_more: Type.Boolean(),
  },
  { ref: 'PaginationInfo' },
)

export type PaginationInfo = Static<typeof PaginationInfoSchema>

export const ProcessStatusSchema = Type.Union(
  [
    Type.Literal('self_managed'),
    Type.Literal('missing_content'),
    Type.Literal('noop'),
    Type.Literal('done'),
    Type.Literal('todo'),
    Type.Literal('in_progress'),
    Type.Literal('error'),
    Type.Literal('waiting_for_capacity'),
  ],
  { ref: 'ProcessStatus' },
)

export type ProcessStatus = Static<typeof ProcessStatusSchema>

export const ShareEnumSchema = Type.Union([Type.Literal('Viewer'), Type.Literal('Editor')], {
  ref: 'ShareEnum',
})

export type ShareEnum = Static<typeof ShareEnumSchema>

export const EntityTypeSchema = Type.Union([Type.Literal('User'), Type.Literal('Workspace')], {
  ref: 'EntityType',
  description: 'The type of entity, used to share a library.',
})

export type EntityType = Static<typeof EntityTypeSchema>

export const SharingDeleteSchema = Type.Object(
  {
    org_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], { deprecated: true }),
    ),
    share_with_uuid: Type.String({
      format: 'uuid',
      description: 'The id of the entity to stop sharing with, as returned by the list endpoint',
    }),
    share_with_type: EntityTypeSchema,
    level: Type.Unknown(),
  },
  { ref: 'SharingDelete' },
)

export type SharingDelete = Static<typeof SharingDeleteSchema>

export const AggregationMetaSchema = Type.Object(
  {
    from_timestamp: Type.String({ format: 'date-time' }),
    to_timestamp: Type.String({ format: 'date-time' }),
    granularity_seconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'AggregationMeta' },
)

export type AggregationMeta = Static<typeof AggregationMetaSchema>

export const AggregationRowSchema = Type.Object(
  {
    time_bucket: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    dimensions: Type.Optional(Type.Any()),
    metric_name: Type.String(),
    metric_value: Type.Optional(
      Type.Union([
        Type.Number(),
        Type.Integer(),
        Type.String({ format: 'date-time' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AggregationRow' },
)

export type AggregationRow = Static<typeof AggregationRowSchema>

export const AggregationSchema = Type.Object(
  { data: Type.Array(AggregationRowSchema), meta: AggregationMetaSchema },
  { ref: 'Aggregation' },
)

export type Aggregation = Static<typeof AggregationSchema>

export const AttributeHashSamplingSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('attribute_hash', { default: 'attribute_hash' })),
    attribute: Type.String({ minLength: 1, maxLength: 500 }),
    percentage: Type.Number({ exclusiveMinimum: 0, maximum: 100 }),
  },
  { ref: 'AttributeHashSampling' },
)

export type AttributeHashSampling = Static<typeof AttributeHashSamplingSchema>

export const BaseTaskStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
    Type.Literal('TERMINATED'),
    Type.Literal('CONTINUED_AS_NEW'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'BaseTaskStatus' },
)

export type BaseTaskStatus = Static<typeof BaseTaskStatusSchema>

export const ScalarStatisticValueSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('scalar', { default: 'scalar' })),
    id: Type.String(),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    sample_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'ScalarStatisticValue',
    description:
      'A single scalar computed run-level statistic: its canonical id and numeric value.\n\n``value`` is ``None`` when the statistic is not evaluable (e.g. a ``sum`` or percentile over an\nempty numeric sample). A declared ``count`` is always evaluable and is ``0`` on an empty sample.\n\nThe ``type`` discriminator lets future result shapes (e.g. a categorical ``categories`` or a\n``distribution``) join a union without overloading this model; consumers dispatch on ``type``.',
  },
)

export type ScalarStatisticValue = Static<typeof ScalarStatisticValueSchema>

export const ConfusionMatrixSchema = Type.Object(
  { labels: Type.Array(Type.String()), matrix: Type.Array(Type.Array(Type.Integer())) },
  {
    ref: 'ConfusionMatrix',
    description:
      'A confusion matrix over ``(expected, predicted)`` label pairs.\n\n``matrix[i][j]`` is the number of samples whose expected label is ``labels[i]`` and predicted\nlabel is ``labels[j]``. It is the complete, aggregatable representation: precision/recall/f1 for\nany class derive from it, and matrices from several runs merge by element-wise sum.',
  },
)

export type ConfusionMatrix = Static<typeof ConfusionMatrixSchema>

export const CategoricalStatisticsSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('categorical', { default: 'categorical' })),
    frequencies: Type.Record(Type.String(), Type.Integer()),
    mode: Type.Array(Type.String()),
    count: Type.Integer(),
    values: Type.Optional(Type.Union([Type.Array(ScalarStatisticValueSchema), Type.Null()])),
    excluded_count: Type.Optional(Type.Integer({ default: 0 })),
    confusion_matrix: Type.Optional(Type.Union([ConfusionMatrixSchema, Type.Null()])),
    expected_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_error_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    scorer_error_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CategoricalStatistics' },
)

export type CategoricalStatistics = Static<typeof CategoricalStatisticsSchema>

export const JsonValueSchema = Type.Any({ ref: 'JsonValue' })

export type JsonValue = Static<typeof JsonValueSchema>

export const GoalSpecSchema = Type.Object(
  {
    operator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([JsonValueSchema, Type.Null()])),
    min: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    max: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    values: Type.Optional(Type.Union([Type.Array(JsonValueSchema), Type.Null()])),
    metric: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    min_coverage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'GoalSpec' },
)

export type GoalSpec = Static<typeof GoalSpecSchema>

export const ClassificationStatisticSpecSchema = Type.Object(
  {
    kind: Type.Union([Type.Literal('precision'), Type.Literal('recall'), Type.Literal('f1')]),
    positive_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    average: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('macro'), Type.Literal('micro'), Type.Literal('weighted')]),
        Type.Null(),
      ]),
    ),
    expected_key: Type.Optional(Type.String({ default: 'expected' })),
    labels: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    goal: Type.Optional(Type.Union([GoalSpecSchema, Type.Null()])),
  },
  {
    ref: 'ClassificationStatisticSpec',
    description:
      'A classification metric (``precision``/``recall``/``f1``) over ``(expected, predicted)`` pairs.\n\nThe predicted label is the score ``value``; the expected label is read from the score ``metadata``\nunder ``expected_key`` (default ``"expected"``). Provide **exactly one** of ``positive_label`` (a\nbinary metric scored against that one class) or ``average`` (a multi-class averaging scheme).\n\n``labels`` pins the class universe so filtered views keep a stable, comparable denominator.',
  },
)

export type ClassificationStatisticSpec = Static<typeof ClassificationStatisticSpecSchema>

export const ContentSearchOperatorSchema = Type.Union(
  [Type.Literal('contains'), Type.Literal('equals')],
  { ref: 'ContentSearchOperator' },
)

export type ContentSearchOperator = Static<typeof ContentSearchOperatorSchema>

export const ContentSearchFilterSchema = Type.Object(
  {
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.String(),
    operator: Type.Optional(Type.Intersect([ContentSearchOperatorSchema], { default: 'contains' })),
  },
  { ref: 'ContentSearchFilter' },
)

export type ContentSearchFilter = Static<typeof ContentSearchFilterSchema>

export const FilterCombinatorSchema = Type.Union([Type.Literal('and'), Type.Literal('or')], {
  ref: 'FilterCombinator',
})

export type FilterCombinator = Static<typeof FilterCombinatorSchema>

export const ContentSearchFilterGroupSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    filters: Type.Optional(Type.Array(ContentSearchFilterSchema, { default: [] })),
  },
  { ref: 'ContentSearchFilterGroup' },
)

export type ContentSearchFilterGroup = Static<typeof ContentSearchFilterGroupSchema>

export const SourceKindSchema = Type.Union(
  [Type.Literal('span'), Type.Literal('log'), Type.Literal('metric')],
  { ref: 'SourceKind' },
)

export type SourceKind = Static<typeof SourceKindSchema>

export const PipelineConfigSelectorSchema = Type.Object(
  {
    source_kind: SourceKindSchema,
    filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PipelineConfigSelector' },
)

export type PipelineConfigSelector = Static<typeof PipelineConfigSelectorSchema>

export const ProbabilisticSamplingSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('probabilistic', { default: 'probabilistic' })),
    percentage: Type.Number({ exclusiveMinimum: 0, maximum: 100 }),
  },
  { ref: 'ProbabilisticSampling' },
)

export type ProbabilisticSampling = Static<typeof ProbabilisticSamplingSchema>

export const PipelineConfigSamplingSchema = Type.Union(
  [
    Type.Intersect([
      ProbabilisticSamplingSchema,
      Type.Object({ type: Type.Literal('probabilistic') }),
    ]),
    Type.Intersect([
      AttributeHashSamplingSchema,
      Type.Object({ type: Type.Literal('attribute_hash') }),
    ]),
  ],
  { ref: 'PipelineConfigSampling' },
)

export type PipelineConfigSampling = Static<typeof PipelineConfigSamplingSchema>

export const LlmJudgeReferenceSchema = Type.Object(
  {
    slug: Type.String({ pattern: '^[a-z0-9][a-z0-9-]*$', minLength: 1, maxLength: 200 }),
    mapping: Type.Optional(Type.Record(Type.String(), Type.String())),
    sampling: Type.Optional(Type.Union([PipelineConfigSamplingSchema, Type.Null()])),
  },
  {
    ref: 'LlmJudgeReference',
    additionalProperties: false,
    description: 'The scorer selected to build a judge pipeline configuration.',
  },
)

export type LlmJudgeReference = Static<typeof LlmJudgeReferenceSchema>

export const CreatePipelineRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 200 }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 2000 }), Type.Null()])),
    selectors: Type.Array(PipelineConfigSelectorSchema, { minItems: 1 }),
    definitions: Type.Array(LlmJudgeReferenceSchema, { minItems: 1 }),
    enabled: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'CreatePipelineRequest' },
)

export type CreatePipelineRequest = Static<typeof CreatePipelineRequestSchema>

export const ScorerKindSchema = Type.Literal('llm_judge', { ref: 'ScorerKind' })

export type ScorerKind = Static<typeof ScorerKindSchema>

export const LlmJudgeParamsSchema = Type.Object(
  {
    temperature: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1.5 }), Type.Null()]),
    ),
    top_p: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()]),
    ),
    max_tokens: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    random_seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'LlmJudgeParams', additionalProperties: false },
)

export type LlmJudgeParams = Static<typeof LlmJudgeParamsSchema>

export const EvaluationBooleanResultSpecSchema = Type.Object(
  { type: Type.Optional(Type.Literal('boolean', { default: 'boolean' })) },
  { ref: 'EvaluationBooleanResultSpec' },
)

export type EvaluationBooleanResultSpec = Static<typeof EvaluationBooleanResultSpecSchema>

export const EvaluationCategoricalResultSpecSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('categorical', { default: 'categorical' })),
    labels: Type.Array(Type.String(), { minItems: 1 }),
  },
  { ref: 'EvaluationCategoricalResultSpec' },
)

export type EvaluationCategoricalResultSpec = Static<typeof EvaluationCategoricalResultSpecSchema>

export const EvaluationNumericResultSpecSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('numeric', { default: 'numeric' })),
    min: Type.Number(),
    max: Type.Number(),
  },
  { ref: 'EvaluationNumericResultSpec' },
)

export type EvaluationNumericResultSpec = Static<typeof EvaluationNumericResultSpecSchema>

export const EvaluationResultSpecSchema = Type.Union(
  [
    Type.Intersect([
      EvaluationBooleanResultSpecSchema,
      Type.Object({ type: Type.Literal('boolean') }),
    ]),
    Type.Intersect([
      EvaluationCategoricalResultSpecSchema,
      Type.Object({ type: Type.Literal('categorical') }),
    ]),
    Type.Intersect([
      EvaluationNumericResultSpecSchema,
      Type.Object({ type: Type.Literal('numeric') }),
    ]),
  ],
  { ref: 'EvaluationResultSpec' },
)

export type EvaluationResultSpec = Static<typeof EvaluationResultSpecSchema>

export const LlmJudgeConfigSchema = Type.Object(
  {
    model: Type.String({ minLength: 1, maxLength: 500 }),
    params: Type.Optional(Type.Union([LlmJudgeParamsSchema, Type.Null()])),
    prompt_template: Type.String({ minLength: 1, maxLength: 20000 }),
    output_spec: EvaluationResultSpecSchema,
  },
  { ref: 'LlmJudgeConfig', additionalProperties: false },
)

export type LlmJudgeConfig = Static<typeof LlmJudgeConfigSchema>

export const CreateScorerRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 200 }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 2000 }), Type.Null()])),
    kind: ScorerKindSchema,
    config: LlmJudgeConfigSchema,
  },
  { ref: 'CreateScorerRequest' },
)

export type CreateScorerRequest = Static<typeof CreateScorerRequestSchema>

export const DatasetImportResultSchema = Type.Object(
  {
    requested_record_count: Type.Integer({ minimum: 0 }),
    imported_record_count: Type.Integer({ minimum: 0 }),
    skipped_record_count: Type.Integer({ minimum: 0 }),
  },
  {
    ref: 'DatasetImportResult',
    description: 'Source-agnostic counts for a completed dataset import.',
  },
)

export type DatasetImportResult = Static<typeof DatasetImportResultSchema>

export const PrincipalTypeSchema = Type.Union(
  [Type.Literal('api_key'), Type.Literal('service_account'), Type.Literal('user')],
  { ref: 'PrincipalType' },
)

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const DatasetImportTaskSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    dataset_id: Type.String({ format: 'uuid' }),
    workspace_id: Type.String({ format: 'uuid' }),
    status: BaseTaskStatusSchema,
    progress: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 100 }), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    result: Type.Optional(Type.Union([DatasetImportResultSchema, Type.Null()])),
  },
  { ref: 'DatasetImportTask' },
)

export type DatasetImportTask = Static<typeof DatasetImportTaskSchema>

export const DatasetSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    name: Type.String(),
    slug: Type.String(),
    description: Type.String(),
    owner_id: Type.String({ format: 'uuid' }),
    owner_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    workspace_id: Type.String({ format: 'uuid' }),
    metadata: Type.Optional(Type.Record(Type.String(), JsonValueSchema)),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetPreviewSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    name: Type.String(),
    slug: Type.String(),
    description: Type.String(),
    owner_id: Type.String({ format: 'uuid' }),
    owner_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    workspace_id: Type.String({ format: 'uuid' }),
    metadata: Type.Optional(Type.Record(Type.String(), JsonValueSchema)),
  },
  { ref: 'DatasetPreview' },
)

export type DatasetPreview = Static<typeof DatasetPreviewSchema>

export const DatasetQuerySplitSchema = Type.Object(
  {
    key: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The split the selected records carry as their label, e.g. `test`.',
    }),
    path: Type.Optional(
      Type.String({
        maxLength: 512,
        description:
          'Where the label is read in each record: `payload` or `properties`, then the nested keys.',
        default: 'properties.split',
      }),
    ),
    record_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description: 'Records in the split when the run started. Set by the server.',
      }),
    ),
  },
  {
    ref: 'DatasetQuerySplit',
    description: 'The split a run evaluated: the records whose label at `path` equals `key`.',
  },
)

export type DatasetQuerySplit = Static<typeof DatasetQuerySplitSchema>

export const DatasetQuerySchema = Type.Object(
  {
    offset: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description:
          'Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one).',
      }),
    ),
    limit: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1 }), Type.Null()], {
        description:
          'Range selection: most records selected from `offset`. Null means up to the end of the dataset.',
      }),
    ),
    record_ids: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String({ format: 'uuid' }), { minItems: 1, maxItems: 10000 }),
          Type.Null(),
        ],
        {
          description:
            'Record selection: the dataset records the run evaluated, in the order it evaluated them.',
        },
      ),
    ),
    split: Type.Optional(
      Type.Union([DatasetQuerySplitSchema, Type.Null()], {
        description: 'Split selection: the records whose label at `split.path` equals `split.key`.',
      }),
    ),
    dataset_record_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description:
          'Range or split selection: records in the dataset when the run started. Set by the server.',
      }),
    ),
  },
  {
    ref: 'DatasetQuery',
    description:
      'The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range\nwithin the split), or a list of `record_ids`.\n\nNull on a run that covers the whole dataset, or that has no dataset.',
  },
)

export type DatasetQuery = Static<typeof DatasetQuerySchema>

export const DatasetRecordPayloadSchema = Type.Any({
  ref: 'DatasetRecordPayload',
  description: 'Caller-authored input object stored on a dataset record.',
})

export type DatasetRecordPayload = Static<typeof DatasetRecordPayloadSchema>

export const DatasetRecordSourceSchema = Type.Union(
  [
    Type.Literal('EXPLORER'),
    Type.Literal('UPLOADED_FILE'),
    Type.Literal('DIRECT_INPUT'),
    Type.Literal('PLAYGROUND'),
    Type.Literal('TELEMETRY_SPAN'),
  ],
  { ref: 'DatasetRecordSource' },
)

export type DatasetRecordSource = Static<typeof DatasetRecordSourceSchema>

export const DatasetRecordSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    dataset_id: Type.String({ format: 'uuid' }),
    payload: DatasetRecordPayloadSchema,
    properties: Type.Any(),
    source: DatasetRecordSourceSchema,
  },
  { ref: 'DatasetRecord' },
)

export type DatasetRecord = Static<typeof DatasetRecordSchema>

export const DetectionPatternSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 200 }),
    regex: Type.String({ minLength: 1 }),
    category: Type.String({ minLength: 1, maxLength: 200 }),
    confidence: Type.String({ minLength: 1, maxLength: 50 }),
  },
  { ref: 'DetectionPattern', additionalProperties: false },
)

export type DetectionPattern = Static<typeof DetectionPatternSchema>

export const DetectionDefinitionV1Schema = Type.Object(
  {
    target_attributes: Type.Array(Type.String(), { minItems: 1 }),
    patterns: Type.Array(DetectionPatternSchema, { minItems: 1 }),
  },
  { ref: 'DetectionDefinitionV1', additionalProperties: false },
)

export type DetectionDefinitionV1 = Static<typeof DetectionDefinitionV1Schema>

export const DisplayFormatSchema = Type.Union(
  [Type.Literal('number'), Type.Literal('percent'), Type.Literal('integer')],
  {
    ref: 'DisplayFormat',
    description:
      "How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.",
  },
)

export type DisplayFormat = Static<typeof DisplayFormatSchema>

export const DisplaySpecSchema = Type.Object(
  {
    format: Type.Optional(Type.Union([DisplayFormatSchema, Type.Null()])),
    unit: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 20 }), Type.Null()])),
    decimals: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 10 }), Type.Null()])),
    metric: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 100 }), Type.Null()])),
  },
  {
    ref: 'DisplaySpec',
    description:
      'How the UI renders an evaluator\'s numeric values (scores, score-scale statistics, goal thresholds).\n\nDisplay only: stored values and computed statistics never change. ``percent`` reads the value as a\nfraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.\n``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).\nAll fields unset = the default rendering.\n\n``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the\nspec formats the main value and is the default format of every metric.',
  },
)

export type DisplaySpec = Static<typeof DisplaySpecSchema>

export const EditScorerRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 200 }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 2000 }), Type.Null()])),
    config: Type.Optional(Type.Union([LlmJudgeConfigSchema, Type.Null()])),
  },
  { ref: 'EditScorerRequest' },
)

export type EditScorerRequest = Static<typeof EditScorerRequestSchema>

export const EnumConstraintsSchema = Type.Object(
  { options: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'EnumConstraints' },
)

export type EnumConstraints = Static<typeof EnumConstraintsSchema>

export const RunOwnershipFilterSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'or' })),
    creator_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { default: [] })),
    project_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { default: [] })),
    starred_by_me: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'RunOwnershipFilter',
    description:
      'OR-able group isolating the "runs I care about" default (created by me OR in my starred projects).\n\nKept separate from the plain generic filters so it can OR internally while still AND-ing with\neverything else. The UI drives it via two sugar chips: "Created by me" writes `creator_ids`, and\n"Starred projects" sets `starred_by_me`. Dropping a chip clears its term and the OR collapses to the\nremaining one; dropping both leaves the group empty (no ownership scoping).\n\n`starred_by_me` is resolved server-side against the caller\'s favorites, so the client never has to\npage through projects to collect starred ids — and a caller with zero starred projects correctly\nmatches no runs (rather than falling through to the whole workspace). `project_ids` remains for\nexplicit, caller-supplied project scoping.',
  },
)

export type RunOwnershipFilter = Static<typeof RunOwnershipFilterSchema>

export const TagFilterSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    values: Type.Optional(Type.Array(Type.String(), { default: [] })),
  },
  { ref: 'TagFilter' },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const ScoreOperatorSchema = Type.Union(
  [
    Type.Literal('gt'),
    Type.Literal('gte'),
    Type.Literal('lt'),
    Type.Literal('lte'),
    Type.Literal('eq'),
  ],
  { ref: 'ScoreOperator' },
)

export type ScoreOperator = Static<typeof ScoreOperatorSchema>

export const ScoreFilterSchema = Type.Object(
  {
    evaluator_name: Type.String(),
    metric: Type.String(),
    operator: ScoreOperatorSchema,
    value: Type.Union([Type.Number(), Type.String()]),
  },
  { ref: 'ScoreFilter' },
)

export type ScoreFilter = Static<typeof ScoreFilterSchema>

export const ScoreFilterGroupSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    filters: Type.Optional(Type.Array(ScoreFilterSchema, { default: [] })),
  },
  { ref: 'ScoreFilterGroup' },
)

export type ScoreFilterGroup = Static<typeof ScoreFilterGroupSchema>

export const GoalStatusSchema = Type.Union(
  [Type.Literal('passed'), Type.Literal('failed'), Type.Literal('not_evaluated')],
  { ref: 'GoalStatus' },
)

export type GoalStatus = Static<typeof GoalStatusSchema>

export const GoalStatusFilterSchema = Type.Object(
  {
    evaluator_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    values: Type.Array(GoalStatusSchema, { minItems: 1 }),
  },
  { ref: 'GoalStatusFilter' },
)

export type GoalStatusFilter = Static<typeof GoalStatusFilterSchema>

export const GoalStatusFilterGroupSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    filters: Type.Optional(Type.Array(GoalStatusFilterSchema, { default: [] })),
  },
  { ref: 'GoalStatusFilterGroup' },
)

export type GoalStatusFilterGroup = Static<typeof GoalStatusFilterGroupSchema>

export const SystemNameFilterSchema = Type.Object(
  {
    value: Type.String(),
    operator: Type.Optional(Type.Intersect([ContentSearchOperatorSchema], { default: 'equals' })),
  },
  { ref: 'SystemNameFilter' },
)

export type SystemNameFilter = Static<typeof SystemNameFilterSchema>

export const SystemNameFilterGroupSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    filters: Type.Optional(Type.Array(SystemNameFilterSchema, { default: [] })),
  },
  { ref: 'SystemNameFilterGroup' },
)

export type SystemNameFilterGroup = Static<typeof SystemNameFilterGroupSchema>

export const SystemParamOperatorSchema = Type.Union(
  [
    Type.Literal('eq'),
    Type.Literal('contains'),
    Type.Literal('gt'),
    Type.Literal('gte'),
    Type.Literal('lt'),
    Type.Literal('lte'),
  ],
  { ref: 'SystemParamOperator' },
)

export type SystemParamOperator = Static<typeof SystemParamOperatorSchema>

export const SystemParamFilterSchema = Type.Object(
  {
    key: Type.String(),
    operator: SystemParamOperatorSchema,
    value: Type.Union([Type.Number(), Type.String(), Type.Boolean()]),
  },
  { ref: 'SystemParamFilter' },
)

export type SystemParamFilter = Static<typeof SystemParamFilterSchema>

export const SystemParamFilterGroupSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    filters: Type.Optional(Type.Array(SystemParamFilterSchema, { default: [] })),
  },
  { ref: 'SystemParamFilterGroup' },
)

export type SystemParamFilterGroup = Static<typeof SystemParamFilterGroupSchema>

export const SystemFilterSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([SystemNameFilterGroupSchema, Type.Null()])),
    params: Type.Optional(Type.Union([SystemParamFilterGroupSchema, Type.Null()])),
  },
  { ref: 'SystemFilter' },
)

export type SystemFilter = Static<typeof SystemFilterSchema>

export const MetadataFilterSchema = Type.Object(
  {
    key: Type.String(),
    operator: SystemParamOperatorSchema,
    value: Type.Union([Type.Number(), Type.String(), Type.Boolean()]),
  },
  { ref: 'MetadataFilter' },
)

export type MetadataFilter = Static<typeof MetadataFilterSchema>

export const MetadataFilterGroupSchema = Type.Object(
  {
    combinator: Type.Optional(Type.Intersect([FilterCombinatorSchema], { default: 'and' })),
    filters: Type.Optional(Type.Array(MetadataFilterSchema, { default: [] })),
  },
  { ref: 'MetadataFilterGroup' },
)

export type MetadataFilterGroup = Static<typeof MetadataFilterGroupSchema>

export const EvaluationRunFilterInputSchema = Type.Object(
  {
    run_ids: Type.Optional(Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()])),
    evaluation_ids: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    creator_ids: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    project_ids: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    ownership: Type.Optional(Type.Union([RunOwnershipFilterSchema, Type.Null()])),
    tags: Type.Optional(Type.Union([TagFilterSchema, Type.Null()])),
    score_filters: Type.Optional(Type.Union([ScoreFilterGroupSchema, Type.Null()])),
    goal_filters: Type.Optional(Type.Union([GoalStatusFilterGroupSchema, Type.Null()])),
    system: Type.Optional(Type.Union([SystemFilterSchema, Type.Null()])),
    metadata: Type.Optional(Type.Union([MetadataFilterGroupSchema, Type.Null()])),
  },
  { ref: 'EvaluationRunFilterInput' },
)

export type EvaluationRunFilterInput = Static<typeof EvaluationRunFilterInputSchema>

export const EvaluationRunScoreV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    value: Type.Union([JsonValueSchema, Type.Null()]),
    rationale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    status: Type.String(),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EvaluationRunScoreV2' },
)

export type EvaluationRunScoreV2 = Static<typeof EvaluationRunScoreV2Schema>

export const NumericStatisticsSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('numeric', { default: 'numeric' })),
    values: Type.Optional(Type.Union([Type.Array(ScalarStatisticValueSchema), Type.Null()])),
    sample_count: Type.Optional(Type.Integer({ default: 0 })),
    avg: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    min: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    max: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    std: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    count: Type.Optional(Type.Integer({ default: 0 })),
    expected_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_error_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    scorer_error_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    std_error: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'NumericStatistics' },
)

export type NumericStatistics = Static<typeof NumericStatisticsSchema>

export const UnsupportedStatisticsSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('unsupported', { default: 'unsupported' })),
    count: Type.Integer(),
    expected_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_error_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    scorer_error_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'UnsupportedStatistics' },
)

export type UnsupportedStatistics = Static<typeof UnsupportedStatisticsSchema>

export const EvaluatorStatisticsSchema = Type.Union(
  [NumericStatisticsSchema, CategoricalStatisticsSchema, UnsupportedStatisticsSchema],
  { ref: 'EvaluatorStatistics' },
)

export type EvaluatorStatistics = Static<typeof EvaluatorStatisticsSchema>

export const GoalResultItemSchema = Type.Object(
  {
    metric: Type.String(),
    operator: Type.String(),
    target: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    target_min: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    target_max: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    actual: Type.Number(),
    passed: Type.Boolean(),
    direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('higher_is_better'), Type.Literal('lower_is_better')]),
        Type.Null(),
      ]),
    ),
    coverage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    min_coverage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'GoalResultItem' },
)

export type GoalResultItem = Static<typeof GoalResultItemSchema>

export const MissingGoalItemSchema = Type.Object(
  {
    metric: Type.String(),
    operator: Type.String(),
    target: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    target_min: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    target_max: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    message: Type.String(),
  },
  {
    ref: 'MissingGoalItem',
    description:
      'A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,\nor a goal whose statistic has no value and whose coverage is below its ``min_coverage``.\n\nKept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.',
  },
)

export type MissingGoalItem = Static<typeof MissingGoalItemSchema>

export const GoalResultSchema = Type.Object(
  {
    passed: Type.Union([Type.Boolean(), Type.Null()]),
    results: Type.Array(GoalResultItemSchema),
    missing: Type.Optional(Type.Array(MissingGoalItemSchema, { default: [] })),
  },
  { ref: 'GoalResult' },
)

export type GoalResult = Static<typeof GoalResultSchema>

export const EvaluationRunGenerationV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    output: Type.Union([JsonValueSchema, Type.Null()]),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    status: Type.String(),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scores: Type.Optional(
      Type.Record(Type.String(), Type.Array(EvaluationRunScoreV2Schema), { default: {} }),
    ),
    statistics: Type.Optional(
      Type.Record(Type.String(), EvaluatorStatisticsSchema, { default: {} }),
    ),
    goal_results: Type.Optional(Type.Record(Type.String(), GoalResultSchema, { default: {} })),
  },
  { ref: 'EvaluationRunGenerationV2' },
)

export type EvaluationRunGenerationV2 = Static<typeof EvaluationRunGenerationV2Schema>

export const EvaluationRunOutputRecordV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    record_info: Type.Optional(
      Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()]),
    ),
    generations: Type.Optional(Type.Array(EvaluationRunGenerationV2Schema, { default: [] })),
    statistics: Type.Optional(
      Type.Record(Type.String(), EvaluatorStatisticsSchema, { default: {} }),
    ),
    goal_results: Type.Optional(Type.Record(Type.String(), GoalResultSchema, { default: {} })),
  },
  { ref: 'EvaluationRunOutputRecordV2' },
)

export type EvaluationRunOutputRecordV2 = Static<typeof EvaluationRunOutputRecordV2Schema>

export const RecordSortFieldSchema = Type.Literal('created_at', { ref: 'RecordSortField' })

export type RecordSortField = Static<typeof RecordSortFieldSchema>

export const SortDirectionSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'SortDirection',
})

export type SortDirection = Static<typeof SortDirectionSchema>

export const FieldSortInputSchema = Type.Object(
  {
    kind: Type.Optional(Type.Literal('field', { default: 'field' })),
    field: RecordSortFieldSchema,
    direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'asc' })),
  },
  { ref: 'FieldSortInput' },
)

export type FieldSortInput = Static<typeof FieldSortInputSchema>

export const NumericScoreMetricSchema = Type.Union(
  [Type.Literal('avg'), Type.Literal('min'), Type.Literal('max'), Type.Literal('std')],
  { ref: 'NumericScoreMetric' },
)

export type NumericScoreMetric = Static<typeof NumericScoreMetricSchema>

export const ScoreSortInputSchema = Type.Object(
  {
    kind: Type.Optional(Type.Literal('score', { default: 'score' })),
    evaluator_name: Type.String(),
    metric: Type.Optional(Type.Intersect([NumericScoreMetricSchema], { default: 'avg' })),
    direction: Type.Optional(Type.Intersect([SortDirectionSchema], { default: 'asc' })),
  },
  { ref: 'ScoreSortInput' },
)

export type ScoreSortInput = Static<typeof ScoreSortInputSchema>

export const EvaluationRunRecordFilterInputSchema = Type.Object(
  {
    input_filters: Type.Optional(Type.Union([ContentSearchFilterGroupSchema, Type.Null()])),
    output_filters: Type.Optional(Type.Union([ContentSearchFilterGroupSchema, Type.Null()])),
    score_filters: Type.Optional(Type.Union([ScoreFilterGroupSchema, Type.Null()])),
    goal_filters: Type.Optional(Type.Union([GoalStatusFilterGroupSchema, Type.Null()])),
    sort: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([FieldSortInputSchema, Type.Object({ kind: Type.Literal('field') })]),
          Type.Intersect([ScoreSortInputSchema, Type.Object({ kind: Type.Literal('score') })]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EvaluationRunRecordFilterInput' },
)

export type EvaluationRunRecordFilterInput = Static<typeof EvaluationRunRecordFilterInputSchema>

export const EvaluationRunRecordV2ResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    input: JsonValueSchema,
    dataset_record_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    output_record: Type.Optional(Type.Union([EvaluationRunOutputRecordV2Schema, Type.Null()])),
  },
  { ref: 'EvaluationRunRecordV2Response' },
)

export type EvaluationRunRecordV2Response = Static<typeof EvaluationRunRecordV2ResponseSchema>

export const ScoreMetricSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 100 }),
    value: Type.Union([Type.Integer(), Type.Number()]),
  },
  {
    ref: 'ScoreMetric',
    description:
      'One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).',
  },
)

export type ScoreMetric = Static<typeof ScoreMetricSchema>

export const EvaluationRunRunScoreV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    value: Type.Union([JsonValueSchema, Type.Null()]),
    rationale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    status: Type.String(),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metrics: Type.Optional(Type.Array(ScoreMetricSchema, { default: [] })),
  },
  {
    ref: 'EvaluationRunRunScoreV2',
    description: "A run evaluator's score: a per-record score plus its metrics.",
  },
)

export type EvaluationRunRunScoreV2 = Static<typeof EvaluationRunRunScoreV2Schema>

export const SimpleNumericStatisticSpecSchema = Type.Object(
  {
    kind: Type.Union([
      Type.Literal('avg'),
      Type.Literal('sum'),
      Type.Literal('min'),
      Type.Literal('max'),
      Type.Literal('std'),
      Type.Literal('count'),
    ]),
    weight_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    goal: Type.Optional(Type.Union([GoalSpecSchema, Type.Null()])),
  },
  {
    ref: 'SimpleNumericStatisticSpec',
    description:
      "A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).\n\n``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where\neach score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is\nmissing, non-numeric or negative are left out of that statistic.",
  },
)

export type SimpleNumericStatisticSpec = Static<typeof SimpleNumericStatisticSpecSchema>

export const PercentileStatisticSpecSchema = Type.Object(
  {
    kind: Type.Optional(Type.Literal('percentile', { default: 'percentile' })),
    percentile: Type.Union([Type.Number(), Type.Integer()]),
    goal: Type.Optional(Type.Union([GoalSpecSchema, Type.Null()])),
  },
  {
    ref: 'PercentileStatisticSpec',
    description:
      'The ``p``-th percentile (``0 &lt;= p &lt;= 100``), computed with the type-7 algorithm.',
  },
)

export type PercentileStatisticSpec = Static<typeof PercentileStatisticSpecSchema>

export const PassStatisticSpecSchema = Type.Object(
  {
    kind: Type.Union([Type.Literal('pass_at'), Type.Literal('pass_k')]),
    k: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    threshold: Type.Union([Type.Number(), Type.Integer()]),
    goal: Type.Optional(Type.Union([GoalSpecSchema, Type.Null()])),
  },
  {
    ref: 'PassStatisticSpec',
    description:
      'A pass statistic over the generations of each output record (``pass_at`` = pass@k,\n``pass_k`` = pass^k).\n\nA pass statistic counts GENERATIONS, not scores (the recompute path carries each score\'s\n``output_record_id`` and its generation id). A generation scored several times\n(``num_scores > 1``) takes the mean of its successful numeric scores and passes when that mean is\n``>= threshold``. With ``n`` generations that have a successful score and ``c`` passing ones on\none record, ``pass_at`` contributes ``1 - C(n-c, k)/C(n, k)`` and ``pass_k`` contributes\n``C(c, k)/C(n, k)`` (the unbiased Codex / tau-bench estimators; with ``n = k`` they reduce to\n"any passed" / "all passed"). Records with ``n &lt; k`` are excluded, so a record with an errored\ngeneration (no successful score) drops out when ``k = num_generations``. The value is the mean\nover the included records, with ``sample_count`` = their number (``None`` when none).\n\n``k`` must be an explicit integer >= 1: the SDKs resolve ``k=None`` (the run\'s\n``num_generations``) before the declaration reaches the backend.',
  },
)

export type PassStatisticSpec = Static<typeof PassStatisticSpecSchema>

export const MetricDirectionSpecSchema = Type.Object(
  {
    metric: Type.String({ minLength: 1, maxLength: 100 }),
    direction: Type.Union([Type.Literal('maximize'), Type.Literal('minimize')]),
  },
  {
    ref: 'MetricDirectionSpec',
    description:
      "Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.",
  },
)

export type MetricDirectionSpec = Static<typeof MetricDirectionSpecSchema>

export const EvaluatorV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    tags: Type.Array(Type.String()),
    num_scores: Type.Integer(),
    goal: Type.Optional(Type.Union([GoalSpecSchema, Type.Null()])),
    aggregate_goal: Type.Optional(Type.Union([GoalSpecSchema, Type.Null()])),
    statistics: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              SimpleNumericStatisticSpecSchema,
              Type.Object({
                kind: Type.Union([
                  Type.Literal('avg'),
                  Type.Literal('count'),
                  Type.Literal('max'),
                  Type.Literal('min'),
                  Type.Literal('std'),
                  Type.Literal('sum'),
                ]),
              }),
            ]),
            Type.Intersect([
              PercentileStatisticSpecSchema,
              Type.Object({ kind: Type.Literal('percentile') }),
            ]),
            Type.Intersect([
              ClassificationStatisticSpecSchema,
              Type.Object({
                kind: Type.Union([
                  Type.Literal('f1'),
                  Type.Literal('precision'),
                  Type.Literal('recall'),
                ]),
              }),
            ]),
            Type.Intersect([
              PassStatisticSpecSchema,
              Type.Object({ kind: Type.Union([Type.Literal('pass_at'), Type.Literal('pass_k')]) }),
            ]),
          ]),
        ),
        Type.Null(),
      ]),
    ),
    weight: Type.Optional(Type.Number({ default: 1 })),
    direction: Type.Optional(
      Type.Union([Type.Union([Type.Literal('maximize'), Type.Literal('minimize')]), Type.Null()]),
    ),
    min_value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    max_value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    display: Type.Optional(Type.Union([Type.Array(DisplaySpecSchema), Type.Null()])),
    goals: Type.Optional(Type.Union([Type.Array(GoalSpecSchema), Type.Null()])),
    metric_directions: Type.Optional(
      Type.Union([Type.Array(MetricDirectionSpecSchema), Type.Null()]),
    ),
  },
  { ref: 'EvaluatorV2' },
)

export type EvaluatorV2 = Static<typeof EvaluatorV2Schema>

export const SystemV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    name: Type.String(),
    params: Type.Record(
      Type.String(),
      Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean()]),
    ),
    kind: Type.Optional(Type.String({ default: 'custom' })),
    spec: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
  },
  { ref: 'SystemV2' },
)

export type SystemV2 = Static<typeof SystemV2Schema>

export const RunOptimizationRefSchema = Type.Object(
  { optimization_id: Type.String({ format: 'uuid' }), name: Type.String() },
  {
    ref: 'RunOptimizationRef',
    description:
      'Typed run→optimization back-ref, derived at read from the optimization_run link.\n\nNot stored on the run (single source of truth = optimization_run); lets a run row show\nits optimization (id + name) without an extra request per run.',
  },
)

export type RunOptimizationRef = Static<typeof RunOptimizationRefSchema>

export const EvaluationRunV2ResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    evaluation_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    tags: Type.Array(Type.String()),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    num_generations: Type.Integer(),
    run_info: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    status: Type.Optional(Type.String({ default: 'completed' })),
    record_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
      }),
    ),
    failed_record_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
      }),
    ),
    dataset_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    dataset_query: Type.Optional(Type.Union([DatasetQuerySchema, Type.Null()])),
    evaluators: Type.Array(EvaluatorV2Schema),
    run_evaluators: Type.Optional(Type.Array(EvaluatorV2Schema, { default: [] })),
    system: Type.Optional(Type.Union([SystemV2Schema, Type.Null()])),
    statistics: Type.Optional(
      Type.Record(Type.String(), EvaluatorStatisticsSchema, { default: {} }),
    ),
    goal_results: Type.Optional(Type.Record(Type.String(), GoalResultSchema, { default: {} })),
    passed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    run_scores: Type.Optional(
      Type.Record(Type.String(), EvaluationRunRunScoreV2Schema, { default: {} }),
    ),
    optimization: Type.Optional(Type.Union([RunOptimizationRefSchema, Type.Null()])),
  },
  { ref: 'EvaluationRunV2Response' },
)

export type EvaluationRunV2Response = Static<typeof EvaluationRunV2ResponseSchema>

export const RunEvaluationSummarySchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), name: Type.String(), slug: Type.String() },
  { ref: 'RunEvaluationSummary' },
)

export type RunEvaluationSummary = Static<typeof RunEvaluationSummarySchema>

export const RunProjectSummarySchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), name: Type.String(), slug: Type.String() },
  { ref: 'RunProjectSummary' },
)

export type RunProjectSummary = Static<typeof RunProjectSummarySchema>

export const EvaluationRunV2WithRefsResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    evaluation_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    tags: Type.Array(Type.String()),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    num_generations: Type.Integer(),
    run_info: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    status: Type.Optional(Type.String({ default: 'completed' })),
    record_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
      }),
    ),
    failed_record_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
      }),
    ),
    dataset_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    dataset_query: Type.Optional(Type.Union([DatasetQuerySchema, Type.Null()])),
    evaluators: Type.Array(EvaluatorV2Schema),
    run_evaluators: Type.Optional(Type.Array(EvaluatorV2Schema, { default: [] })),
    system: Type.Optional(Type.Union([SystemV2Schema, Type.Null()])),
    statistics: Type.Optional(
      Type.Record(Type.String(), EvaluatorStatisticsSchema, { default: {} }),
    ),
    goal_results: Type.Optional(Type.Record(Type.String(), GoalResultSchema, { default: {} })),
    passed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    run_scores: Type.Optional(
      Type.Record(Type.String(), EvaluationRunRunScoreV2Schema, { default: {} }),
    ),
    optimization: Type.Optional(Type.Union([RunOptimizationRefSchema, Type.Null()])),
    evaluation: Type.Optional(Type.Union([RunEvaluationSummarySchema, Type.Null()])),
    project: Type.Optional(Type.Union([RunProjectSummarySchema, Type.Null()])),
  },
  { ref: 'EvaluationRunV2WithRefsResponse' },
)

export type EvaluationRunV2WithRefsResponse = Static<typeof EvaluationRunV2WithRefsResponseSchema>

export const EvaluationV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    workspace_id: Type.String({ format: 'uuid' }),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    project_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    slug: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    tags: Type.Array(Type.String()),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    is_favorite: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'EvaluationV2' },
)

export type EvaluationV2 = Static<typeof EvaluationV2Schema>

export const PaginatedResultEvaluationV2Schema = Type.Object(
  {
    results: Type.Optional(Type.Array(EvaluationV2Schema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultEvaluationV2' },
)

export type PaginatedResultEvaluationV2 = Static<typeof PaginatedResultEvaluationV2Schema>

export const EvaluationsV2Schema = Type.Object(
  { evaluations: PaginatedResultEvaluationV2Schema },
  { ref: 'EvaluationsV2' },
)

export type EvaluationsV2 = Static<typeof EvaluationsV2Schema>

export const PipelineConfigHeaderSchema = Type.Object(
  { value: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])) },
  { ref: 'PipelineConfigHeader', additionalProperties: false },
)

export type PipelineConfigHeader = Static<typeof PipelineConfigHeaderSchema>

export const OTLPDestinationSchema = Type.Object(
  {
    protocol: Type.String({ minLength: 1, maxLength: 50 }),
    endpoint: Type.String({ minLength: 1, maxLength: 1000 }),
    insecure: Type.Optional(Type.Boolean({ default: false })),
    headers: Type.Optional(Type.Record(Type.String(), PipelineConfigHeaderSchema)),
  },
  { ref: 'OTLPDestination', additionalProperties: false },
)

export type OTLPDestination = Static<typeof OTLPDestinationSchema>

export const ExportDefinitionV1Schema = Type.Object(
  { destination: OTLPDestinationSchema },
  { ref: 'ExportDefinitionV1', additionalProperties: false },
)

export type ExportDefinitionV1 = Static<typeof ExportDefinitionV1Schema>

export const FloatConstraintsSchema = Type.Object(
  {
    min: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    max: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'FloatConstraints' },
)

export type FloatConstraints = Static<typeof FloatConstraintsSchema>

export const GetLogFieldOptionsSchema = Type.Object(
  { options: Type.Union([Type.Array(Type.String()), Type.Null()]) },
  { ref: 'GetLogFieldOptions' },
)

export type GetLogFieldOptions = Static<typeof GetLogFieldOptionsSchema>

export const MetricAggregationSchema = Type.Union(
  [
    Type.Literal('count'),
    Type.Literal('count_distinct'),
    Type.Literal('sum'),
    Type.Literal('avg'),
    Type.Literal('min'),
    Type.Literal('max'),
    Type.Literal('p50'),
    Type.Literal('p90'),
    Type.Literal('p95'),
    Type.Literal('p99'),
  ],
  { ref: 'MetricAggregation' },
)

export type MetricAggregation = Static<typeof MetricAggregationSchema>

export const OtelFieldDefinitionSchema = Type.Object(
  {
    name: Type.String(),
    label: Type.String(),
    type: Type.Union([
      Type.Literal('ENUM'),
      Type.Literal('TEXT'),
      Type.Literal('INT'),
      Type.Literal('FLOAT'),
      Type.Literal('BOOL'),
      Type.Literal('TIMESTAMP'),
      Type.Literal('ARRAY'),
      Type.Literal('MAP'),
    ]),
    group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_attribute_key: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      }),
    ),
    supported_operators: Type.Array(
      Type.Union([
        Type.Literal('eq'),
        Type.Literal('neq'),
        Type.Literal('lt'),
        Type.Literal('lte'),
        Type.Literal('gt'),
        Type.Literal('gte'),
        Type.Literal('like'),
        Type.Literal('ilike'),
        Type.Literal('not_like'),
        Type.Literal('not_ilike'),
        Type.Literal('between'),
        Type.Literal('not_between'),
        Type.Literal('in'),
        Type.Literal('not_in'),
        Type.Literal('exists'),
        Type.Literal('not_exists'),
        Type.Literal('regexp'),
        Type.Literal('not_regexp'),
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('has'),
        Type.Literal('hasAny'),
        Type.Literal('hasAll'),
        Type.Literal('hasToken'),
      ]),
      { readOnly: true },
    ),
    supported_aggregations: Type.Array(MetricAggregationSchema, { readOnly: true }),
  },
  { ref: 'OtelFieldDefinition' },
)

export type OtelFieldDefinition = Static<typeof OtelFieldDefinitionSchema>

export const GetLogFieldsSchema = Type.Object(
  { field_definitions: Type.Array(OtelFieldDefinitionSchema) },
  { ref: 'GetLogFields' },
)

export type GetLogFields = Static<typeof GetLogFieldsSchema>

export const GetLogSchema = Type.Object(
  {
    customer_id: Type.String(),
    organization_id: Type.String(),
    workspace_id: Type.String(),
    user_id: Type.String(),
    service_account_id: Type.Optional(Type.String({ default: '' })),
    timestamp: Type.String({ format: 'date-time' }),
    trace_id: Type.String(),
    span_id: Type.String(),
    trace_flags: Type.Integer(),
    severity_text: Type.String(),
    severity_number: Type.Integer(),
    service_name: Type.String(),
    body: Type.String(),
    event_name: Type.String(),
    resource_schema_url: Type.String(),
    resource_attributes: Type.Record(Type.String(), Type.String()),
    scope_schema_url: Type.String(),
    scope_name: Type.String(),
    scope_version: Type.String(),
    scope_attributes: Type.Record(Type.String(), Type.String()),
    log_attributes: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'GetLog' },
)

export type GetLog = Static<typeof GetLogSchema>

export const FeedResultGetLogSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(GetLogSchema)),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FeedResultGetLog' },
)

export type FeedResultGetLog = Static<typeof FeedResultGetLogSchema>

export const GetLogsSchema = Type.Object({ logs: FeedResultGetLogSchema }, { ref: 'GetLogs' })

export type GetLogs = Static<typeof GetLogsSchema>

export const OtelEnumFieldDefinitionSchema = Type.Object(
  {
    name: Type.String(),
    label: Type.String(),
    type: Type.Optional(Type.Literal('ENUM', { default: 'ENUM' })),
    group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_attribute_key: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      }),
    ),
    constraints: Type.Optional(Type.Union([EnumConstraintsSchema, Type.Null()])),
    supported_operators: Type.Array(
      Type.Union([
        Type.Literal('eq'),
        Type.Literal('neq'),
        Type.Literal('lt'),
        Type.Literal('lte'),
        Type.Literal('gt'),
        Type.Literal('gte'),
        Type.Literal('like'),
        Type.Literal('ilike'),
        Type.Literal('not_like'),
        Type.Literal('not_ilike'),
        Type.Literal('between'),
        Type.Literal('not_between'),
        Type.Literal('in'),
        Type.Literal('not_in'),
        Type.Literal('exists'),
        Type.Literal('not_exists'),
        Type.Literal('regexp'),
        Type.Literal('not_regexp'),
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('has'),
        Type.Literal('hasAny'),
        Type.Literal('hasAll'),
        Type.Literal('hasToken'),
      ]),
      { readOnly: true },
    ),
    supported_aggregations: Type.Array(MetricAggregationSchema, { readOnly: true }),
  },
  { ref: 'OtelEnumFieldDefinition' },
)

export type OtelEnumFieldDefinition = Static<typeof OtelEnumFieldDefinitionSchema>

export const OtelFloatFieldDefinitionSchema = Type.Object(
  {
    name: Type.String(),
    label: Type.String(),
    type: Type.Optional(Type.Literal('FLOAT', { default: 'FLOAT' })),
    group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_attribute_key: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      }),
    ),
    constraints: Type.Optional(Type.Union([FloatConstraintsSchema, Type.Null()])),
    supported_operators: Type.Array(
      Type.Union([
        Type.Literal('eq'),
        Type.Literal('neq'),
        Type.Literal('lt'),
        Type.Literal('lte'),
        Type.Literal('gt'),
        Type.Literal('gte'),
        Type.Literal('like'),
        Type.Literal('ilike'),
        Type.Literal('not_like'),
        Type.Literal('not_ilike'),
        Type.Literal('between'),
        Type.Literal('not_between'),
        Type.Literal('in'),
        Type.Literal('not_in'),
        Type.Literal('exists'),
        Type.Literal('not_exists'),
        Type.Literal('regexp'),
        Type.Literal('not_regexp'),
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('has'),
        Type.Literal('hasAny'),
        Type.Literal('hasAll'),
        Type.Literal('hasToken'),
      ]),
      { readOnly: true },
    ),
    supported_aggregations: Type.Array(MetricAggregationSchema, { readOnly: true }),
  },
  { ref: 'OtelFloatFieldDefinition' },
)

export type OtelFloatFieldDefinition = Static<typeof OtelFloatFieldDefinitionSchema>

export const GetPipelineResultFieldsSchema = Type.Object(
  {
    field_definitions: Type.Array(
      Type.Union([
        Type.Intersect([
          OtelEnumFieldDefinitionSchema,
          Type.Object({ type: Type.Literal('ENUM') }),
        ]),
        Type.Intersect([
          OtelFloatFieldDefinitionSchema,
          Type.Object({ type: Type.Literal('FLOAT') }),
        ]),
      ]),
    ),
  },
  { ref: 'GetPipelineResultFields' },
)

export type GetPipelineResultFields = Static<typeof GetPipelineResultFieldsSchema>

export const PipelineResultSchema = Type.Object(
  {
    trace_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
    span_id: Type.String({ pattern: '^[0-9a-f]{16}$' }),
    span_name: Type.String(),
    operation_name: Type.String(),
    tool_name: Type.String(),
    duration_ns: Type.Integer(),
    evaluated_at: Type.String({ format: 'date-time' }),
    judge_scores: Type.Record(Type.String(), Type.Number()),
    judge_labels: Type.Record(Type.String(), Type.String()),
    judge_explanations: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'PipelineResult' },
)

export type PipelineResult = Static<typeof PipelineResultSchema>

export const FeedResultGetPipelineResultSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(PipelineResultSchema)),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FeedResultGetPipelineResult' },
)

export type FeedResultGetPipelineResult = Static<typeof FeedResultGetPipelineResultSchema>

export const GetPipelineResultsSchema = Type.Object(
  { pipeline_results: FeedResultGetPipelineResultSchema },
  { ref: 'GetPipelineResults' },
)

export type GetPipelineResults = Static<typeof GetPipelineResultsSchema>

export const GetSpanEvaluationFieldOptionsSchema = Type.Object(
  { options: Type.Union([Type.Array(Type.String()), Type.Null()]) },
  { ref: 'GetSpanEvaluationFieldOptions' },
)

export type GetSpanEvaluationFieldOptions = Static<typeof GetSpanEvaluationFieldOptionsSchema>

export const GetSpanEvaluationFieldsSchema = Type.Object(
  { field_definitions: Type.Array(OtelFieldDefinitionSchema) },
  { ref: 'GetSpanEvaluationFields' },
)

export type GetSpanEvaluationFields = Static<typeof GetSpanEvaluationFieldsSchema>

export const GetSpanEvaluationSchema = Type.Object(
  {
    customer_id: Type.String(),
    organization_id: Type.String(),
    workspace_id: Type.String(),
    user_id: Type.String(),
    service_account_id: Type.Optional(Type.String({ default: '' })),
    trace_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
    span_id: Type.String({ pattern: '^[0-9a-f]{16}$' }),
    response_id: Type.String(),
    conversation_id: Type.String(),
    timestamp: Type.String({ format: 'date-time' }),
    evaluation_name: Type.String(),
    score_value: Type.Number(),
    score_label: Type.String(),
    explanation: Type.String(),
    metadata: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'GetSpanEvaluation' },
)

export type GetSpanEvaluation = Static<typeof GetSpanEvaluationSchema>

export const FeedResultGetSpanEvaluationSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(GetSpanEvaluationSchema)),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FeedResultGetSpanEvaluation' },
)

export type FeedResultGetSpanEvaluation = Static<typeof FeedResultGetSpanEvaluationSchema>

export const GetSpanEvaluationsSchema = Type.Object(
  { span_evaluations: FeedResultGetSpanEvaluationSchema },
  { ref: 'GetSpanEvaluations' },
)

export type GetSpanEvaluations = Static<typeof GetSpanEvaluationsSchema>

export const GetSpanFieldOptionsSchema = Type.Object(
  { options: Type.Union([Type.Array(Type.String()), Type.Null()]) },
  { ref: 'GetSpanFieldOptions' },
)

export type GetSpanFieldOptions = Static<typeof GetSpanFieldOptionsSchema>

export const GetSpanFieldsSchema = Type.Object(
  { field_definitions: Type.Array(OtelFieldDefinitionSchema) },
  { ref: 'GetSpanFields' },
)

export type GetSpanFields = Static<typeof GetSpanFieldsSchema>

export const GetSpanSchema = Type.Object(
  {
    customer_id: Type.String(),
    organization_id: Type.String(),
    workspace_id: Type.String(),
    user_id: Type.String(),
    service_account_id: Type.Optional(Type.String({ default: '' })),
    trace_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
    span_id: Type.String({ pattern: '^[0-9a-f]{16}$' }),
    parent_span_id: Type.String(),
    trace_state: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    duration_ns: Type.Integer(),
    span_name: Type.String(),
    span_kind: Type.String(),
    service_name: Type.String(),
    status_code: Type.Union([Type.Literal('Error'), Type.Literal('Ok'), Type.Literal('Unset')]),
    status_message: Type.String(),
    error_type: Type.String(),
    operation_name: Type.String(),
    provider_name: Type.String(),
    request_model: Type.String(),
    response_model: Type.String(),
    response_id: Type.String(),
    output_type: Type.String(),
    conversation_id: Type.String(),
    data_source_id: Type.String(),
    agent_id: Type.String(),
    agent_name: Type.String(),
    agent_version: Type.String(),
    agent_description: Type.String(),
    workflow_name: Type.String(),
    prompt_name: Type.String(),
    tool_name: Type.String(),
    tool_type: Type.String(),
    tool_call_id: Type.String(),
    input_messages: Type.String(),
    output_messages: Type.String(),
    system_instructions: Type.String(),
    tool_definitions: Type.String(),
    tool_call_arguments: Type.String(),
    tool_call_result: Type.String(),
    request_choice_count: Type.Integer(),
    request_max_tokens: Type.Integer(),
    request_temperature: Type.Union([Type.Number(), Type.Null()]),
    request_top_p: Type.Union([Type.Number(), Type.Null()]),
    request_top_k: Type.Union([Type.Number(), Type.Null()]),
    request_presence_penalty: Type.Union([Type.Number(), Type.Null()]),
    request_frequency_penalty: Type.Union([Type.Number(), Type.Null()]),
    request_seed: Type.Integer(),
    request_stop_sequences: Type.Array(Type.String()),
    request_encoding_formats: Type.Array(Type.String()),
    response_finish_reasons: Type.Array(Type.String()),
    usage_input_tokens: Type.Integer(),
    usage_output_tokens: Type.Integer(),
    usage_cache_read_input_tokens: Type.Integer(),
    usage_cache_creation_input_tokens: Type.Integer(),
    resource_attributes: Type.Record(Type.String(), Type.String()),
    span_attributes: Type.Record(Type.String(), Type.String()),
    scope_name: Type.String(),
    scope_version: Type.String(),
  },
  { ref: 'GetSpan' },
)

export type GetSpan = Static<typeof GetSpanSchema>

export const FeedResultGetSpanSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(GetSpanSchema)),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FeedResultGetSpan' },
)

export type FeedResultGetSpan = Static<typeof FeedResultGetSpanSchema>

export const GetSpansSchema = Type.Object({ spans: FeedResultGetSpanSchema }, { ref: 'GetSpans' })

export type GetSpans = Static<typeof GetSpansSchema>

export const GetTraceFieldOptionsSchema = Type.Object(
  { options: Type.Union([Type.Array(Type.String()), Type.Null()]) },
  { ref: 'GetTraceFieldOptions' },
)

export type GetTraceFieldOptions = Static<typeof GetTraceFieldOptionsSchema>

export const GetTraceFieldsSchema = Type.Object(
  { field_definitions: Type.Array(OtelFieldDefinitionSchema) },
  { ref: 'GetTraceFields' },
)

export type GetTraceFields = Static<typeof GetTraceFieldsSchema>

export const GetTraceSchema = Type.Object(
  {
    customer_id: Type.String(),
    organization_id: Type.String(),
    workspace_id: Type.String(),
    user_id: Type.String(),
    service_account_id: Type.Optional(Type.String({ default: '' })),
    trace_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
    root_span_id: Type.String({ pattern: '^[0-9a-f]{16}$' }),
    root_span_name: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    duration_ns: Type.Integer(),
    service_name: Type.String(),
    environment: Type.String(),
    conversation_id: Type.String(),
    workflow_name: Type.String(),
    agent_id: Type.String(),
    agent_name: Type.String(),
    status_code: Type.Union([Type.Literal('Error'), Type.Literal('Unset')]),
    error_count: Type.Integer(),
    span_count: Type.Integer(),
    gen_ai_span_count: Type.Integer(),
    llm_call_count: Type.Integer(),
    tool_call_count: Type.Integer(),
    retrieval_count: Type.Integer(),
    evaluation_count: Type.Integer(),
    input_tokens: Type.Integer(),
    output_tokens: Type.Integer(),
    cache_read_input_tokens: Type.Integer(),
    cache_creation_input_tokens: Type.Integer(),
    models_used: Type.Array(Type.String()),
    tools_used: Type.Array(Type.String()),
    first_turn_last_input_message: Type.String(),
    first_turn_last_output_message: Type.String(),
    last_turn_last_input_message: Type.String(),
    last_turn_last_output_message: Type.String(),
  },
  { ref: 'GetTrace' },
)

export type GetTrace = Static<typeof GetTraceSchema>

export const FeedResultGetTraceSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(GetTraceSchema)),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FeedResultGetTrace' },
)

export type FeedResultGetTrace = Static<typeof FeedResultGetTraceSchema>

export const GetTracesSchema = Type.Object(
  { traces: FeedResultGetTraceSchema },
  { ref: 'GetTraces' },
)

export type GetTraces = Static<typeof GetTracesSchema>

export const GranularitySchema = Type.Union(
  [
    Type.Literal('auto'),
    Type.Literal('second'),
    Type.Literal('minute'),
    Type.Literal('hour'),
    Type.Literal('day'),
    Type.Literal('week'),
    Type.Literal('month'),
  ],
  { ref: 'Granularity' },
)

export type Granularity = Static<typeof GranularitySchema>

export const JudgeDefinitionV1Schema = Type.Object(
  {
    model: Type.String({ minLength: 1, maxLength: 500 }),
    prompt: Type.String({ minLength: 1, maxLength: 20000 }),
    temperature: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1.5 }), Type.Null()]),
    ),
    top_p: Type.Optional(
      Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 1 }), Type.Null()]),
    ),
    max_tokens: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    random_seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    result_spec: EvaluationResultSpecSchema,
    mapping: Type.Optional(Type.Record(Type.String(), Type.String())),
    use_cache: Type.Optional(Type.Boolean({ default: true })),
  },
  {
    ref: 'JudgeDefinitionV1',
    additionalProperties: false,
    description: 'The fully materialized LLM judge behavior stored in a pipeline config.',
  },
)

export type JudgeDefinitionV1 = Static<typeof JudgeDefinitionV1Schema>

export const PaginatedResultEvaluationRunRecordV2ResponseSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(EvaluationRunRecordV2ResponseSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultEvaluationRunRecordV2Response' },
)

export type PaginatedResultEvaluationRunRecordV2Response = Static<
  typeof PaginatedResultEvaluationRunRecordV2ResponseSchema
>

export const ListEvaluationRunRecordsResponseSchema = Type.Object(
  { records: PaginatedResultEvaluationRunRecordV2ResponseSchema },
  { ref: 'ListEvaluationRunRecordsResponse' },
)

export type ListEvaluationRunRecordsResponse = Static<typeof ListEvaluationRunRecordsResponseSchema>

export const PaginatedResultEvaluationRunV2ResponseSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(EvaluationRunV2ResponseSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultEvaluationRunV2Response' },
)

export type PaginatedResultEvaluationRunV2Response = Static<
  typeof PaginatedResultEvaluationRunV2ResponseSchema
>

export const ListEvaluationRunsResponseSchema = Type.Object(
  { runs: PaginatedResultEvaluationRunV2ResponseSchema },
  { ref: 'ListEvaluationRunsResponse' },
)

export type ListEvaluationRunsResponse = Static<typeof ListEvaluationRunsResponseSchema>

export const OptimizationTrialObservationSchema = Type.Object(
  {
    observation_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), JsonValueSchema, { default: {} })),
    run: EvaluationRunV2ResponseSchema,
  },
  { ref: 'OptimizationTrialObservation' },
)

export type OptimizationTrialObservation = Static<typeof OptimizationTrialObservationSchema>

export const OptimizationTrialWithObservationsSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    optimization_id: Type.String({ format: 'uuid' }),
    algorithm_trial_key: Type.String(),
    status: Type.String(),
    parent_trial_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    hypothesis: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resolution: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata_: Type.Record(Type.String(), JsonValueSchema),
    observations: Type.Optional(Type.Array(OptimizationTrialObservationSchema, { default: [] })),
  },
  { ref: 'OptimizationTrialWithObservations' },
)

export type OptimizationTrialWithObservations = Static<
  typeof OptimizationTrialWithObservationsSchema
>

export const PaginatedResultOptimizationTrialWithObservationsSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(OptimizationTrialWithObservationsSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultOptimizationTrialWithObservations' },
)

export type PaginatedResultOptimizationTrialWithObservations = Static<
  typeof PaginatedResultOptimizationTrialWithObservationsSchema
>

export const ListOptimizationTrialsResponseSchema = Type.Object(
  { trials: PaginatedResultOptimizationTrialWithObservationsSchema },
  { ref: 'ListOptimizationTrialsResponse' },
)

export type ListOptimizationTrialsResponse = Static<typeof ListOptimizationTrialsResponseSchema>

export const OptimizationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    project_id: Type.String({ format: 'uuid' }),
    evaluation_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    steer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Array(Type.String(), { default: [] })),
    algorithm: Type.String(),
    status: Type.String(),
    source: Type.String(),
    workflow_execution_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    workflow_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    objective_spec: Type.Optional(
      Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()]),
    ),
    config: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    outcome: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
  },
  { ref: 'Optimization' },
)

export type Optimization = Static<typeof OptimizationSchema>

export const PaginatedResultOptimizationSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(OptimizationSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultOptimization' },
)

export type PaginatedResultOptimization = Static<typeof PaginatedResultOptimizationSchema>

export const ListOptimizationsResponseSchema = Type.Object(
  { optimizations: PaginatedResultOptimizationSchema },
  { ref: 'ListOptimizationsResponse' },
)

export type ListOptimizationsResponse = Static<typeof ListOptimizationsResponseSchema>

export const ScorerSummarySchema = Type.Object(
  {
    slug: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    kind: ScorerKindSchema,
    is_ootb: Type.Boolean(),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ScorerSummary' },
)

export type ScorerSummary = Static<typeof ScorerSummarySchema>

export const PaginatedResultScorerSummarySchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ScorerSummarySchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultScorerSummary' },
)

export type PaginatedResultScorerSummary = Static<typeof PaginatedResultScorerSummarySchema>

export const ListScorersResponseSchema = Type.Object(
  { scorers: PaginatedResultScorerSummarySchema },
  { ref: 'ListScorersResponse' },
)

export type ListScorersResponse = Static<typeof ListScorersResponseSchema>

export const MetricDefinitionSchema = Type.Object(
  { measure: Type.String(), aggregation: MetricAggregationSchema },
  { ref: 'MetricDefinition' },
)

export type MetricDefinition = Static<typeof MetricDefinitionSchema>

export const ModerationDefinitionV1Schema = Type.Object(
  {
    model: Type.Optional(
      Type.String({ minLength: 1, maxLength: 500, default: 'mistral-moderation-latest' }),
    ),
    target_attributes: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        default: ['gen_ai.input.messages', 'gen_ai.output.messages'],
      }),
    ),
  },
  { ref: 'ModerationDefinitionV1', additionalProperties: false },
)

export type ModerationDefinitionV1 = Static<typeof ModerationDefinitionV1Schema>

export const ObservabilityErrorCodeSchema = Type.Union(
  [
    Type.Literal('UNKNOWN_ERROR'),
    Type.Literal('VALIDATION_ERROR'),
    Type.Literal('AUTH_FORBIDDEN'),
    Type.Literal('AUTH_FORBIDDEN_NOT_WORKSPACE_ADMIN'),
    Type.Literal('AUTH_FORBIDDEN_WORKSPACE_NOT_FOUND'),
    Type.Literal('AUTH_FORBIDDEN_ROLE_NOT_FOUND'),
    Type.Literal('AUTH_UNAUTHORIZED'),
    Type.Literal('FEATURE_NOT_SUPPORTED'),
    Type.Literal('FIELDS_BAD_REQUEST'),
    Type.Literal('SEARCH_BAD_REQUEST'),
    Type.Literal('DATABASE_ERROR'),
    Type.Literal('DATABASE_TIMEOUT'),
    Type.Literal('DATABASE_UNAVAILABLE'),
    Type.Literal('DATABASE_QUERY_ERROR'),
    Type.Literal('SEARCH_FILTER_TO_SQL_CONVERSION_ERROR'),
    Type.Literal('JUDGE_CONVERSATION_FORMAT_ERROR'),
    Type.Literal('JUDGE_MISTRAL_API_ERROR'),
    Type.Literal('JUDGE_MISTRAL_API_TIMEOUT'),
    Type.Literal('JUDGE_NAME_ALREADY_EXISTS'),
    Type.Literal('JUDGE_NOT_FOUND'),
    Type.Literal('JUDGE_DID_NOT_CHANGE'),
    Type.Literal('JUDGE_WRITES_FROZEN'),
    Type.Literal('DATASET_NOT_FOUND'),
    Type.Literal('DATASET_TASK_NOT_FOUND'),
    Type.Literal('DATASET_RECORD_NOT_FOUND'),
    Type.Literal('DATASET_RECORD_ID_CONFLICT'),
    Type.Literal('DATASET_RECORD_FORMAT_ERROR'),
    Type.Literal('AGENT_NOT_FOUND'),
    Type.Literal('AGENT_MISTRAL_API_ERROR'),
    Type.Literal('EVALUATION_NOT_FOUND'),
    Type.Literal('EVALUATION_CURRENTLY_RUNNING'),
    Type.Literal('EVALUATION_RECORD_NOT_FOUND'),
    Type.Literal('EVALUATION_RUN_NOT_FOUND'),
    Type.Literal('EVALUATION_RUN_TRANSITION_IS_INVALID'),
    Type.Literal('EVALUATION_RUN_TRANSITION_IS_RUNNING_ALREADY'),
    Type.Literal('EVALUATION_RUN_TRANSITION_ERROR'),
    Type.Literal('EVALUATION_RUN_OUTPUT_RECORD_CONFLICT'),
    Type.Literal('EVALUATION_RUN_INPUT_RECORD_CONFLICT'),
    Type.Literal('TEMPLATE_ERROR'),
    Type.Literal('TEMPLATE_SYNTAX_ERROR'),
    Type.Literal('PROJECT_NOT_FOUND'),
    Type.Literal('PROJECT_NAME_ALREADY_EXISTS'),
    Type.Literal('PIPELINE_CONFIG_NOT_FOUND'),
    Type.Literal('PIPELINE_CONFIG_ALREADY_EXISTS'),
    Type.Literal('DESTINATION_NOT_FOUND'),
    Type.Literal('DESTINATION_ALREADY_EXISTS'),
    Type.Literal('PIPELINE_NOT_FOUND'),
    Type.Literal('PIPELINE_ALREADY_EXISTS'),
    Type.Literal('SCORER_NOT_FOUND'),
    Type.Literal('SCORER_ALREADY_EXISTS'),
    Type.Literal('SCORER_CONFIG_KIND_MISMATCH'),
    Type.Literal('EVALUATION_NAME_ALREADY_EXISTS'),
    Type.Literal('OPTIMIZATION_NOT_FOUND'),
    Type.Literal('OPTIMIZATION_TRIAL_KEY_ALREADY_EXISTS'),
    Type.Literal('OPTIMIZATION_TRIAL_OBSERVATION_ALREADY_EXISTS'),
    Type.Literal('TRACES_FILTER_QUERY_PARSE_ERROR'),
    Type.Literal('TRACE_NOT_FOUND'),
    Type.Literal('SPAN_NOT_FOUND'),
    Type.Literal('OCSF_NOT_ENABLED'),
  ],
  { ref: 'ObservabilityErrorCode' },
)

export type ObservabilityErrorCode = Static<typeof ObservabilityErrorCodeSchema>

export const ObservabilityErrorDetailSchema = Type.Object(
  { message: Type.String(), error_code: Type.Union([ObservabilityErrorCodeSchema, Type.Null()]) },
  { ref: 'ObservabilityErrorDetail' },
)

export type ObservabilityErrorDetail = Static<typeof ObservabilityErrorDetailSchema>

export const ObservabilityErrorSchema = Type.Object(
  { detail: ObservabilityErrorDetailSchema },
  { ref: 'ObservabilityError' },
)

export type ObservabilityError = Static<typeof ObservabilityErrorSchema>

export const OptimizationReferenceSchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), slug: Type.String(), name: Type.String() },
  { ref: 'OptimizationReference' },
)

export type OptimizationReference = Static<typeof OptimizationReferenceSchema>

export const OptimizationDetailSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    project_id: Type.String({ format: 'uuid' }),
    evaluation_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    steer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Array(Type.String(), { default: [] })),
    algorithm: Type.String(),
    status: Type.String(),
    source: Type.String(),
    workflow_execution_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    workflow_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    objective_spec: Type.Optional(
      Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()]),
    ),
    config: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    outcome: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    evaluation: Type.Optional(Type.Union([OptimizationReferenceSchema, Type.Null()])),
    project: Type.Optional(Type.Union([OptimizationReferenceSchema, Type.Null()])),
  },
  { ref: 'OptimizationDetail' },
)

export type OptimizationDetail = Static<typeof OptimizationDetailSchema>

export const OrderByClauseSchema = Type.Object(
  {
    field: Type.String(),
    direction: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
    ),
  },
  { ref: 'OrderByClause' },
)

export type OrderByClause = Static<typeof OrderByClauseSchema>

export const PipelineConfigScopeSchema = Type.Union(
  [Type.Literal('workspace'), Type.Literal('shared')],
  { ref: 'PipelineConfigScope' },
)

export type PipelineConfigScope = Static<typeof PipelineConfigScopeSchema>

export const PipelineKindSchema = Type.Union(
  [
    Type.Literal('detection-v1'),
    Type.Literal('moderation-v1'),
    Type.Literal('judge-v1'),
    Type.Literal('export-v1'),
  ],
  { ref: 'PipelineKind' },
)

export type PipelineKind = Static<typeof PipelineKindSchema>

export const PipelineConfigDefinitionSchema = Type.Union(
  [
    DetectionDefinitionV1Schema,
    ModerationDefinitionV1Schema,
    JudgeDefinitionV1Schema,
    ExportDefinitionV1Schema,
  ],
  { ref: 'PipelineConfigDefinition' },
)

export type PipelineConfigDefinition = Static<typeof PipelineConfigDefinitionSchema>

export const PipelineConfigSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    scope: PipelineConfigScopeSchema,
    workspace_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    slug: Type.String(),
    pipeline_kind: PipelineKindSchema,
    selectors: Type.Array(PipelineConfigSelectorSchema),
    sampling: Type.Optional(Type.Union([PipelineConfigSamplingSchema, Type.Null()])),
    enabled: Type.Boolean(),
    definition: PipelineConfigDefinitionSchema,
    scorer_slug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scorer_version: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PipelineConfig' },
)

export type PipelineConfig = Static<typeof PipelineConfigSchema>

export const PipelineSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    workspace_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    slug: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    selectors: Type.Array(PipelineConfigSelectorSchema),
    enabled: Type.Boolean(),
    creator_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    pipeline_configs: Type.Array(PipelineConfigSchema),
  },
  {
    ref: 'Pipeline',
    description: 'Pipeline response schema. Pipelines are hard-deleted — no deleted_at field.',
  },
)

export type Pipeline = Static<typeof PipelineSchema>

export const PaginatedResultPipelineSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(PipelineSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultPipeline' },
)

export type PaginatedResultPipeline = Static<typeof PaginatedResultPipelineSchema>

export const PipelinesResponseSchema = Type.Object(
  { pipelines: PaginatedResultPipelineSchema },
  { ref: 'PipelinesResponse' },
)

export type PipelinesResponse = Static<typeof PipelinesResponseSchema>

export const ProjectEvaluationSummarySchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), name: Type.String(), slug: Type.String() },
  {
    ref: 'ProjectEvaluationSummary',
    description:
      "A lightweight evaluation reference embedded in the projects listing, so the client can render a\nproject's evaluations without firing one request per project.",
  },
)

export type ProjectEvaluationSummary = Static<typeof ProjectEvaluationSummarySchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    workspace_id: Type.String({ format: 'uuid' }),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    name: Type.String(),
    slug: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    is_favorite: Type.Optional(Type.Boolean({ default: false })),
    evaluations: Type.Optional(Type.Array(ProjectEvaluationSummarySchema, { default: [] })),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const PaginatedResultProjectSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ProjectSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultProject' },
)

export type PaginatedResultProject = Static<typeof PaginatedResultProjectSchema>

export const ProjectsSchema = Type.Object(
  { projects: PaginatedResultProjectSchema },
  { ref: 'Projects' },
)

export type Projects = Static<typeof ProjectsSchema>

export const RunStatisticsResponseSchema = Type.Object(
  {
    run_id: Type.String({ format: 'uuid' }),
    statistics: Type.Record(Type.String(), EvaluatorStatisticsSchema),
    goal_results: Type.Optional(Type.Record(Type.String(), GoalResultSchema, { default: {} })),
    passed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'RunStatisticsResponse' },
)

export type RunStatisticsResponse = Static<typeof RunStatisticsResponseSchema>

export const PaginatedResultEvaluationRunV2WithRefsResponseSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(EvaluationRunV2WithRefsResponseSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultEvaluationRunV2WithRefsResponse' },
)

export type PaginatedResultEvaluationRunV2WithRefsResponse = Static<
  typeof PaginatedResultEvaluationRunV2WithRefsResponseSchema
>

export const SearchAllEvaluationRunsResponseSchema = Type.Object(
  { runs: PaginatedResultEvaluationRunV2WithRefsResponseSchema },
  { ref: 'SearchAllEvaluationRunsResponse' },
)

export type SearchAllEvaluationRunsResponse = Static<typeof SearchAllEvaluationRunsResponseSchema>

export const SpanDatasetSourceNamespaceSchema = Type.Union(
  [Type.Literal('span_attributes'), Type.Literal('resource_attributes')],
  {
    ref: 'SpanDatasetSourceNamespace',
    description: 'Attribute maps that may supply dataset payload values.',
  },
)

export type SpanDatasetSourceNamespace = Static<typeof SpanDatasetSourceNamespaceSchema>

export const SpanDatasetSourceReferenceSchema = Type.Object(
  {
    namespace: SpanDatasetSourceNamespaceSchema,
    key: Type.String({
      minLength: 1,
      description: 'Literal attribute dictionary key; dots do not denote a nested path.',
    }),
  },
  { ref: 'SpanDatasetSourceReference' },
)

export type SpanDatasetSourceReference = Static<typeof SpanDatasetSourceReferenceSchema>

export const SpanDatasetMappingSchema = Type.Object(
  {
    target_field: Type.String({
      minLength: 1,
      description: 'Literal top-level key to create in the dataset record payload.',
    }),
    source_field: SpanDatasetSourceReferenceSchema,
  },
  { ref: 'SpanDatasetMapping' },
)

export type SpanDatasetMapping = Static<typeof SpanDatasetMappingSchema>

export const SpanDatasetMappingContractSchema = Type.Object(
  { version: Type.Literal(1), mappings: Type.Array(SpanDatasetMappingSchema) },
  {
    ref: 'SpanDatasetMappingContract',
    description:
      'Mapping rules applied independently to every requested telemetry span.\n\nVersion 1 mappings are optional per span: a missing, null, blank-string, or empty-array\nsource omits the target key. JSON object and array strings become structured values;\nscalar-looking and malformed JSON strings remain strings.',
  },
)

export type SpanDatasetMappingContract = Static<typeof SpanDatasetMappingContractSchema>

export const TelemetrySpanReferenceSchema = Type.Object(
  {
    trace_id: Type.String({ pattern: '^[0-9a-f]{32}$' }),
    span_id: Type.String({ pattern: '^[0-9a-f]{16}$' }),
  },
  {
    ref: 'TelemetrySpanReference',
    description: 'Immutable provenance used to identify a telemetry span.',
  },
)

export type TelemetrySpanReference = Static<typeof TelemetrySpanReferenceSchema>

export const TimeDimensionSchema = Type.Object(
  { granularity: Type.Optional(Type.Intersect([GranularitySchema], { default: 'auto' })) },
  { ref: 'TimeDimension' },
)

export type TimeDimension = Static<typeof TimeDimensionSchema>

export const UpdatePipelineRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 200 })),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 2000 }), Type.Null()])),
    selectors: Type.Optional(Type.Array(PipelineConfigSelectorSchema, { minItems: 1 })),
    definitions: Type.Optional(Type.Array(LlmJudgeReferenceSchema, { minItems: 1 })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'UpdatePipelineRequest' },
)

export type UpdatePipelineRequest = Static<typeof UpdatePipelineRequestSchema>

export const AnnotationsSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([Type.Literal('user'), Type.Literal('assistant')])),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
    lastModified: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'Annotations',
    description:
      'Optional annotations the client can use to inform how objects are used or displayed.',
  },
)

export type Annotations = Static<typeof AnnotationsSchema>

export const AudioContentSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('audio', { default: 'audio' })),
    data: Type.String(),
    mimeType: Type.String(),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'AudioContent', description: 'Audio provided to or from an LLM.' },
)

export type AudioContent = Static<typeof AudioContentSchema>

export const AuthDataSchema = Type.Object(
  {
    client_id: Type.String(),
    client_secret: Type.Optional(Type.Union([Type.String({ writeOnly: true }), Type.Null()])),
    client_scopes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'AuthData' },
)

export type AuthData = Static<typeof AuthDataSchema>

export const AuthStatusSchema = Type.Union(
  [Type.Literal('valid'), Type.Literal('invalid'), Type.Literal('error')],
  { ref: 'AuthStatus' },
)

export type AuthStatus = Static<typeof AuthStatusSchema>

export const AuthUrlResponseSchema = Type.Object(
  { auth_url: Type.String(), ttl: Type.Integer() },
  { ref: 'AuthUrlResponse' },
)

export type AuthUrlResponse = Static<typeof AuthUrlResponseSchema>

export const AuthenticationTypeSchema = Type.Union(
  [
    Type.Literal('oauth2'),
    Type.Literal('bearer'),
    Type.Literal('none'),
    Type.Literal('github_app'),
    Type.Literal('slack_app'),
  ],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const ConsumerTypeSchema = Type.Union(
  [Type.Literal('user'), Type.Literal('org'), Type.Literal('workspace'), Type.Literal('system')],
  { ref: 'ConsumerType' },
)

export type ConsumerType = Static<typeof ConsumerTypeSchema>

export const HTTPStatusSchema = Type.Union(
  [
    Type.Literal(100),
    Type.Literal(101),
    Type.Literal(102),
    Type.Literal(103),
    Type.Literal(200),
    Type.Literal(201),
    Type.Literal(202),
    Type.Literal(203),
    Type.Literal(204),
    Type.Literal(205),
    Type.Literal(206),
    Type.Literal(207),
    Type.Literal(208),
    Type.Literal(226),
    Type.Literal(300),
    Type.Literal(301),
    Type.Literal(302),
    Type.Literal(303),
    Type.Literal(304),
    Type.Literal(305),
    Type.Literal(307),
    Type.Literal(308),
    Type.Literal(400),
    Type.Literal(401),
    Type.Literal(402),
    Type.Literal(403),
    Type.Literal(404),
    Type.Literal(405),
    Type.Literal(406),
    Type.Literal(407),
    Type.Literal(408),
    Type.Literal(409),
    Type.Literal(410),
    Type.Literal(411),
    Type.Literal(412),
    Type.Literal(413),
    Type.Literal(414),
    Type.Literal(415),
    Type.Literal(416),
    Type.Literal(417),
    Type.Literal(418),
    Type.Literal(421),
    Type.Literal(422),
    Type.Literal(423),
    Type.Literal(424),
    Type.Literal(425),
    Type.Literal(426),
    Type.Literal(428),
    Type.Literal(429),
    Type.Literal(431),
    Type.Literal(451),
    Type.Literal(500),
    Type.Literal(501),
    Type.Literal(502),
    Type.Literal(503),
    Type.Literal(504),
    Type.Literal(505),
    Type.Literal(506),
    Type.Literal(507),
    Type.Literal(508),
    Type.Literal(510),
    Type.Literal(511),
  ],
  {
    ref: 'HTTPStatus',
    description:
      'HTTP status codes and reason phrases\n\nStatus codes from the following RFCs are all observed:\n\n    * RFC 7231: Hypertext Transfer Protocol (HTTP/1.1), obsoletes 2616\n    * RFC 6585: Additional HTTP Status Codes\n    * RFC 3229: Delta encoding in HTTP\n    * RFC 4918: HTTP Extensions for WebDAV, obsoletes 2518\n    * RFC 5842: Binding Extensions to WebDAV\n    * RFC 7238: Permanent Redirect\n    * RFC 2295: Transparent Content Negotiation in HTTP\n    * RFC 2774: An HTTP Extension Framework\n    * RFC 7725: An HTTP Status Code to Report Legal Obstacles\n    * RFC 7540: Hypertext Transfer Protocol Version 2 (HTTP/2)\n    * RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)\n    * RFC 8297: An HTTP Status Code for Indicating Hints\n    * RFC 8470: Using Early Data in HTTP',
  },
)

export type HTTPStatus = Static<typeof HTTPStatusSchema>

export const CredentialsStatusErrorReasonSchema = Type.Union(
  [
    Type.Literal('oauth expired'),
    Type.Literal('oauth near expiry'),
    Type.Literal('empty credentials'),
    Type.Literal('blank bearer token'),
    Type.Literal('unparsable credentials'),
    Type.Literal('you need to reconnect'),
    Type.Literal('oauth refresh error'),
    Type.Literal('MCP server unreachable'),
    Type.Literal('MCP server timed out'),
    Type.Literal('MCP server error'),
    Type.Literal('unknown error'),
  ],
  { ref: 'CredentialsStatusErrorReason' },
)

export type CredentialsStatusErrorReason = Static<typeof CredentialsStatusErrorReasonSchema>

export const CredentialsStatusSchema = Type.Object(
  {
    status_type: AuthStatusSchema,
    last_checked_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    error_http_code: Type.Optional(Type.Union([HTTPStatusSchema, Type.Null()])),
    error_message: Type.Optional(Type.Union([CredentialsStatusErrorReasonSchema, Type.Null()])),
  },
  { ref: 'CredentialsStatus' },
)

export type CredentialsStatus = Static<typeof CredentialsStatusSchema>

export const AuthenticationConfigurationSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authentication_type: AuthenticationTypeSchema,
    scope: ConsumerTypeSchema,
    status: Type.Optional(Type.Union([CredentialsStatusSchema, Type.Null()])),
    is_default: Type.Optional(Type.Boolean({ default: false })),
    creator_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'AuthenticationConfiguration' },
)

export type AuthenticationConfiguration = Static<typeof AuthenticationConfigurationSchema>

export const ConnectorAuthenticationHeaderSchema = Type.Object(
  {
    name: Type.String(),
    is_required: Type.Optional(Type.Boolean({ default: true })),
    is_secret: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ConnectorAuthenticationHeader' },
)

export type ConnectorAuthenticationHeader = Static<typeof ConnectorAuthenticationHeaderSchema>

export const GlobalHeaderValueSchema = Type.Object(
  { is_secret: Type.Optional(Type.Boolean({ default: true })), value: Type.String() },
  {
    ref: 'GlobalHeaderValue',
    description:
      'Value of a connector-wide header. ``value`` is plaintext in memory so create\nround-trips and encryption-at-rest keep the real value; secrets are redacted only\non JSON serialization (API responses).',
  },
)

export type GlobalHeaderValue = Static<typeof GlobalHeaderValueSchema>

export const Oauth2MetadataSecretsSchema = Type.Object(
  {
    client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    client_secret: Type.Optional(Type.Union([Type.String({ writeOnly: true }), Type.Null()])),
    client_id_issued_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    client_secret_expires_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'Oauth2MetadataSecrets',
    description:
      "OAuth2 client credentials stored alongside a connector's authentication method.\n\nUsed by OAuth2 and Slack App auth types for token exchange and refresh flows.\nContains the client credentials obtained during OAuth2 Dynamic Client Registration\nor provided at connector creation time.",
  },
)

export type Oauth2MetadataSecrets = Static<typeof Oauth2MetadataSecretsSchema>

export const OAuthMetadataSourceSchema = Type.Union(
  [Type.Literal('autodiscovery'), Type.Literal('provided')],
  {
    ref: 'OAuthMetadataSource',
    description: "How a connector's OAuth server metadata was obtained.",
  },
)

export type OAuthMetadataSource = Static<typeof OAuthMetadataSourceSchema>

export const ExtendedOAuthServerMetadataSchema = Type.Object(
  {
    issuer: Type.String({ format: 'uri', minLength: 1 }),
    authorization_endpoint: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    token_endpoint: Type.String({ format: 'uri', minLength: 1 }),
    registration_endpoint: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    scopes_supported: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    response_types_supported: Type.Optional(Type.Array(Type.String(), { default: ['code'] })),
    response_modes_supported: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    grant_types_supported: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    token_endpoint_auth_methods_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    token_endpoint_auth_signing_alg_values_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    service_documentation: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    ui_locales_supported: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    op_policy_uri: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    op_tos_uri: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    revocation_endpoint: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    revocation_endpoint_auth_methods_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    revocation_endpoint_auth_signing_alg_values_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    introspection_endpoint: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1 }), Type.Null()]),
    ),
    introspection_endpoint_auth_methods_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    introspection_endpoint_auth_signing_alg_values_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    code_challenge_methods_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    client_id_metadata_document_supported: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    authorization_response_iss_parameter_supported: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    authorization_grant_profiles_supported: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    x_source: Type.Optional(Type.Union([OAuthMetadataSourceSchema, Type.Null()])),
    x_resource_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    x_scope: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'ExtendedOAuthServerMetadata',
    description:
      'Custom superset of RFC 8414 OAuth 2.0 Authorization Server Metadata.\n\nStored at connector creation time (provided for HTTP connectors, discovered via .well-known for MCP).\nMirrors the shape of .well-known/oauth-authorization-server responses.',
  },
)

export type ExtendedOAuthServerMetadata = Static<typeof ExtendedOAuthServerMetadataSchema>

export const AuthenticationMethodCreateOrUpdateRequestSchema = Type.Object(
  {
    method_type: AuthenticationTypeSchema,
    headers: Type.Optional(
      Type.Union([Type.Array(ConnectorAuthenticationHeaderSchema), Type.Null()], {
        description: 'Set of headers to connect to the connector',
      }),
    ),
    global_headers: Type.Optional(
      Type.Record(Type.String(), GlobalHeaderValueSchema, {
        description:
          'Connector-wide headers keyed by header name, applied to every credential. Secret values are encrypted at rest and never returned in clear.',
        default: {},
      }),
    ),
    oauth2_metadata_secrets: Type.Optional(
      Type.Union([Oauth2MetadataSecretsSchema, Type.Null()], {
        description: 'New OAuth2 client credentials (client_id and client_secret).',
      }),
    ),
    oauth2_server_metadata: Type.Optional(
      Type.Union([ExtendedOAuthServerMetadataSchema, Type.Null()], {
        description: 'New OAuth2 authorization server metadata.',
      }),
    ),
  },
  { ref: 'AuthenticationMethodCreateOrUpdateRequest' },
)

export type AuthenticationMethodCreateOrUpdateRequest = Static<
  typeof AuthenticationMethodCreateOrUpdateRequestSchema
>

export const BearerAuthMethodSchema = Type.Object(
  {
    method_type: Type.Optional(Type.Literal('bearer', { default: 'bearer' })),
    headers: Type.Optional(
      Type.Union([Type.Array(ConnectorAuthenticationHeaderSchema), Type.Null()], {
        description: 'Optional additional headers sent with requests.',
      }),
    ),
  },
  { ref: 'BearerAuthMethod', additionalProperties: false },
)

export type BearerAuthMethod = Static<typeof BearerAuthMethodSchema>

export const BlobResourceContentsSchema = Type.Object(
  {
    uri: Type.String(),
    mimeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    blob: Type.String(),
  },
  { ref: 'BlobResourceContents', description: 'Binary contents of a resource.' },
)

export type BlobResourceContents = Static<typeof BlobResourceContentsSchema>

export const SamplingContextCapabilitySchema = Type.Object(
  {},
  {
    ref: 'SamplingContextCapability',
    description:
      "Capability for context inclusion during sampling.\n\nIndicates support for non-'none' values in the includeContext parameter.\nSOFT-DEPRECATED: New implementations should use tools parameter instead.",
  },
)

export type SamplingContextCapability = Static<typeof SamplingContextCapabilitySchema>

export const SamplingToolsCapabilitySchema = Type.Object(
  {},
  {
    ref: 'SamplingToolsCapability',
    description:
      'Capability indicating support for tool calling during sampling.\n\nWhen present in ClientCapabilities.sampling, indicates that the client\nsupports the tools and toolChoice parameters in sampling requests.',
  },
)

export type SamplingToolsCapability = Static<typeof SamplingToolsCapabilitySchema>

export const SamplingCapabilitySchema = Type.Object(
  {
    context: Type.Optional(Type.Union([SamplingContextCapabilitySchema, Type.Null()])),
    tools: Type.Optional(Type.Union([SamplingToolsCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'SamplingCapability',
    description:
      'Sampling capability structure. Deprecated in 2026-07-28 (SEP-2577); shape unchanged.',
  },
)

export type SamplingCapability = Static<typeof SamplingCapabilitySchema>

export const FormElicitationCapabilitySchema = Type.Object(
  {},
  { ref: 'FormElicitationCapability', description: 'Capability for form mode elicitation.' },
)

export type FormElicitationCapability = Static<typeof FormElicitationCapabilitySchema>

export const UrlElicitationCapabilitySchema = Type.Object(
  {},
  {
    ref: 'UrlElicitationCapability',
    description: 'Capability for URL mode elicitation (2025-11-25+).',
  },
)

export type UrlElicitationCapability = Static<typeof UrlElicitationCapabilitySchema>

export const ElicitationCapabilitySchema = Type.Object(
  {
    form: Type.Optional(Type.Union([FormElicitationCapabilitySchema, Type.Null()])),
    url: Type.Optional(Type.Union([UrlElicitationCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'ElicitationCapability',
    description:
      'Capability for elicitation operations.\n\nClients must support at least one mode (form or url).',
  },
)

export type ElicitationCapability = Static<typeof ElicitationCapabilitySchema>

export const RootsCapabilitySchema = Type.Object(
  { listChanged: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])) },
  {
    ref: 'RootsCapability',
    description:
      'Capability for root operations.\n\nDeprecated in protocol 2026-07-28 (SEP-2577) but still carried there as an\nempty object (`list_changed` exists only through 2025-11-25).',
  },
)

export type RootsCapability = Static<typeof RootsCapabilitySchema>

export const TasksListCapabilitySchema = Type.Object(
  {},
  {
    ref: 'TasksListCapability',
    description: 'Capability for tasks listing operations (2025-11-25 only).',
  },
)

export type TasksListCapability = Static<typeof TasksListCapabilitySchema>

export const TasksCancelCapabilitySchema = Type.Object(
  {},
  {
    ref: 'TasksCancelCapability',
    description: 'Capability for tasks cancel operations (2025-11-25 only).',
  },
)

export type TasksCancelCapability = Static<typeof TasksCancelCapabilitySchema>

export const TasksCreateMessageCapabilitySchema = Type.Object(
  {},
  {
    ref: 'TasksCreateMessageCapability',
    description: 'Capability for task-augmented sampling/createMessage requests (2025-11-25 only).',
  },
)

export type TasksCreateMessageCapability = Static<typeof TasksCreateMessageCapabilitySchema>

export const TasksSamplingCapabilitySchema = Type.Object(
  { createMessage: Type.Optional(Type.Union([TasksCreateMessageCapabilitySchema, Type.Null()])) },
  {
    ref: 'TasksSamplingCapability',
    description: 'Capability for task-augmented sampling operations (2025-11-25 only).',
  },
)

export type TasksSamplingCapability = Static<typeof TasksSamplingCapabilitySchema>

export const TasksCreateElicitationCapabilitySchema = Type.Object(
  {},
  {
    ref: 'TasksCreateElicitationCapability',
    description: 'Capability for task-augmented elicitation/create requests (2025-11-25 only).',
  },
)

export type TasksCreateElicitationCapability = Static<typeof TasksCreateElicitationCapabilitySchema>

export const TasksElicitationCapabilitySchema = Type.Object(
  { create: Type.Optional(Type.Union([TasksCreateElicitationCapabilitySchema, Type.Null()])) },
  {
    ref: 'TasksElicitationCapability',
    description: 'Capability for task-augmented elicitation operations (2025-11-25 only).',
  },
)

export type TasksElicitationCapability = Static<typeof TasksElicitationCapabilitySchema>

export const ClientTasksRequestsCapabilitySchema = Type.Object(
  {
    sampling: Type.Optional(Type.Union([TasksSamplingCapabilitySchema, Type.Null()])),
    elicitation: Type.Optional(Type.Union([TasksElicitationCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'ClientTasksRequestsCapability',
    description:
      'Specifies which request types the client can augment with tasks (2025-11-25 only).',
  },
)

export type ClientTasksRequestsCapability = Static<typeof ClientTasksRequestsCapabilitySchema>

export const ClientTasksCapabilitySchema = Type.Object(
  {
    list: Type.Optional(Type.Union([TasksListCapabilitySchema, Type.Null()])),
    cancel: Type.Optional(Type.Union([TasksCancelCapabilitySchema, Type.Null()])),
    requests: Type.Optional(Type.Union([ClientTasksRequestsCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'ClientTasksCapability',
    description: 'Capability for client tasks operations (2025-11-25 only).',
  },
)

export type ClientTasksCapability = Static<typeof ClientTasksCapabilitySchema>

export const ClientCapabilitiesSchema = Type.Object(
  {
    experimental: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    sampling: Type.Optional(Type.Union([SamplingCapabilitySchema, Type.Null()])),
    elicitation: Type.Optional(Type.Union([ElicitationCapabilitySchema, Type.Null()])),
    roots: Type.Optional(Type.Union([RootsCapabilitySchema, Type.Null()])),
    extensions: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    tasks: Type.Optional(Type.Union([ClientTasksCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'ClientCapabilities',
    description:
      'Capabilities a client may support.\n\nNot a closed set: any client can define additional capabilities. Sent once in\n`initialize` through 2025-11-25; per-request in `_meta` on 2026-07-28.',
  },
)

export type ClientCapabilities = Static<typeof ClientCapabilitiesSchema>

export const CompletionsCapabilitySchema = Type.Object(
  {},
  { ref: 'CompletionsCapability', description: 'Capability for completions operations.' },
)

export type CompletionsCapability = Static<typeof CompletionsCapabilitySchema>

export const OAuth2ClientCredentialsInputSchema = Type.Object(
  {
    grant_type: Type.Literal('client_credentials'),
    client_id: Type.String({ minLength: 1, maxLength: 8192 }),
    client_secret: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 8192, writeOnly: true }), Type.Null()]),
    ),
    client_certificate: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 16384 }), Type.Null()], {
        description: 'PEM X.509 certificate registered on the OAuth2 client, for private_key_jwt.',
      }),
    ),
    client_private_key: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 16384, writeOnly: true }), Type.Null()], {
        description:
          'Unencrypted PEM RSA private key matching client_certificate, for private_key_jwt.',
      }),
    ),
  },
  { ref: 'OAuth2ClientCredentialsInput', additionalProperties: false },
)

export type OAuth2ClientCredentialsInput = Static<typeof OAuth2ClientCredentialsInputSchema>

export const ConnectionCredentialsInputSchema = Type.Object(
  {
    oauth: Type.Optional(Type.Union([OAuth2ClientCredentialsInputSchema, Type.Null()])),
    headers: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    query_params: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    bearer_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ConnectionCredentialsInput', additionalProperties: false },
)

export type ConnectionCredentialsInput = Static<typeof ConnectionCredentialsInputSchema>

export const ToolPropertiesSchema = Type.Object(
  { read_only: Type.Union([Type.Boolean(), Type.Null()]) },
  { ref: 'ToolProperties' },
)

export type ToolProperties = Static<typeof ToolPropertiesSchema>

export const LogicalExpressionSchema = Type.Cyclic(
  {
    LogicalExpressionSchema: Type.Object({
      type: Type.Union([Type.Literal('and'), Type.Literal('or')]),
      expressions: Type.Array(
        Type.Union([
          Type.Array(Type.String(), { uniqueItems: true }),
          Type.Ref('LogicalExpressionSchema'),
          ToolPropertiesSchema,
        ]),
      ),
    }),
  },
  'LogicalExpressionSchema',
  { ref: 'LogicalExpression' },
)

export type LogicalExpression = Static<typeof LogicalExpressionSchema>

export const ToolExecutionConfigurationSchema = Type.Object(
  {
    requires_confirmation: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { uniqueItems: true }),
        LogicalExpressionSchema,
        ToolPropertiesSchema,
        Type.Null(),
      ]),
    ),
    skip_confirmation: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { uniqueItems: true }),
        LogicalExpressionSchema,
        ToolPropertiesSchema,
        Type.Null(),
      ]),
    ),
    include: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    exclude: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ToolExecutionConfiguration' },
)

export type ToolExecutionConfiguration = Static<typeof ToolExecutionConfigurationSchema>

export const ConnectionPreferenceSchema = Type.Object(
  {
    tool_configuration: ToolExecutionConfigurationSchema,
    consumer_type: Type.Optional(Type.Union([ConsumerTypeSchema, Type.Null()])),
    http_proxy_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          'Whether raw HTTP calls through this connector are allowed at this level. Only applies to HTTP connectors: null when the level has no opinion, always the case for other connectors. False at any level switches them off for this level and the ones below.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Deprecated: always `default`, a connection holds a single preference.',
        deprecated: true,
        default: 'default',
      }),
    ),
    is_default: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Deprecated: always `true`.',
        deprecated: true,
        default: true,
      }),
    ),
  },
  { ref: 'ConnectionPreference' },
)

export type ConnectionPreference = Static<typeof ConnectionPreferenceSchema>

export const LoggingCapabilitySchema = Type.Object(
  {},
  { ref: 'LoggingCapability', description: 'Capability for logging operations.' },
)

export type LoggingCapability = Static<typeof LoggingCapabilitySchema>

export const PromptsCapabilitySchema = Type.Object(
  { listChanged: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])) },
  { ref: 'PromptsCapability', description: 'Capability for prompts operations.' },
)

export type PromptsCapability = Static<typeof PromptsCapabilitySchema>

export const ResourcesCapabilitySchema = Type.Object(
  {
    subscribe: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    listChanged: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'ResourcesCapability', description: 'Capability for resources operations.' },
)

export type ResourcesCapability = Static<typeof ResourcesCapabilitySchema>

export const ToolsCapabilitySchema = Type.Object(
  { listChanged: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])) },
  { ref: 'ToolsCapability', description: 'Capability for tools operations.' },
)

export type ToolsCapability = Static<typeof ToolsCapabilitySchema>

export const TasksCallCapabilitySchema = Type.Object(
  {},
  {
    ref: 'TasksCallCapability',
    description: 'Capability for task-augmented tools/call requests (2025-11-25 only).',
  },
)

export type TasksCallCapability = Static<typeof TasksCallCapabilitySchema>

export const TasksToolsCapabilitySchema = Type.Object(
  { call: Type.Optional(Type.Union([TasksCallCapabilitySchema, Type.Null()])) },
  {
    ref: 'TasksToolsCapability',
    description: 'Capability for task-augmented tool operations (2025-11-25 only).',
  },
)

export type TasksToolsCapability = Static<typeof TasksToolsCapabilitySchema>

export const ServerTasksRequestsCapabilitySchema = Type.Object(
  { tools: Type.Optional(Type.Union([TasksToolsCapabilitySchema, Type.Null()])) },
  {
    ref: 'ServerTasksRequestsCapability',
    description:
      'Specifies which request types the server can augment with tasks (2025-11-25 only).',
  },
)

export type ServerTasksRequestsCapability = Static<typeof ServerTasksRequestsCapabilitySchema>

export const ServerTasksCapabilitySchema = Type.Object(
  {
    list: Type.Optional(Type.Union([TasksListCapabilitySchema, Type.Null()])),
    cancel: Type.Optional(Type.Union([TasksCancelCapabilitySchema, Type.Null()])),
    requests: Type.Optional(Type.Union([ServerTasksRequestsCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'ServerTasksCapability',
    description: 'Capability for server tasks operations (2025-11-25 only).',
  },
)

export type ServerTasksCapability = Static<typeof ServerTasksCapabilitySchema>

export const ServerCapabilitiesSchema = Type.Object(
  {
    experimental: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    logging: Type.Optional(Type.Union([LoggingCapabilitySchema, Type.Null()])),
    prompts: Type.Optional(Type.Union([PromptsCapabilitySchema, Type.Null()])),
    resources: Type.Optional(Type.Union([ResourcesCapabilitySchema, Type.Null()])),
    tools: Type.Optional(Type.Union([ToolsCapabilitySchema, Type.Null()])),
    completions: Type.Optional(Type.Union([CompletionsCapabilitySchema, Type.Null()])),
    extensions: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    tasks: Type.Optional(Type.Union([ServerTasksCapabilitySchema, Type.Null()])),
  },
  {
    ref: 'ServerCapabilities',
    description: 'Capabilities that a server may support. Not a closed set.',
  },
)

export type ServerCapabilities = Static<typeof ServerCapabilitiesSchema>

export const MCPServerRepositorySchema = Type.Object(
  {
    url: Type.String({ description: 'Repository URL' }),
    source: Type.String({ description: "Source identifier (e.g. 'github')" }),
    subfolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MCPServerRepository', description: 'Source repository information (SEP-2127).' },
)

export type MCPServerRepository = Static<typeof MCPServerRepositorySchema>

export const MCPServerIconSchema = Type.Object(
  {
    src: Type.String(),
    mimeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sizes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    theme: Type.Optional(
      Type.Union([Type.Union([Type.Literal('light'), Type.Literal('dark')]), Type.Null()]),
    ),
  },
  {
    ref: 'MCPServerIcon',
    description: 'An optionally-sized icon for display in a user interface (2025-11-25+).',
  },
)

export type MCPServerIcon = Static<typeof MCPServerIconSchema>

export const MCPServerRemoteHeaderSchema = Type.Object(
  {
    name: Type.String({ description: 'Header name' }),
    description: Type.String({ description: 'Human-readable description of the header' }),
    isRequired: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    isSecret: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    default: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    choices: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  {
    ref: 'MCPServerRemoteHeader',
    description: 'Header definition for a remote transport (SEP-2127).',
  },
)

export type MCPServerRemoteHeader = Static<typeof MCPServerRemoteHeaderSchema>

export const MCPServerAuthenticationRequirementSchema = Type.Object(
  {
    required: Type.Boolean({ description: 'Whether authentication is mandatory' }),
    schemes: Type.Optional(
      Type.Array(Type.String(), {
        description: "Supported schemes (e.g. ['bearer', 'oauth2'])",
        default: [],
      }),
    ),
  },
  {
    ref: 'MCPServerAuthenticationRequirement',
    description: 'Authentication requirements for a remote transport (SEP-2127).',
  },
)

export type MCPServerAuthenticationRequirement = Static<
  typeof MCPServerAuthenticationRequirementSchema
>

export const MCPServerRemoteSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('streamable-http'), Type.Literal('sse')], {
      description: 'Transport type',
    }),
    url: Type.String({ description: 'Transport endpoint URL' }),
    supportedProtocolVersions: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    headers: Type.Optional(Type.Union([Type.Array(MCPServerRemoteHeaderSchema), Type.Null()])),
    authentication: Type.Optional(
      Type.Union([MCPServerAuthenticationRequirementSchema, Type.Null()]),
    ),
  },
  { ref: 'MCPServerRemote', description: 'Remote transport endpoint (SEP-2127).' },
)

export type MCPServerRemote = Static<typeof MCPServerRemoteSchema>

export const MCPResourceSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mimeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    icons: Type.Optional(Type.Union([Type.Array(MCPServerIconSchema), Type.Null()])),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'MCPResource' },
)

export type MCPResource = Static<typeof MCPResourceSchema>

export const ToolExecutionSchema = Type.Object(
  {
    taskSupport: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('forbidden'), Type.Literal('optional'), Type.Literal('required')]),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ToolExecution',
    description: 'Execution-related properties for a tool (2025-11-25 only).',
  },
)

export type ToolExecution = Static<typeof ToolExecutionSchema>

export const ToolAnnotationsSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    readOnlyHint: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    destructiveHint: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    idempotentHint: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    openWorldHint: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  {
    ref: 'ToolAnnotations',
    description:
      'Additional properties describing a Tool to clients.\n\nNOTE: all properties in ToolAnnotations are **hints**.\nThey are not guaranteed to provide a faithful description of\ntool behavior (including descriptive properties like `title`).\n\nClients should never make tool use decisions based on ToolAnnotations\nreceived from untrusted servers.',
  },
)

export type ToolAnnotations = Static<typeof ToolAnnotationsSchema>

export const MCPUIToolMetaSchema = Type.Object(
  {
    resourceUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    visibility: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([Type.Literal('model'), Type.Literal('app')])),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MCPUIToolMeta', description: 'UI metadata for tools that reference UI resources.' },
)

export type MCPUIToolMeta = Static<typeof MCPUIToolMetaSchema>

export const MCPSupportedLanguageSchema = Type.Union(
  [
    Type.Literal('en'),
    Type.Literal('fr'),
    Type.Literal('de'),
    Type.Literal('es'),
    Type.Literal('pl'),
    Type.Literal('it'),
    Type.Literal('ar'),
    Type.Literal('pt-BR'),
    Type.Literal('nl'),
    Type.Literal('uk'),
    Type.Literal('ko'),
  ],
  { ref: 'MCPSupportedLanguage' },
)

export type MCPSupportedLanguage = Static<typeof MCPSupportedLanguageSchema>

export const TurbineToolLocaleSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    usage_sentence: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    working_description: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    done_description: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TurbineToolLocale' },
)

export type TurbineToolLocale = Static<typeof TurbineToolLocaleSchema>

export const ToolTypeSchema = Type.Union(
  [Type.Literal('rag'), Type.Literal('image'), Type.Literal('code'), Type.Literal('event')],
  { ref: 'ToolType' },
)

export type ToolType = Static<typeof ToolTypeSchema>

export const TurbineToolMetaSchema = Type.Object(
  {
    locale: Type.Optional(Type.Union([TurbineToolLocaleSchema, Type.Null()])),
    tool_type: Type.Optional(Type.Union([ToolTypeSchema, Type.Null()])),
    timeout: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    private_execution: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'TurbineToolMeta' },
)

export type TurbineToolMeta = Static<typeof TurbineToolMetaSchema>

export const MCPToolMetaSchema = Type.Object(
  {
    ui: Type.Optional(Type.Union([MCPUIToolMetaSchema, Type.Null()])),
    'ai.mistral/turbine': Type.Optional(Type.Union([TurbineToolMetaSchema, Type.Null()])),
  },
  {
    ref: 'MCPToolMeta',
    description:
      'Typed _meta for MCP tools.\n\nOnly the \'ui\' field is typed. Other fields are allowed via extra="allow".',
  },
)

export type MCPToolMeta = Static<typeof MCPToolMetaSchema>

export const MCPServerCardToolSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    inputSchema: Type.Any(),
    execution: Type.Optional(Type.Union([ToolExecutionSchema, Type.Null()])),
    outputSchema: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    icons: Type.Optional(Type.Union([Type.Array(MCPServerIconSchema), Type.Null()])),
    annotations: Type.Optional(Type.Union([ToolAnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([MCPToolMetaSchema, Type.Null()])),
  },
  { ref: 'MCPServerCardTool' },
)

export type MCPServerCardTool = Static<typeof MCPServerCardToolSchema>

export const PromptArgumentSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    required: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'PromptArgument', description: 'Describes an argument that a prompt can accept.' },
)

export type PromptArgument = Static<typeof PromptArgumentSchema>

export const MCPPromptSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    arguments: Type.Optional(Type.Union([Type.Array(PromptArgumentSchema), Type.Null()])),
    icons: Type.Optional(Type.Union([Type.Array(MCPServerIconSchema), Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'MCPPrompt' },
)

export type MCPPrompt = Static<typeof MCPPromptSchema>

export const ServerLocaleSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    usage_sentence: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    working_description: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
    done_description: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { propertyNames: MCPSupportedLanguageSchema }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ServerLocale' },
)

export type ServerLocale = Static<typeof ServerLocaleSchema>

export const TurbineMetaSchema = Type.Object(
  {
    system_prompt_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locale: Type.Optional(Type.Union([ServerLocaleSchema, Type.Null()])),
  },
  { ref: 'TurbineMeta' },
)

export type TurbineMeta = Static<typeof TurbineMetaSchema>

export const MCPServerCardMetaSchema = Type.Object(
  { 'ai.mistral/turbine': Type.Optional(Type.Union([TurbineMetaSchema, Type.Null()])) },
  {
    ref: 'MCPServerCardMeta',
    description:
      'Typed _meta for MCP server cards.\n\nOnly the \'turbine\' field is typed. Other fields are allowed via extra="allow".',
  },
)

export type MCPServerCardMeta = Static<typeof MCPServerCardMetaSchema>

export const MCPServerCardSchema = Type.Object(
  {
    $schema: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'URL to the JSON schema definition',
        default: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
      }),
    ),
    name: Type.String({
      description: 'Server identifier in reverse-DNS format with exactly one /',
    }),
    version: Type.String({ description: 'Server version (semantic versioning preferred)' }),
    capabilities: Type.Optional(ServerCapabilitiesSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    websiteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repository: Type.Optional(Type.Union([MCPServerRepositorySchema, Type.Null()])),
    icons: Type.Optional(Type.Union([Type.Array(MCPServerIconSchema), Type.Null()])),
    remotes: Type.Optional(Type.Union([Type.Array(MCPServerRemoteSchema), Type.Null()])),
    requires: Type.Optional(Type.Union([ClientCapabilitiesSchema, Type.Null()])),
    resources: Type.Optional(
      Type.Union([Type.Literal('dynamic'), Type.Array(MCPResourceSchema), Type.Null()]),
    ),
    tools: Type.Optional(
      Type.Union([Type.Literal('dynamic'), Type.Array(MCPServerCardToolSchema), Type.Null()]),
    ),
    prompts: Type.Optional(
      Type.Union([Type.Literal('dynamic'), Type.Array(MCPPromptSchema), Type.Null()]),
    ),
    _meta: Type.Optional(Type.Union([MCPServerCardMetaSchema, Type.Null()])),
  },
  { ref: 'MCPServerCard' },
)

export type MCPServerCard = Static<typeof MCPServerCardSchema>

export const ResourceVisibilitySchema = Type.Union(
  [
    Type.Literal('shared_global'),
    Type.Literal('shared_org'),
    Type.Literal('shared_workspace'),
    Type.Literal('private'),
  ],
  { ref: 'ResourceVisibility' },
)

export type ResourceVisibility = Static<typeof ResourceVisibilitySchema>

export const ConnectorSupportedLanguageSchema = Type.Union(
  [
    Type.Literal('en'),
    Type.Literal('fr'),
    Type.Literal('ar'),
    Type.Literal('es'),
    Type.Literal('de'),
    Type.Literal('pl'),
    Type.Literal('pt-BR'),
    Type.Literal('it'),
    Type.Literal('nl'),
    Type.Literal('uk'),
    Type.Literal('ko'),
  ],
  { ref: 'ConnectorSupportedLanguage' },
)

export type ConnectorSupportedLanguage = Static<typeof ConnectorSupportedLanguageSchema>

export const ConnectorLocaleSchema = Type.Object(
  {
    name: Type.Record(Type.String(), Type.String(), {
      propertyNames: ConnectorSupportedLanguageSchema,
    }),
    description: Type.Record(Type.String(), Type.String(), {
      propertyNames: ConnectorSupportedLanguageSchema,
    }),
    usage_sentence: Type.Record(Type.String(), Type.String(), {
      propertyNames: ConnectorSupportedLanguageSchema,
    }),
  },
  { ref: 'ConnectorLocale' },
)

export type ConnectorLocale = Static<typeof ConnectorLocaleSchema>

export const OAuth2GrantTypeSchema = Type.Union(
  [Type.Literal('authorization_code'), Type.Literal('client_credentials')],
  { ref: 'OAuth2GrantType' },
)

export type OAuth2GrantType = Static<typeof OAuth2GrantTypeSchema>

export const OAuth2TokenEndpointAuthMethodSchema = Type.Union(
  [
    Type.Literal('client_secret_post'),
    Type.Literal('client_secret_basic'),
    Type.Literal('private_key_jwt'),
  ],
  { ref: 'OAuth2TokenEndpointAuthMethod' },
)

export type OAuth2TokenEndpointAuthMethod = Static<typeof OAuth2TokenEndpointAuthMethodSchema>

export const PublicAuthenticationMethodSchema = Type.Object(
  {
    method_type: AuthenticationTypeSchema,
    headers: Type.Optional(
      Type.Union([Type.Array(ConnectorAuthenticationHeaderSchema), Type.Null()]),
    ),
    global_headers: Type.Optional(
      Type.Record(Type.String(), GlobalHeaderValueSchema, { default: {} }),
    ),
    has_default_credentials: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: we removed the concept of connector level default credentials. Always false.',
        deprecated: true,
        default: false,
      }),
    ),
    grant_type: Type.Optional(Type.Union([OAuth2GrantTypeSchema, Type.Null()])),
    token_endpoint_auth_method: Type.Optional(
      Type.Union([OAuth2TokenEndpointAuthMethodSchema, Type.Null()]),
    ),
    oauth2_server_metadata: Type.Optional(
      Type.Union([ExtendedOAuthServerMetadataSchema, Type.Null()]),
    ),
  },
  {
    ref: 'PublicAuthenticationMethod',
    description: 'Public view of an authentication method, without secrets.',
  },
)

export type PublicAuthenticationMethod = Static<typeof PublicAuthenticationMethodSchema>

export const ConnectorToolLocaleSchema = Type.Object(
  {
    name: Type.Record(Type.String(), Type.String(), {
      propertyNames: ConnectorSupportedLanguageSchema,
    }),
    description: Type.Record(Type.String(), Type.String(), {
      propertyNames: ConnectorSupportedLanguageSchema,
    }),
    usage_sentence: Type.Record(Type.String(), Type.String(), {
      propertyNames: ConnectorSupportedLanguageSchema,
    }),
  },
  { ref: 'ConnectorToolLocale' },
)

export type ConnectorToolLocale = Static<typeof ConnectorToolLocaleSchema>

export const ExecutionConfigSchema = Type.Object(
  { type: Type.String() },
  {
    ref: 'ExecutionConfig',
    description:
      'Not typed since mcp config can changed / not stable\nwe allow all extra fields and this is a dict\nTODO: once mcp is stable, we need to type this',
  },
)

export type ExecutionConfig = Static<typeof ExecutionConfigSchema>

export const ConnectorToolSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.String(),
    system_prompt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locale: Type.Optional(Type.Union([ConnectorToolLocaleSchema, Type.Null()])),
    jsonschema: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    execution_config: Type.Union([ExecutionConfigSchema, Type.Null()]),
    visibility: ResourceVisibilitySchema,
    created_at: Type.String({ format: 'date-time' }),
    modified_at: Type.String({ format: 'date-time' }),
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'ConnectorTool' },
)

export type ConnectorTool = Static<typeof ConnectorToolSchema>

export const MCPConnectorSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    modified_at: Type.String({ format: 'date-time' }),
    server: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    server_card: Type.Optional(Type.Union([MCPServerCardSchema, Type.Null()])),
    owner_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner_type: ConsumerTypeSchema,
    visibility: ResourceVisibilitySchema,
    creator_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locale: Type.Optional(Type.Union([ConnectorLocaleSchema, Type.Null()])),
    system_prompt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    supported_auth_methods: Type.Optional(
      Type.Union([Type.Array(PublicAuthenticationMethodSchema), Type.Null()]),
    ),
    connection_preferences: Type.Optional(
      Type.Union([Type.Array(ConnectionPreferenceSchema), Type.Null()]),
    ),
    connection_credentials: Type.Optional(
      Type.Union([Type.Array(AuthenticationConfigurationSchema), Type.Null()]),
    ),
    blocked_by: Type.Optional(Type.Array(ConsumerTypeSchema, { default: [] })),
    private_tool_execution: Type.Boolean(),
    supports_mcp: Type.Boolean({
      description: 'Whether this connector exposes an MCP-compatible tool interface.',
    }),
    mistral: Type.Optional(Type.Boolean({ default: false })),
    is_authenticated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    tools: Type.Optional(Type.Union([Type.Array(ConnectorToolSchema), Type.Null()])),
    protocol: Type.Literal('mcp'),
  },
  { ref: 'MCPConnector' },
)

export type MCPConnector = Static<typeof MCPConnectorSchema>

export const OpenApiUrlSourceSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('url', { default: 'url' })),
    url: Type.String({
      description:
        'The URL the spec was downloaded from, without its userinfo, query string and fragment.',
    }),
  },
  { ref: 'OpenApiUrlSource' },
)

export type OpenApiUrlSource = Static<typeof OpenApiUrlSourceSchema>

export const OpenApiFileSourceSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('file', { default: 'file' })),
    filename: Type.String({ description: 'The name of the uploaded file.' }),
  },
  { ref: 'OpenApiFileSource' },
)

export type OpenApiFileSource = Static<typeof OpenApiFileSourceSchema>

export const OpenApiSpecSourceSchema = Type.Union(
  [
    Type.Intersect([OpenApiUrlSourceSchema, Type.Object({ type: Type.Literal('url') })]),
    Type.Intersect([OpenApiFileSourceSchema, Type.Object({ type: Type.Literal('file') })]),
  ],
  { ref: 'OpenApiSpecSource' },
)

export type OpenApiSpecSource = Static<typeof OpenApiSpecSourceSchema>

export const ConnectorOpenApiSpecSchema = Type.Object(
  {
    source: Type.Union([OpenApiSpecSourceSchema, Type.Null()], {
      description:
        'Where the spec came from. Null when unknown, e.g. a file uploaded without a name, or hidden, e.g. on Mistral connectors.',
    }),
  },
  { ref: 'ConnectorOpenApiSpec' },
)

export type ConnectorOpenApiSpec = Static<typeof ConnectorOpenApiSpecSchema>

export const HTTPConnectorSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    modified_at: Type.String({ format: 'date-time' }),
    server: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    server_card: Type.Optional(Type.Union([MCPServerCardSchema, Type.Null()])),
    owner_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner_type: ConsumerTypeSchema,
    visibility: ResourceVisibilitySchema,
    creator_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locale: Type.Optional(Type.Union([ConnectorLocaleSchema, Type.Null()])),
    system_prompt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    supported_auth_methods: Type.Optional(
      Type.Union([Type.Array(PublicAuthenticationMethodSchema), Type.Null()]),
    ),
    connection_preferences: Type.Optional(
      Type.Union([Type.Array(ConnectionPreferenceSchema), Type.Null()]),
    ),
    connection_credentials: Type.Optional(
      Type.Union([Type.Array(AuthenticationConfigurationSchema), Type.Null()]),
    ),
    blocked_by: Type.Optional(Type.Array(ConsumerTypeSchema, { default: [] })),
    private_tool_execution: Type.Boolean(),
    supports_mcp: Type.Boolean({
      description: 'Whether this connector exposes an MCP-compatible tool interface.',
    }),
    mistral: Type.Optional(Type.Boolean({ default: false })),
    is_authenticated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    tools: Type.Optional(Type.Union([Type.Array(ConnectorToolSchema), Type.Null()])),
    protocol: Type.Literal('http'),
    openapi_spec: Type.Optional(
      Type.Union([ConnectorOpenApiSpecSchema, Type.Null()], {
        description:
          'The OpenAPI spec the connector tools are converted from. Null when it has none.',
      }),
    ),
  },
  { ref: 'HTTPConnector' },
)

export type HTTPConnector = Static<typeof HTTPConnectorSchema>

export const ConnectorSchema = Type.Union(
  [
    Type.Intersect([MCPConnectorSchema, Type.Object({ protocol: Type.Literal('mcp') })]),
    Type.Intersect([HTTPConnectorSchema, Type.Object({ protocol: Type.Literal('http') })]),
  ],
  { ref: 'Connector' },
)

export type Connector = Static<typeof ConnectorSchema>

export const ConnectorErrorCodeSchema = Type.Union(
  [
    Type.Literal('connectors_count_limit_reached'),
    Type.Literal('credentials_rejected'),
    Type.Literal('server_unreachable'),
    Type.Literal('custom_connectors_disabled'),
    Type.Literal('connector_in_another_workspace'),
    Type.Literal('connection_in_another_workspace'),
  ],
  { ref: 'ConnectorErrorCode' },
)

export type ConnectorErrorCode = Static<typeof ConnectorErrorCodeSchema>

export const ConnectorErrorResponseSchema = Type.Object(
  {
    detail: Type.String(),
    code: Type.Optional(Type.Union([ConnectorErrorCodeSchema, Type.Null()])),
  },
  { ref: 'ConnectorErrorResponse' },
)

export type ConnectorErrorResponse = Static<typeof ConnectorErrorResponseSchema>

export const OAuth2AuthorizationCodeAuthMethodSchema = Type.Object(
  {
    method_type: Type.Optional(Type.Literal('oauth2', { default: 'oauth2' })),
    headers: Type.Optional(
      Type.Union([Type.Array(ConnectorAuthenticationHeaderSchema), Type.Null()], {
        description: 'Optional headers sent with requests for this auth method.',
      }),
    ),
    grant_type: Type.Optional(
      Type.Literal('authorization_code', { default: 'authorization_code' }),
    ),
    auth_data: AuthDataSchema,
    oauth2_server_metadata: Type.Optional(
      Type.Union([ExtendedOAuthServerMetadataSchema, Type.Null()], {
        description: 'OAuth2 authorization server metadata (endpoints, scopes_supported, ...).',
      }),
    ),
    token_endpoint_auth_method: Type.Optional(
      Type.Union(
        [
          Type.Union([Type.Literal('client_secret_post'), Type.Literal('client_secret_basic')]),
          Type.Null(),
        ],
        {
          description:
            'How the client secret is sent to the token endpoint: in the request body (client_secret_post) or in an HTTP Basic header (client_secret_basic). Defaults to client_secret_post.',
        },
      ),
    ),
  },
  { ref: 'OAuth2AuthorizationCodeAuthMethod', additionalProperties: false },
)

export type OAuth2AuthorizationCodeAuthMethod = Static<
  typeof OAuth2AuthorizationCodeAuthMethodSchema
>

export const OAuth2ClientCredentialsAuthMethodSchema = Type.Object(
  {
    method_type: Type.Optional(Type.Literal('oauth2', { default: 'oauth2' })),
    headers: Type.Optional(
      Type.Union([Type.Array(ConnectorAuthenticationHeaderSchema), Type.Null()], {
        description: 'Optional headers sent with requests for this auth method.',
      }),
    ),
    grant_type: Type.Literal('client_credentials'),
    token_endpoint_auth_method: OAuth2TokenEndpointAuthMethodSchema,
    oauth2_server_metadata: ExtendedOAuthServerMetadataSchema,
  },
  { ref: 'OAuth2ClientCredentialsAuthMethod', additionalProperties: false },
)

export type OAuth2ClientCredentialsAuthMethod = Static<
  typeof OAuth2ClientCredentialsAuthMethodSchema
>

export const OAuth2AuthMethodSchema = Type.Union(
  [
    Type.Intersect([
      OAuth2AuthorizationCodeAuthMethodSchema,
      Type.Object({ grant_type: Type.Literal('authorization_code') }),
    ]),
    Type.Intersect([
      OAuth2ClientCredentialsAuthMethodSchema,
      Type.Object({ grant_type: Type.Literal('client_credentials') }),
    ]),
  ],
  { ref: 'OAuth2AuthMethod' },
)

export type OAuth2AuthMethod = Static<typeof OAuth2AuthMethodSchema>

export const NoneAuthMethodSchema = Type.Object(
  {
    method_type: Type.Optional(Type.Literal('none', { default: 'none' })),
    headers: Type.Optional(
      Type.Union([Type.Array(ConnectorAuthenticationHeaderSchema), Type.Null()], {
        description: 'Headers whose values must be provided as credentials.',
      }),
    ),
  },
  { ref: 'NoneAuthMethod', additionalProperties: false },
)

export type NoneAuthMethod = Static<typeof NoneAuthMethodSchema>

export const ConnectorMCPPublicUpdateSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'The name of the connector.' }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The description of the connector.',
      }),
    ),
    icon_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
        description:
          'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
      }),
    ),
    auth_methods: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Union([
                Type.Intersect([
                  OAuth2AuthMethodSchema,
                  Type.Object({ method_type: Type.Literal('oauth2') }),
                ]),
                Type.Intersect([
                  BearerAuthMethodSchema,
                  Type.Object({ method_type: Type.Literal('bearer') }),
                ]),
                Type.Intersect([
                  NoneAuthMethodSchema,
                  Type.Object({ method_type: Type.Literal('none') }),
                ]),
              ]),
              AuthenticationMethodCreateOrUpdateRequestSchema,
            ]),
          ),
          Type.Null(),
        ],
        { description: 'Authentication methods supported by the connector.' },
      ),
    ),
    protocol: Type.Optional(Type.Literal('mcp', { default: 'mcp' })),
    system_prompt: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional system prompt for the connector.',
      }),
    ),
  },
  { ref: 'ConnectorMCPPublicUpdate', additionalProperties: false },
)

export type ConnectorMCPPublicUpdate = Static<typeof ConnectorMCPPublicUpdateSchema>

export const ConnectorsQueryFiltersSchema = Type.Object(
  {
    supports_mcp: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Filter connectors by whether they expose an MCP-compatible tool interface.',
      }),
    ),
  },
  { ref: 'ConnectorsQueryFilters' },
)

export type ConnectorsQueryFilters = Static<typeof ConnectorsQueryFiltersSchema>

export const CredentialsCreateOrUpdateSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the credentials. Use this name to access or modify your credentials.',
    }),
    title: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Human-readable title for the credentials.',
      }),
    ),
    is_default: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
      }),
    ),
    credentials: Type.Optional(
      Type.Union([ConnectionCredentialsInputSchema, Type.Null()], {
        description:
          'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
      }),
    ),
  },
  {
    ref: 'CredentialsCreateOrUpdate',
    description: 'Request to create or update credentials for a connector.',
  },
)

export type CredentialsCreateOrUpdate = Static<typeof CredentialsCreateOrUpdateSchema>

export const CredentialsResponseSchema = Type.Object(
  {
    credentials: Type.Array(AuthenticationConfigurationSchema),
    connector_preset_credentials_for_auth: Type.Optional(
      Type.Array(AuthenticationTypeSchema, { deprecated: true, default: [] }),
    ),
  },
  { ref: 'CredentialsResponse' },
)

export type CredentialsResponse = Static<typeof CredentialsResponseSchema>

export const TextResourceContentsSchema = Type.Object(
  {
    uri: Type.String(),
    mimeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    text: Type.String(),
  },
  { ref: 'TextResourceContents', description: 'Text contents of a resource.' },
)

export type TextResourceContents = Static<typeof TextResourceContentsSchema>

export const EmbeddedResourceSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('resource', { default: 'resource' })),
    resource: Type.Union([TextResourceContentsSchema, BlobResourceContentsSchema]),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  {
    ref: 'EmbeddedResource',
    description:
      'The contents of a resource, embedded into a prompt or tool call result.\n\nIt is up to the client how best to render embedded resources for the benefit\nof the LLM and/or the user.',
  },
)

export type EmbeddedResource = Static<typeof EmbeddedResourceSchema>

export const ImageContentSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('image', { default: 'image' })),
    data: Type.String(),
    mimeType: Type.String(),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'ImageContent', description: 'An image provided to or from an LLM.' },
)

export type ImageContent = Static<typeof ImageContentSchema>

export const MCPToolSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    inputSchema: Type.Any(),
    execution: Type.Optional(Type.Union([ToolExecutionSchema, Type.Null()])),
    outputSchema: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    icons: Type.Optional(Type.Union([Type.Array(MCPServerIconSchema), Type.Null()])),
    annotations: Type.Optional(Type.Union([ToolAnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([MCPToolMetaSchema, Type.Null()])),
  },
  { ref: 'MCPTool' },
)

export type MCPTool = Static<typeof MCPToolSchema>

export const MessageResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'MessageResponse' },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const PaginationResponseSchema = Type.Object(
  {
    next_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    page_size: Type.Integer(),
  },
  { ref: 'PaginationResponse' },
)

export type PaginationResponse = Static<typeof PaginationResponseSchema>

export const PaginatedConnectorsSchema = Type.Object(
  { items: Type.Array(ConnectorSchema), pagination: PaginationResponseSchema },
  { ref: 'PaginatedConnectors' },
)

export type PaginatedConnectors = Static<typeof PaginatedConnectorsSchema>

export const PublicResourceVisibilitySchema = Type.Union(
  [Type.Literal('shared_org'), Type.Literal('shared_workspace'), Type.Literal('private')],
  { ref: 'PublicResourceVisibility', description: 'Connector visibility options.' },
)

export type PublicResourceVisibility = Static<typeof PublicResourceVisibilitySchema>

export const ResourceLinkSchema = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mimeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    icons: Type.Optional(Type.Union([Type.Array(MCPServerIconSchema), Type.Null()])),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('resource_link', { default: 'resource_link' })),
  },
  {
    ref: 'ResourceLink',
    description:
      'A resource that the server is capable of reading, included in a prompt or tool call result.\n\nNote: resource links returned by tools are not guaranteed to appear in the results of `resources/list` requests.',
  },
)

export type ResourceLink = Static<typeof ResourceLinkSchema>

export const TextContentSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('text', { default: 'text' })),
    text: Type.String(),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'TextContent', description: 'Text provided to or from an LLM.' },
)

export type TextContent = Static<typeof TextContentSchema>

export const AmazonConnectContactSchema = Type.Object(
  {
    type: Type.Literal('amazon_connect'),
    context_id: Type.String({
      minLength: 1,
      maxLength: 1024,
      description: 'Amazon Connect session context ID.',
    }),
    instance_arn: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    instance_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contact_arn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contact_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    caller_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    called_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AmazonConnectContact',
    description: 'Contact metadata recorded when Amazon Connect starts a session.',
  },
)

export type AmazonConnectContact = Static<typeof AmazonConnectContactSchema>

export const AudioLLMConfigSchema = Type.Object(
  { model: Type.Optional(Type.String()) },
  { ref: 'AudioLLMConfig' },
)

export type AudioLLMConfig = Static<typeof AudioLLMConfigSchema>

export const AudioTTSConfigSchema = Type.Object(
  {
    model: Type.Optional(Type.String()),
    voice_id: Type.Optional(Type.String()),
    expressiveness: Type.Optional(
      Type.Union([Type.Number({ minimum: 1, maximum: 5 }), Type.Null()]),
    ),
  },
  { ref: 'AudioTTSConfig' },
)

export type AudioTTSConfig = Static<typeof AudioTTSConfigSchema>

export const AudioTurnDetectionConfigSchema = Type.Object(
  {
    start_threshold: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()]),
    ),
    eager_end_threshold: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()]),
    ),
    end_threshold: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()]),
    ),
    min_silence_ms: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    end_timeout_ms: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'AudioTurnDetectionConfig' },
)

export type AudioTurnDetectionConfig = Static<typeof AudioTurnDetectionConfigSchema>

export const AudioSTTConfigSchema = Type.Object(
  {
    model: Type.Optional(Type.String()),
    language: Type.Optional(Type.Union([Type.String({ pattern: '^[a-z]{2}$' }), Type.Null()])),
    context_bias: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    target_streaming_delay_ms: Type.Optional(
      Type.Union([Type.Integer({ minimum: 80, maximum: 1200 }), Type.Null()], { default: 240 }),
    ),
    turn_detection: Type.Optional(Type.Union([AudioTurnDetectionConfigSchema, Type.Null()])),
  },
  { ref: 'AudioSTTConfig' },
)

export type AudioSTTConfig = Static<typeof AudioSTTConfigSchema>

export const AudioInactivityConfigSchema = Type.Object(
  {
    timeout_ms: Type.Integer({ minimum: 1000, maximum: 300000 }),
    messages: Type.Optional(
      Type.Array(Type.String({ pattern: '\\S', minLength: 1, maxLength: 500 }), { maxItems: 5 }),
    ),
    max_reminders: Type.Integer({ minimum: 1, maximum: 10 }),
  },
  { ref: 'AudioInactivityConfig' },
)

export type AudioInactivityConfig = Static<typeof AudioInactivityConfigSchema>

export const AudioTurnConfigSchema = Type.Object(
  {
    allow_interruptions: Type.Optional(Type.Boolean()),
    inactivity: Type.Optional(Type.Union([AudioInactivityConfigSchema, Type.Null()])),
  },
  { ref: 'AudioTurnConfig' },
)

export type AudioTurnConfig = Static<typeof AudioTurnConfigSchema>

export const StaticToolFillerSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('static', { default: 'static' })),
    text: Type.String({ minLength: 1, maxLength: 200 }),
  },
  { ref: 'StaticToolFiller', additionalProperties: false },
)

export type StaticToolFiller = Static<typeof StaticToolFillerSchema>

export const GeneratedToolFillerSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('generated', { default: 'generated' })),
    instructions: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 500 }), Type.Null()]),
    ),
    fallback: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GeneratedToolFiller',
    additionalProperties: false,
    description:
      "A filler the model writes for each call, in the user's language.\n\n`instructions` guide what it says. `fallback` is spoken when it writes none;\nwithout one, the call is silent.",
  },
)

export type GeneratedToolFiller = Static<typeof GeneratedToolFillerSchema>

export const VoiceAgentWebSearchToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('web_search', { default: 'web_search' })),
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VoiceAgentWebSearchTool', additionalProperties: false },
)

export type VoiceAgentWebSearchTool = Static<typeof VoiceAgentWebSearchToolSchema>

export const VoiceAgentDocumentLibraryToolSchema = Type.Object(
  {
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    type: Type.Optional(Type.Literal('document_library', { default: 'document_library' })),
    library_ids: Type.Array(Type.String(), {
      minItems: 1,
      description: 'Ids of the library in which to search.',
    }),
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VoiceAgentDocumentLibraryTool', additionalProperties: false },
)

export type VoiceAgentDocumentLibraryTool = Static<typeof VoiceAgentDocumentLibraryToolSchema>

export const VoiceAgentCustomConnectorSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('connector', { default: 'connector' })),
    connector_id: Type.String(),
    authorization: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Intersect([
              OAuth2TokenAuthSchema,
              Type.Object({ type: Type.Literal('oauth2-token') }),
            ]),
            Type.Intersect([APIKeyAuthSchema, Type.Object({ type: Type.Literal('api-key') })]),
          ]),
          Type.Null(),
        ],
        {
          description:
            'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
          deprecated: true,
        },
      ),
    ),
    tool_configuration: Type.Optional(Type.Union([ToolConfigurationSchema, Type.Null()])),
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VoiceAgentCustomConnector', additionalProperties: false },
)

export type VoiceAgentCustomConnector = Static<typeof VoiceAgentCustomConnectorSchema>

export const FunctionRequestSchema = Type.Object(
  {
    name: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }),
    description: Type.Optional(Type.String({ maxLength: 1024, default: '' })),
    strict: Type.Optional(Type.Boolean({ default: false })),
    parameters: Type.Any(),
  },
  { ref: 'FunctionRequest', additionalProperties: false },
)

export type FunctionRequest = Static<typeof FunctionRequestSchema>

export const VoiceAgentFunctionToolRequestSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('function', { default: 'function' })),
    function: FunctionRequestSchema,
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
    timeout_ms: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 4294967295 }), Type.Null()]),
    ),
  },
  { ref: 'VoiceAgentFunctionToolRequest', additionalProperties: false },
)

export type VoiceAgentFunctionToolRequest = Static<typeof VoiceAgentFunctionToolRequestSchema>

export const PhoneDestinationSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('phone', { default: 'phone' })),
    number: Type.String({ pattern: '^\\+[1-9]\\d{1,14}$' }),
  },
  { ref: 'PhoneDestination' },
)

export type PhoneDestination = Static<typeof PhoneDestinationSchema>

export const SipDestinationSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('sip', { default: 'sip' })),
    uri: Type.String({ pattern: '^sips?:[^\\s@]+@[^\\s@]+$' }),
  },
  { ref: 'SipDestination' },
)

export type SipDestination = Static<typeof SipDestinationSchema>

export const TransferTargetSchema = Type.Object(
  {
    id: Type.String({ pattern: '^[a-z0-9][a-z0-9_-]{0,31}$' }),
    condition: Type.String({ minLength: 1, maxLength: 200 }),
    destination: Type.Union([
      Type.Intersect([PhoneDestinationSchema, Type.Object({ type: Type.Literal('phone') })]),
      Type.Intersect([SipDestinationSchema, Type.Object({ type: Type.Literal('sip') })]),
    ]),
  },
  {
    ref: 'TransferTarget',
    description:
      'One allowed hand-off, chosen by the model through `id` alone.\n\nThe address never reaches the model: it only sees `id` and `condition`, so it\ncannot dial a near-miss of a real number.',
  },
)

export type TransferTarget = Static<typeof TransferTargetSchema>

export const TransferCallToolSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('transfer_call', { default: 'transfer_call' })),
    destinations: Type.Array(TransferTargetSchema, { minItems: 1, maxItems: 10 }),
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TransferCallTool', additionalProperties: false },
)

export type TransferCallTool = Static<typeof TransferCallToolSchema>

export const HangUpToolSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('hang_up', { default: 'hang_up' })),
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'HangUpTool', additionalProperties: false },
)

export type HangUpTool = Static<typeof HangUpToolSchema>

export const AudioAgentConfigurationRequestSchema = Type.Object(
  {
    llm: Type.Optional(AudioLLMConfigSchema),
    tts: Type.Optional(AudioTTSConfigSchema),
    stt: Type.Optional(AudioSTTConfigSchema),
    turn: Type.Optional(AudioTurnConfigSchema),
    instructions: Type.Optional(Type.Union([Type.String({ maxLength: 32000 }), Type.Null()])),
    tools: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              VoiceAgentWebSearchToolSchema,
              Type.Object({ type: Type.Literal('web_search') }),
            ]),
            Type.Intersect([
              VoiceAgentDocumentLibraryToolSchema,
              Type.Object({ type: Type.Literal('document_library') }),
            ]),
            Type.Intersect([
              VoiceAgentCustomConnectorSchema,
              Type.Object({ type: Type.Literal('connector') }),
            ]),
            Type.Intersect([
              VoiceAgentFunctionToolRequestSchema,
              Type.Object({ type: Type.Literal('function') }),
            ]),
            Type.Intersect([
              TransferCallToolSchema,
              Type.Object({ type: Type.Literal('transfer_call') }),
            ]),
            Type.Intersect([HangUpToolSchema, Type.Object({ type: Type.Literal('hang_up') })]),
          ]),
          { maxItems: 32 },
        ),
        Type.Null(),
      ]),
    ),
    welcome_message: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
  },
  { ref: 'AudioAgentConfigurationRequest' },
)

export type AudioAgentConfigurationRequest = Static<typeof AudioAgentConfigurationRequestSchema>

export const VoiceAgentFunctionToolSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('function', { default: 'function' })),
    function: FunctionSchema,
    filler: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([StaticToolFillerSchema, Type.Object({ type: Type.Literal('static') })]),
          Type.Intersect([
            GeneratedToolFillerSchema,
            Type.Object({ type: Type.Literal('generated') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
    timeout_ms: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 4294967295 }), Type.Null()]),
    ),
  },
  { ref: 'VoiceAgentFunctionTool', additionalProperties: false },
)

export type VoiceAgentFunctionTool = Static<typeof VoiceAgentFunctionToolSchema>

export const AudioAgentConfigurationResponseConfigSchema = Type.Object(
  {
    llm: AudioLLMConfigSchema,
    tts: AudioTTSConfigSchema,
    stt: AudioSTTConfigSchema,
    turn: AudioTurnConfigSchema,
    instructions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tools: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              VoiceAgentWebSearchToolSchema,
              Type.Object({ type: Type.Literal('web_search') }),
            ]),
            Type.Intersect([
              VoiceAgentDocumentLibraryToolSchema,
              Type.Object({ type: Type.Literal('document_library') }),
            ]),
            Type.Intersect([
              VoiceAgentCustomConnectorSchema,
              Type.Object({ type: Type.Literal('connector') }),
            ]),
            Type.Intersect([
              VoiceAgentFunctionToolSchema,
              Type.Object({ type: Type.Literal('function') }),
            ]),
            Type.Intersect([
              TransferCallToolSchema,
              Type.Object({ type: Type.Literal('transfer_call') }),
            ]),
            Type.Intersect([HangUpToolSchema, Type.Object({ type: Type.Literal('hang_up') })]),
          ]),
        ),
        Type.Null(),
      ]),
    ),
    welcome_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AudioAgentConfigurationResponseConfig' },
)

export type AudioAgentConfigurationResponseConfig = Static<
  typeof AudioAgentConfigurationResponseConfigSchema
>

export const AudioAgentCreateRequestSchema = Type.Object(
  {
    name: Type.String({ maxLength: 255 }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    configuration: AudioAgentConfigurationRequestSchema,
  },
  { ref: 'AudioAgentCreateRequest' },
)

export type AudioAgentCreateRequest = Static<typeof AudioAgentCreateRequestSchema>

export const AudioAgentResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    owner_id: Type.String(),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    version: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    configuration: Type.Optional(
      Type.Union([AudioAgentConfigurationResponseConfigSchema, Type.Null()]),
    ),
  },
  { ref: 'AudioAgentResponse' },
)

export type AudioAgentResponse = Static<typeof AudioAgentResponseSchema>

export const AudioAgentListPageSchema = Type.Object(
  {
    data: Type.Array(AudioAgentResponseSchema),
    next_page_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Cursor for the next page, null on the last page',
      }),
    ),
  },
  { ref: 'AudioAgentListPage' },
)

export type AudioAgentListPage = Static<typeof AudioAgentListPageSchema>

export const AudioAgentSessionSummarySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    agent_id: Type.String({ format: 'uuid' }),
    started_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'When the first participant joined, null if nobody ever did.',
      }),
    ),
    duration: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Seconds from the first participant joining to the session ending, null if nobody joined or it is still running.',
      }),
    ),
    phone_number_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'Set when the session came in over telephony.',
      }),
    ),
    bridge_metadata: Type.Optional(Type.Union([AmazonConnectContactSchema, Type.Null()])),
  },
  {
    ref: 'AudioAgentSessionSummary',
    description: 'A session of a saved agent, without its transcript.',
  },
)

export type AudioAgentSessionSummary = Static<typeof AudioAgentSessionSummarySchema>

export const AudioAgentSessionListPageSchema = Type.Object(
  {
    data: Type.Array(AudioAgentSessionSummarySchema),
    next_page_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Cursor for the next page, null on the last page',
      }),
    ),
  },
  { ref: 'AudioAgentSessionListPage' },
)

export type AudioAgentSessionListPage = Static<typeof AudioAgentSessionListPageSchema>

export const AudioAgentUpdateRequestSchema = Type.Object(
  {
    name: Type.String({ maxLength: 255 }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    configuration: AudioAgentConfigurationRequestSchema,
  },
  { ref: 'AudioAgentUpdateRequest' },
)

export type AudioAgentUpdateRequest = Static<typeof AudioAgentUpdateRequestSchema>

export const AudioToolCallSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    arguments: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'JSON text, or null when unavailable or withheld.',
      }),
    ),
  },
  { ref: 'AudioToolCall' },
)

export type AudioToolCall = Static<typeof AudioToolCallSchema>

export const AudioLatencyBreakdownAssistantSchema = Type.Object(
  {
    llm_ttft_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    llm_duration_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    tts_ttfb_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    tts_duration_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    e2e_latency_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'AudioLatencyBreakdownAssistant' },
)

export type AudioLatencyBreakdownAssistant = Static<typeof AudioLatencyBreakdownAssistantSchema>

export const AudioAssistantTranscriptTurnSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
      }),
    ),
    timestamp: Type.String({ format: 'date-time' }),
    duration_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    role: Type.Literal('assistant'),
    is_interruption: Type.Optional(Type.Boolean({ default: false })),
    tool_calls: Type.Optional(
      Type.Array(AudioToolCallSchema, {
        description:
          'Tools the model requested in this step. Each result follows as a `tool` turn with the same id.',
      }),
    ),
    latency: AudioLatencyBreakdownAssistantSchema,
  },
  { ref: 'AudioAssistantTranscriptTurn' },
)

export type AudioAssistantTranscriptTurn = Static<typeof AudioAssistantTranscriptTurnSchema>

export const AudioLatencyBreakdownUserSchema = Type.Object(
  {
    transcription_delay_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    end_of_turn_delay_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'AudioLatencyBreakdownUser' },
)

export type AudioLatencyBreakdownUser = Static<typeof AudioLatencyBreakdownUserSchema>

export const AudioSessionCreateRequestSchema = Type.Object(
  {
    llm: Type.Optional(AudioLLMConfigSchema),
    tts: Type.Optional(AudioTTSConfigSchema),
    stt: Type.Optional(AudioSTTConfigSchema),
    turn: Type.Optional(AudioTurnConfigSchema),
    instructions: Type.Optional(Type.Union([Type.String({ maxLength: 32000 }), Type.Null()])),
    tools: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              VoiceAgentWebSearchToolSchema,
              Type.Object({ type: Type.Literal('web_search') }),
            ]),
            Type.Intersect([
              VoiceAgentDocumentLibraryToolSchema,
              Type.Object({ type: Type.Literal('document_library') }),
            ]),
            Type.Intersect([
              VoiceAgentCustomConnectorSchema,
              Type.Object({ type: Type.Literal('connector') }),
            ]),
            Type.Intersect([
              VoiceAgentFunctionToolRequestSchema,
              Type.Object({ type: Type.Literal('function') }),
            ]),
            Type.Intersect([
              TransferCallToolSchema,
              Type.Object({ type: Type.Literal('transfer_call') }),
            ]),
            Type.Intersect([HangUpToolSchema, Type.Object({ type: Type.Literal('hang_up') })]),
          ]),
          { maxItems: 32 },
        ),
        Type.Null(),
      ]),
    ),
    welcome_message: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    agent_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    agent_version: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    worker_name: Type.Optional(
      Type.Union([Type.String({ pattern: '^[A-Za-z0-9_-]{0,64}$' }), Type.Null()], {
        description:
          "Custom worker to dispatch to: omit it for the managed worker, send an empty string for the workspace's default custom worker, or the name a worker registered with. Custom workers must be enabled for the workspace.",
      }),
    ),
  },
  { ref: 'AudioSessionCreateRequest' },
)

export type AudioSessionCreateRequest = Static<typeof AudioSessionCreateRequestSchema>

export const AudioSessionCreateResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    participant_token: Type.String(),
    server_url: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    expires_at: Type.String({ format: 'date-time' }),
    function_tools: Type.Optional(
      Type.Array(VoiceAgentFunctionToolSchema, {
        description:
          'Effective function declarations after saved-agent and session overrides are merged. Connected SDKs can compare them with their local handlers.',
      }),
    ),
  },
  { ref: 'AudioSessionCreateResponse' },
)

export type AudioSessionCreateResponse = Static<typeof AudioSessionCreateResponseSchema>

export const AudioSessionPhoneNumberSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    identifier: Type.String({ description: 'What the caller dialed to reach this number.' }),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AudioSessionPhoneNumber',
    description: 'The line the call came in on, as it stands now.',
  },
)

export type AudioSessionPhoneNumber = Static<typeof AudioSessionPhoneNumberSchema>

export const AudioSessionPhoneCallSchema = Type.Object(
  {
    phone_number_id: Type.String({ format: 'uuid' }),
    phone_number: Type.Optional(
      Type.Union([AudioSessionPhoneNumberSchema, Type.Null()], {
        description:
          'The number as it stands now, or null once it has been released or when you cannot read it.',
      }),
    ),
  },
  {
    ref: 'AudioSessionPhoneCall',
    description:
      'The phone line a session is attached to.\n\nPresent only when the caller reached the agent over telephony, `null` for a\nsession started from a browser or the API.',
  },
)

export type AudioSessionPhoneCall = Static<typeof AudioSessionPhoneCallSchema>

export const AudioUserTranscriptTurnSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
      }),
    ),
    timestamp: Type.String({ format: 'date-time' }),
    duration_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    role: Type.Literal('user'),
    latency: AudioLatencyBreakdownUserSchema,
  },
  { ref: 'AudioUserTranscriptTurn' },
)

export type AudioUserTranscriptTurn = Static<typeof AudioUserTranscriptTurnSchema>

export const AudioToolTranscriptTurnStatusSchema = Type.Union(
  [Type.Literal('success'), Type.Literal('error'), Type.Literal('unknown')],
  { ref: 'AudioToolTranscriptTurnStatus' },
)

export type AudioToolTranscriptTurnStatus = Static<typeof AudioToolTranscriptTurnStatusSchema>

export const AudioToolTranscriptTurnSchema = Type.Object(
  {
    role: Type.Literal('tool'),
    tool_call_id: Type.String(),
    name: Type.String(),
    result: Type.Optional(
      Type.Any({ description: 'Decoded JSON or plain text; null when unavailable or withheld.' }),
    ),
    status: AudioToolTranscriptTurnStatusSchema,
    timestamp: Type.String({
      format: 'date-time',
      description: 'When the tool started executing.',
    }),
    duration_ms: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'AudioToolTranscriptTurn' },
)

export type AudioToolTranscriptTurn = Static<typeof AudioToolTranscriptTurnSchema>

export const AudioSessionResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    status: Type.Union([Type.Literal('active'), Type.Literal('ended')]),
    num_participants: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    phone_call: Type.Optional(Type.Union([AudioSessionPhoneCallSchema, Type.Null()])),
    bridge_metadata: Type.Optional(Type.Union([AmazonConnectContactSchema, Type.Null()])),
    transcripts: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([
                AudioUserTranscriptTurnSchema,
                Type.Object({ role: Type.Literal('user') }),
              ]),
              Type.Intersect([
                AudioAssistantTranscriptTurnSchema,
                Type.Object({ role: Type.Literal('assistant') }),
              ]),
              Type.Intersect([
                AudioToolTranscriptTurnSchema,
                Type.Object({ role: Type.Literal('tool') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        {
          description:
            'The turns of the conversation, or null while no transcript has been recorded for this session yet.',
        },
      ),
    ),
  },
  { ref: 'AudioSessionResponse' },
)

export type AudioSessionResponse = Static<typeof AudioSessionResponseSchema>

export const AudioSessionTurnUpdateSchema = Type.Object(
  { allow_interruptions: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])) },
  { ref: 'AudioSessionTurnUpdate', additionalProperties: false },
)

export type AudioSessionTurnUpdate = Static<typeof AudioSessionTurnUpdateSchema>

export const AudioSessionUpdateRequestSchema = Type.Object(
  {
    instructions: Type.Optional(Type.Union([Type.String({ maxLength: 32000 }), Type.Null()])),
    tools: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              VoiceAgentWebSearchToolSchema,
              Type.Object({ type: Type.Literal('web_search') }),
            ]),
            Type.Intersect([
              VoiceAgentDocumentLibraryToolSchema,
              Type.Object({ type: Type.Literal('document_library') }),
            ]),
            Type.Intersect([
              VoiceAgentCustomConnectorSchema,
              Type.Object({ type: Type.Literal('connector') }),
            ]),
            Type.Intersect([
              VoiceAgentFunctionToolRequestSchema,
              Type.Object({ type: Type.Literal('function') }),
            ]),
            Type.Intersect([
              TransferCallToolSchema,
              Type.Object({ type: Type.Literal('transfer_call') }),
            ]),
            Type.Intersect([HangUpToolSchema, Type.Object({ type: Type.Literal('hang_up') })]),
          ]),
          { maxItems: 32 },
        ),
        Type.Null(),
      ]),
    ),
    turn: Type.Optional(Type.Union([AudioSessionTurnUpdateSchema, Type.Null()])),
  },
  { ref: 'AudioSessionUpdateRequest', additionalProperties: false },
)

export type AudioSessionUpdateRequest = Static<typeof AudioSessionUpdateRequestSchema>

export const AudioSessionUpdateResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    status: Type.Union([Type.Literal('active'), Type.Literal('ended')]),
    num_participants: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    phone_call: Type.Optional(Type.Union([AudioSessionPhoneCallSchema, Type.Null()])),
    bridge_metadata: Type.Optional(Type.Union([AmazonConnectContactSchema, Type.Null()])),
  },
  {
    ref: 'AudioSessionUpdateResponse',
    description:
      'The session the update was sent to. The agent applies the update at its\nnext turn boundary and reports the outcome through the `session_updated`\nand `session_update_failed` webhooks.',
  },
)

export type AudioSessionUpdateResponse = Static<typeof AudioSessionUpdateResponseSchema>

export const VoiceGenderSchema = Type.Union(
  [Type.Literal('female'), Type.Literal('male'), Type.Literal('neutral')],
  { ref: 'VoiceGender' },
)

export type VoiceGender = Static<typeof VoiceGenderSchema>

export const VoiceCreateRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 128 }),
    languages: Type.Optional(Type.Array(Type.String(), { maxItems: 16, default: [] })),
    gender: Type.Optional(Type.Union([VoiceGenderSchema, Type.Null()])),
    age: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 120 }), Type.Null()])),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 32 }), { maxItems: 16 }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    retention_notice: Type.Optional(Type.Integer({ minimum: 1, maximum: 365, default: 30 })),
    sample_audio: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Base64-encoded audio file' }),
    ),
    sample_filename: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 500 }), Type.Null()], {
        description: 'Original filename for extension detection',
      }),
    ),
  },
  {
    ref: 'VoiceCreateRequest',
    description: 'Request model for creating a new voice with base64 audio.',
  },
)

export type VoiceCreateRequest = Static<typeof VoiceCreateRequestSchema>

export const VoiceKindSchema = Type.Union([Type.Literal('ivc'), Type.Literal('pvc')], {
  ref: 'VoiceKind',
})

export type VoiceKind = Static<typeof VoiceKindSchema>

export const VoiceResponseSchema = Type.Object(
  {
    name: Type.String(),
    slug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Array(Type.String(), { default: [] })),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    age: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    retention_notice: Type.Optional(Type.Integer({ default: 30 })),
    id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    user_id: Type.Union([Type.String(), Type.Null()]),
    trimmed_seconds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    kind: Type.Optional(Type.Intersect([VoiceKindSchema], { default: 'ivc' })),
    type: Type.Union([Type.Literal('preset'), Type.Literal('custom')], { readOnly: true }),
  },
  { ref: 'VoiceResponse', description: 'Schema for voice response' },
)

export type VoiceResponse = Static<typeof VoiceResponseSchema>

export const VoiceListPageSchema = Type.Object(
  {
    data: Type.Array(VoiceResponseSchema),
    next_page_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Cursor for the next page, null on the last page',
      }),
    ),
  },
  { ref: 'VoiceListPage' },
)

export type VoiceListPage = Static<typeof VoiceListPageSchema>

export const VoiceListResponseSchema = Type.Object(
  {
    items: Type.Array(VoiceResponseSchema),
    total: Type.Integer(),
    page: Type.Integer(),
    page_size: Type.Integer(),
    total_pages: Type.Integer(),
  },
  { ref: 'VoiceListResponse', description: 'Schema for voice list response' },
)

export type VoiceListResponse = Static<typeof VoiceListResponseSchema>

export const VoiceUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 128 }), Type.Null()])),
    languages: Type.Optional(
      Type.Union([Type.Array(Type.String(), { maxItems: 16 }), Type.Null()]),
    ),
    gender: Type.Optional(Type.Union([VoiceGenderSchema, Type.Null()])),
    age: Type.Optional(Type.Union([Type.Integer({ minimum: 0, maximum: 120 }), Type.Null()])),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 32 }), { maxItems: 16 }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    retention_notice: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 365 }), Type.Null()]),
    ),
  },
  {
    ref: 'VoiceUpdateRequest',
    description: 'Request model for partially updating voice metadata.',
  },
)

export type VoiceUpdateRequest = Static<typeof VoiceUpdateRequestSchema>

export const VoiceAgentErrorEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('error', { default: 'error' })),
    source: Type.Union([
      Type.Literal('stt'),
      Type.Literal('llm'),
      Type.Literal('tts'),
      Type.Literal('realtime_model'),
      Type.Literal('interruption_detection'),
      Type.Literal('agent'),
      Type.Literal('worker'),
      Type.Literal('transport'),
      Type.Literal('audio_interface'),
      Type.Literal('rest'),
    ]),
    code: Type.String(),
    message: Type.String(),
    fatal: Type.Boolean(),
    payload: Type.Optional(Type.Union([Type.Any(), Type.Null()], { default: null })),
  },
  {
    ref: 'VoiceAgentErrorEvent',
    description: 'Shared error envelope for worker and SDK failures.',
  },
)

export type VoiceAgentErrorEvent = Static<typeof VoiceAgentErrorEventSchema>

export const VoiceAgentStateChangedEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('agent.state.changed', { default: 'agent.state.changed' })),
    old_state: Type.Union([
      Type.Literal('initializing'),
      Type.Literal('idle'),
      Type.Literal('listening'),
      Type.Literal('thinking'),
      Type.Literal('speaking'),
    ]),
    state: Type.Union([
      Type.Literal('initializing'),
      Type.Literal('idle'),
      Type.Literal('listening'),
      Type.Literal('thinking'),
      Type.Literal('speaking'),
    ]),
    ts: Type.Number(),
  },
  { ref: 'VoiceAgentStateChangedEvent' },
)

export type VoiceAgentStateChangedEvent = Static<typeof VoiceAgentStateChangedEventSchema>

export const VoiceAgentToolCallEndedEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('tool_call.ended', { default: 'tool_call.ended' })),
    id: Type.String(),
    name: Type.String(),
    phase: Type.Optional(Type.Literal('ended', { default: 'ended' })),
    ts: Type.Number(),
    arguments: Type.String(),
    status: Type.Union([Type.Literal('done'), Type.Literal('error'), Type.Literal('cancelled')]),
    result: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
  },
  {
    ref: 'VoiceAgentToolCallEndedEvent',
    description:
      '`result` is the exact text the model received: the tool output, the\nerror message when `status` is "error", or null when "cancelled".',
  },
)

export type VoiceAgentToolCallEndedEvent = Static<typeof VoiceAgentToolCallEndedEventSchema>

export const VoiceAgentToolCallStartedEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('tool_call.started', { default: 'tool_call.started' })),
    id: Type.String(),
    name: Type.String(),
    phase: Type.Optional(Type.Literal('started', { default: 'started' })),
    ts: Type.Number(),
  },
  { ref: 'VoiceAgentToolCallStartedEvent' },
)

export type VoiceAgentToolCallStartedEvent = Static<typeof VoiceAgentToolCallStartedEventSchema>

export const VoiceAgentTranscriptEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('transcription.segment', { default: 'transcription.segment' }),
    ),
    id: Type.String(),
    role: Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
    content: Type.String(),
    final: Type.Boolean(),
    ts: Type.Number(),
    start_time: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    end_time: Type.Optional(Type.Union([Type.Number(), Type.Null()], { default: null })),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
  },
  {
    ref: 'VoiceAgentTranscriptEvent',
    description: 'Cumulative segment text. Updates with the same id replace earlier text.',
  },
)

export type VoiceAgentTranscriptEvent = Static<typeof VoiceAgentTranscriptEventSchema>

export const VoiceAgentEventSchema = Type.Union(
  [
    Type.Intersect([
      VoiceAgentToolCallStartedEventSchema,
      Type.Object({ type: Type.Literal('tool_call.started') }),
    ]),
    Type.Intersect([
      VoiceAgentToolCallEndedEventSchema,
      Type.Object({ type: Type.Literal('tool_call.ended') }),
    ]),
    Type.Intersect([VoiceAgentErrorEventSchema, Type.Object({ type: Type.Literal('error') })]),
    Type.Intersect([
      VoiceAgentTranscriptEventSchema,
      Type.Object({ type: Type.Literal('transcription.segment') }),
    ]),
    Type.Intersect([
      VoiceAgentStateChangedEventSchema,
      Type.Object({ type: Type.Literal('agent.state.changed') }),
    ]),
  ],
  { ref: 'VoiceAgentEvent' },
)

export type VoiceAgentEvent = Static<typeof VoiceAgentEventSchema>

export const EncodedPayloadOptionsSchema = Type.Union(
  [
    Type.Literal('offloaded'),
    Type.Literal('encrypted'),
    Type.Literal('encrypted-partial'),
    Type.Literal('compressed'),
  ],
  { ref: 'EncodedPayloadOptions' },
)

export type EncodedPayloadOptions = Static<typeof EncodedPayloadOptionsSchema>

export const JSONPayloadResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('json', {
        description: 'Discriminator indicating this is a raw JSON payload.',
        default: 'json',
      }),
    ),
    value: Type.Any({
      description:
        'The JSON-serializable payload value. When encrypted, contains base64-encoded data.',
    }),
    encoding_options: Type.Optional(
      Type.Union([Type.Array(EncodedPayloadOptionsSchema), Type.Null()], {
        description: 'Encoding options applied to the payload.',
      }),
    ),
  },
  {
    ref: 'JSONPayloadResponse',
    description:
      'A payload containing arbitrary JSON data.\n\nUsed for complete state snapshots or final results.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  },
)

export type JSONPayloadResponse = Static<typeof JSONPayloadResponseSchema>

export const ActivityTaskCompletedAttributesResponseSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: Type.String({
      description: 'The registered name of the activity being executed.',
    }),
    result: JSONPayloadResponseSchema,
  },
  {
    ref: 'ActivityTaskCompletedAttributesResponse',
    description: 'Attributes for activity task completed events.',
  },
)

export type ActivityTaskCompletedAttributesResponse = Static<
  typeof ActivityTaskCompletedAttributesResponseSchema
>

export const ActivityTaskCompletedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('ACTIVITY_TASK_COMPLETED', {
        description: 'Event type discriminator.',
        default: 'ACTIVITY_TASK_COMPLETED',
      }),
    ),
    attributes: ActivityTaskCompletedAttributesResponseSchema,
  },
  {
    ref: 'ActivityTaskCompletedResponse',
    description:
      'Emitted when an activity task completes successfully.\n\nContains timing information about the successful execution.',
  },
)

export type ActivityTaskCompletedResponse = Static<typeof ActivityTaskCompletedResponseSchema>

export const FailureSchema = Type.Object(
  { message: Type.String({ description: 'A human-readable description of the failure.' }) },
  {
    ref: 'Failure',
    description: 'Represents an error or exception that occurred during execution.',
  },
)

export type Failure = Static<typeof FailureSchema>

export const ActivityTaskFailedAttributesSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: Type.String({
      description: 'The registered name of the activity being executed.',
    }),
    attempt: Type.Integer({ description: 'The final attempt number that failed (1-indexed).' }),
    failure: FailureSchema,
  },
  {
    ref: 'ActivityTaskFailedAttributes',
    description: 'Attributes for activity task failed events (final failure after all retries).',
  },
)

export type ActivityTaskFailedAttributes = Static<typeof ActivityTaskFailedAttributesSchema>

export const ActivityTaskFailedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('ACTIVITY_TASK_FAILED', {
        description: 'Event type discriminator.',
        default: 'ACTIVITY_TASK_FAILED',
      }),
    ),
    attributes: ActivityTaskFailedAttributesSchema,
  },
  {
    ref: 'ActivityTaskFailedResponse',
    description:
      'Emitted when an activity task fails after exhausting all retry attempts.\n\nThis is a terminal event indicating the activity could not complete successfully.',
  },
)

export type ActivityTaskFailedResponse = Static<typeof ActivityTaskFailedResponseSchema>

export const ActivityTaskRetryingAttributesSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: Type.String({
      description: 'The registered name of the activity being executed.',
    }),
    attempt: Type.Integer({ description: 'The attempt number that failed (1-indexed).' }),
    failure: FailureSchema,
  },
  {
    ref: 'ActivityTaskRetryingAttributes',
    description: 'Attributes for activity task retrying events.',
  },
)

export type ActivityTaskRetryingAttributes = Static<typeof ActivityTaskRetryingAttributesSchema>

export const ActivityTaskRetryingResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('ACTIVITY_TASK_RETRYING', {
        description: 'Event type discriminator.',
        default: 'ACTIVITY_TASK_RETRYING',
      }),
    ),
    attributes: ActivityTaskRetryingAttributesSchema,
  },
  {
    ref: 'ActivityTaskRetryingResponse',
    description:
      'Emitted when an activity task fails and will be retried.\n\nContains information about the failed attempt and the error that occurred.',
  },
)

export type ActivityTaskRetryingResponse = Static<typeof ActivityTaskRetryingResponseSchema>

export const ActivityTaskStartedAttributesResponseSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: Type.String({
      description: 'The registered name of the activity being executed.',
    }),
    input: JSONPayloadResponseSchema,
  },
  {
    ref: 'ActivityTaskStartedAttributesResponse',
    description: 'Attributes for activity task started events.',
  },
)

export type ActivityTaskStartedAttributesResponse = Static<
  typeof ActivityTaskStartedAttributesResponseSchema
>

export const ActivityTaskStartedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('ACTIVITY_TASK_STARTED', {
        description: 'Event type discriminator.',
        default: 'ACTIVITY_TASK_STARTED',
      }),
    ),
    attributes: ActivityTaskStartedAttributesResponseSchema,
  },
  {
    ref: 'ActivityTaskStartedResponse',
    description:
      'Emitted when an activity task begins execution.\n\nThis is the first event for an activity, emitted on the first attempt only.\nSubsequent retry attempts emit ACTIVITY_TASK_RETRYING instead.',
  },
)

export type ActivityTaskStartedResponse = Static<typeof ActivityTaskStartedResponseSchema>

export const BatchExecutionBodySchema = Type.Object(
  {
    execution_ids: Type.Array(Type.String(), {
      minItems: 1,
      maxItems: 100,
      description: 'List of execution IDs to process',
    }),
  },
  { ref: 'BatchExecutionBody' },
)

export type BatchExecutionBody = Static<typeof BatchExecutionBodySchema>

export const BatchExecutionResultSchema = Type.Object(
  {
    status: Type.String({ description: 'Status of the operation (success/failure)' }),
    error: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Error message if operation failed',
      }),
    ),
  },
  { ref: 'BatchExecutionResult' },
)

export type BatchExecutionResult = Static<typeof BatchExecutionResultSchema>

export const BatchExecutionResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Record(Type.String(), BatchExecutionResultSchema, {
        description: 'Mapping of execution_id to result with status and optional error message',
      }),
    ),
  },
  { ref: 'BatchExecutionResponse' },
)

export type BatchExecutionResponse = Static<typeof BatchExecutionResponseSchema>

export const CreateDeploymentArchiveRequestSchema = Type.Object(
  {
    size: Type.Integer({
      exclusiveMinimum: 0,
      maximum: 268435456,
      description:
        'Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size.',
    }),
  },
  {
    ref: 'CreateDeploymentArchiveRequest',
    description: 'The size of the gzipped tar a managed deployment will build from.',
  },
)

export type CreateDeploymentArchiveRequest = Static<typeof CreateDeploymentArchiveRequestSchema>

export const DeploymentSecretBindingSchema = Type.Object(
  {
    env_var_name: Type.String({
      description:
        "Environment variable the worker process reads; the secret's name lives in 'reference'.",
    }),
    reference: Type.String({
      description:
        "Secret reference as 'secret:workspace:&lt;NAME&gt;'. Resolved at boot by the runtime-init container; the value never reaches the control plane.",
    }),
  },
  {
    ref: 'DeploymentSecretBinding',
    description:
      'Binds one env var to one platform secret; the value is resolved at boot, never stored.',
  },
)

export type DeploymentSecretBinding = Static<typeof DeploymentSecretBindingSchema>

export const DeploymentMistralCloudBackendSpecSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('mistral_cloud'), Type.Literal('koyeb')], {
        default: 'mistral_cloud',
      }),
    ),
    build_directory: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Docker build context, as a path in the repo. Defaults to the repo root.',
      }),
    ),
    dockerfile_path: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Path to the Dockerfile, relative to 'build_directory'. Defaults to 'Dockerfile'.",
      }),
    ),
    secrets: Type.Optional(
      Type.Union([Type.Array(DeploymentSecretBindingSchema), Type.Null()], {
        description:
          "Secrets to bind to the worker, as 'secret:workspace:&lt;NAME&gt;' references. Each is available during build and run: as a Dockerfile build arg (declare a matching 'ARG') and as an env var. On update, the field carries the complete set: send the full list to rebind, an empty list to unbind all, omit it to leave the bindings unchanged.",
      }),
    ),
  },
  {
    ref: 'DeploymentMistralCloudBackendSpec',
    additionalProperties: false,
    description: 'Worker configuration for the Mistral Cloud backend.',
  },
)

export type DeploymentMistralCloudBackendSpec = Static<
  typeof DeploymentMistralCloudBackendSpecSchema
>

export const DeploymentWorkerSpecInputSchema = Type.Object(
  {
    github_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
      }),
    ),
    repository_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Repository to build the worker from, set instead of 'archive_id': a GitHub repository (`https://github.com/&lt;owner&gt;/&lt;repo&gt;`) or a repository on the Mistral git server (`https://api.globalaegis.net/v1/git/&lt;workspace&gt;/&lt;repo&gt;.git`). On the git server you must be able to read the repository; the worker builds from an archive of 'revision' and 'build_directory'.",
      }),
    ),
    revision: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: 'main' })),
    archive_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          "Mistral Cloud archive to build the worker from instead of a repository. The archive is the whole build context: 'dockerfile_path' is relative to its root, and 'build_directory' must be unset.",
      }),
    ),
    backend_spec: Type.Optional(
      Type.Union([DeploymentMistralCloudBackendSpecSchema, Type.Null()], {
        description: 'Backend-specific configuration for the Mistral Cloud backend.',
      }),
    ),
    requested_roles: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          "Workspace roles, by name, that the deployment's service account holds beyond `workflow_executor`. Granted only if the deploying user holds them.",
      }),
    ),
  },
  { ref: 'DeploymentWorkerSpecInput' },
)

export type DeploymentWorkerSpecInput = Static<typeof DeploymentWorkerSpecInputSchema>

export const DeploymentResourceConfigSchema = Type.Object(
  { replicas: Type.Optional(Type.Union([Type.Integer(), Type.Null()])) },
  { ref: 'DeploymentResourceConfig' },
)

export type DeploymentResourceConfig = Static<typeof DeploymentResourceConfigSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    name: Type.String(),
    spec: DeploymentWorkerSpecInputSchema,
    resources: Type.Optional(Type.Union([DeploymentResourceConfigSchema, Type.Null()])),
    hardened: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'CreateDeploymentRequest' },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const CustomTaskCanceledAttributesSchema = Type.Object(
  {
    custom_task_id: Type.String({
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: Type.String({
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    reason: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional reason provided for the cancellation.',
      }),
    ),
  },
  {
    ref: 'CustomTaskCanceledAttributes',
    description: 'Attributes for custom task canceled events.',
  },
)

export type CustomTaskCanceledAttributes = Static<typeof CustomTaskCanceledAttributesSchema>

export const CustomTaskCanceledResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('CUSTOM_TASK_CANCELED', {
        description: 'Event type discriminator.',
        default: 'CUSTOM_TASK_CANCELED',
      }),
    ),
    attributes: CustomTaskCanceledAttributesSchema,
  },
  {
    ref: 'CustomTaskCanceledResponse',
    description:
      'Emitted when a custom task is canceled.\n\nIndicates the task was explicitly stopped before completion.',
  },
)

export type CustomTaskCanceledResponse = Static<typeof CustomTaskCanceledResponseSchema>

export const CustomTaskCompletedAttributesResponseSchema = Type.Object(
  {
    custom_task_id: Type.String({
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: Type.String({
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    payload: JSONPayloadResponseSchema,
  },
  {
    ref: 'CustomTaskCompletedAttributesResponse',
    description: 'Attributes for custom task completed events.',
  },
)

export type CustomTaskCompletedAttributesResponse = Static<
  typeof CustomTaskCompletedAttributesResponseSchema
>

export const CustomTaskCompletedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('CUSTOM_TASK_COMPLETED', {
        description: 'Event type discriminator.',
        default: 'CUSTOM_TASK_COMPLETED',
      }),
    ),
    attributes: CustomTaskCompletedAttributesResponseSchema,
  },
  {
    ref: 'CustomTaskCompletedResponse',
    description:
      'Emitted when a custom task completes successfully.\n\nContains the final result of the task execution.',
  },
)

export type CustomTaskCompletedResponse = Static<typeof CustomTaskCompletedResponseSchema>

export const CustomTaskFailedAttributesSchema = Type.Object(
  {
    custom_task_id: Type.String({
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: Type.String({
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    failure: FailureSchema,
  },
  { ref: 'CustomTaskFailedAttributes', description: 'Attributes for custom task failed events.' },
)

export type CustomTaskFailedAttributes = Static<typeof CustomTaskFailedAttributesSchema>

export const CustomTaskFailedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('CUSTOM_TASK_FAILED', {
        description: 'Event type discriminator.',
        default: 'CUSTOM_TASK_FAILED',
      }),
    ),
    attributes: CustomTaskFailedAttributesSchema,
  },
  {
    ref: 'CustomTaskFailedResponse',
    description:
      'Emitted when a custom task fails.\n\nContains details about the failure for debugging and error handling.',
  },
)

export type CustomTaskFailedResponse = Static<typeof CustomTaskFailedResponseSchema>

export const EncryptedPatchValueSchema = Type.Object(
  { type: Type.Literal('__encrypted__'), value: Type.String() },
  {
    ref: 'EncryptedPatchValue',
    description:
      'Wrapper for encrypted patch values in selective json_patch encryption.\n\nWhen partial encryption mode is enabled and a patch targets an EncryptedStrField,\nthe patch value is encrypted and wrapped in this structure.\n\nThe type field acts as a discriminator to distinguish this from user data.',
  },
)

export type EncryptedPatchValue = Static<typeof EncryptedPatchValueSchema>

export const JSONPatchAppendSchema = Type.Object(
  {
    path: Type.String({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: Type.Union([Type.String(), EncryptedPatchValueSchema], {
      description:
        'The value to use for the operation. A string to append to the existing value, or an EncryptedPatchValue wrapper when encryption is applied.',
    }),
    op: Type.Literal('append', {
      description:
        "'append' is an extension for efficient string concatenation in streaming scenarios.",
    }),
  },
  { ref: 'JSONPatchAppend' },
)

export type JSONPatchAppend = Static<typeof JSONPatchAppendSchema>

export const JSONPatchAddSchema = Type.Object(
  {
    path: Type.String({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: Type.Any({ description: 'The value to use for the operation' }),
    op: Type.Literal('add', { description: 'Add operation ' }),
  },
  { ref: 'JSONPatchAdd' },
)

export type JSONPatchAdd = Static<typeof JSONPatchAddSchema>

export const JSONPatchReplaceSchema = Type.Object(
  {
    path: Type.String({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: Type.Any({ description: 'The value to use for the operation' }),
    op: Type.Literal('replace', { description: 'Replace operation' }),
  },
  { ref: 'JSONPatchReplace' },
)

export type JSONPatchReplace = Static<typeof JSONPatchReplaceSchema>

export const JSONPatchRemoveSchema = Type.Object(
  {
    path: Type.String({
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: Type.Any({ description: 'The value to use for the operation' }),
    op: Type.Literal('remove', { description: 'Remove operation' }),
  },
  { ref: 'JSONPatchRemove' },
)

export type JSONPatchRemove = Static<typeof JSONPatchRemoveSchema>

export const JSONPatchSchema = Type.Union(
  [
    Type.Intersect([JSONPatchAppendSchema, Type.Object({ op: Type.Literal('append') })]),
    Type.Intersect([JSONPatchAddSchema, Type.Object({ op: Type.Literal('add') })]),
    Type.Intersect([JSONPatchReplaceSchema, Type.Object({ op: Type.Literal('replace') })]),
    Type.Intersect([JSONPatchRemoveSchema, Type.Object({ op: Type.Literal('remove') })]),
  ],
  { ref: 'JSONPatch' },
)

export type JSONPatch = Static<typeof JSONPatchSchema>

export const JSONPatchPayloadValueResponseSchema = Type.Union(
  [Type.Array(JSONPatchSchema), Type.String()],
  { ref: 'JSONPatchPayloadValueResponse' },
)

export type JSONPatchPayloadValueResponse = Static<typeof JSONPatchPayloadValueResponseSchema>

export const JSONPatchPayloadResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('json_patch', {
        description: 'Discriminator indicating this is a JSON Patch payload.',
        default: 'json_patch',
      }),
    ),
    value: JSONPatchPayloadValueResponseSchema,
    encoding_options: Type.Optional(
      Type.Union([Type.Array(EncodedPayloadOptionsSchema), Type.Null()], {
        description: 'Encoding options applied to the payload.',
      }),
    ),
  },
  {
    ref: 'JSONPatchPayloadResponse',
    description:
      'A payload containing a list of JSON Patch operations.\n\nUsed for streaming incremental updates to workflow state.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  },
)

export type JSONPatchPayloadResponse = Static<typeof JSONPatchPayloadResponseSchema>

export const CustomTaskInProgressAttributesResponseSchema = Type.Object(
  {
    custom_task_id: Type.String({
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: Type.String({
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    payload: Type.Union(
      [
        Type.Intersect([JSONPayloadResponseSchema, Type.Object({ type: Type.Literal('json') })]),
        Type.Intersect([
          JSONPatchPayloadResponseSchema,
          Type.Object({ type: Type.Literal('json_patch') }),
        ]),
      ],
      { description: 'The current state or incremental update for the task.' },
    ),
  },
  {
    ref: 'CustomTaskInProgressAttributesResponse',
    description: 'Attributes for custom task in-progress events with streaming updates.',
  },
)

export type CustomTaskInProgressAttributesResponse = Static<
  typeof CustomTaskInProgressAttributesResponseSchema
>

export const CustomTaskInProgressResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('CUSTOM_TASK_IN_PROGRESS', {
        description: 'Event type discriminator.',
        default: 'CUSTOM_TASK_IN_PROGRESS',
      }),
    ),
    attributes: CustomTaskInProgressAttributesResponseSchema,
  },
  {
    ref: 'CustomTaskInProgressResponse',
    description:
      'Emitted during custom task execution to report progress.\n\nThis event supports streaming updates via JSON or JSON Patch payloads,\nenabling real-time progress tracking for long-running tasks.',
  },
)

export type CustomTaskInProgressResponse = Static<typeof CustomTaskInProgressResponseSchema>

export const CustomTaskStartedAttributesResponseSchema = Type.Object(
  {
    custom_task_id: Type.String({
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: Type.String({
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    payload: Type.Optional(JSONPayloadResponseSchema),
  },
  {
    ref: 'CustomTaskStartedAttributesResponse',
    description: 'Attributes for custom task started events.',
  },
)

export type CustomTaskStartedAttributesResponse = Static<
  typeof CustomTaskStartedAttributesResponseSchema
>

export const CustomTaskStartedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('CUSTOM_TASK_STARTED', {
        description: 'Event type discriminator.',
        default: 'CUSTOM_TASK_STARTED',
      }),
    ),
    attributes: CustomTaskStartedAttributesResponseSchema,
  },
  {
    ref: 'CustomTaskStartedResponse',
    description:
      'Emitted when a custom task begins execution.\n\nCustom tasks represent user-defined units of work within a workflow,\nsuch as LLM calls, API requests, or data processing steps.',
  },
)

export type CustomTaskStartedResponse = Static<typeof CustomTaskStartedResponseSchema>

export const CustomTaskTimedOutAttributesSchema = Type.Object(
  {
    custom_task_id: Type.String({
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: Type.String({
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    timeout_type: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The type of timeout that occurred.',
      }),
    ),
  },
  {
    ref: 'CustomTaskTimedOutAttributes',
    description: 'Attributes for custom task timed out events.',
  },
)

export type CustomTaskTimedOutAttributes = Static<typeof CustomTaskTimedOutAttributesSchema>

export const CustomTaskTimedOutResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('CUSTOM_TASK_TIMED_OUT', {
        description: 'Event type discriminator.',
        default: 'CUSTOM_TASK_TIMED_OUT',
      }),
    ),
    attributes: CustomTaskTimedOutAttributesSchema,
  },
  {
    ref: 'CustomTaskTimedOutResponse',
    description:
      'Emitted when a custom task exceeds its timeout.\n\nIndicates the task did not complete within its configured time limit.',
  },
)

export type CustomTaskTimedOutResponse = Static<typeof CustomTaskTimedOutResponseSchema>

export const DeploymentArchiveResponseSchema = Type.Object(
  {
    archive_id: Type.String({
      format: 'uuid',
      description: 'Mistral Cloud archive the worker builds from',
    }),
    download_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'A signed URL to download the archive, which expires within 24 hours. Null once Mistral Cloud has deleted the archive.',
      }),
    ),
  },
  {
    ref: 'DeploymentArchiveResponse',
    description: 'The archive a managed deployment builds from, with a signed URL to download it.',
  },
)

export type DeploymentArchiveResponse = Static<typeof DeploymentArchiveResponseSchema>

export const DeploymentArchiveUploadResponseSchema = Type.Object(
  {
    archive_id: Type.String({
      format: 'uuid',
      description: "Pass it as the spec's `archive_id` once the upload has finished.",
    }),
    upload_url: Type.String({
      description: 'A signed URL to PUT the tarball to. It grants write access, so keep it secret.',
    }),
    upload_headers: Type.Record(Type.String(), Type.String(), {
      description: 'Headers the PUT must send for the signed URL to accept it.',
    }),
  },
  {
    ref: 'DeploymentArchiveUploadResponse',
    description:
      'An empty archive, and where to upload the tarball a managed deployment then builds from.',
  },
)

export type DeploymentArchiveUploadResponse = Static<typeof DeploymentArchiveUploadResponseSchema>

export const DeploymentBuildStateSchema = Type.Object(
  {
    phase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commit_sha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    started_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    finished_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'DeploymentBuildState' },
)

export type DeploymentBuildState = Static<typeof DeploymentBuildStateSchema>

export const LocationTypeSchema = Type.Union(
  [Type.Literal('local'), Type.Literal('k8s'), Type.Literal('managed')],
  { ref: 'LocationType' },
)

export type LocationType = Static<typeof LocationTypeSchema>

export const DeploymentLocationSchema = Type.Object(
  {
    location_type: LocationTypeSchema,
    k8s_cluster: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'K8s cluster name, if applicable' }),
    ),
    k8s_namespace: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'K8s namespace, if applicable' }),
    ),
  },
  { ref: 'DeploymentLocation' },
)

export type DeploymentLocation = Static<typeof DeploymentLocationSchema>

export const DeploymentK8sBackendSpecSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('kubernetes', { default: 'kubernetes' })),
    entrypoint: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Either a 'module:function' reference (e.g. 'worker:main') or a '.py' script path relative to 'working_dir'.",
      }),
    ),
    working_dir: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Path in the repo holding the worker's pyproject.toml, for monorepo layouts. Leave empty for single-package repos.",
      }),
    ),
  },
  {
    ref: 'DeploymentK8sBackendSpec',
    additionalProperties: false,
    description: 'Worker configuration for the Kubernetes backend.',
  },
)

export type DeploymentK8sBackendSpec = Static<typeof DeploymentK8sBackendSpecSchema>

export const GitCommitAuthorSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    html_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GitCommitAuthor' },
)

export type GitCommitAuthor = Static<typeof GitCommitAuthorSchema>

export const GitCommitMetadataSchema = Type.Object(
  {
    sha: Type.String(),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    author: Type.Optional(Type.Union([GitCommitAuthorSchema, Type.Null()])),
    html_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GitCommitMetadata' },
)

export type GitCommitMetadata = Static<typeof GitCommitMetadataSchema>

export const DeploymentWorkerSpecResponseSchema = Type.Object(
  {
    github_url: Type.String({
      description:
        'GitHub repository the worker builds from. Empty for a worker built from an archive.',
    }),
    type: Type.Optional(Type.String({ default: 'workflows_worker' })),
    repository_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Repository the worker builds from, on GitHub or the git server, if any.',
      }),
    ),
    revision: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    archive_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'Archive the worker builds from, if any.',
      }),
    ),
    backend_spec: Type.Union(
      [
        Type.Intersect([
          DeploymentMistralCloudBackendSpecSchema,
          Type.Object({ type: Type.Union([Type.Literal('koyeb'), Type.Literal('mistral_cloud')]) }),
        ]),
        Type.Intersect([
          DeploymentK8sBackendSpecSchema,
          Type.Object({ type: Type.Literal('kubernetes') }),
        ]),
      ],
      {
        description:
          "Backend-specific configuration. 'mistral_cloud' is Mistral Cloud; 'kubernetes' is a deployment that already runs on Kubernetes.",
      },
    ),
    restarted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commit: Type.Optional(Type.Union([GitCommitMetadataSchema, Type.Null()])),
    requested_roles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'DeploymentWorkerSpecResponse' },
)

export type DeploymentWorkerSpecResponse = Static<typeof DeploymentWorkerSpecResponseSchema>

export const DeploymentObservedStateSchema = Type.Object(
  {
    phase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    available_replicas: Type.Optional(Type.Integer({ default: 0 })),
    ready_replicas: Type.Optional(Type.Integer({ default: 0 })),
    endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_seen: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    deployed_revision: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    generation: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    last_phase_changed_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    build_state: Type.Optional(Type.Union([DeploymentBuildStateSchema, Type.Null()])),
  },
  { ref: 'DeploymentObservedState' },
)

export type DeploymentObservedState = Static<typeof DeploymentObservedStateSchema>

export const ManagedDeploymentResponseSchema = Type.Object(
  {
    service_id: Type.String(),
    name: Type.String(),
    spec: DeploymentWorkerSpecResponseSchema,
    resources: DeploymentResourceConfigSchema,
    status: DeploymentObservedStateSchema,
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    stopped: Type.Optional(Type.Boolean({ default: false })),
    rollout_status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deployed_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deployed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    is_hardened: Type.Optional(Type.Boolean({ default: false })),
    runtime_credential_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    ),
    runtime_principal_type: Type.Optional(Type.Union([PrincipalTypeSchema, Type.Null()])),
  },
  { ref: 'ManagedDeploymentResponse' },
)

export type ManagedDeploymentResponse = Static<typeof ManagedDeploymentResponseSchema>

export const DeploymentWorkerResponseSchema = Type.Object(
  {
    name: Type.String({ description: 'Worker name' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the worker first registered',
    }),
    last_heartbeat: Type.String({
      format: 'date-time',
      description: 'When the worker last registered',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Deprecated alias of last_heartbeat',
      deprecated: true,
    }),
    is_active: Type.Boolean({
      description: "Whether this worker's liveness key is currently alive",
    }),
    location: Type.Optional(
      Type.Union([DeploymentLocationSchema, Type.Null()], {
        description: 'Where the worker is running; null if the worker did not report a location',
      }),
    ),
  },
  { ref: 'DeploymentWorkerResponse' },
)

export type DeploymentWorkerResponse = Static<typeof DeploymentWorkerResponseSchema>

export const DeploymentDetailResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier of the deployment' }),
    name: Type.String({ description: 'Deployment name' }),
    is_active: Type.Boolean({ description: 'Whether at least one worker is currently live' }),
    is_hardened: Type.Optional(
      Type.Boolean({
        description: 'Whether the deployment only accepts registrations from authorized principals',
        default: false,
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the deployment was first registered',
    }),
    last_heartbeat: Type.String({
      format: 'date-time',
      description: 'When the deployment last saw a worker registration',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Deprecated alias of last_heartbeat',
      deprecated: true,
    }),
    owner: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'User id that owns the deployment, or null when it is administrator-managed',
      }),
    ),
    location: Type.Optional(
      Type.Union([DeploymentLocationSchema, Type.Null()], {
        description: 'Where the deployment is running',
        deprecated: true,
      }),
    ),
    worker_count: Type.Optional(
      Type.Integer({ description: 'Number of workers registered to the deployment', default: 0 }),
    ),
    active_worker_count: Type.Optional(
      Type.Integer({
        description: 'Number of workers currently live within the liveness cutoff',
        default: 0,
      }),
    ),
    locations: Type.Optional(
      Type.Array(LocationTypeSchema, {
        description: "Distinct location types reported by the deployment's workers",
      }),
    ),
    managed: Type.Optional(
      Type.Union([ManagedDeploymentResponseSchema, Type.Null()], {
        description:
          'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
      }),
    ),
    workers: Type.Array(DeploymentWorkerResponseSchema, {
      description: 'Workers registered for the deployment',
    }),
  },
  { ref: 'DeploymentDetailResponse' },
)

export type DeploymentDetailResponse = Static<typeof DeploymentDetailResponseSchema>

export const DeploymentResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier of the deployment' }),
    name: Type.String({ description: 'Deployment name' }),
    is_active: Type.Boolean({ description: 'Whether at least one worker is currently live' }),
    is_hardened: Type.Optional(
      Type.Boolean({
        description: 'Whether the deployment only accepts registrations from authorized principals',
        default: false,
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the deployment was first registered',
    }),
    last_heartbeat: Type.String({
      format: 'date-time',
      description: 'When the deployment last saw a worker registration',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Deprecated alias of last_heartbeat',
      deprecated: true,
    }),
    owner: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'User id that owns the deployment, or null when it is administrator-managed',
      }),
    ),
    location: Type.Optional(
      Type.Union([DeploymentLocationSchema, Type.Null()], {
        description: 'Where the deployment is running',
        deprecated: true,
      }),
    ),
    worker_count: Type.Optional(
      Type.Integer({ description: 'Number of workers registered to the deployment', default: 0 }),
    ),
    active_worker_count: Type.Optional(
      Type.Integer({
        description: 'Number of workers currently live within the liveness cutoff',
        default: 0,
      }),
    ),
    locations: Type.Optional(
      Type.Array(LocationTypeSchema, {
        description: "Distinct location types reported by the deployment's workers",
      }),
    ),
    managed: Type.Optional(
      Type.Union([ManagedDeploymentResponseSchema, Type.Null()], {
        description:
          'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
      }),
    ),
  },
  { ref: 'DeploymentResponse' },
)

export type DeploymentResponse = Static<typeof DeploymentResponseSchema>

export const DeploymentListResponseSchema = Type.Object(
  {
    deployments: Type.Array(DeploymentResponseSchema, { description: 'List of deployments' }),
    next_cursor: Type.Union([Type.String(), Type.Null()], {
      description: 'Cursor for the next page of results',
    }),
    workspace_id: Type.String({
      format: 'uuid',
      description: 'Workspace ID the results are scoped to',
    }),
  },
  { ref: 'DeploymentListResponse' },
)

export type DeploymentListResponse = Static<typeof DeploymentListResponseSchema>

export const DeploymentLogRecordSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time' }),
    trace_id: Type.String(),
    span_id: Type.String(),
    severity_text: Type.String(),
    body: Type.String(),
    log_attributes: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'DeploymentLogRecord' },
)

export type DeploymentLogRecord = Static<typeof DeploymentLogRecordSchema>

export const DeploymentLogSearchResponseSchema = Type.Object(
  {
    results: Type.Array(DeploymentLogRecordSchema),
    next_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DeploymentLogSearchResponse' },
)

export type DeploymentLogSearchResponse = Static<typeof DeploymentLogSearchResponseSchema>

export const DeploymentLogTypeSchema = Type.Union(
  [Type.Literal('build'), Type.Literal('runtime')],
  {
    ref: 'DeploymentLogType',
    description:
      "Which log stream a deployment's logs come from.\n\n`runtime` is what the workers themselves emit. `build` only exists for managed\ndeployments: it is the image build pipeline's output, which no worker reports.",
  },
)

export type DeploymentLogType = Static<typeof DeploymentLogTypeSchema>

export const DeploymentResourceConfigUpdateSchema = Type.Object(
  { replicas: Type.Optional(Type.Union([Type.Integer(), Type.Null()])) },
  { ref: 'DeploymentResourceConfigUpdate' },
)

export type DeploymentResourceConfigUpdate = Static<typeof DeploymentResourceConfigUpdateSchema>

export const DeploymentWorkerListResponseSchema = Type.Object(
  {
    workers: Type.Array(DeploymentWorkerResponseSchema, {
      description: 'Workers registered for the deployment',
    }),
    next_cursor: Type.Union([Type.String(), Type.Null()], {
      description: 'Cursor for the next page of results',
    }),
  },
  { ref: 'DeploymentWorkerListResponse' },
)

export type DeploymentWorkerListResponse = Static<typeof DeploymentWorkerListResponseSchema>

export const EventProgressStatusSchema = Type.Union(
  [Type.Literal('RUNNING'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'EventProgressStatus' },
)

export type EventProgressStatus = Static<typeof EventProgressStatusSchema>

export const EventSourceSchema = Type.Union(
  [Type.Literal('DATABASE'), Type.Literal('LIVE'), Type.Literal('HYBRID')],
  { ref: 'EventSource' },
)

export type EventSource = Static<typeof EventSourceSchema>

export const EventTypeSchema = Type.Union([Type.Literal('EVENT'), Type.Literal('EVENT_PROGRESS')], {
  ref: 'EventType',
})

export type EventType = Static<typeof EventTypeSchema>

export const ExecutionLogRecordSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time' }),
    trace_id: Type.String(),
    span_id: Type.String(),
    severity_text: Type.String(),
    body: Type.String(),
    log_attributes: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'ExecutionLogRecord' },
)

export type ExecutionLogRecord = Static<typeof ExecutionLogRecordSchema>

export const ExecutionLogSearchResponseSchema = Type.Object(
  {
    results: Type.Array(ExecutionLogRecordSchema),
    next_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ExecutionLogSearchResponse' },
)

export type ExecutionLogSearchResponse = Static<typeof ExecutionLogSearchResponseSchema>

export const ExecutionTraceInfoResponseSchema = Type.Object(
  {
    otel_trace_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the trace, if available',
      }),
    ),
    has_trace_data: Type.Optional(
      Type.Boolean({
        description: 'Whether trace data is available in the trace backend for this execution',
        default: false,
      }),
    ),
  },
  { ref: 'ExecutionTraceInfoResponse' },
)

export type ExecutionTraceInfoResponse = Static<typeof ExecutionTraceInfoResponseSchema>

export const WorkflowExecutionStartedAttributesResponseSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow being executed.',
    }),
    display_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The user-friendly display name of the workflow, if available.',
      }),
    ),
    input: JSONPayloadResponseSchema,
    attempt: Type.Optional(
      Type.Integer({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionStartedAttributesResponse',
    description: 'Attributes for workflow execution started events.',
  },
)

export type WorkflowExecutionStartedAttributesResponse = Static<
  typeof WorkflowExecutionStartedAttributesResponseSchema
>

export const WorkflowExecutionStartedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_EXECUTION_STARTED', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_EXECUTION_STARTED',
      }),
    ),
    attributes: WorkflowExecutionStartedAttributesResponseSchema,
  },
  {
    ref: 'WorkflowExecutionStartedResponse',
    description:
      'Emitted when a workflow execution begins.\n\nThis is the first event in any workflow execution lifecycle.',
  },
)

export type WorkflowExecutionStartedResponse = Static<typeof WorkflowExecutionStartedResponseSchema>

export const WorkflowExecutionCompletedAttributesResponseSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    result: JSONPayloadResponseSchema,
    attempt: Type.Optional(
      Type.Integer({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionCompletedAttributesResponse',
    description: 'Attributes for workflow execution completed events.',
  },
)

export type WorkflowExecutionCompletedAttributesResponse = Static<
  typeof WorkflowExecutionCompletedAttributesResponseSchema
>

export const WorkflowExecutionCompletedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_EXECUTION_COMPLETED', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_EXECUTION_COMPLETED',
      }),
    ),
    attributes: WorkflowExecutionCompletedAttributesResponseSchema,
  },
  {
    ref: 'WorkflowExecutionCompletedResponse',
    description:
      'Emitted when a workflow execution completes successfully.\n\nThis is a terminal event indicating the workflow finished without errors.',
  },
)

export type WorkflowExecutionCompletedResponse = Static<
  typeof WorkflowExecutionCompletedResponseSchema
>

export const WorkflowExecutionFailedAttributesSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    failure: FailureSchema,
    attempt: Type.Optional(
      Type.Integer({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionFailedAttributes',
    description: 'Attributes for workflow execution failed events.',
  },
)

export type WorkflowExecutionFailedAttributes = Static<
  typeof WorkflowExecutionFailedAttributesSchema
>

export const WorkflowExecutionFailedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_EXECUTION_FAILED', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_EXECUTION_FAILED',
      }),
    ),
    attributes: WorkflowExecutionFailedAttributesSchema,
  },
  {
    ref: 'WorkflowExecutionFailedResponse',
    description:
      'Emitted when a workflow execution fails due to an unhandled exception.\n\nThis is a terminal event indicating the workflow ended with an error.',
  },
)

export type WorkflowExecutionFailedResponse = Static<typeof WorkflowExecutionFailedResponseSchema>

export const WorkflowExecutionCanceledAttributesSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    reason: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional reason provided for the cancellation.',
      }),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionCanceledAttributes',
    description: 'Attributes for workflow execution canceled events.',
  },
)

export type WorkflowExecutionCanceledAttributes = Static<
  typeof WorkflowExecutionCanceledAttributesSchema
>

export const WorkflowExecutionCanceledResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_EXECUTION_CANCELED', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_EXECUTION_CANCELED',
      }),
    ),
    attributes: WorkflowExecutionCanceledAttributesSchema,
  },
  {
    ref: 'WorkflowExecutionCanceledResponse',
    description:
      'Emitted when a workflow execution is canceled.\n\nThis is a terminal event indicating the workflow was explicitly canceled.',
  },
)

export type WorkflowExecutionCanceledResponse = Static<
  typeof WorkflowExecutionCanceledResponseSchema
>

export const WorkflowExecutionContinuedAsNewAttributesResponseSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    new_execution_run_id: Type.String({
      description: 'The run ID of the new workflow execution that continues this workflow.',
    }),
    workflow_name: Type.String({ description: 'The registered name of the continued workflow.' }),
    input: JSONPayloadResponseSchema,
  },
  {
    ref: 'WorkflowExecutionContinuedAsNewAttributesResponse',
    description: 'Attributes for workflow execution continued-as-new events.',
  },
)

export type WorkflowExecutionContinuedAsNewAttributesResponse = Static<
  typeof WorkflowExecutionContinuedAsNewAttributesResponseSchema
>

export const WorkflowExecutionContinuedAsNewResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_EXECUTION_CONTINUED_AS_NEW', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
      }),
    ),
    attributes: WorkflowExecutionContinuedAsNewAttributesResponseSchema,
  },
  {
    ref: 'WorkflowExecutionContinuedAsNewResponse',
    description:
      'Emitted when a workflow continues as a new execution.\n\nThis occurs when a workflow uses continue-as-new to reset its history\nwhile maintaining logical continuity.',
  },
)

export type WorkflowExecutionContinuedAsNewResponse = Static<
  typeof WorkflowExecutionContinuedAsNewResponseSchema
>

export const WorkflowTaskTimedOutAttributesSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    timeout_type: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "The type of timeout that occurred (e.g., 'START_TO_CLOSE', 'SCHEDULE_TO_START').",
      }),
    ),
  },
  {
    ref: 'WorkflowTaskTimedOutAttributes',
    description: 'Attributes for workflow task timed out events.',
  },
)

export type WorkflowTaskTimedOutAttributes = Static<typeof WorkflowTaskTimedOutAttributesSchema>

export const WorkflowTaskTimedOutResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_TASK_TIMED_OUT', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_TASK_TIMED_OUT',
      }),
    ),
    attributes: WorkflowTaskTimedOutAttributesSchema,
  },
  {
    ref: 'WorkflowTaskTimedOutResponse',
    description:
      'Emitted when a workflow task times out.\n\nThis indicates the workflow task (a unit of workflow execution) exceeded\nits configured timeout.',
  },
)

export type WorkflowTaskTimedOutResponse = Static<typeof WorkflowTaskTimedOutResponseSchema>

export const WorkflowTaskFailedAttributesSchema = Type.Object(
  {
    task_id: Type.String({
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    failure: FailureSchema,
  },
  {
    ref: 'WorkflowTaskFailedAttributes',
    description: 'Attributes for workflow task failed events.',
  },
)

export type WorkflowTaskFailedAttributes = Static<typeof WorkflowTaskFailedAttributesSchema>

export const WorkflowTaskFailedResponseSchema = Type.Object(
  {
    event_id: Type.String({ description: 'Unique identifier for this event instance.' }),
    event_timestamp: Type.Integer({
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: Type.String({
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: Type.String({
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: Type.String({
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: Type.String({
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: Type.Optional(
      Type.Literal('WORKFLOW_TASK_FAILED', {
        description: 'Event type discriminator.',
        default: 'WORKFLOW_TASK_FAILED',
      }),
    ),
    attributes: WorkflowTaskFailedAttributesSchema,
  },
  {
    ref: 'WorkflowTaskFailedResponse',
    description:
      'Emitted when a workflow task fails.\n\nThis indicates an error occurred during workflow task execution,\nwhich may trigger a retry depending on configuration.',
  },
)

export type WorkflowTaskFailedResponse = Static<typeof WorkflowTaskFailedResponseSchema>

export const ListWorkflowEventResponseSchema = Type.Object(
  {
    events: Type.Array(
      Type.Union([
        WorkflowExecutionStartedResponseSchema,
        WorkflowExecutionCompletedResponseSchema,
        WorkflowExecutionFailedResponseSchema,
        WorkflowExecutionCanceledResponseSchema,
        WorkflowExecutionContinuedAsNewResponseSchema,
        WorkflowTaskTimedOutResponseSchema,
        WorkflowTaskFailedResponseSchema,
        CustomTaskStartedResponseSchema,
        CustomTaskInProgressResponseSchema,
        CustomTaskCompletedResponseSchema,
        CustomTaskFailedResponseSchema,
        CustomTaskTimedOutResponseSchema,
        CustomTaskCanceledResponseSchema,
        ActivityTaskStartedResponseSchema,
        ActivityTaskCompletedResponseSchema,
        ActivityTaskRetryingResponseSchema,
        ActivityTaskFailedResponseSchema,
      ]),
      { description: 'List of workflow events.' },
    ),
    next_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination.' }),
    ),
  },
  { ref: 'ListWorkflowEventResponse' },
)

export type ListWorkflowEventResponse = Static<typeof ListWorkflowEventResponseSchema>

export const NetworkEncodedInputSchema = Type.Object(
  {
    b64payload: Type.String({ description: 'The encoded payload' }),
    encoding_options: Type.Optional(
      Type.Array(EncodedPayloadOptionsSchema, {
        description: 'The encoding of the payload',
        default: [],
      }),
    ),
    empty: Type.Optional(
      Type.Boolean({ description: 'Whether the payload is empty', default: false }),
    ),
  },
  { ref: 'NetworkEncodedInput' },
)

export type NetworkEncodedInput = Static<typeof NetworkEncodedInputSchema>

export const ScheduleRangeSchema = Type.Object(
  {
    start: Type.Integer(),
    end: Type.Optional(Type.Integer({ default: 0 })),
    step: Type.Optional(Type.Integer({ default: 0 })),
  },
  { ref: 'ScheduleRange' },
)

export type ScheduleRange = Static<typeof ScheduleRangeSchema>

export const ScheduleCalendarSchema = Type.Object(
  {
    second: Type.Optional(
      Type.Array(ScheduleRangeSchema, { default: [{ start: 0, end: 0, step: 0 }] }),
    ),
    minute: Type.Optional(
      Type.Array(ScheduleRangeSchema, { default: [{ start: 0, end: 0, step: 0 }] }),
    ),
    hour: Type.Optional(
      Type.Array(ScheduleRangeSchema, { default: [{ start: 0, end: 0, step: 0 }] }),
    ),
    day_of_month: Type.Optional(
      Type.Array(ScheduleRangeSchema, { default: [{ start: 1, end: 31, step: 0 }] }),
    ),
    month: Type.Optional(
      Type.Array(ScheduleRangeSchema, { default: [{ start: 1, end: 12, step: 0 }] }),
    ),
    year: Type.Optional(Type.Array(ScheduleRangeSchema, { default: [] })),
    day_of_week: Type.Optional(
      Type.Array(ScheduleRangeSchema, { default: [{ start: 0, end: 6, step: 0 }] }),
    ),
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleCalendar' },
)

export type ScheduleCalendar = Static<typeof ScheduleCalendarSchema>

export const ScheduleIntervalSchema = Type.Object(
  { every: Type.String(), offset: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'ScheduleInterval' },
)

export type ScheduleInterval = Static<typeof ScheduleIntervalSchema>

export const ScheduleOverlapPolicySchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  {
    ref: 'ScheduleOverlapPolicy',
    description:
      'Controls what happens when a workflow would be started by a schedule but\none is already running.',
  },
)

export type ScheduleOverlapPolicy = Static<typeof ScheduleOverlapPolicySchema>

export const SchedulePolicySchema = Type.Object(
  {
    catchup_window_seconds: Type.Optional(
      Type.Integer({
        description:
          'After a Temporal server is unavailable, amount of time in seconds in the past to execute missed actions.',
        default: 31536000,
      }),
    ),
    overlap: Type.Optional(Type.Intersect([ScheduleOverlapPolicySchema], { default: 1 })),
    pause_on_failure: Type.Optional(
      Type.Boolean({
        description: 'Whether to pause the schedule after a workflow failure.',
        default: false,
      }),
    ),
  },
  { ref: 'SchedulePolicy' },
)

export type SchedulePolicy = Static<typeof SchedulePolicySchema>

export const PartialScheduleDefinitionSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Any({ description: 'Input to provide to the workflow when starting it.' }),
    ),
    calendars: Type.Optional(
      Type.Array(ScheduleCalendarSchema, { description: 'Calendar-based specification of times.' }),
    ),
    intervals: Type.Optional(
      Type.Array(ScheduleIntervalSchema, { description: 'Interval-based specification of times.' }),
    ),
    cron_expressions: Type.Optional(
      Type.Array(Type.String(), { description: 'Cron-based specification of times.' }),
    ),
    skip: Type.Optional(
      Type.Array(ScheduleCalendarSchema, { description: 'Set of calendar times to skip.' }),
    ),
    start_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'Time after which the first action may be run.',
      }),
    ),
    end_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'Time after which no more actions will be run.',
      }),
    ),
    jitter: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      }),
    ),
    time_zone_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'IANA time zone name, for example ``US/Central``.',
      }),
    ),
    policy: Type.Optional(SchedulePolicySchema),
    max_executions: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
      }),
    ),
  },
  {
    ref: 'PartialScheduleDefinition',
    description:
      'Schedule definition for partial updates.\n\nAll fields are optional (inherited from _ScheduleRequestBase). Only explicitly-set\nfields are applied during an update; unset fields preserve the existing schedule values.',
  },
)

export type PartialScheduleDefinition = Static<typeof PartialScheduleDefinitionSchema>

export const QueryDefinitionSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the query' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Description of the query' }),
    ),
    input_schema: Type.Any({ description: "Input JSON schema of the query's model" }),
    output_schema: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: "Output JSON schema of the query's model",
      }),
    ),
  },
  { ref: 'QueryDefinition' },
)

export type QueryDefinition = Static<typeof QueryDefinitionSchema>

export const QueryInvocationBodySchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the query to request' }),
    input: Type.Optional(
      Type.Union([NetworkEncodedInputSchema, Type.Any(), Type.Null()], {
        description: 'Input data for the query, matching its schema',
      }),
    ),
  },
  { ref: 'QueryInvocationBody' },
)

export type QueryInvocationBody = Static<typeof QueryInvocationBodySchema>

export const QueryWorkflowResponseSchema = Type.Object(
  {
    query_name: Type.String(),
    result: Type.Any({ description: 'The result of the Query workflow call' }),
  },
  { ref: 'QueryWorkflowResponse' },
)

export type QueryWorkflowResponse = Static<typeof QueryWorkflowResponseSchema>

export const ResetInvocationBodySchema = Type.Object(
  {
    event_id: Type.Integer({ description: 'The event ID to reset the workflow execution to' }),
    reason: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Reason for resetting the workflow execution',
      }),
    ),
    exclude_signals: Type.Optional(
      Type.Boolean({
        description: 'Whether to exclude signals that happened after the reset point',
        default: false,
      }),
    ),
    exclude_updates: Type.Optional(
      Type.Boolean({
        description: 'Whether to exclude updates that happened after the reset point',
        default: false,
      }),
    ),
  },
  { ref: 'ResetInvocationBody' },
)

export type ResetInvocationBody = Static<typeof ResetInvocationBodySchema>

export const ScalarMetricSchema = Type.Object(
  { value: Type.Union([Type.Integer(), Type.Number()]) },
  { ref: 'ScalarMetric', description: 'Scalar metric with a single value.' },
)

export type ScalarMetric = Static<typeof ScalarMetricSchema>

export const ScheduleDefinitionSchema = Type.Object(
  {
    input: Type.Any({ description: 'Input to provide to the workflow when starting it.' }),
    calendars: Type.Optional(
      Type.Array(ScheduleCalendarSchema, { description: 'Calendar-based specification of times.' }),
    ),
    intervals: Type.Optional(
      Type.Array(ScheduleIntervalSchema, { description: 'Interval-based specification of times.' }),
    ),
    cron_expressions: Type.Optional(
      Type.Array(Type.String(), { description: 'Cron-based specification of times.' }),
    ),
    skip: Type.Optional(
      Type.Array(ScheduleCalendarSchema, { description: 'Set of calendar times to skip.' }),
    ),
    start_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'Time after which the first action may be run.',
      }),
    ),
    end_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'Time after which no more actions will be run.',
      }),
    ),
    jitter: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      }),
    ),
    time_zone_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'IANA time zone name, for example ``US/Central``.',
      }),
    ),
    policy: Type.Optional(SchedulePolicySchema),
    max_executions: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Unique identifier for the schedule.',
      }),
    ),
  },
  {
    ref: 'ScheduleDefinition',
    description:
      'Specification of the times scheduled actions may occur.\n\nThe times are the union of :py:attr:`calendars`, :py:attr:`intervals`, and\n:py:attr:`cron_expressions` excluding anything in :py:attr:`skip`.\n\nUsed for input where schedule_id is optional (can be provided or auto-generated).',
  },
)

export type ScheduleDefinition = Static<typeof ScheduleDefinitionSchema>

export const ScheduleFutureExecutionSchema = Type.Object(
  {
    scheduled_at: Type.String({
      format: 'date-time',
      description: 'Time the execution is scheduled to run.',
    }),
  },
  { ref: 'ScheduleFutureExecution' },
)

export type ScheduleFutureExecution = Static<typeof ScheduleFutureExecutionSchema>

export const ScheduleRecentExecutionSchema = Type.Object(
  {
    scheduled_at: Type.String({
      format: 'date-time',
      description: 'Time the execution was scheduled to run.',
    }),
    started_at: Type.String({
      format: 'date-time',
      description: 'Actual time the execution started.',
    }),
    execution_id: Type.String({ description: 'ID of the workflow execution that was started.' }),
  },
  { ref: 'ScheduleRecentExecution' },
)

export type ScheduleRecentExecution = Static<typeof ScheduleRecentExecutionSchema>

export const ScheduleDefinitionOutputSchema = Type.Object(
  {
    input: Type.Any({ description: 'Input to provide to the workflow when starting it.' }),
    calendars: Type.Optional(
      Type.Array(ScheduleCalendarSchema, { description: 'Calendar-based specification of times.' }),
    ),
    intervals: Type.Optional(
      Type.Array(ScheduleIntervalSchema, { description: 'Interval-based specification of times.' }),
    ),
    cron_expressions: Type.Optional(
      Type.Array(Type.String(), { description: 'Cron-based specification of times.' }),
    ),
    skip: Type.Optional(
      Type.Array(ScheduleCalendarSchema, { description: 'Set of calendar times to skip.' }),
    ),
    start_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'Time after which the first action may be run.',
      }),
    ),
    end_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'Time after which no more actions will be run.',
      }),
    ),
    jitter: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      }),
    ),
    time_zone_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'IANA time zone name, for example ``US/Central``.',
      }),
    ),
    policy: Type.Optional(SchedulePolicySchema),
    schedule_id: Type.String({ description: 'Unique identifier for the schedule.' }),
    remaining_executions: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Remaining workflow executions before this schedule stops triggering automatically. null means unlimited; 0 means the limit has been reached and the schedule is exhausted.',
      }),
    ),
    workflow_name: Type.String({ description: 'Name of the workflow this schedule triggers.' }),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Name of the deployment this schedule targets.',
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ID of the user who created the schedule.',
      }),
    ),
    paused: Type.Boolean({ description: 'Whether the schedule is currently paused.' }),
    note: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Human-readable note associated with the current pause or resume state.',
      }),
    ),
    future_executions: Type.Optional(
      Type.Array(ScheduleFutureExecutionSchema, {
        description: 'Upcoming scheduled executions (10 next executions, earliest first).',
      }),
    ),
    recent_executions: Type.Optional(
      Type.Array(ScheduleRecentExecutionSchema, {
        description: 'Most recent scheduled executions (10 most recent, newest last).',
      }),
    ),
  },
  {
    ref: 'ScheduleDefinitionOutput',
    description:
      'Output representation of a schedule with required schedule_id.\n\nUsed when returning schedules from the API where schedule_id is always present.',
  },
)

export type ScheduleDefinitionOutput = Static<typeof ScheduleDefinitionOutputSchema>

export const SignalDefinitionSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the signal' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Description of the signal' }),
    ),
    input_schema: Type.Any({ description: "Input JSON schema of the signal's model" }),
  },
  { ref: 'SignalDefinition' },
)

export type SignalDefinition = Static<typeof SignalDefinitionSchema>

export const SignalInvocationBodySchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the signal to send' }),
    input: Type.Optional(
      Type.Union([NetworkEncodedInputSchema, Type.Any(), Type.Null()], {
        description: 'Input data for the signal, matching its schema',
      }),
    ),
    call_context: Type.Optional(
      Type.Union(
        [
          Type.Record(
            Type.String(),
            Type.Union([
              Type.Boolean(),
              Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
              Type.String({ pattern: '^[A-Za-z0-9._:@/-]{1,256}$' }),
            ]),
            { maxProperties: 16, propertyNames: Type.Any() },
          ),
          Type.Null(),
        ],
        {
          description:
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        },
      ),
    ),
  },
  { ref: 'SignalInvocationBody' },
)

export type SignalInvocationBody = Static<typeof SignalInvocationBodySchema>

export const SignalWorkflowResponseSchema = Type.Object(
  { message: Type.Optional(Type.String({ default: 'Signal accepted' })) },
  { ref: 'SignalWorkflowResponse' },
)

export type SignalWorkflowResponse = Static<typeof SignalWorkflowResponseSchema>

export const StreamEventSseErrorDataSchema = Type.Object(
  { error: Type.String(), reason: Type.String() },
  { ref: 'StreamEventSseErrorData' },
)

export type StreamEventSseErrorData = Static<typeof StreamEventSseErrorDataSchema>

export const StreamEventWorkflowContextSchema = Type.Object(
  {
    namespace: Type.String(),
    workflow_name: Type.String(),
    workflow_exec_id: Type.String(),
    parent_workflow_exec_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    root_workflow_exec_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StreamEventWorkflowContext' },
)

export type StreamEventWorkflowContext = Static<typeof StreamEventWorkflowContextSchema>

export const StreamEventSsePayloadSchema = Type.Object(
  {
    stream: Type.String(),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    data: Type.Union([
      WorkflowExecutionStartedResponseSchema,
      WorkflowExecutionCompletedResponseSchema,
      WorkflowExecutionFailedResponseSchema,
      WorkflowExecutionCanceledResponseSchema,
      WorkflowExecutionContinuedAsNewResponseSchema,
      WorkflowTaskTimedOutResponseSchema,
      WorkflowTaskFailedResponseSchema,
      CustomTaskStartedResponseSchema,
      CustomTaskInProgressResponseSchema,
      CustomTaskCompletedResponseSchema,
      CustomTaskFailedResponseSchema,
      CustomTaskTimedOutResponseSchema,
      CustomTaskCanceledResponseSchema,
      ActivityTaskStartedResponseSchema,
      ActivityTaskCompletedResponseSchema,
      ActivityTaskRetryingResponseSchema,
      ActivityTaskFailedResponseSchema,
    ]),
    workflow_context: StreamEventWorkflowContextSchema,
    metadata: Type.Optional(Type.Any()),
    broker_sequence: Type.Integer(),
  },
  { ref: 'StreamEventSsePayload' },
)

export type StreamEventSsePayload = Static<typeof StreamEventSsePayloadSchema>

export const TempoTraceAttributeStringValueSchema = Type.Object(
  { stringValue: Type.String({ description: 'The string value of the attribute' }) },
  { ref: 'TempoTraceAttributeStringValue' },
)

export type TempoTraceAttributeStringValue = Static<typeof TempoTraceAttributeStringValueSchema>

export const TempoTraceAttributeIntValueSchema = Type.Object(
  { intValue: Type.String({ description: 'The integer value of the attribute' }) },
  { ref: 'TempoTraceAttributeIntValue' },
)

export type TempoTraceAttributeIntValue = Static<typeof TempoTraceAttributeIntValueSchema>

export const TempoTraceAttributeDoubleValueSchema = Type.Object(
  { doubleValue: Type.Number({ description: 'The floating point value of the attribute' }) },
  { ref: 'TempoTraceAttributeDoubleValue' },
)

export type TempoTraceAttributeDoubleValue = Static<typeof TempoTraceAttributeDoubleValueSchema>

export const TempoTraceAttributeBoolValueSchema = Type.Object(
  { boolValue: Type.Boolean({ description: 'The boolean value of the attribute' }) },
  { ref: 'TempoTraceAttributeBoolValue' },
)

export type TempoTraceAttributeBoolValue = Static<typeof TempoTraceAttributeBoolValueSchema>

export const TempoTraceAttributeArrayElementSchema = Type.Object(
  {
    stringValue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'A string element in the array' }),
    ),
    intValue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'An integer element in the array' }),
    ),
    doubleValue: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'A floating point element in the array',
      }),
    ),
    boolValue: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], { description: 'A boolean element in the array' }),
    ),
  },
  { ref: 'TempoTraceAttributeArrayElement' },
)

export type TempoTraceAttributeArrayElement = Static<typeof TempoTraceAttributeArrayElementSchema>

export const TempoTraceAttributeArrayContainerSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(TempoTraceAttributeArrayElementSchema, { description: 'The values of the array' }),
    ),
  },
  { ref: 'TempoTraceAttributeArrayContainer' },
)

export type TempoTraceAttributeArrayContainer = Static<
  typeof TempoTraceAttributeArrayContainerSchema
>

export const TempoTraceAttributeArrayValueSchema = Type.Object(
  { arrayValue: TempoTraceAttributeArrayContainerSchema },
  { ref: 'TempoTraceAttributeArrayValue' },
)

export type TempoTraceAttributeArrayValue = Static<typeof TempoTraceAttributeArrayValueSchema>

export const TempoTraceAttributeSchema = Type.Object(
  {
    key: Type.String({ description: 'The key of the attribute' }),
    value: Type.Union(
      [
        TempoTraceAttributeStringValueSchema,
        TempoTraceAttributeIntValueSchema,
        TempoTraceAttributeDoubleValueSchema,
        TempoTraceAttributeBoolValueSchema,
        TempoTraceAttributeArrayValueSchema,
      ],
      { description: 'The value of the attribute' },
    ),
  },
  { ref: 'TempoTraceAttribute' },
)

export type TempoTraceAttribute = Static<typeof TempoTraceAttributeSchema>

export const TempoTraceResourceSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(TempoTraceAttributeSchema, { description: 'The attributes of the resource' }),
    ),
  },
  { ref: 'TempoTraceResource' },
)

export type TempoTraceResource = Static<typeof TempoTraceResourceSchema>

export const TempoTraceScopeSchema = Type.Object(
  { name: Type.String({ description: 'The name of the span' }) },
  { ref: 'TempoTraceScope' },
)

export type TempoTraceScope = Static<typeof TempoTraceScopeSchema>

export const TempoTraceScopeKindSchema = Type.Union(
  [
    Type.Literal('SPAN_KIND_INTERNAL'),
    Type.Literal('SPAN_KIND_SERVER'),
    Type.Literal('SPAN_KIND_CLIENT'),
  ],
  { ref: 'TempoTraceScopeKind' },
)

export type TempoTraceScopeKind = Static<typeof TempoTraceScopeKindSchema>

export const TempoTraceEventSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the event' }),
    timeUnixNano: Type.String({ description: 'The time of the event in Unix nano' }),
    attributes: Type.Optional(
      Type.Array(TempoTraceAttributeSchema, { description: 'The attributes of the event' }),
    ),
  },
  { ref: 'TempoTraceEvent' },
)

export type TempoTraceEvent = Static<typeof TempoTraceEventSchema>

export const TempoTraceSpanSchema = Type.Object(
  {
    traceId: Type.String({ description: 'The trace ID of the scope' }),
    spanId: Type.String({ description: 'The span ID of the scope' }),
    parentSpanId: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'The parent span ID of the scope' }),
    ),
    name: Type.String({ description: 'The name of the scope' }),
    kind: TempoTraceScopeKindSchema,
    startTimeUnixNano: Type.String({ description: 'The start time of the scope in Unix nano' }),
    endTimeUnixNano: Type.String({ description: 'The end time of the scope in Unix nano' }),
    attributes: Type.Optional(
      Type.Array(TempoTraceAttributeSchema, { description: 'The attributes of the scope' }),
    ),
    events: Type.Optional(
      Type.Array(TempoTraceEventSchema, { description: 'The events of the scope' }),
    ),
  },
  { ref: 'TempoTraceSpan' },
)

export type TempoTraceSpan = Static<typeof TempoTraceSpanSchema>

export const TempoTraceScopeSpanSchema = Type.Object(
  {
    scope: TempoTraceScopeSchema,
    spans: Type.Optional(
      Type.Array(TempoTraceSpanSchema, { description: 'The spans of the scope' }),
    ),
  },
  { ref: 'TempoTraceScopeSpan' },
)

export type TempoTraceScopeSpan = Static<typeof TempoTraceScopeSpanSchema>

export const TempoTraceBatchSchema = Type.Object(
  {
    resource: TempoTraceResourceSchema,
    scopeSpans: Type.Optional(
      Type.Array(TempoTraceScopeSpanSchema, { description: 'The spans of the scope' }),
    ),
  },
  { ref: 'TempoTraceBatch' },
)

export type TempoTraceBatch = Static<typeof TempoTraceBatchSchema>

export const TempoGetTraceResponseSchema = Type.Object(
  {
    batches: Type.Optional(
      Type.Array(TempoTraceBatchSchema, { description: 'The batches of the trace' }),
    ),
  },
  {
    ref: 'TempoGetTraceResponse',
    description:
      'Trace response in OpenTelemetry format.\n\nThis is the unified trace format used across all trace providers (Tempo, ClickHouse, etc.).\nRegardless of the underlying backend, all trace data is normalized to this Tempo-compatible\nOpenTelemetry format to ensure consistency in the API response structure.',
  },
)

export type TempoGetTraceResponse = Static<typeof TempoGetTraceResponseSchema>

export const TimeSeriesMetricSchema = Type.Object(
  { value: Type.Array(Type.Tuple([Type.Integer(), Type.Union([Type.Integer(), Type.Number()])])) },
  { ref: 'TimeSeriesMetric', description: 'Time-series metric with timestamp-value pairs.' },
)

export type TimeSeriesMetric = Static<typeof TimeSeriesMetricSchema>

export const UpdateDefinitionSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the update' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Description of the update' }),
    ),
    input_schema: Type.Any({ description: "Input JSON schema of the update's model" }),
    output_schema: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: "Output JSON schema of the update's model",
      }),
    ),
  },
  { ref: 'UpdateDefinition' },
)

export type UpdateDefinition = Static<typeof UpdateDefinitionSchema>

export const WorkflowsWorkerSpecUpdateSchema = Type.Object(
  {
    github_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
      }),
    ),
    repository_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Rebuild the worker from this repository, on GitHub or the git server, dropping 'archive_id'.",
      }),
    ),
    revision: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    archive_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          "Rebuild the worker from this archive, dropping 'repository_url' and 'revision'. Sending 'repository_url' instead moves it back to a repository.",
      }),
    ),
    backend_spec: Type.Optional(
      Type.Union([DeploymentMistralCloudBackendSpecSchema, Type.Null()], {
        description: 'Backend-specific configuration for the Mistral Cloud backend.',
      }),
    ),
    requested_roles: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'The complete workspace-role set after the update, beyond `workflow_executor`. Replaces the current roles; omit it to leave them unchanged, send an empty list to drop all extras. Granted only if the deploying user holds them.',
      }),
    ),
  },
  { ref: 'WorkflowsWorkerSpecUpdate' },
)

export type WorkflowsWorkerSpecUpdate = Static<typeof WorkflowsWorkerSpecUpdateSchema>

export const UpdateDeploymentRequestSchema = Type.Object(
  {
    spec: Type.Optional(Type.Union([WorkflowsWorkerSpecUpdateSchema, Type.Null()])),
    resources: Type.Optional(Type.Union([DeploymentResourceConfigUpdateSchema, Type.Null()])),
  },
  { ref: 'UpdateDeploymentRequest' },
)

export type UpdateDeploymentRequest = Static<typeof UpdateDeploymentRequestSchema>

export const UpdateInvocationBodySchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the update to request' }),
    input: Type.Optional(
      Type.Union([NetworkEncodedInputSchema, Type.Any(), Type.Null()], {
        description: 'Input data for the update, matching its schema',
      }),
    ),
    call_context: Type.Optional(
      Type.Union(
        [
          Type.Record(
            Type.String(),
            Type.Union([
              Type.Boolean(),
              Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
              Type.String({ pattern: '^[A-Za-z0-9._:@/-]{1,256}$' }),
            ]),
            { maxProperties: 16, propertyNames: Type.Any() },
          ),
          Type.Null(),
        ],
        {
          description:
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        },
      ),
    ),
  },
  { ref: 'UpdateInvocationBody' },
)

export type UpdateInvocationBody = Static<typeof UpdateInvocationBodySchema>

export const UpdateWorkflowResponseSchema = Type.Object(
  {
    update_name: Type.String(),
    result: Type.Any({ description: 'The result of the Update workflow call' }),
  },
  { ref: 'UpdateWorkflowResponse' },
)

export type UpdateWorkflowResponse = Static<typeof UpdateWorkflowResponseSchema>

export const WorkflowTypeSchema = Type.Literal('code', { ref: 'WorkflowType' })

export type WorkflowType = Static<typeof WorkflowTypeSchema>

export const WorkflowSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier of the workflow' }),
    name: Type.String({ description: 'Name of the workflow' }),
    display_name: Type.String({ description: 'Display name of the workflow' }),
    type: WorkflowTypeSchema,
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Description of the workflow' }),
    ),
    customer_id: Type.String({ format: 'uuid', description: 'Customer ID of the workflow' }),
    workspace_id: Type.String({ format: 'uuid', description: 'Workspace ID of the workflow' }),
    shared_namespace: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
      }),
    ),
    available_in_chat_assistant: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is available in chat assistant',
        default: false,
      }),
    ),
    is_technical: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is technical (e.g. SDK-managed)',
        default: false,
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether the workflow is archived', default: false }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags for filtering and discovery' }),
    ),
  },
  { ref: 'Workflow' },
)

export type Workflow = Static<typeof WorkflowSchema>

export const WorkflowArchiveResponseSchema = Type.Object(
  { workflow: WorkflowSchema },
  { ref: 'WorkflowArchiveResponse' },
)

export type WorkflowArchiveResponse = Static<typeof WorkflowArchiveResponseSchema>

export const WorkflowMetadataSchema = Type.Object(
  {
    shared_namespace: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Namespace for shared workflows, None if user-owned',
      }),
    ),
  },
  { ref: 'WorkflowMetadata' },
)

export type WorkflowMetadata = Static<typeof WorkflowMetadataSchema>

export const WorkflowBasicDefinitionSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String({ description: 'The name of the workflow' }),
    display_name: Type.String({ description: 'The display name of the workflow' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'A description of the workflow' }),
    ),
    metadata: Type.Optional(WorkflowMetadataSchema),
    archived: Type.Boolean({ description: 'Whether the workflow is archived' }),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'Workflow tags' })),
  },
  { ref: 'WorkflowBasicDefinition' },
)

export type WorkflowBasicDefinition = Static<typeof WorkflowBasicDefinitionSchema>

export const WorkflowBulkArchiveRequestSchema = Type.Object(
  {
    workflow_ids: Type.Array(Type.String({ format: 'uuid' }), {
      maxItems: 100,
      description: 'List of workflow IDs to archive',
    }),
  },
  { ref: 'WorkflowBulkArchiveRequest' },
)

export type WorkflowBulkArchiveRequest = Static<typeof WorkflowBulkArchiveRequestSchema>

export const WorkflowBulkErrorSchema = Type.Object(
  {
    workflow_id: Type.String({ format: 'uuid', description: 'The requested workflow ID' }),
    workflow: Type.Optional(
      Type.Union([WorkflowSchema, Type.Null()], { description: 'The workflow, if found' }),
    ),
    message: Type.String({ description: 'Error message describing why the operation failed' }),
  },
  { ref: 'WorkflowBulkError' },
)

export type WorkflowBulkError = Static<typeof WorkflowBulkErrorSchema>

export const WorkflowBulkArchiveResponseSchema = Type.Object(
  {
    archived: Type.Array(WorkflowSchema, {
      description: 'Workflows that were successfully archived or were already archived',
    }),
    errored: Type.Optional(
      Type.Array(WorkflowBulkErrorSchema, {
        description: 'Workflows that could not be archived and the corresponding error messages',
      }),
    ),
  },
  { ref: 'WorkflowBulkArchiveResponse' },
)

export type WorkflowBulkArchiveResponse = Static<typeof WorkflowBulkArchiveResponseSchema>

export const WorkflowBulkUnarchiveRequestSchema = Type.Object(
  {
    workflow_ids: Type.Array(Type.String({ format: 'uuid' }), {
      maxItems: 100,
      description: 'List of workflow IDs to unarchive',
    }),
  },
  { ref: 'WorkflowBulkUnarchiveRequest' },
)

export type WorkflowBulkUnarchiveRequest = Static<typeof WorkflowBulkUnarchiveRequestSchema>

export const WorkflowBulkUnarchiveResponseSchema = Type.Object(
  {
    unarchived: Type.Array(WorkflowSchema, {
      description: 'Workflows that were successfully unarchived or were already unarchived',
    }),
    errored: Type.Optional(
      Type.Array(WorkflowBulkErrorSchema, {
        description: 'Workflows that could not be unarchived and the corresponding error messages',
      }),
    ),
  },
  { ref: 'WorkflowBulkUnarchiveResponse' },
)

export type WorkflowBulkUnarchiveResponse = Static<typeof WorkflowBulkUnarchiveResponseSchema>

export const WorkflowCodeDefinitionSchema = Type.Object(
  {
    input_schema: Type.Any({ description: "Input schema of the workflow's run method" }),
    output_schema: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: "Output schema of the workflow's run method",
      }),
    ),
    signals: Type.Optional(
      Type.Array(SignalDefinitionSchema, {
        description: 'Signal handlers defined by the workflow',
      }),
    ),
    queries: Type.Optional(
      Type.Array(QueryDefinitionSchema, { description: 'Query handlers defined by the workflow' }),
    ),
    updates: Type.Optional(
      Type.Array(UpdateDefinitionSchema, {
        description: 'Update handlers defined by the workflow',
      }),
    ),
    enforce_determinism: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow enforces deterministic execution',
        default: false,
      }),
    ),
    on_behalf_of: Type.Optional(
      Type.Boolean({
        description: "Whether the workflow must run associated to a user's identity",
        default: false,
      }),
    ),
    execution_timeout: Type.Optional(
      Type.Number({
        description: 'Maximum total execution time including retries and continue-as-new',
      }),
    ),
    plugin_metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: 'Plugin-specific metadata (e.g. connector declarations)',
      }),
    ),
  },
  { ref: 'WorkflowCodeDefinition' },
)

export type WorkflowCodeDefinition = Static<typeof WorkflowCodeDefinitionSchema>

export const WorkflowEventTypeSchema = Type.Union(
  [
    Type.Literal('WORKFLOW_EXECUTION_STARTED'),
    Type.Literal('WORKFLOW_EXECUTION_COMPLETED'),
    Type.Literal('WORKFLOW_EXECUTION_FAILED'),
    Type.Literal('WORKFLOW_EXECUTION_CANCELED'),
    Type.Literal('WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
    Type.Literal('WORKFLOW_TASK_TIMED_OUT'),
    Type.Literal('WORKFLOW_TASK_FAILED'),
    Type.Literal('CUSTOM_TASK_STARTED'),
    Type.Literal('CUSTOM_TASK_IN_PROGRESS'),
    Type.Literal('CUSTOM_TASK_COMPLETED'),
    Type.Literal('CUSTOM_TASK_FAILED'),
    Type.Literal('CUSTOM_TASK_TIMED_OUT'),
    Type.Literal('CUSTOM_TASK_CANCELED'),
    Type.Literal('ACTIVITY_TASK_STARTED'),
    Type.Literal('ACTIVITY_TASK_COMPLETED'),
    Type.Literal('ACTIVITY_TASK_RETRYING'),
    Type.Literal('ACTIVITY_TASK_FAILED'),
  ],
  { ref: 'WorkflowEventType' },
)

export type WorkflowEventType = Static<typeof WorkflowEventTypeSchema>

export const WorkflowExecutionStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
    Type.Literal('TERMINATED'),
    Type.Literal('CONTINUED_AS_NEW'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('RETRYING_AFTER_ERROR'),
  ],
  { ref: 'WorkflowExecutionStatus' },
)

export type WorkflowExecutionStatus = Static<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionWithoutResultResponseSchema = Type.Object(
  {
    workflow_name: Type.String({ description: 'The name of the workflow' }),
    workflow_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: Type.String({ description: 'The ID of the workflow execution' }),
    parent_execution_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: Type.String({
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: Type.Union([WorkflowExecutionStatusSchema, Type.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the workflow execution',
    }),
    end_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
  },
  { ref: 'WorkflowExecutionWithoutResultResponse' },
)

export type WorkflowExecutionWithoutResultResponse = Static<
  typeof WorkflowExecutionWithoutResultResponseSchema
>

export const WorkflowExecutionListResponseSchema = Type.Object(
  {
    executions: Type.Array(WorkflowExecutionWithoutResultResponseSchema, {
      description: 'A list of workflow executions',
    }),
    next_page_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token to use for fetching the next page of results. Null if this is the last page.',
      }),
    ),
  },
  {
    ref: 'WorkflowExecutionListResponse',
    description:
      'Deprecated: use WorkflowRunListResponse instead. Will be removed in the next major version.',
  },
)

export type WorkflowExecutionListResponse = Static<typeof WorkflowExecutionListResponseSchema>

export const WorkflowExecutionTraceSummaryAttributesValuesSchema = Type.Union(
  [
    Type.String(),
    Type.Integer(),
    Type.Number(),
    Type.Boolean(),
    Type.Array(Type.Any()),
    Type.Null(),
  ],
  { ref: 'WorkflowExecutionTraceSummaryAttributesValues' },
)

export type WorkflowExecutionTraceSummaryAttributesValues = Static<
  typeof WorkflowExecutionTraceSummaryAttributesValuesSchema
>

export const WorkflowExecutionProgressTraceEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Intersect([EventTypeSchema], { default: 'EVENT_PROGRESS' })),
    name: Type.String({ description: 'Name of the event' }),
    id: Type.String({ description: 'The ID of the event' }),
    timestamp_unix_nano: Type.Integer({
      description: 'The timestamp of the event in nanoseconds since the Unix epoch',
    }),
    attributes: Type.Record(Type.String(), WorkflowExecutionTraceSummaryAttributesValuesSchema, {
      description: 'The attributes of the event',
    }),
    internal: Type.Optional(
      Type.Boolean({ description: 'Whether the event is internal', default: false }),
    ),
    status: Type.Optional(Type.Intersect([EventProgressStatusSchema], { default: 'RUNNING' })),
    start_time_unix_ms: Type.Integer({
      description: 'The start time of the event in milliseconds since the Unix epoch',
    }),
    end_time_unix_ms: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'The end time of the event in milliseconds since the Unix epoch',
      }),
    ),
    error: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'The error message, if any' }),
    ),
  },
  { ref: 'WorkflowExecutionProgressTraceEvent' },
)

export type WorkflowExecutionProgressTraceEvent = Static<
  typeof WorkflowExecutionProgressTraceEventSchema
>

export const WorkflowExecutionRequestSchema = Type.Object(
  {
    execution_id: Type.Optional(
      Type.Union([Type.String({ maxLength: 256 }), Type.Null()], {
        description:
          'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
      }),
    ),
    input: Type.Optional(
      Type.Union([Type.Any(), Type.Object({}), Type.Null()], {
        description:
          "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
      }),
    ),
    wait_for_result: Type.Optional(
      Type.Boolean({
        description: 'If true, wait for the workflow to complete and return the result directly.',
        default: false,
      }),
    ),
    timeout_seconds: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Maximum time to wait for completion when wait_for_result is true.',
      }),
    ),
    custom_tracing_attributes: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    force_new_trace: Type.Optional(
      Type.Boolean({
        description:
          "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
        default: false,
      }),
    ),
    traceparent: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
      }),
    ),
    extensions: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description:
          'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
      }),
    ),
    call_context: Type.Optional(
      Type.Union(
        [
          Type.Record(
            Type.String(),
            Type.Union([
              Type.Boolean(),
              Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
              Type.String({ pattern: '^[A-Za-z0-9._:@/-]{1,256}$' }),
            ]),
            { maxProperties: 16, propertyNames: Type.Any() },
          ),
          Type.Null(),
        ],
        {
          description:
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        },
      ),
    ),
    task_queue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Deprecated. Use deployment_name instead.',
        deprecated: true,
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Name of the deployment to route this execution to',
      }),
    ),
  },
  { ref: 'WorkflowExecutionRequest' },
)

export type WorkflowExecutionRequest = Static<typeof WorkflowExecutionRequestSchema>

export const WorkflowExecutionResponseSchema = Type.Object(
  {
    workflow_name: Type.String({ description: 'The name of the workflow' }),
    workflow_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: Type.String({ description: 'The ID of the workflow execution' }),
    parent_execution_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: Type.String({
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: Type.Union([WorkflowExecutionStatusSchema, Type.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the workflow execution',
    }),
    end_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: Type.Union([Type.Any(), Type.Null()], {
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: Type.Optional(
      Type.Union(
        [Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])), Type.Null()],
        {
          description:
            "The execution's search keys (metadata), if requested via include_search_keys.",
        },
      ),
    ),
  },
  { ref: 'WorkflowExecutionResponse' },
)

export type WorkflowExecutionResponse = Static<typeof WorkflowExecutionResponseSchema>

export const WorkflowExecutionSyncResponseSchema = Type.Object(
  {
    workflow_name: Type.String({ description: 'Name of the workflow that was executed' }),
    execution_id: Type.String({ description: 'ID of the workflow execution' }),
    result: Type.Any({ description: 'The result of the workflow execution' }),
  },
  {
    ref: 'WorkflowExecutionSyncResponse',
    description: 'Response model for synchronous workflow execution',
  },
)

export type WorkflowExecutionSyncResponse = Static<typeof WorkflowExecutionSyncResponseSchema>

export const WorkflowExecutionTraceEventSchema = Type.Object(
  {
    type: Type.Optional(Type.Intersect([EventTypeSchema], { default: 'EVENT' })),
    name: Type.String({ description: 'Name of the event' }),
    id: Type.String({ description: 'The ID of the event' }),
    timestamp_unix_nano: Type.Integer({
      description: 'The timestamp of the event in nanoseconds since the Unix epoch',
    }),
    attributes: Type.Record(Type.String(), WorkflowExecutionTraceSummaryAttributesValuesSchema, {
      description: 'The attributes of the event',
    }),
    internal: Type.Optional(
      Type.Boolean({ description: 'Whether the event is internal', default: false }),
    ),
  },
  { ref: 'WorkflowExecutionTraceEvent' },
)

export type WorkflowExecutionTraceEvent = Static<typeof WorkflowExecutionTraceEventSchema>

export const WorkflowExecutionTraceEventsResponseSchema = Type.Object(
  {
    workflow_name: Type.String({ description: 'The name of the workflow' }),
    workflow_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: Type.String({ description: 'The ID of the workflow execution' }),
    parent_execution_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: Type.String({
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: Type.Union([WorkflowExecutionStatusSchema, Type.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the workflow execution',
    }),
    end_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: Type.Union([Type.Any(), Type.Null()], {
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: Type.Optional(
      Type.Union(
        [Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])), Type.Null()],
        {
          description:
            "The execution's search keys (metadata), if requested via include_search_keys.",
        },
      ),
    ),
    events: Type.Optional(
      Type.Array(
        Type.Union([WorkflowExecutionTraceEventSchema, WorkflowExecutionProgressTraceEventSchema]),
        { description: 'The events of the workflow execution' },
      ),
    ),
  },
  { ref: 'WorkflowExecutionTraceEventsResponse' },
)

export type WorkflowExecutionTraceEventsResponse = Static<
  typeof WorkflowExecutionTraceEventsResponseSchema
>

export const WorkflowExecutionTraceOTelResponseSchema = Type.Object(
  {
    workflow_name: Type.String({ description: 'The name of the workflow' }),
    workflow_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: Type.String({ description: 'The ID of the workflow execution' }),
    parent_execution_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: Type.String({
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: Type.Union([WorkflowExecutionStatusSchema, Type.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the workflow execution',
    }),
    end_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: Type.Union([Type.Any(), Type.Null()], {
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: Type.Optional(
      Type.Union(
        [Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])), Type.Null()],
        {
          description:
            "The execution's search keys (metadata), if requested via include_search_keys.",
        },
      ),
    ),
    data_source: Type.String({ description: 'The data source of the trace' }),
    otel_trace_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'The ID of the trace' }),
    ),
    otel_trace_data: Type.Optional(
      Type.Union([TempoGetTraceResponseSchema, Type.Null()], {
        description: 'The raw OpenTelemetry trace data',
      }),
    ),
  },
  { ref: 'WorkflowExecutionTraceOTelResponse' },
)

export type WorkflowExecutionTraceOTelResponse = Static<
  typeof WorkflowExecutionTraceOTelResponseSchema
>

export const WorkflowExecutionTraceSummarySpanSchema = Type.Cyclic(
  {
    WorkflowExecutionTraceSummarySpanSchema: Type.Object({
      span_id: Type.String({ description: 'The ID of the span' }),
      name: Type.String({ description: 'The name of the span' }),
      start_time_unix_nano: Type.Integer({
        description: 'The start time of the span in nanoseconds since the Unix epoch',
      }),
      end_time_unix_nano: Type.Union([Type.Integer(), Type.Null()], {
        description: 'The end time of the span in nanoseconds since the Unix epoch',
      }),
      attributes: Type.Record(Type.String(), WorkflowExecutionTraceSummaryAttributesValuesSchema, {
        description: 'The attributes of the span',
      }),
      events: Type.Array(WorkflowExecutionTraceEventSchema, {
        description: 'The events of the span',
      }),
      children: Type.Optional(
        Type.Array(Type.Ref('WorkflowExecutionTraceSummarySpanSchema'), {
          description: 'The child spans of the span',
        }),
      ),
    }),
  },
  'WorkflowExecutionTraceSummarySpanSchema',
  { ref: 'WorkflowExecutionTraceSummarySpan' },
)

export type WorkflowExecutionTraceSummarySpan = Static<
  typeof WorkflowExecutionTraceSummarySpanSchema
>

export const WorkflowExecutionTraceSummaryResponseSchema = Type.Object(
  {
    workflow_name: Type.String({ description: 'The name of the workflow' }),
    workflow_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: Type.String({ description: 'The ID of the workflow execution' }),
    parent_execution_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: Type.String({
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: Type.Union([WorkflowExecutionStatusSchema, Type.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the workflow execution',
    }),
    end_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: Type.Union([Type.Any(), Type.Null()], {
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: Type.Optional(
      Type.Union(
        [Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])), Type.Null()],
        {
          description:
            "The execution's search keys (metadata), if requested via include_search_keys.",
        },
      ),
    ),
    span_tree: Type.Optional(
      Type.Union([WorkflowExecutionTraceSummarySpanSchema, Type.Null()], {
        description: 'The root span of the trace',
      }),
    ),
  },
  { ref: 'WorkflowExecutionTraceSummaryResponse' },
)

export type WorkflowExecutionTraceSummaryResponse = Static<
  typeof WorkflowExecutionTraceSummaryResponseSchema
>

export const WorkflowWithWorkerStatusSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier of the workflow' }),
    name: Type.String({ description: 'Name of the workflow' }),
    display_name: Type.String({ description: 'Display name of the workflow' }),
    type: WorkflowTypeSchema,
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Description of the workflow' }),
    ),
    customer_id: Type.String({ format: 'uuid', description: 'Customer ID of the workflow' }),
    workspace_id: Type.String({ format: 'uuid', description: 'Workspace ID of the workflow' }),
    shared_namespace: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
      }),
    ),
    available_in_chat_assistant: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is available in chat assistant',
        default: false,
      }),
    ),
    is_technical: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is technical (e.g. SDK-managed)',
        default: false,
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether the workflow is archived', default: false }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags for filtering and discovery' }),
    ),
    active: Type.Boolean({ description: 'Whether the workflow is active' }),
  },
  { ref: 'WorkflowWithWorkerStatus' },
)

export type WorkflowWithWorkerStatus = Static<typeof WorkflowWithWorkerStatusSchema>

export const WorkflowGetResponseSchema = Type.Object(
  { workflow: WorkflowWithWorkerStatusSchema },
  { ref: 'WorkflowGetResponse' },
)

export type WorkflowGetResponse = Static<typeof WorkflowGetResponseSchema>

export const WorkflowListResponseSchema = Type.Object(
  {
    workflows: Type.Array(WorkflowBasicDefinitionSchema, { description: 'A list of workflows' }),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'WorkflowListResponse' },
)

export type WorkflowListResponse = Static<typeof WorkflowListResponseSchema>

export const WorkflowMetricsSchema = Type.Object(
  {
    execution_count: ScalarMetricSchema,
    success_count: ScalarMetricSchema,
    error_count: ScalarMetricSchema,
    average_latency_ms: ScalarMetricSchema,
    latency_over_time: TimeSeriesMetricSchema,
    retry_rate: ScalarMetricSchema,
  },
  {
    ref: 'WorkflowMetrics',
    description:
      'Complete metrics for a specific workflow.\n\nThis type combines all metric categories.',
  },
)

export type WorkflowMetrics = Static<typeof WorkflowMetricsSchema>

export const WorkflowRegistrationSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the workflow registration',
    }),
    deployment_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    task_queue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    definition: WorkflowCodeDefinitionSchema,
    workflow_id: Type.String({ format: 'uuid', description: 'Workflow ID of the workflow' }),
    workflow: Type.Optional(
      Type.Union([WorkflowSchema, Type.Null()], {
        description: 'Workflow of the workflow registration',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Name of the deployment this registration belongs to',
      }),
    ),
    compatible_with_chat_assistant: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is compatible with chat assistant',
        default: false,
      }),
    ),
  },
  { ref: 'WorkflowRegistration' },
)

export type WorkflowRegistration = Static<typeof WorkflowRegistrationSchema>

export const WorkflowRegistrationWithWorkerStatusSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the workflow registration',
    }),
    deployment_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    task_queue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    definition: WorkflowCodeDefinitionSchema,
    workflow_id: Type.String({ format: 'uuid', description: 'Workflow ID of the workflow' }),
    workflow: Type.Optional(
      Type.Union([WorkflowSchema, Type.Null()], {
        description: 'Workflow of the workflow registration',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Name of the deployment this registration belongs to',
      }),
    ),
    compatible_with_chat_assistant: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is compatible with chat assistant',
        default: false,
      }),
    ),
    active: Type.Boolean({ description: 'Whether the workflow registration is active' }),
  },
  { ref: 'WorkflowRegistrationWithWorkerStatus' },
)

export type WorkflowRegistrationWithWorkerStatus = Static<
  typeof WorkflowRegistrationWithWorkerStatusSchema
>

export const WorkflowRegistrationGetResponseSchema = Type.Object(
  {
    workflow_registration: WorkflowRegistrationWithWorkerStatusSchema,
    workflow_version: WorkflowRegistrationWithWorkerStatusSchema,
  },
  { ref: 'WorkflowRegistrationGetResponse' },
)

export type WorkflowRegistrationGetResponse = Static<typeof WorkflowRegistrationGetResponseSchema>

export const WorkflowRegistrationListResponseSchema = Type.Object(
  {
    workflow_registrations: Type.Array(WorkflowRegistrationSchema, {
      description: 'A list of workflow registrations',
    }),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
    workflow_versions: Type.Array(WorkflowRegistrationSchema, {
      description: 'Deprecated: use workflow_registrations',
      readOnly: true,
    }),
  },
  { ref: 'WorkflowRegistrationListResponse' },
)

export type WorkflowRegistrationListResponse = Static<typeof WorkflowRegistrationListResponseSchema>

export const WorkflowScheduleListResponseSchema = Type.Object(
  {
    schedules: Type.Array(ScheduleDefinitionOutputSchema, {
      description: 'A list of workflow schedules',
    }),
    next_page_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Token for the next page of results',
      }),
    ),
  },
  { ref: 'WorkflowScheduleListResponse' },
)

export type WorkflowScheduleListResponse = Static<typeof WorkflowScheduleListResponseSchema>

export const WorkflowSchedulePauseRequestSchema = Type.Object(
  {
    note: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional note recorded in Temporal when pausing or resuming a schedule',
      }),
    ),
  },
  { ref: 'WorkflowSchedulePauseRequest' },
)

export type WorkflowSchedulePauseRequest = Static<typeof WorkflowSchedulePauseRequestSchema>

export const WorkflowScheduleRequestSchema = Type.Object(
  {
    schedule: ScheduleDefinitionSchema,
    workflow_registration_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'The ID of the workflow registration to schedule',
      }),
    ),
    workflow_version_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'Deprecated: use workflow_registration_id',
      }),
    ),
    workflow_identifier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The name or ID of the workflow to schedule',
      }),
    ),
    workflow_task_queue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Deprecated. Use deployment_name instead.',
        deprecated: true,
      }),
    ),
    schedule_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Allows you to specify a custom schedule ID. If not provided, a random ID will be generated.',
      }),
    ),
    deployment_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Name of the deployment to route this schedule to',
      }),
    ),
  },
  { ref: 'WorkflowScheduleRequest' },
)

export type WorkflowScheduleRequest = Static<typeof WorkflowScheduleRequestSchema>

export const WorkflowScheduleResponseSchema = Type.Object(
  { schedule_id: Type.String({ description: 'The ID of the schedule' }) },
  { ref: 'WorkflowScheduleResponse' },
)

export type WorkflowScheduleResponse = Static<typeof WorkflowScheduleResponseSchema>

export const WorkflowScheduleTriggerRequestSchema = Type.Object(
  {
    overlap: Type.Optional(
      Type.Union([ScheduleOverlapPolicySchema, Type.Null()], {
        description: 'Optional overlap policy override to use for the immediate trigger.',
      }),
    ),
  },
  { ref: 'WorkflowScheduleTriggerRequest' },
)

export type WorkflowScheduleTriggerRequest = Static<typeof WorkflowScheduleTriggerRequestSchema>

export const WorkflowScheduleUpdateRequestSchema = Type.Object(
  { schedule: PartialScheduleDefinitionSchema },
  { ref: 'WorkflowScheduleUpdateRequest' },
)

export type WorkflowScheduleUpdateRequest = Static<typeof WorkflowScheduleUpdateRequestSchema>

export const WorkflowTagsAddRequestSchema = Type.Object(
  {
    tags: Type.Array(Type.String(), {
      description: 'Tags to add to the workflow. Existing tags are kept.',
    }),
  },
  { ref: 'WorkflowTagsAddRequest' },
)

export type WorkflowTagsAddRequest = Static<typeof WorkflowTagsAddRequestSchema>

export const WorkflowUnarchiveResponseSchema = Type.Object(
  { workflow: WorkflowSchema },
  { ref: 'WorkflowUnarchiveResponse' },
)

export type WorkflowUnarchiveResponse = Static<typeof WorkflowUnarchiveResponseSchema>

export const WorkflowUpdateRequestSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.Union([Type.String({ maxLength: 128 }), Type.Null()], {
        description: 'New display name value',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'New description value' }),
    ),
    available_in_chat_assistant: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether to make the workflow available in the chat assistant',
      }),
    ),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'New tags. Replaces the existing tag list.',
      }),
    ),
  },
  { ref: 'WorkflowUpdateRequest' },
)

export type WorkflowUpdateRequest = Static<typeof WorkflowUpdateRequestSchema>

export const WorkflowUpdateResponseSchema = Type.Object(
  { workflow: WorkflowSchema },
  { ref: 'WorkflowUpdateResponse' },
)

export type WorkflowUpdateResponse = Static<typeof WorkflowUpdateResponseSchema>

export const StreamErrorSchema = Type.Object(
  { error: Type.String(), reason: Type.String() },
  { ref: 'StreamError' },
)

export type StreamError = Static<typeof StreamErrorSchema>

export const AcceptedDocumentResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.Literal('accepted', { default: 'accepted' })),
    position: Type.Integer(),
    document_id: Type.String(),
    chunk_count: Type.Integer(),
  },
  { ref: 'AcceptedDocumentResponse' },
)

export type AcceptedDocumentResponse = Static<typeof AcceptedDocumentResponseSchema>

export const EqualSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('equal', { default: 'equal' })),
    field: Type.String(),
    value: Type.Union([
      Type.Integer(),
      Type.Number(),
      Type.String({ format: 'date-time' }),
      Type.String(),
    ]),
  },
  { ref: 'Equal', description: 'Field equals a scalar value.' },
)

export type Equal = Static<typeof EqualSchema>

export const RangeSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('range', { default: 'range' })),
    field: Type.String(),
    gt: Type.Optional(
      Type.Union([
        Type.Integer(),
        Type.Number(),
        Type.String({ format: 'date-time' }),
        Type.Null(),
      ]),
    ),
    gte: Type.Optional(
      Type.Union([
        Type.Integer(),
        Type.Number(),
        Type.String({ format: 'date-time' }),
        Type.Null(),
      ]),
    ),
    lt: Type.Optional(
      Type.Union([
        Type.Integer(),
        Type.Number(),
        Type.String({ format: 'date-time' }),
        Type.Null(),
      ]),
    ),
    lte: Type.Optional(
      Type.Union([
        Type.Integer(),
        Type.Number(),
        Type.String({ format: 'date-time' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Range',
    description: 'Check that the given field falls in a range.\n\nRequires at least one operator.',
  },
)

export type Range = Static<typeof RangeSchema>

export const InSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('in', { default: 'in' })),
    field: Type.String(),
    values: Type.Array(
      Type.Union([
        Type.Integer(),
        Type.Number(),
        Type.String({ format: 'date-time' }),
        Type.String(),
      ]),
    ),
  },
  { ref: 'In', description: 'Field is one of a set of values.' },
)

export type In = Static<typeof InSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const AndSchema = Type.Cyclic(
  {
    OrSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('or', { default: 'or' })),
        matches: Type.Array(
          Type.Union([
            Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
            Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
            Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
            Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
            Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
            Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
          ]),
        ),
      },
      { description: 'Disjunction: rows must match at least one sub-filter.' },
    ),
    NotSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('not', { default: 'not' })),
        match: Type.Union([
          Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
          Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
          Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
          Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
          Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
          Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
        ]),
      },
      { description: 'Negate a filter: rows must not match.' },
    ),
    AndSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('and', { default: 'and' })),
        matches: Type.Array(
          Type.Union([
            Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
            Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
            Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
            Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
            Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
            Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
          ]),
        ),
      },
      { description: 'Conjunction: rows must match every sub-filter.' },
    ),
  },
  'AndSchema',
  { ref: 'And' },
)

export type And = Static<typeof AndSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const OrSchema = Type.Cyclic(
  {
    NotSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('not', { default: 'not' })),
        match: Type.Union([
          Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
          Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
          Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
          Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
          Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
          Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
        ]),
      },
      { description: 'Negate a filter: rows must not match.' },
    ),
    AndSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('and', { default: 'and' })),
        matches: Type.Array(
          Type.Union([
            Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
            Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
            Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
            Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
            Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
            Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
          ]),
        ),
      },
      { description: 'Conjunction: rows must match every sub-filter.' },
    ),
    OrSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('or', { default: 'or' })),
        matches: Type.Array(
          Type.Union([
            Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
            Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
            Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
            Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
            Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
            Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
          ]),
        ),
      },
      { description: 'Disjunction: rows must match at least one sub-filter.' },
    ),
  },
  'OrSchema',
  { ref: 'Or' },
)

export type Or = Static<typeof OrSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const NotSchema = Type.Cyclic(
  {
    OrSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('or', { default: 'or' })),
        matches: Type.Array(
          Type.Union([
            Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
            Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
            Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
            Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
            Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
            Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
          ]),
        ),
      },
      { description: 'Disjunction: rows must match at least one sub-filter.' },
    ),
    AndSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('and', { default: 'and' })),
        matches: Type.Array(
          Type.Union([
            Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
            Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
            Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
            Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
            Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
            Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
          ]),
        ),
      },
      { description: 'Conjunction: rows must match every sub-filter.' },
    ),
    NotSchema: Type.Object(
      {
        type: Type.Optional(Type.Literal('not', { default: 'not' })),
        match: Type.Union([
          Type.Intersect([Type.Ref('AndSchema'), Type.Object({ type: Type.Literal('and') })]),
          Type.Intersect([Type.Ref('OrSchema'), Type.Object({ type: Type.Literal('or') })]),
          Type.Intersect([Type.Ref('NotSchema'), Type.Object({ type: Type.Literal('not') })]),
          Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
          Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
          Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
        ]),
      },
      { description: 'Negate a filter: rows must not match.' },
    ),
  },
  'NotSchema',
  { ref: 'Not' },
)

export type Not = Static<typeof NotSchema>

export const BoolArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('bool[]', { default: 'bool[]' })),
  },
  { ref: 'BoolArrayFieldDefinition', additionalProperties: false },
)

export type BoolArrayFieldDefinition = Static<typeof BoolArrayFieldDefinitionSchema>

export const BoolFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('bool', { default: 'bool' })),
  },
  { ref: 'BoolFieldDefinition', additionalProperties: false },
)

export type BoolFieldDefinition = Static<typeof BoolFieldDefinitionSchema>

export const CreateIngestionPipelineConfigurationRequestSchema = Type.Object(
  {
    name: Type.String(),
    pipeline_composition: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
  },
  { ref: 'CreateIngestionPipelineConfigurationRequest' },
)

export type CreateIngestionPipelineConfigurationRequest = Static<
  typeof CreateIngestionPipelineConfigurationRequestSchema
>

export const TextFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: true })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('text', { default: 'text' })),
  },
  { ref: 'TextFieldDefinition', additionalProperties: false },
)

export type TextFieldDefinition = Static<typeof TextFieldDefinitionSchema>

export const KeywordFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: true })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('keyword', { default: 'keyword' })),
  },
  { ref: 'KeywordFieldDefinition', additionalProperties: false },
)

export type KeywordFieldDefinition = Static<typeof KeywordFieldDefinitionSchema>

export const IntFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('int', { default: 'int' })),
  },
  { ref: 'IntFieldDefinition', additionalProperties: false },
)

export type IntFieldDefinition = Static<typeof IntFieldDefinitionSchema>

export const LongFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('long', { default: 'long' })),
  },
  { ref: 'LongFieldDefinition', additionalProperties: false },
)

export type LongFieldDefinition = Static<typeof LongFieldDefinitionSchema>

export const FloatFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('float', { default: 'float' })),
  },
  { ref: 'FloatFieldDefinition', additionalProperties: false },
)

export type FloatFieldDefinition = Static<typeof FloatFieldDefinitionSchema>

export const TimestampFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('timestamp', { default: 'timestamp' })),
  },
  { ref: 'TimestampFieldDefinition', additionalProperties: false },
)

export type TimestampFieldDefinition = Static<typeof TimestampFieldDefinitionSchema>

export const JsonFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('json', { default: 'json' })),
  },
  { ref: 'JsonFieldDefinition', additionalProperties: false },
)

export type JsonFieldDefinition = Static<typeof JsonFieldDefinitionSchema>

export const DenseVectorFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: true })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('dense_vector', { default: 'dense_vector' })),
  },
  { ref: 'DenseVectorFieldDefinition', additionalProperties: false },
)

export type DenseVectorFieldDefinition = Static<typeof DenseVectorFieldDefinitionSchema>

export const TextArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('text[]', { default: 'text[]' })),
  },
  { ref: 'TextArrayFieldDefinition', additionalProperties: false },
)

export type TextArrayFieldDefinition = Static<typeof TextArrayFieldDefinitionSchema>

export const KeywordArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('keyword[]', { default: 'keyword[]' })),
  },
  { ref: 'KeywordArrayFieldDefinition', additionalProperties: false },
)

export type KeywordArrayFieldDefinition = Static<typeof KeywordArrayFieldDefinitionSchema>

export const IntArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('int[]', { default: 'int[]' })),
  },
  { ref: 'IntArrayFieldDefinition', additionalProperties: false },
)

export type IntArrayFieldDefinition = Static<typeof IntArrayFieldDefinitionSchema>

export const LongArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('long[]', { default: 'long[]' })),
  },
  { ref: 'LongArrayFieldDefinition', additionalProperties: false },
)

export type LongArrayFieldDefinition = Static<typeof LongArrayFieldDefinitionSchema>

export const FloatArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('float[]', { default: 'float[]' })),
  },
  { ref: 'FloatArrayFieldDefinition', additionalProperties: false },
)

export type FloatArrayFieldDefinition = Static<typeof FloatArrayFieldDefinitionSchema>

export const TimestampArrayFieldDefinitionSchema = Type.Object(
  {
    indexed: Type.Optional(Type.Boolean({ default: false })),
    required: Type.Optional(Type.Boolean({ default: false })),
    system: Type.Optional(Type.Boolean({ default: false })),
    default: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Literal('timestamp[]', { default: 'timestamp[]' })),
  },
  { ref: 'TimestampArrayFieldDefinition', additionalProperties: false },
)

export type TimestampArrayFieldDefinition = Static<typeof TimestampArrayFieldDefinitionSchema>

export const ManagedIndexFieldsSchema = Type.Object(
  {
    document_fields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Intersect([TextFieldDefinitionSchema, Type.Object({ type: Type.Literal('text') })]),
          Type.Intersect([
            KeywordFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('keyword') }),
          ]),
          Type.Intersect([IntFieldDefinitionSchema, Type.Object({ type: Type.Literal('int') })]),
          Type.Intersect([LongFieldDefinitionSchema, Type.Object({ type: Type.Literal('long') })]),
          Type.Intersect([
            FloatFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('float') }),
          ]),
          Type.Intersect([BoolFieldDefinitionSchema, Type.Object({ type: Type.Literal('bool') })]),
          Type.Intersect([
            TimestampFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('timestamp') }),
          ]),
          Type.Intersect([JsonFieldDefinitionSchema, Type.Object({ type: Type.Literal('json') })]),
          Type.Intersect([
            DenseVectorFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('dense_vector') }),
          ]),
          Type.Intersect([
            TextArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('text[]') }),
          ]),
          Type.Intersect([
            KeywordArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('keyword[]') }),
          ]),
          Type.Intersect([
            IntArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('int[]') }),
          ]),
          Type.Intersect([
            LongArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('long[]') }),
          ]),
          Type.Intersect([
            FloatArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('float[]') }),
          ]),
          Type.Intersect([
            BoolArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('bool[]') }),
          ]),
          Type.Intersect([
            TimestampArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('timestamp[]') }),
          ]),
        ]),
        { default: {} },
      ),
    ),
    chunk_fields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Intersect([TextFieldDefinitionSchema, Type.Object({ type: Type.Literal('text') })]),
          Type.Intersect([
            KeywordFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('keyword') }),
          ]),
          Type.Intersect([IntFieldDefinitionSchema, Type.Object({ type: Type.Literal('int') })]),
          Type.Intersect([LongFieldDefinitionSchema, Type.Object({ type: Type.Literal('long') })]),
          Type.Intersect([
            FloatFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('float') }),
          ]),
          Type.Intersect([BoolFieldDefinitionSchema, Type.Object({ type: Type.Literal('bool') })]),
          Type.Intersect([
            TimestampFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('timestamp') }),
          ]),
          Type.Intersect([JsonFieldDefinitionSchema, Type.Object({ type: Type.Literal('json') })]),
          Type.Intersect([
            DenseVectorFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('dense_vector') }),
          ]),
          Type.Intersect([
            TextArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('text[]') }),
          ]),
          Type.Intersect([
            KeywordArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('keyword[]') }),
          ]),
          Type.Intersect([
            IntArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('int[]') }),
          ]),
          Type.Intersect([
            LongArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('long[]') }),
          ]),
          Type.Intersect([
            FloatArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('float[]') }),
          ]),
          Type.Intersect([
            BoolArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('bool[]') }),
          ]),
          Type.Intersect([
            TimestampArrayFieldDefinitionSchema,
            Type.Object({ type: Type.Literal('timestamp[]') }),
          ]),
        ]),
        { default: {} },
      ),
    ),
  },
  { ref: 'ManagedIndexFields', additionalProperties: false },
)

export type ManagedIndexFields = Static<typeof ManagedIndexFieldsSchema>

export const VectorDTypeSchema = Type.Union([Type.Literal('float16'), Type.Literal('float32')], {
  ref: 'VectorDType',
})

export type VectorDType = Static<typeof VectorDTypeSchema>

export const DistanceMetricSchema = Type.Union(
  [Type.Literal('cosine'), Type.Literal('inner_product'), Type.Literal('l2')],
  { ref: 'DistanceMetric' },
)

export type DistanceMetric = Static<typeof DistanceMetricSchema>

export const MistralEmbeddingModelSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('mistral', { default: 'mistral' })),
    name: Type.String(),
    dtype: Type.Optional(Type.Intersect([VectorDTypeSchema], { default: 'float16' })),
    dimensions: Type.Integer({ minimum: 1, maximum: 4096 }),
    distance_metric: Type.Optional(Type.Intersect([DistanceMetricSchema], { default: 'cosine' })),
  },
  { ref: 'MistralEmbeddingModel' },
)

export type MistralEmbeddingModel = Static<typeof MistralEmbeddingModelSchema>

export const CustomEmbeddingModelSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('custom', { default: 'custom' })),
    name: Type.String(),
    dtype: Type.Optional(Type.Intersect([VectorDTypeSchema], { default: 'float16' })),
    dimensions: Type.Integer({ minimum: 1, maximum: 4096 }),
    distance_metric: Type.Optional(Type.Intersect([DistanceMetricSchema], { default: 'cosine' })),
  },
  { ref: 'CustomEmbeddingModel' },
)

export type CustomEmbeddingModel = Static<typeof CustomEmbeddingModelSchema>

export const ManagedIndexConfigSchema = Type.Object(
  {
    embedding: Type.Union([
      Type.Intersect([MistralEmbeddingModelSchema, Type.Object({ type: Type.Literal('mistral') })]),
      Type.Intersect([CustomEmbeddingModelSchema, Type.Object({ type: Type.Literal('custom') })]),
    ]),
  },
  { ref: 'ManagedIndexConfig', additionalProperties: false },
)

export type ManagedIndexConfig = Static<typeof ManagedIndexConfigSchema>

export const CreateManagedIndexRequestSchema = Type.Object(
  {
    name: Type.String(),
    schema: Type.Optional(ManagedIndexFieldsSchema),
    config: ManagedIndexConfigSchema,
  },
  { ref: 'CreateManagedIndexRequest', additionalProperties: false },
)

export type CreateManagedIndexRequest = Static<typeof CreateManagedIndexRequestSchema>

export const DeleteDocumentsRequestSchema = Type.Object(
  { document_ids: Type.Array(Type.String(), { minItems: 1, maxItems: 100 }) },
  { ref: 'DeleteDocumentsRequest', additionalProperties: false },
)

export type DeleteDocumentsRequest = Static<typeof DeleteDocumentsRequestSchema>

export const DeleteDocumentsResponseSchema = Type.Object(
  { deleted_document_ids: Type.Array(Type.String()), missing: Type.Array(Type.String()) },
  { ref: 'DeleteDocumentsResponse' },
)

export type DeleteDocumentsResponse = Static<typeof DeleteDocumentsResponseSchema>

export const ManagedIndexStatusSchema = Type.Union(
  [
    Type.Literal('provisioning'),
    Type.Literal('ready'),
    Type.Literal('failed'),
    Type.Literal('deleting'),
  ],
  {
    ref: 'ManagedIndexStatus',
    description: 'Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.',
  },
)

export type ManagedIndexStatus = Static<typeof ManagedIndexStatusSchema>

export const DeleteManagedIndexResponseSchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), name: Type.String(), status: ManagedIndexStatusSchema },
  {
    ref: 'DeleteManagedIndexResponse',
    additionalProperties: false,
    description: 'Wire representation returned when an index is deleted (id, name, status).',
  },
)

export type DeleteManagedIndexResponse = Static<typeof DeleteManagedIndexResponseSchema>

export const DocumentFieldErrorResponseSchema = Type.Object(
  {
    location: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    type: Type.String(),
    message: Type.String(),
  },
  {
    ref: 'DocumentFieldErrorResponse',
    description: 'A single field-level validation failure within a rejected document.',
  },
)

export type DocumentFieldErrorResponse = Static<typeof DocumentFieldErrorResponseSchema>

export const EmbeddingMismatchResponseSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('embedding_mismatch', { default: 'embedding_mismatch' })),
    expected: Type.Integer(),
    received: Type.Integer(),
  },
  { ref: 'EmbeddingMismatchResponse' },
)

export type EmbeddingMismatchResponse = Static<typeof EmbeddingMismatchResponseSchema>

export const SummaryStatusSchema = Type.Union(
  [Type.Literal('handwritten'), Type.Literal('generated'), Type.Literal('generated_confirmed')],
  { ref: 'SummaryStatus' },
)

export type SummaryStatus = Static<typeof SummaryStatusSchema>

export const GetSummaryResponseSummarySchema = Type.Object(
  { content: Type.String(), status: SummaryStatusSchema, translated: Type.Boolean() },
  { ref: 'GetSummaryResponseSummary' },
)

export type GetSummaryResponseSummary = Static<typeof GetSummaryResponseSummarySchema>

export const GrepModeSchema = Type.Union([Type.Literal('phrase'), Type.Literal('term')], {
  ref: 'GrepMode',
})

export type GrepMode = Static<typeof GrepModeSchema>

export const GrepRequestSchema = Type.Object(
  {
    source_id: Type.String(),
    pattern: Type.String(),
    mode: Type.Optional(Type.Intersect([GrepModeSchema], { default: 'phrase' })),
    top_k: Type.Optional(Type.Integer({ minimum: 1, default: 5 })),
    content_type: Type.Optional(Type.String({ default: 'content' })),
  },
  { ref: 'GrepRequest', additionalProperties: false },
)

export type GrepRequest = Static<typeof GrepRequestSchema>

export const IncorrectFieldTypeResponseSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('incorrect_field_type', { default: 'incorrect_field_type' })),
    name: Type.String(),
    expected_type: Type.String(),
    received_type: Type.String(),
  },
  { ref: 'IncorrectFieldTypeResponse' },
)

export type IncorrectFieldTypeResponse = Static<typeof IncorrectFieldTypeResponseSchema>

export const IngestDocumentsRequestSchema = Type.Object(
  { documents: Type.Array(Type.Any(), { minItems: 1, maxItems: 100 }) },
  { ref: 'IngestDocumentsRequest', additionalProperties: false },
)

export type IngestDocumentsRequest = Static<typeof IngestDocumentsRequestSchema>

export const RejectedDocumentResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.Literal('rejected', { default: 'rejected' })),
    position: Type.Integer(),
    errors: Type.Array(DocumentFieldErrorResponseSchema),
  },
  { ref: 'RejectedDocumentResponse' },
)

export type RejectedDocumentResponse = Static<typeof RejectedDocumentResponseSchema>

export const IngestDocumentsResponseSchema = Type.Object(
  {
    accepted: Type.Integer(),
    rejected: Type.Integer(),
    results: Type.Array(
      Type.Union([
        Type.Intersect([
          AcceptedDocumentResponseSchema,
          Type.Object({ status: Type.Literal('accepted') }),
        ]),
        Type.Intersect([
          RejectedDocumentResponseSchema,
          Type.Object({ status: Type.Literal('rejected') }),
        ]),
      ]),
    ),
  },
  { ref: 'IngestDocumentsResponse' },
)

export type IngestDocumentsResponse = Static<typeof IngestDocumentsResponseSchema>

export const IngestionPipelineConfigurationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    author_id: Type.String(),
    name: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    modified_at: Type.String({ format: 'date-time' }),
    last_run_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    last_run_chunks_count: Type.Integer(),
    total_chunks_count: Type.Integer(),
    pipeline_composition: Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
  },
  { ref: 'IngestionPipelineConfiguration' },
)

export type IngestionPipelineConfiguration = Static<typeof IngestionPipelineConfigurationSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const KeywordRetrieverSchema = Type.Object(
  {
    top_k: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 1000, default: 20 })),
    type: Type.Optional(Type.Literal('keyword', { default: 'keyword' })),
    query: Type.String({
      description:
        'The query string from which to match keywords: at most 20 whitespace-separated words.',
    }),
    operator: Type.Optional(
      Type.Union([Type.Literal('or'), Type.Literal('and')], { default: 'or' }),
    ),
    filter: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([AndSchema, Type.Object({ type: Type.Literal('and') })]),
          Type.Intersect([OrSchema, Type.Object({ type: Type.Literal('or') })]),
          Type.Intersect([NotSchema, Type.Object({ type: Type.Literal('not') })]),
          Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
          Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
          Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
        ]),
        Type.Null(),
      ]),
    ),
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'KeywordRetriever',
    description:
      'Retrieve document chunks with similar keywords to the given query.\n\nUses the default settings for the index on the field.',
  },
)

export type KeywordRetriever = Static<typeof KeywordRetrieverSchema>

export const ManagedIndexResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    creator_id: Type.String(),
    status: ManagedIndexStatusSchema,
    status_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: ManagedIndexFieldsSchema,
    config: ManagedIndexConfigSchema,
    created_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    modified_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  {
    ref: 'ManagedIndexResponse',
    description: 'Wire representation of a managed index (decoupled from the domain model).',
  },
)

export type ManagedIndexResponse = Static<typeof ManagedIndexResponseSchema>

export const ListManagedIndexesResponseSchema = Type.Object(
  {
    data: Type.Array(ManagedIndexResponseSchema),
    next_page_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ListManagedIndexesResponse', description: 'Paginated list of managed indexes.' },
)

export type ListManagedIndexesResponse = Static<typeof ListManagedIndexesResponseSchema>

export const MaxCandidatesTooSmallResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('max_candidates_too_small', { default: 'max_candidates_too_small' }),
    ),
    max_candidates: Type.Integer(),
    top_k: Type.Integer(),
  },
  { ref: 'MaxCandidatesTooSmallResponse' },
)

export type MaxCandidatesTooSmallResponse = Static<typeof MaxCandidatesTooSmallResponseSchema>

export const MissingEmbeddingResponseSchema = Type.Object(
  { type: Type.Optional(Type.Literal('missing_embedding', { default: 'missing_embedding' })) },
  { ref: 'MissingEmbeddingResponse' },
)

export type MissingEmbeddingResponse = Static<typeof MissingEmbeddingResponseSchema>

export const MissingFieldResponseSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('missing_field', { default: 'missing_field' })),
    name: Type.String(),
  },
  { ref: 'MissingFieldResponse' },
)

export type MissingFieldResponse = Static<typeof MissingFieldResponseSchema>

export const NavigationDirectionSchema = Type.Union(
  [Type.Literal('next'), Type.Literal('previous')],
  { ref: 'NavigationDirection' },
)

export type NavigationDirection = Static<typeof NavigationDirectionSchema>

export const NavigateRequestSchema = Type.Object(
  {
    source_id: Type.String(),
    start_offset: Type.Integer(),
    end_offset: Type.Integer(),
    direction: NavigationDirectionSchema,
    top_k: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
    content_type: Type.Optional(Type.String({ default: 'content' })),
  },
  { ref: 'NavigateRequest', additionalProperties: false },
)

export type NavigateRequest = Static<typeof NavigateRequestSchema>

export const NavigationChunkResponseSchema = Type.Object(
  {
    id: Type.String(),
    source_id: Type.String(),
    locator: Type.String(),
    start_offset: Type.Union([Type.Integer(), Type.Null()]),
    end_offset: Type.Union([Type.Integer(), Type.Null()]),
    chunk_type: Type.String(),
    parent_ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    content: Type.String(),
    metadata: Type.Optional(Type.Any()),
  },
  {
    ref: 'NavigationChunkResponse',
    description: 'Wire chunk for navigation: same atom fields as search, no rank fields.',
  },
)

export type NavigationChunkResponse = Static<typeof NavigationChunkResponseSchema>

export const NavigationResponseSchema = Type.Object(
  { chunks: Type.Array(NavigationChunkResponseSchema) },
  {
    ref: 'NavigationResponse',
    description: 'Unranked chunk list in reading order (ascending start_offset).',
  },
)

export type NavigationResponse = Static<typeof NavigationResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const NearestNeighbourRetrieverSchema = Type.Object(
  {
    top_k: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 1000, default: 20 })),
    type: Type.Optional(Type.Literal('nearest_neighbour', { default: 'nearest_neighbour' })),
    query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    query_embedding: Type.Optional(
      Type.Union([Type.Array(Type.Number(), { minItems: 1 }), Type.Null()]),
    ),
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filter: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([AndSchema, Type.Object({ type: Type.Literal('and') })]),
          Type.Intersect([OrSchema, Type.Object({ type: Type.Literal('or') })]),
          Type.Intersect([NotSchema, Type.Object({ type: Type.Literal('not') })]),
          Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
          Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
          Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
        ]),
        Type.Null(),
      ]),
    ),
    max_candidates: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 1000 }), Type.Null()]),
    ),
  },
  {
    ref: 'NearestNeighbourRetriever',
    description: "Retrieve document chunks whose embeddings are closest to the query's.",
  },
)

export type NearestNeighbourRetriever = Static<typeof NearestNeighbourRetrieverSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const RRFRetrieverSchema = Type.Object(
  {
    top_k: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 1000, default: 20 })),
    type: Type.Optional(Type.Literal('rrf', { default: 'rrf' })),
    retrievers: Type.Array(
      Type.Union([
        Type.Intersect([KeywordRetrieverSchema, Type.Object({ type: Type.Literal('keyword') })]),
        Type.Intersect([
          NearestNeighbourRetrieverSchema,
          Type.Object({ type: Type.Literal('nearest_neighbour') }),
        ]),
      ]),
      { minItems: 1, maxItems: 4 },
    ),
    weights: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    rank_constant: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 60 })),
    filter: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([AndSchema, Type.Object({ type: Type.Literal('and') })]),
          Type.Intersect([OrSchema, Type.Object({ type: Type.Literal('or') })]),
          Type.Intersect([NotSchema, Type.Object({ type: Type.Literal('not') })]),
          Type.Intersect([EqualSchema, Type.Object({ type: Type.Literal('equal') })]),
          Type.Intersect([RangeSchema, Type.Object({ type: Type.Literal('range') })]),
          Type.Intersect([InSchema, Type.Object({ type: Type.Literal('in') })]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RRFRetriever', description: 'Fuse child retriever rankings via reciprocal rank fusion.' },
)

export type RRFRetriever = Static<typeof RRFRetrieverSchema>

export const ReadRequestSchema = Type.Object(
  {
    source_id: Type.String(),
    start_offset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    end_offset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    top_k: Type.Optional(Type.Integer({ minimum: 1, default: 20 })),
    content_type: Type.Optional(Type.String({ default: 'content' })),
  },
  { ref: 'ReadRequest', additionalProperties: false },
)

export type ReadRequest = Static<typeof ReadRequestSchema>

export const SearchChunkResponseSchema = Type.Object(
  {
    id: Type.String(),
    source_id: Type.String(),
    locator: Type.String(),
    start_offset: Type.Union([Type.Integer(), Type.Null()]),
    end_offset: Type.Union([Type.Integer(), Type.Null()]),
    chunk_type: Type.String(),
    parent_ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    content: Type.String(),
    metadata: Type.Optional(Type.Any()),
  },
  {
    ref: 'SearchChunkResponse',
    description: 'Wire chunk: atom fields plus any custom fields (via ``extra``).',
  },
)

export type SearchChunkResponse = Static<typeof SearchChunkResponseSchema>

export const SearchHitResponseSchema = Type.Object(
  {
    chunk: SearchChunkResponseSchema,
    score: Type.Number(),
    distance: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    index_name: Type.String(),
  },
  { ref: 'SearchHitResponse' },
)

export type SearchHitResponse = Static<typeof SearchHitResponseSchema>

export const SearchRequestSchema = Type.Object(
  {
    retriever: Type.Union([
      Type.Intersect([KeywordRetrieverSchema, Type.Object({ type: Type.Literal('keyword') })]),
      Type.Intersect([
        NearestNeighbourRetrieverSchema,
        Type.Object({ type: Type.Literal('nearest_neighbour') }),
      ]),
      Type.Intersect([RRFRetrieverSchema, Type.Object({ type: Type.Literal('rrf') })]),
    ]),
  },
  { ref: 'SearchRequest' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SearchResponseSchema = Type.Object(
  { hits: Type.Array(SearchHitResponseSchema) },
  { ref: 'SearchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const TopKTooLargeResponseSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('top_k_too_large', { default: 'top_k_too_large' })),
    top_k: Type.Integer(),
    limit: Type.Integer(),
  },
  { ref: 'TopKTooLargeResponse' },
)

export type TopKTooLargeResponse = Static<typeof TopKTooLargeResponseSchema>

export const UpdateManagedIndexRequestSchema = Type.Object(
  { schema: ManagedIndexFieldsSchema },
  {
    ref: 'UpdateManagedIndexRequest',
    additionalProperties: false,
    description:
      'The schema an index should have. Sent whole, not as a patch.\n\nNo ``config``: the embedding configuration is fixed at creation, so there is\nnothing for a caller to send back.',
  },
)

export type UpdateManagedIndexRequest = Static<typeof UpdateManagedIndexRequestSchema>

export const UpdateRunInfoSchema = Type.Object(
  {
    execution_time: Type.String({ format: 'date-time' }),
    chunks_count: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  },
  { ref: 'UpdateRunInfo' },
)

export type UpdateRunInfo = Static<typeof UpdateRunInfoSchema>

export const UpdateSummaryRequestSummarySchema = Type.Object(
  {
    content: Type.String(),
    status: Type.Union([Type.Literal('handwritten'), Type.Literal('generated_confirmed')]),
    translated: Type.Boolean(),
  },
  { ref: 'UpdateSummaryRequestSummary' },
)

export type UpdateSummaryRequestSummary = Static<typeof UpdateSummaryRequestSummarySchema>

export const TriggerActionTypeSchema = Type.Union(
  [
    Type.Literal('start_workflow'),
    Type.Literal('build_app'),
    Type.Literal('deploy_app'),
    Type.Literal('start_agent_session'),
  ],
  { ref: 'TriggerActionType' },
)

export type TriggerActionType = Static<typeof TriggerActionTypeSchema>

export const TriggerHandlerSchema = Type.Union(
  [Type.Literal('workflows'), Type.Literal('agents'), Type.Literal('spaces')],
  { ref: 'TriggerHandler' },
)

export type TriggerHandler = Static<typeof TriggerHandlerSchema>

export const TriggerStatusValueSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('SUBMISSION_FAILED'),
    Type.Literal('TRIGGERED'),
    Type.Literal('TRIGGER_FAILED'),
    Type.Literal('SKIPPED'),
  ],
  { ref: 'TriggerStatusValue' },
)

export type TriggerStatusValue = Static<typeof TriggerStatusValueSchema>

export const TriggersOwnerTypeSchema = Type.Union(
  [Type.Literal('workspace'), Type.Literal('user')],
  { ref: 'TriggersOwnerType' },
)

export type TriggersOwnerType = Static<typeof TriggersOwnerTypeSchema>

export const WebhookProviderSchema = Type.Union(
  [
    Type.Literal('slack'),
    Type.Literal('github'),
    Type.Literal('notion'),
    Type.Literal('lucca'),
    Type.Literal('linear'),
    Type.Literal('microsoft'),
    Type.Literal('ashby'),
    Type.Literal('whatsapp'),
    Type.Literal('rootly'),
    Type.Literal('custom'),
  ],
  { ref: 'WebhookProvider' },
)

export type WebhookProvider = Static<typeof WebhookProviderSchema>

export const WebhookSignatureEncodingSchema = Type.Union(
  [Type.Literal('hex'), Type.Literal('base64')],
  { ref: 'WebhookSignatureEncoding' },
)

export type WebhookSignatureEncoding = Static<typeof WebhookSignatureEncodingSchema>

export const WebhookSignatureHashAlgorithmSchema = Type.Union(
  [Type.Literal('sha256'), Type.Literal('sha1')],
  { ref: 'WebhookSignatureHashAlgorithm' },
)

export type WebhookSignatureHashAlgorithm = Static<typeof WebhookSignatureHashAlgorithmSchema>

export const UserIdentityWorkspaceSchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'UserIdentityWorkspace' },
)

export type UserIdentityWorkspace = Static<typeof UserIdentityWorkspaceSchema>

export const UserIdentityOrganizationSchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'UserIdentityOrganization' },
)

export type UserIdentityOrganization = Static<typeof UserIdentityOrganizationSchema>

export const UserIdentityApiKeySchema = Type.Object(
  { id: Type.String(), name: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'UserIdentityApiKey' },
)

export type UserIdentityApiKey = Static<typeof UserIdentityApiKeySchema>

export const UserIdentitySchema = Type.Object(
  {
    id: Type.String(),
    email: Type.Union([Type.String(), Type.Null()]),
    first_name: Type.Union([Type.String(), Type.Null()]),
    last_name: Type.Union([Type.String(), Type.Null()]),
    workspace: Type.Optional(Type.Union([UserIdentityWorkspaceSchema, Type.Null()])),
    organization: Type.Optional(Type.Union([UserIdentityOrganizationSchema, Type.Null()])),
    api_key: Type.Optional(Type.Union([UserIdentityApiKeySchema, Type.Null()])),
  },
  { ref: 'UserIdentity' },
)

export type UserIdentity = Static<typeof UserIdentitySchema>

export const UserOrganizationSchema = Type.Object(
  {
    id: Type.String({
      description: "The organization's unique identifier.",
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
    }),
    name: Type.String({ description: "The organization's display name.", examples: ['Acme Corp'] }),
  },
  { ref: 'UserOrganization' },
)

export type UserOrganization = Static<typeof UserOrganizationSchema>

export const ListOrganizationsResponseSchema = Type.Object(
  {
    organizations: Type.Array(UserOrganizationSchema, {
      description: 'The organizations the authenticated user is a member of.',
    }),
  },
  { ref: 'ListOrganizationsResponse' },
)

export type ListOrganizationsResponse = Static<typeof ListOrganizationsResponseSchema>

export const UserWorkspaceSchema = Type.Object(
  {
    id: Type.String({
      description: "The workspace's unique identifier.",
      examples: ['7f8e9d0c-1b2a-4c3d-8e9f-0a1b2c3d4e5f'],
    }),
    name: Type.String({ description: "The workspace's display name.", examples: ['production'] }),
    organization_id: Type.String({
      description: 'The identifier of the organization this workspace belongs to.',
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
    }),
  },
  { ref: 'UserWorkspace' },
)

export type UserWorkspace = Static<typeof UserWorkspaceSchema>

export const ListWorkspacesResponseSchema = Type.Object(
  {
    workspaces: Type.Array(UserWorkspaceSchema, {
      description:
        'The workspaces the authenticated user is a member of, each tagged with the organization it belongs to.',
    }),
  },
  { ref: 'ListWorkspacesResponse' },
)

export type ListWorkspacesResponse = Static<typeof ListWorkspacesResponseSchema>

export const WhoamiOrganizationSchema = Type.Object(
  {
    id: Type.String({
      description: "The organization's unique identifier.",
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
    }),
    name: Type.String({ description: "The organization's display name.", examples: ['Acme Corp'] }),
    org_tier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "The organization's billing tier (e.g. 'E' for Enterprise). Null when not set.",
        examples: ['E', null],
      }),
    ),
    internal: Type.Optional(
      Type.Boolean({
        description: 'Whether this is a Mistral-internal organization.',
        examples: [false, true],
        default: false,
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          "The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding).",
        examples: ['S', 'C'],
        default: 'S',
      }),
    ),
  },
  {
    ref: 'WhoamiOrganization',
    description: 'Organization identity and context for the authenticated caller.',
  },
)

export type WhoamiOrganization = Static<typeof WhoamiOrganizationSchema>

export const WhoamiUserPrincipalSchema = Type.Object(
  {
    principal_type: Type.Optional(
      Type.Literal('user', {
        description: 'Discriminator identifying a human user principal.',
        examples: ['user'],
        default: 'user',
      }),
    ),
    id: Type.String({
      description: "The user's unique identifier.",
      examples: ['8f14e45f-ceea-4e0a-9b0e-8f7d3c2a1b4e'],
    }),
    email: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: "The user's email address, when known.",
        examples: ['ada@example.com'],
      }),
    ),
    first_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: "The user's first name, when known.",
        examples: ['Ada'],
      }),
    ),
    last_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: "The user's last name, when known.",
        examples: ['Lovelace'],
      }),
    ),
  },
  {
    ref: 'WhoamiUserPrincipal',
    description:
      'Identity of a human user principal.\n\nCarries user-only fields. The ``principal_type`` discriminator makes this\nvariant mutually exclusive with the service-account variant, so a payload can\nnever carry both a user id and a service-account id.',
  },
)

export type WhoamiUserPrincipal = Static<typeof WhoamiUserPrincipalSchema>

export const WhoamiServiceAccountPrincipalSchema = Type.Object(
  {
    principal_type: Type.Optional(
      Type.Literal('service_account', {
        description: 'Discriminator identifying a service-account principal.',
        examples: ['service_account'],
        default: 'service_account',
      }),
    ),
    service_account_id: Type.String({
      description: "The service account's unique identifier.",
      examples: ['3b241101-e2bb-4255-8caf-4136c566a962'],
    }),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: "The service account's display name, when known.",
        examples: ['ci-deploy-bot'],
      }),
    ),
  },
  {
    ref: 'WhoamiServiceAccountPrincipal',
    description:
      "Identity of a service-account principal.\n\nCarries service-account-only fields. Service accounts have no user profile\n(no email or name of a person); ``name`` is the service account's own display\nname. Resolved independently of the authentication mechanism.",
  },
)

export type WhoamiServiceAccountPrincipal = Static<typeof WhoamiServiceAccountPrincipalSchema>

export const WhoamiResponseSchema = Type.Object(
  {
    principal: Type.Union(
      [
        Type.Intersect([
          WhoamiUserPrincipalSchema,
          Type.Object({ principal_type: Type.Literal('user') }),
        ]),
        Type.Intersect([
          WhoamiServiceAccountPrincipalSchema,
          Type.Object({ principal_type: Type.Literal('service_account') }),
        ]),
      ],
      { description: 'The authenticated principal: either a user or a service account.' },
    ),
    customer_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected.',
        examples: ['3b241101-e2bb-4255-8caf-4136c566a962', null],
      }),
    ),
    organization: Type.Optional(
      Type.Union([WhoamiOrganizationSchema, Type.Null()], {
        description: "The organization the caller's session is scoped to, when set.",
      }),
    ),
    workspace: Type.Optional(
      Type.Union([UserIdentityWorkspaceSchema, Type.Null()], {
        description: "The workspace the caller's session is scoped to, when set.",
      }),
    ),
  },
  {
    ref: 'WhoamiResponse',
    description:
      'Principal-agnostic identity of the authenticated caller.\n\nSupersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by\nresolving any principal (user or service account) through a single call. The\n``principal`` field is a discriminated union; the remaining fields are the\nshared session context and apply to either principal kind.',
  },
)

export type WhoamiResponse = Static<typeof WhoamiResponseSchema>

export const AdminUsageQueryFilterSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('usage_type'),
        Type.Literal('billing_metric'),
        Type.Literal('billing_display_name'),
        Type.Literal('billing_group'),
        Type.Literal('workspace_id'),
        Type.Literal('organization_id'),
        Type.Literal('user_id'),
        Type.Literal('service_account_id'),
        Type.Literal('api_key_id'),
        Type.Literal('api_zone'),
        Type.Literal('service_tier'),
        Type.Literal('call_source'),
        Type.Literal('call_type'),
        Type.Literal('user_agent'),
        Type.Literal('resource_id'),
        Type.Literal('resource_version'),
      ],
      { description: 'Usage dimension to filter.', examples: ['billing_metric'] },
    ),
    operator: Type.Union([Type.Literal('is'), Type.Literal('is_not')], {
      description: 'Whether rows must match or must not match the supplied values.',
      examples: ['is'],
    }),
    values: Type.Array(Type.Union([Type.String(), Type.Null()]), {
      minItems: 1,
      description: 'Accepted or excluded values. Use null to filter missing dimension values.',
      examples: [['mistral-large-latest']],
    }),
  },
  { ref: 'AdminUsageQueryFilter' },
)

export type AdminUsageQueryFilter = Static<typeof AdminUsageQueryFilterSchema>

export const UsageQueryAggregatesOUTSchema = Type.Object(
  {
    total_value: Type.Number({
      description: 'Total usage value across all matching rows.',
      examples: [1500],
    }),
    total_count: Type.Integer({
      description: 'Total number of matching usage records.',
      examples: [12],
    }),
    total_api_calls: Type.Integer({
      description: 'Total number of distinct API calls.',
      examples: [10],
    }),
    customer_count: Type.Integer({ description: 'Number of matching customers.', examples: [1] }),
    usage_type_count: Type.Integer({
      description: 'Number of matching usage types.',
      examples: [2],
    }),
  },
  { ref: 'UsageQueryAggregatesOUT' },
)

export type UsageQueryAggregatesOUT = Static<typeof UsageQueryAggregatesOUTSchema>

export const UsageTypeSchema = Type.Union(
  [
    Type.Literal('usage'),
    Type.Literal('codestral'),
    Type.Literal('document_library'),
    Type.Literal('document_library_api'),
    Type.Literal('libraries_pages'),
    Type.Literal('libraries_tokens'),
    Type.Literal('libraries_audio'),
    Type.Literal('chat'),
    Type.Literal('rlhf'),
    Type.Literal('ocr'),
    Type.Literal('audio_seconds'),
    Type.Literal('audio_characters'),
    Type.Literal('audio_agents'),
    Type.Literal('connectors'),
    Type.Literal('workflow_executions'),
    Type.Literal('skill_activations'),
    Type.Literal('managed_index_storage_bytes'),
    Type.Literal('managed_index_written_bytes'),
    Type.Literal('managed_index_searches'),
    Type.Literal('vibe'),
    Type.Literal('vibe_connectors'),
    Type.Literal('vibe_ocr'),
    Type.Literal('vibe_audio_seconds'),
    Type.Literal('vibe_audio_characters'),
  ],
  {
    ref: 'UsageType',
    description:
      'The UsageType maps a recorded usage to a billable metric in Lago.\n\nFor example `UsageType.COMPLETION` maps to `api_tokens` in Lago. A new UsageType is billed only once it is added to\n`USAGE_TYPE_TO_LAGO_EVENT_TYPE_MAP` in kazekit.usage, which the job reporting the usage relies on. Types left out of\nit, such as `WORKFLOW_EXECUTIONS`, are recorded but not reported to Lago.',
  },
)

export type UsageType = Static<typeof UsageTypeSchema>

export const UsageQueryINSchema = Type.Object(
  {
    usage_type: Type.Optional(
      Type.Union([Type.Array(UsageTypeSchema), Type.Null()], {
        description: 'Usage event types to include.',
        examples: [['usage', 'ocr']],
      }),
    ),
    billing_metric: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Billing metric identifiers to include.',
        examples: [['mistral-large']],
      }),
    ),
    billing_display_name: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Customer-facing billing metric names to include.',
        examples: [['mistral-large-latest']],
      }),
    ),
    billing_group: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Billing metric components to include.',
        examples: [['input', 'output']],
      }),
    ),
    workspace_ids: Type.Optional(
      Type.Union([Type.Array(Type.Union([Type.String(), Type.Null()])), Type.Null()], {
        description: 'Workspace IDs to include. Use null to include usage without a workspace.',
        examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]],
      }),
    ),
    organization_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Organization IDs to include within the authenticated customer.',
        examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']],
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'User IDs to include.',
        examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']],
      }),
    ),
    service_account_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Service account IDs to include.',
        examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']],
      }),
    ),
    api_key_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'API key IDs to include.',
        examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']],
      }),
    ),
    api_zone: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Inference regions to include.',
        examples: [['us', 'eu']],
      }),
    ),
    service_tier: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Service tiers to include.',
        examples: [['standard', 'priority']],
      }),
    ),
    start: Type.String({
      format: 'date-time',
      description: 'Inclusive start of the usage interval.',
      examples: ['2026-08-01T00:00:00Z'],
    }),
    end: Type.String({
      format: 'date-time',
      description: 'Exclusive end of the usage interval.',
      examples: ['2026-09-01T00:00:00Z'],
    }),
    filters: Type.Optional(
      Type.Union([Type.Array(AdminUsageQueryFilterSchema), Type.Null()], {
        description:
          'Additional inclusion or exclusion filters applied alongside the dimension fields.',
        examples: [
          [{ field: 'billing_display_name', operator: 'is_not', values: ['mistral-small-latest'] }],
        ],
      }),
    ),
    group_by: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('api_zone'),
              Type.Literal('service_tier'),
              Type.Literal('customer_id'),
              Type.Literal('usage_type'),
              Type.Literal('billing_metric'),
              Type.Literal('billing_group'),
              Type.Literal('billing_display_name'),
              Type.Literal('workspace_id'),
              Type.Literal('organization_id'),
              Type.Literal('user_id'),
              Type.Literal('service_account_id'),
              Type.Literal('api_key_id'),
              Type.Literal('untracked'),
              Type.Literal('call_source'),
              Type.Literal('call_type'),
              Type.Literal('user_agent'),
              Type.Literal('customer_tier'),
              Type.Literal('resource_id'),
              Type.Literal('resource_version'),
            ]),
          ),
          Type.Null(),
        ],
        {
          description: 'Dimensions used to group the returned usage rows.',
          examples: [['usage_type', 'billing_metric', 'billing_group']],
        },
      ),
    ),
    time_bucket: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('second'),
            Type.Literal('1min'),
            Type.Literal('5min'),
            Type.Literal('15min'),
            Type.Literal('30min'),
            Type.Literal('hour'),
            Type.Literal('4hours'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
          ]),
          Type.Null(),
        ],
        { description: 'Time interval used to bucket grouped rows.', examples: ['day'] },
      ),
    ),
    untracked: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          'Filter by attribution status. Omit or use null to include both tracked and untracked usage.',
        examples: [false],
      }),
    ),
    limit: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 50000 }), Type.Null()], {
        description: 'Maximum number of grouped rows to return.',
        examples: [1000],
      }),
    ),
    offset: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 100000 }), Type.Null()], {
        description: 'Number of grouped rows to skip.',
        examples: [0],
      }),
    ),
    include_aggregates: Type.Optional(
      Type.Boolean({
        description: 'Return aggregates computed over the complete filtered result set.',
        examples: [true],
        default: false,
      }),
    ),
    include_nb_api_calls: Type.Optional(
      Type.Boolean({
        description: 'Include the number of distinct API calls in grouped rows and aggregates.',
        examples: [true],
        default: false,
      }),
    ),
  },
  { ref: 'UsageQueryIN' },
)

export type UsageQueryIN = Static<typeof UsageQueryINSchema>

export const UsageQueryParamsOUTSchema = Type.Object(
  {
    usage_type: Type.Optional(
      Type.Union([Type.Array(UsageTypeSchema), Type.Null()], {
        description: 'Usage event types to include.',
        examples: [['usage', 'ocr']],
      }),
    ),
    billing_metric: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Billing metric identifiers to include.',
        examples: [['mistral-large']],
      }),
    ),
    billing_display_name: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Customer-facing billing metric names to include.',
        examples: [['mistral-large-latest']],
      }),
    ),
    billing_group: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Billing metric components to include.',
        examples: [['input', 'output']],
      }),
    ),
    workspace_ids: Type.Optional(
      Type.Union([Type.Array(Type.Union([Type.String(), Type.Null()])), Type.Null()], {
        description: 'Workspace IDs to include. Use null to include usage without a workspace.',
        examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]],
      }),
    ),
    organization_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Organization IDs to include within the authenticated customer.',
        examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']],
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'User IDs to include.',
        examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']],
      }),
    ),
    service_account_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Service account IDs to include.',
        examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']],
      }),
    ),
    api_key_id: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'API key IDs to include.',
        examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']],
      }),
    ),
    api_zone: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Inference regions to include.',
        examples: [['us', 'eu']],
      }),
    ),
    service_tier: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'Service tiers to include.',
        examples: [['standard', 'priority']],
      }),
    ),
    start: Type.String({
      format: 'date-time',
      description: 'Inclusive start of the queried interval.',
      examples: ['2026-08-01T00:00:00Z'],
    }),
    end: Type.String({
      format: 'date-time',
      description: 'Exclusive end of the queried interval.',
      examples: ['2026-09-01T00:00:00Z'],
    }),
    customer_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Customer scope derived from the authenticated Admin API key.',
        examples: ['69bc23d6-4db3-47ad-9cce-bda1b24509f2'],
      }),
    ),
    filters: Type.Optional(
      Type.Union([Type.Array(AdminUsageQueryFilterSchema), Type.Null()], {
        description: 'Additional inclusion or exclusion filters applied to the query.',
        examples: [[{ field: 'billing_metric', operator: 'is', values: ['mistral-large'] }]],
      }),
    ),
    group_by: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('api_zone'),
              Type.Literal('service_tier'),
              Type.Literal('customer_id'),
              Type.Literal('usage_type'),
              Type.Literal('billing_metric'),
              Type.Literal('billing_group'),
              Type.Literal('billing_display_name'),
              Type.Literal('workspace_id'),
              Type.Literal('organization_id'),
              Type.Literal('user_id'),
              Type.Literal('service_account_id'),
              Type.Literal('api_key_id'),
              Type.Literal('untracked'),
              Type.Literal('call_source'),
              Type.Literal('call_type'),
              Type.Literal('user_agent'),
              Type.Literal('customer_tier'),
              Type.Literal('resource_id'),
              Type.Literal('resource_version'),
            ]),
          ),
          Type.Null(),
        ],
        {
          description: 'Dimensions used to group the returned usage rows.',
          examples: [['usage_type', 'billing_metric']],
        },
      ),
    ),
    time_bucket: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('second'),
            Type.Literal('1min'),
            Type.Literal('5min'),
            Type.Literal('15min'),
            Type.Literal('30min'),
            Type.Literal('hour'),
            Type.Literal('4hours'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
          ]),
          Type.Null(),
        ],
        { description: 'Time interval used to bucket grouped rows.', examples: ['day'] },
      ),
    ),
    limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Applied row limit.',
        examples: [1000],
      }),
    ),
    offset: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Applied row offset.',
        examples: [0],
      }),
    ),
    untracked: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Applied attribution filter.',
        examples: [false],
      }),
    ),
    include_nb_api_calls: Type.Optional(
      Type.Boolean({
        description: 'Whether distinct API-call counts were requested.',
        examples: [true],
        default: false,
      }),
    ),
  },
  { ref: 'UsageQueryParamsOUT' },
)

export type UsageQueryParamsOUT = Static<typeof UsageQueryParamsOUTSchema>

export const UsageQueryMetadataOUTSchema = Type.Object(
  {
    query_params: UsageQueryParamsOUTSchema,
    has_more: Type.Boolean({
      description: 'Whether another page of grouped rows is available.',
      examples: [false],
    }),
  },
  { ref: 'UsageQueryMetadataOUT' },
)

export type UsageQueryMetadataOUT = Static<typeof UsageQueryMetadataOUTSchema>

export const UsageQueryRowOUTSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Customer ID for this row.',
        examples: ['customer-id'],
      }),
    ),
    usage_type: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Usage event type.',
        examples: ['usage'],
      }),
    ),
    billing_metric: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Billing metric identifier.',
        examples: ['mistral-large'],
      }),
    ),
    billing_group: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Billing metric component.',
        examples: ['input'],
      }),
    ),
    workspace_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Workspace ID.',
        examples: ['workspace-id'],
      }),
    ),
    organization_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Organization ID.',
        examples: ['organization-id'],
      }),
    ),
    user_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'User ID.', examples: ['user-id'] }),
    ),
    service_account_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Service account ID.',
        examples: ['service-account-id'],
      }),
    ),
    api_key_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'API key ID.',
        examples: ['api-key-id'],
      }),
    ),
    api_zone: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Inference region.',
        examples: ['us'],
      }),
    ),
    service_tier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Service tier.',
        examples: ['standard'],
      }),
    ),
    timestamp: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "Timestamp of an unbucketed usage row, expressed using the request start timestamp's UTC offset.",
        examples: ['2026-08-01T12:00:00Z'],
      }),
    ),
    time_bucket: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "Start of the UTC time bucket, expressed using the request start timestamp's UTC offset.",
        examples: ['2026-08-01T00:00:00Z'],
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Total usage value for this row.',
        examples: [1500],
      }),
    ),
    count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of usage records in this row.',
        examples: [12],
      }),
    ),
    nb_api_calls: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of distinct API calls.',
        examples: [10],
      }),
    ),
    billing_display_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Customer-facing billing metric name.',
        examples: ['mistral-large-latest'],
      }),
    ),
    customer_tier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Customer tier.',
        examples: ['enterprise'],
      }),
    ),
    untracked: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether attribution was unavailable.',
        examples: [false],
      }),
    ),
    call_source: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Product source of the call.',
        examples: ['api'],
      }),
    ),
    call_type: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Type of call within its source.',
        examples: ['completion'],
      }),
    ),
    user_agent: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Harness identified from the request User-Agent header.',
        examples: ['claude_code'],
      }),
    ),
    resource_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ID of the resource the usage is attributed to, such as a workflow ID.',
        examples: ['0199a6f5-7c3e-7b1a-9d2e-4f5a6b7c8d9e'],
      }),
    ),
    resource_version: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Version of the resource the usage is attributed to, when the resource is versioned.',
        examples: ['1'],
      }),
    ),
  },
  { ref: 'UsageQueryRowOUT' },
)

export type UsageQueryRowOUT = Static<typeof UsageQueryRowOUTSchema>

export const UsageQueryOUTSchema = Type.Object(
  {
    groups: Type.Array(UsageQueryRowOUTSchema, {
      description: 'Grouped usage rows.',
      examples: [[]],
    }),
    aggregates: Type.Optional(
      Type.Union([UsageQueryAggregatesOUTSchema, Type.Null()], {
        description: 'Aggregates over the complete filtered result set when requested.',
        examples: [
          {
            customer_count: 1,
            total_api_calls: 10,
            total_count: 12,
            total_value: 1500,
            usage_type_count: 2,
          },
        ],
      }),
    ),
    metadata: UsageQueryMetadataOUTSchema,
  },
  { ref: 'UsageQueryOUT' },
)

export type UsageQueryOUT = Static<typeof UsageQueryOUTSchema>

export const ActorTypeSchema = Type.Union(
  [
    Type.Literal('HUMAN'),
    Type.Literal('API_KEY'),
    Type.Literal('ADMIN_API_KEY'),
    Type.Literal('SERVICE_ACCOUNT'),
    Type.Literal('OTHER'),
  ],
  { ref: 'ActorType' },
)

export type ActorType = Static<typeof ActorTypeSchema>

export const LimitScopeSchema = Type.Union(
  [
    Type.Literal('org'),
    Type.Literal('workspace'),
    Type.Literal('user_group'),
    Type.Literal('user'),
    Type.Literal('api_key'),
  ],
  { ref: 'LimitScope' },
)

export type LimitScope = Static<typeof LimitScopeSchema>

export const AdminHeldByOutSchema = Type.Object(
  {
    amount: Type.Union([Type.Integer(), Type.Null()], {
      description: '`null` for an exemption.',
      examples: [500],
    }),
    limit_id: Type.String({
      description: 'The limit that holds the user or key instead.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    scope: LimitScopeSchema,
    used: Type.Union([Type.Number(), Type.Null()], {
      description: 'What it counts for the user or key in its window, in its currency.',
      examples: [12.5],
    }),
  },
  { ref: 'AdminHeldByOut' },
)

export type AdminHeldByOut = Static<typeof AdminHeldByOutSchema>

export const AdminApiKeyUsageOutSchema = Type.Object(
  {
    api_key_id: Type.String({
      description: 'The API key.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    held_by: Type.Union([AdminHeldByOutSchema, Type.Null()], {
      description:
        'For the default: the limit that holds this user or key instead of it, when one does.',
      examples: [null],
    }),
    products: Type.Array(Type.String(), {
      description: 'The products `used` counts.',
      examples: [['api', 'vibe_code']],
    }),
    resets_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When this window ends, for windows from first use.',
      examples: [null],
    }),
    used: Type.Number({
      description: "Spent in the current window, in the limit's currency.",
      examples: [12.5],
    }),
  },
  { ref: 'AdminApiKeyUsageOut' },
)

export type AdminApiKeyUsageOut = Static<typeof AdminApiKeyUsageOutSchema>

export const AdminApiKeysUsageOutSchema = Type.Object(
  {
    api_keys: Type.Array(AdminApiKeyUsageOutSchema, {
      description: 'This page, largest spend first.',
    }),
    page: Type.Integer({ description: 'The page returned.', examples: [1] }),
    page_size: Type.Integer({ description: 'The most API keys on a page.', examples: [25] }),
    total: Type.Integer({ description: 'How many API keys spent in the window.', examples: [1] }),
  },
  { ref: 'AdminApiKeysUsageOut' },
)

export type AdminApiKeysUsageOut = Static<typeof AdminApiKeysUsageOutSchema>

export const LimitErrorCodeSchema = Type.Union(
  [
    Type.Literal(40001),
    Type.Literal(40002),
    Type.Literal(40003),
    Type.Literal(40004),
    Type.Literal(40005),
    Type.Literal(40006),
    Type.Literal(40007),
    Type.Literal(40008),
    Type.Literal(40009),
    Type.Literal(40010),
    Type.Literal(40011),
    Type.Literal(40012),
    Type.Literal(40020),
    Type.Literal(40021),
    Type.Literal(40030),
    Type.Literal(40031),
  ],
  {
    ref: 'LimitErrorCode',
    description:
      "What the Admin API's `error_code` says went wrong, so a script can rely on it when the message changes.\n\nBilling's own range on `/v1/admin`, apart from Dashboard's `ErrorCode`. Never reuse or renumber one.",
  },
)

export type LimitErrorCode = Static<typeof LimitErrorCodeSchema>

export const AdminLimitErrorOutSchema = Type.Object(
  {
    detail: Type.String({
      description: 'What went wrong. The wording may change: rely on `error_code`.',
    }),
    error_code: LimitErrorCodeSchema,
    limit_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'On a 409: the limit the subject already has on that product and window.',
      }),
    ),
  },
  { ref: 'AdminLimitErrorOut' },
)

export type AdminLimitErrorOut = Static<typeof AdminLimitErrorOutSchema>

export const LimitAnchorSchema = Type.Union(
  [Type.Literal('calendar'), Type.Literal('start'), Type.Literal('first_use')],
  { ref: 'LimitAnchor', description: "Where a limit's windows are counted from." },
)

export type LimitAnchor = Static<typeof LimitAnchorSchema>

export const GroupLimitKindSchema = Type.Union([Type.Literal('pool'), Type.Literal('per_member')], {
  ref: 'GroupLimitKind',
})

export type GroupLimitKind = Static<typeof GroupLimitKindSchema>

export const LimitPeriodSchema = Type.Union(
  [
    Type.Literal('hour'),
    Type.Literal('day'),
    Type.Literal('week'),
    Type.Literal('month'),
    Type.Literal('year'),
    Type.Literal('none'),
  ],
  {
    ref: 'LimitPeriod',
    description:
      "The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter\nmonth×3).",
  },
)

export type LimitPeriod = Static<typeof LimitPeriodSchema>

export const LimitProductSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('api'), Type.Literal('vibe_code')],
  { ref: 'LimitProduct' },
)

export type LimitProduct = Static<typeof LimitProductSchema>

export const AdminLimitInSchema = Type.Object(
  {
    amount: Type.Union([Type.Integer(), Type.Null()], {
      description:
        "The limit, a whole amount in the organization's currency. `null` exempts a user from the default and their groups' allowances, an API key from the default, or a group's members (`per_member`) from the default; an exemption is on `all` usage with period `none`.",
      examples: [100],
    }),
    anchor: Type.Optional(
      Type.Union([LimitAnchorSchema, Type.Null()], {
        description:
          "Where windows start: `calendar` (on the hour, at midnight, on Monday, on the 1st, on January 1, in UTC), `start` (from `anchor_at`), or `first_use` (each subject's first spend after its last window ended). Left out: `calendar`.",
        examples: ['calendar'],
      }),
    ),
    anchor_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'With anchor `start` only: when the first window starts. Left out: when the limit is saved.',
        examples: ['2026-12-01T00:00:00Z'],
      }),
    ),
    email_admins: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          "Whether the organization's admins (a workspace's admins, for a workspace limit) get an email at 90% and 100% of the limit. Left out: false for a user's limit and a group's allowance for each member, true for the others.",
        examples: [true],
      }),
    ),
    email_user: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          "Whether the user gets an email at 90% and 100% of the limit. A user's limit and a group's allowance for each member only. Left out: true for those.",
        examples: [true],
      }),
    ),
    group_kind: Type.Optional(
      Type.Union([GroupLimitKindSchema, Type.Null()], {
        description:
          'User group limits only: `pool` when the members share the limit, `per_member` when each member gets it.',
        examples: ['per_member'],
      }),
    ),
    period: LimitPeriodSchema,
    period_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'How many periods a window lasts, for example 6 with `hour` for six hours. Left out: 1. A fixed amount takes none.',
        examples: [1],
      }),
    ),
    product: Type.Optional(Type.Intersect([LimitProductSchema], { default: 'all' })),
    scope: LimitScopeSchema,
    subject_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    ),
  },
  { ref: 'AdminLimitIn' },
)

export type AdminLimitIn = Static<typeof AdminLimitInSchema>

export const CurrencySchema = Type.Union([Type.Literal('EUR'), Type.Literal('USD')], {
  ref: 'Currency',
})

export type Currency = Static<typeof CurrencySchema>

export const AdminLimitOutSchema = Type.Object(
  {
    amount: Type.Union([Type.Integer(), Type.Null()], {
      description: 'The limit, in `currency`. `null` for an exemption.',
      examples: [100],
    }),
    anchor: LimitAnchorSchema,
    anchor_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'With anchor `start`: when windows start.',
      examples: [null],
    }),
    currency: CurrencySchema,
    email_admins: Type.Boolean({
      description: "Whether the admins get the limit's emails.",
      examples: [true],
    }),
    email_user: Type.Boolean({
      description: "Whether the user gets the limit's emails.",
      examples: [false],
    }),
    group_kind: Type.Union([GroupLimitKindSchema, Type.Null()], {
      description: 'User group limits only.',
      examples: [null],
    }),
    id: Type.String({
      description: "The limit's ID.",
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    period: LimitPeriodSchema,
    period_count: Type.Integer({ description: 'How many periods a window lasts.', examples: [1] }),
    product: LimitProductSchema,
    resets_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description:
        "When the current window ends. `null` for a fixed amount, which never resets, and for windows from first use that aren't one subject's.",
      examples: ['2026-12-01T00:00:00Z'],
    }),
    scope: LimitScopeSchema,
    set_by_actor_metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Who last saved the limit: their IDs.',
      examples: [{ user_uuid: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }],
    }),
    set_by_actor_type: ActorTypeSchema,
    starts_at: Type.String({
      format: 'date-time',
      description: 'When the limit was saved: spend from before may not count toward it.',
      examples: ['2026-11-19T10:00:00Z'],
    }),
    subject_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When the limit was last saved.',
      examples: ['2026-11-19T10:00:00Z'],
    }),
    used: Type.Union([Type.Number(), Type.Null()], {
      description:
        "Spent in the current window, in `currency`. `null` when each user or key is counted on their own (the defaults, a group's allowance for each member) and for an exemption.",
      examples: [42.17],
    }),
  },
  { ref: 'AdminLimitOut' },
)

export type AdminLimitOut = Static<typeof AdminLimitOutSchema>

export const AdminLimitUpdateInSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
        examples: [200],
      }),
    ),
    email_admins: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Left out: unchanged.',
        examples: [true],
      }),
    ),
    email_user: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Left out: unchanged.',
        examples: [false],
      }),
    ),
  },
  { ref: 'AdminLimitUpdateIn' },
)

export type AdminLimitUpdateIn = Static<typeof AdminLimitUpdateInSchema>

export const AdminLimitsOutSchema = Type.Object(
  {
    limits: Type.Array(AdminLimitOutSchema, { description: 'The limits on this page.' }),
    page: Type.Integer({ description: 'The page returned.', examples: [1] }),
    page_size: Type.Integer({ description: 'The most limits on a page.', examples: [25] }),
    total: Type.Integer({ description: 'How many limits match the request.', examples: [1] }),
  },
  { ref: 'AdminLimitsOut' },
)

export type AdminLimitsOut = Static<typeof AdminLimitsOutSchema>

export const AdminUserUsageOutSchema = Type.Object(
  {
    held_by: Type.Union([AdminHeldByOutSchema, Type.Null()], {
      description:
        'For the default: the limit that holds this user or key instead of it, when one does.',
      examples: [null],
    }),
    products: Type.Array(Type.String(), {
      description: 'The products `used` counts.',
      examples: [['api', 'vibe_code']],
    }),
    resets_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When this window ends, for windows from first use.',
      examples: [null],
    }),
    used: Type.Number({
      description: "Spent in the current window, in the limit's currency.",
      examples: [12.5],
    }),
    user_id: Type.String({
      description: 'The user.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
  },
  { ref: 'AdminUserUsageOut' },
)

export type AdminUserUsageOut = Static<typeof AdminUserUsageOutSchema>

export const AdminUsersUsageOutSchema = Type.Object(
  {
    page: Type.Integer({ description: 'The page returned.', examples: [1] }),
    page_size: Type.Integer({ description: 'The most users on a page.', examples: [25] }),
    total: Type.Integer({ description: 'How many users spent in the window.', examples: [1] }),
    users: Type.Array(AdminUserUsageOutSchema, { description: 'This page, largest spend first.' }),
  },
  { ref: 'AdminUsersUsageOut' },
)

export type AdminUsersUsageOut = Static<typeof AdminUsersUsageOutSchema>

export const AppliedLimitsOutSchema = Type.Object(
  {
    limits: Type.Array(AdminLimitOutSchema, {
      description:
        "The limits that hold the user, with the user's own usage: their own limits (or exemption), else their groups' allowances for each member, else the default every user gets, window by window.",
    }),
  },
  { ref: 'AppliedLimitsOut' },
)

export type AppliedLimitsOut = Static<typeof AppliedLimitsOutSchema>

export const APIPlanSchema = Type.Union([Type.Literal('FREE'), Type.Literal('PAY_AS_YOU_GO')], {
  ref: 'APIPlan',
})

export type APIPlan = Static<typeof APIPlanSchema>

export const StaticWorkspaceRolesSchema = Type.Union(
  [
    Type.Literal('48436751-ee56-44bd-8a2d-712233977821'),
    Type.Literal('578584f1-4319-4c88-9948-38a5184483b6'),
    Type.Literal('252a0825-40b9-4b98-be80-7658956f13e9'),
    Type.Literal('17aa61c5-1c61-477e-a40a-e52c8ccd74b9'),
    Type.Literal('b23cd6e0-91cd-4a8a-9869-b30366bf3966'),
    Type.Literal('731eb2be-a74f-4070-b797-35bf7009e553'),
  ],
  { ref: 'StaticWorkspaceRoles' },
)

export type StaticWorkspaceRoles = Static<typeof StaticWorkspaceRolesSchema>

export const MemberWorkspaceInfoSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
    name: Type.String({
      maxLength: 255,
      description: 'Workspace name.',
      examples: ['Product Team'],
    }),
    is_default: Type.Boolean({
      description: 'Whether this is the default Workspace for the Organization.',
    }),
    raw_roles: Type.Array(StaticWorkspaceRolesSchema, {
      minItems: 1,
      description: 'Workspace roles assigned to the member.',
    }),
    raw_role: StaticWorkspaceRolesSchema,
  },
  { ref: 'MemberWorkspaceInfo' },
)

export type MemberWorkspaceInfo = Static<typeof MemberWorkspaceInfoSchema>

export const PlanTypeSchema = Type.Union(
  [
    Type.Literal('API'),
    Type.Literal('CHAT'),
    Type.Literal('ON_PREMISE'),
    Type.Literal('LICENSE'),
    Type.Literal('MISTRAL_CODE'),
  ],
  { ref: 'PlanType' },
)

export type PlanType = Static<typeof PlanTypeSchema>

export const ChatPlanSchema = Type.Union(
  [Type.Literal('INDIVIDUAL'), Type.Literal('EDU'), Type.Literal('TEAM')],
  { ref: 'ChatPlan' },
)

export type ChatPlan = Static<typeof ChatPlanSchema>

export const CodePlanSchema = Type.Literal('ENTERPRISE', { ref: 'CodePlan' })

export type CodePlan = Static<typeof CodePlanSchema>

export const SubscriptionStatusSchema = Type.Union(
  [
    Type.Literal('NS'),
    Type.Literal('S'),
    Type.Literal('IC'),
    Type.Literal('A'),
    Type.Literal('CF'),
    Type.Literal('CG'),
    Type.Literal('C'),
    Type.Literal('PC'),
    Type.Literal('GP'),
  ],
  { ref: 'SubscriptionStatus' },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const MemberSubscriptionOUTSchema = Type.Object(
  {
    type: PlanTypeSchema,
    plan: Type.Optional(
      Type.Union([APIPlanSchema, ChatPlanSchema, CodePlanSchema, Type.Null()], {
        description: 'Plan assigned to the member.',
      }),
    ),
    status: Type.Optional(
      Type.Union([SubscriptionStatusSchema, Type.Null()], {
        description: 'Current status of the member subscription.',
      }),
    ),
    user: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'User ID associated with the subscription.',
      }),
    ),
    self_service: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether the subscription was created through self-service.',
      }),
    ),
    member_has_access: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether the member currently has access to the plan.',
      }),
    ),
  },
  { ref: 'MemberSubscriptionOUT' },
)

export type MemberSubscriptionOUT = Static<typeof MemberSubscriptionOUTSchema>

export const StaticOrganizationRolesSchema = Type.Union(
  [
    Type.Literal('0d48f530-095c-43fe-8aea-6673bcacabe6'),
    Type.Literal('c955f4e1-9477-43f0-8349-6fbc629fccc9'),
    Type.Literal('7bde5959-d676-47d2-b779-35b64323d278'),
  ],
  { ref: 'StaticOrganizationRoles' },
)

export type StaticOrganizationRoles = Static<typeof StaticOrganizationRolesSchema>

export const MemberStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('deactivated'), Type.Literal('blocked')],
  { ref: 'MemberStatus' },
)

export type MemberStatus = Static<typeof MemberStatusSchema>

export const AdminOrganizationMemberOUTSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Organization member ID.' }),
    oid_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
      description: 'Identity provider ID for the member.',
    }),
    name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the Organization member.',
      examples: ['Alice Martin'],
    }),
    email: Type.Union([Type.String(), Type.Null()], {
      description: 'Email address of the Organization member.',
      examples: ['alice.martin@example.com'],
    }),
    is_sso_outsider: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether the member is outside the SSO domain.',
      }),
    ),
    workspaces: Type.Optional(
      Type.Union([Type.Array(MemberWorkspaceInfoSchema), Type.Null()], {
        description:
          'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
        deprecated: true,
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(MemberSubscriptionOUTSchema, {
        description: 'Subscriptions assigned to the member.',
        default: [],
      }),
    ),
    raw_roles: Type.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      description: 'Organization roles assigned to the member.',
    }),
    raw_role: StaticOrganizationRolesSchema,
    subscription_types: Type.Optional(
      Type.Union(
        [Type.Array(Type.Union([Type.Literal('CHAT'), Type.Literal('MISTRAL_CODE')])), Type.Null()],
        { description: 'Product seats assigned to the member.' },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the member was added to the Organization.',
    }),
    last_login_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
        examples: ['2026-11-04T09:12:00Z'],
      }),
    ),
    status: Type.Optional(
      Type.Intersect([MemberStatusSchema], {
        default: 'active',
        description:
          'Account status of the member. Deactivated and blocked members cannot access the Organization.',
        examples: ['active'],
      }),
    ),
    workspaces_total: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
        examples: [3],
      }),
    ),
  },
  { ref: 'AdminOrganizationMemberOUT' },
)

export type AdminOrganizationMemberOUT = Static<typeof AdminOrganizationMemberOUTSchema>

export const OrganizationInviteOUTSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Organization invitation ID.' }),
    raw_roles: Type.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      description: 'Organization roles assigned by the invite.',
    }),
    raw_role: StaticOrganizationRolesSchema,
    email: Type.String({
      description: 'Email address invited to the Organization.',
      examples: ['alice.martin@example.com'],
    }),
    expired: Type.Boolean({ description: 'Whether the invitation has expired.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Time when the invitation was created.',
    }),
    workspace_uuids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Workspace IDs the invited user will join.',
        default: [],
      }),
    ),
  },
  { ref: 'OrganizationInviteOUT' },
)

export type OrganizationInviteOUT = Static<typeof OrganizationInviteOUTSchema>

export const OrganizationAdminUsersOUTSchema = Type.Object(
  {
    members: Type.Array(AdminOrganizationMemberOUTSchema, {
      description: 'Organization members on this page.',
    }),
    invites: Type.Array(OrganizationInviteOUTSchema, {
      description: 'Pending Organization invitations on this page.',
    }),
    total: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Total number of users and invitations that match the request.',
    }),
    page: Type.Union([Type.Integer(), Type.Null()], { description: 'Page number returned.' }),
    page_size: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Maximum number of results per page.',
    }),
  },
  { ref: 'OrganizationAdminUsersOUT' },
)

export type OrganizationAdminUsersOUT = Static<typeof OrganizationAdminUsersOUTSchema>

export const OrganizationUsersCreateOUTSchema = Type.Object(
  {
    invalid_emails: Type.Array(Type.String(), {
      description: 'Email addresses that could not be created.',
    }),
    email_to_user_id: Type.Record(Type.String(), Type.String(), {
      description: 'Mapping from created user email to user identifier.',
    }),
  },
  { ref: 'OrganizationUsersCreateOUT' },
)

export type OrganizationUsersCreateOUT = Static<typeof OrganizationUsersCreateOUTSchema>

export const UserRoleSchema = Type.Union(
  [Type.Literal('A'), Type.Literal('M'), Type.Literal('B')],
  { ref: 'UserRole' },
)

export type UserRole = Static<typeof UserRoleSchema>

export const OrganizationMemberCreateSchema = Type.Object(
  {
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('member'),
              Type.Literal('billing_manager'),
              Type.Literal('organization_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(UserRoleSchema, { minItems: 1 }),
          Type.Array(StaticOrganizationRolesSchema, { minItems: 1 }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role_name: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('member'),
            Type.Literal('billing_manager'),
            Type.Literal('organization_admin'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: Type.Optional(
      Type.Union([UserRoleSchema, StaticOrganizationRolesSchema, Type.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    email: Type.String({
      maxLength: 255,
      description: 'Email address of the user to create.',
      examples: ['alice.martin@example.com'],
    }),
    first_name: Type.String({
      maxLength: 255,
      description: 'First name of the user to create.',
      examples: ['Alice'],
    }),
    last_name: Type.String({
      maxLength: 255,
      description: 'Last name of the user to create.',
      examples: ['Martin'],
    }),
    subscription_types: Type.Optional(
      Type.Union([Type.Array(PlanTypeSchema), Type.Null()], {
        description: 'Product seats to assign to the user.',
      }),
    ),
  },
  { ref: 'OrganizationMemberCreate' },
)

export type OrganizationMemberCreate = Static<typeof OrganizationMemberCreateSchema>

export const OrganizationInvitesCreateOUTSchema = Type.Object(
  {
    invalid_emails: Type.Array(Type.String(), {
      description: 'Email addresses that could not be invited.',
    }),
    already_members: Type.Array(Type.String(), {
      description: 'Email addresses that already belong to the Organization.',
    }),
    invited_members_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of invitations successfully created.',
      }),
    ),
  },
  { ref: 'OrganizationInvitesCreateOUT' },
)

export type OrganizationInvitesCreateOUT = Static<typeof OrganizationInvitesCreateOUTSchema>

export const OrganizationInviteINSchema = Type.Object(
  {
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('member'),
              Type.Literal('billing_manager'),
              Type.Literal('organization_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(UserRoleSchema, { minItems: 1 }),
          Type.Array(StaticOrganizationRolesSchema, { minItems: 1 }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role_name: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('member'),
            Type.Literal('billing_manager'),
            Type.Literal('organization_admin'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: Type.Optional(
      Type.Union([UserRoleSchema, StaticOrganizationRolesSchema, Type.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    email: Type.String({
      description: 'Email address, comma-separated emails, or newline-separated emails to invite.',
      examples: ['alice.martin@example.com, bob.smith@example.com'],
    }),
    subscription_type: Type.Optional(
      Type.Union([PlanTypeSchema, Type.Null()], {
        description: 'Deprecated single product seat to assign.',
      }),
    ),
    subscription_types: Type.Optional(
      Type.Union([Type.Array(PlanTypeSchema), Type.Null()], {
        description: 'Product seats to assign to invited users.',
      }),
    ),
    subscription_seat_automatic_granting: Type.Optional(
      Type.Boolean({
        description: 'Whether to grant subscription seats automatically.',
        default: false,
      }),
    ),
    email_language: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('en'),
            Type.Literal('fr'),
            Type.Literal('es'),
            Type.Literal('de'),
            Type.Literal('it'),
            Type.Literal('pt_br'),
            Type.Literal('pl'),
            Type.Literal('ar'),
            Type.Literal('nl'),
            Type.Literal('ko'),
          ]),
          Type.Null(),
        ],
        { description: 'Language used for invitation emails.' },
      ),
    ),
    workspace_uuids: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()], {
        description: 'Workspace IDs the invited users should join.',
      }),
    ),
  },
  { ref: 'OrganizationInviteIN' },
)

export type OrganizationInviteIN = Static<typeof OrganizationInviteINSchema>

export const OrganizationUserInviteOUTSchema = Type.Object(
  {
    invite_uuid: Type.String({ format: 'uuid', description: 'Organization invitation ID.' }),
    email: Type.Union([Type.String(), Type.Null()], {
      description: 'Email address invited to the Organization.',
      examples: ['alice.martin@example.com'],
    }),
    roles: Type.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      description: 'Organization roles assigned by the invite.',
    }),
    role: StaticOrganizationRolesSchema,
  },
  { ref: 'OrganizationUserInviteOUT' },
)

export type OrganizationUserInviteOUT = Static<typeof OrganizationUserInviteOUTSchema>

export const DeleteOUTSchema = Type.Object(
  {
    message: Type.String({
      description: 'Deletion result message.',
      examples: ['Organization member deleted successfully'],
    }),
  },
  { ref: 'DeleteOUT' },
)

export type DeleteOUT = Static<typeof DeleteOUTSchema>

export const AdminOrganizationMemberUpdateSchema = Type.Object(
  {
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('member'),
              Type.Literal('billing_manager'),
              Type.Literal('organization_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(UserRoleSchema, { minItems: 1 }),
          Type.Array(StaticOrganizationRolesSchema, { minItems: 1 }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role_name: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('member'),
            Type.Literal('billing_manager'),
            Type.Literal('organization_admin'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: Type.Optional(
      Type.Union([UserRoleSchema, StaticOrganizationRolesSchema, Type.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    subscription_types: Type.Optional(
      Type.Union(
        [Type.Array(Type.Union([Type.Literal('CHAT'), Type.Literal('MISTRAL_CODE')])), Type.Null()],
        { description: 'Product seats to assign to the member.' },
      ),
    ),
  },
  { ref: 'AdminOrganizationMemberUpdate' },
)

export type AdminOrganizationMemberUpdate = Static<typeof AdminOrganizationMemberUpdateSchema>

export const AdminUserOUTSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Organization member ID.' }),
    oid_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
      description: 'Identity provider ID for the member.',
    }),
    name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the Organization member.',
      examples: ['Alice Martin'],
    }),
    email: Type.Union([Type.String(), Type.Null()], {
      description: 'Email address of the Organization member.',
      examples: ['alice.martin@example.com'],
    }),
    is_sso_outsider: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether the member is outside the SSO domain.',
      }),
    ),
    workspaces: Type.Optional(
      Type.Union([Type.Array(MemberWorkspaceInfoSchema), Type.Null()], {
        description:
          'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
        deprecated: true,
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(MemberSubscriptionOUTSchema, {
        description: 'Subscriptions assigned to the member.',
        default: [],
      }),
    ),
    raw_roles: Type.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      description: 'Organization roles assigned to the member.',
    }),
    raw_role: StaticOrganizationRolesSchema,
    subscription_types: Type.Optional(
      Type.Union(
        [Type.Array(Type.Union([Type.Literal('CHAT'), Type.Literal('MISTRAL_CODE')])), Type.Null()],
        { description: 'Product seats assigned to the member.' },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the member was added to the Organization.',
    }),
    last_login_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
        examples: ['2026-11-04T09:12:00Z'],
      }),
    ),
    status: Type.Optional(
      Type.Intersect([MemberStatusSchema], {
        default: 'active',
        description:
          'Account status of the member. Deactivated and blocked members cannot access the Organization.',
        examples: ['active'],
      }),
    ),
    workspaces_total: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
        examples: [3],
      }),
    ),
    first_name: Type.Union([Type.String(), Type.Null()], {
      description: 'User first name.',
      examples: ['Alice'],
    }),
    last_name: Type.Union([Type.String(), Type.Null()], {
      description: 'User last name.',
      examples: ['Martin'],
    }),
  },
  { ref: 'AdminUserOUT' },
)

export type AdminUserOUT = Static<typeof AdminUserOUTSchema>

export const DeactivateUserOUTSchema = Type.Object(
  {
    message: Type.String({
      description: 'Deactivation result message.',
      examples: ['User deactivated successfully'],
    }),
  },
  { ref: 'DeactivateUserOUT' },
)

export type DeactivateUserOUT = Static<typeof DeactivateUserOUTSchema>

export const ReactivateUserOUTSchema = Type.Object(
  {
    message: Type.String({
      description: 'Reactivation result message.',
      examples: ['User reactivated successfully'],
    }),
  },
  { ref: 'ReactivateUserOUT' },
)

export type ReactivateUserOUT = Static<typeof ReactivateUserOUTSchema>

export const AdminUserWorkspacesOUTSchema = Type.Object(
  {
    items: Type.Array(MemberWorkspaceInfoSchema, {
      description: 'Workspaces the member belongs to on this page, ordered by name.',
    }),
    total: Type.Integer({
      description: 'Total number of Workspaces the member belongs to.',
      examples: [3],
    }),
    page: Type.Integer({ description: 'Page number returned.', examples: [1] }),
    page_size: Type.Integer({ description: 'Maximum number of results per page.', examples: [25] }),
  },
  { ref: 'AdminUserWorkspacesOUT' },
)

export type AdminUserWorkspacesOUT = Static<typeof AdminUserWorkspacesOUTSchema>

export const RoleOutSchema = Type.Object(
  {
    name: Type.String({ description: 'Role name.', examples: ['workspace_admin'] }),
    uuid: Type.String({ format: 'uuid', description: 'Role UUID.' }),
    description: Type.String({
      description: 'Short description of the role.',
      examples: ['Can manage workspace members and settings'],
    }),
    is_custom_role: Type.Boolean({ description: 'Whether this role is custom-defined.' }),
  },
  { ref: 'RoleOut' },
)

export type RoleOut = Static<typeof RoleOutSchema>

export const RolesOutSchema = Type.Object(
  {
    workspace_roles: Type.Array(RoleOutSchema, {
      description: 'Workspace roles available to the Organization.',
    }),
    organization_roles: Type.Array(RoleOutSchema, {
      description: 'Organization roles available to the Organization.',
    }),
  },
  { ref: 'RolesOut' },
)

export type RolesOut = Static<typeof RolesOutSchema>

export const ApiObjectTypeSchema = Type.Literal('list', {
  ref: 'ApiObjectType',
  description: 'Type of API object for pagination responses.',
})

export type ApiObjectType = Static<typeof ApiObjectTypeSchema>

export const WorkspaceSpendLimitOUTSchema = Type.Object(
  {
    value: Type.Union([Type.Number(), Type.Null()], {
      description: 'Monthly spending limit for the Workspace.',
    }),
    currency: Type.Union([Type.String(), Type.Null()], {
      description: 'Currency used for the Workspace spending limit.',
      examples: ['USD'],
    }),
    no_monthly_limit: Type.Union([Type.Boolean(), Type.Null()], {
      description: 'Whether the Workspace has no monthly spending limit.',
    }),
  },
  { ref: 'WorkspaceSpendLimitOUT' },
)

export type WorkspaceSpendLimitOUT = Static<typeof WorkspaceSpendLimitOUTSchema>

export const WorkspaceOUTSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
    name: Type.String({
      maxLength: 255,
      description: 'Workspace name.',
      examples: ['Product Team'],
    }),
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'Workspace description.',
      examples: ['Workspace for product and design teams'],
    }),
    icon: Type.Union([Type.String(), Type.Null()], {
      description: 'Workspace icon.',
      examples: ['★'],
    }),
    members_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of members in the Workspace.',
      }),
    ),
    groups_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of groups assigned to the Workspace.',
        examples: [3],
      }),
    ),
    spend_limit: Type.Optional(
      Type.Union([WorkspaceSpendLimitOUTSchema, Type.Null()], {
        description: 'Workspace spending limit.',
      }),
    ),
    is_default: Type.Boolean({
      description: 'Whether this is the default Workspace for the Organization.',
    }),
  },
  { ref: 'WorkspaceOUT' },
)

export type WorkspaceOUT = Static<typeof WorkspaceOUTSchema>

export const WorkspacesOutSchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total number of Workspaces that match the request.' }),
    items: Type.Array(WorkspaceOUTSchema, { description: 'Workspaces on this page.' }),
    object: Type.Optional(
      Type.Intersect([ApiObjectTypeSchema], {
        default: 'list',
        description: 'Type of paginated API object.',
      }),
    ),
    page: Type.Integer({ description: 'Page number returned.' }),
    page_size: Type.Integer({ description: 'Maximum number of results per page.' }),
  },
  { ref: 'WorkspacesOut' },
)

export type WorkspacesOut = Static<typeof WorkspacesOutSchema>

export const WorkspaceEnrichedOUTSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
    name: Type.String({
      maxLength: 255,
      description: 'Workspace name.',
      examples: ['Product Team'],
    }),
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'Workspace description.',
      examples: ['Workspace for product and design teams'],
    }),
    icon: Type.Union([Type.String(), Type.Null()], {
      description: 'Workspace icon.',
      examples: ['★'],
    }),
    members_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of members in the Workspace.',
      }),
    ),
    groups_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description: 'Number of groups assigned to the Workspace.',
        examples: [3],
      }),
    ),
    spend_limit: Type.Optional(
      Type.Union([WorkspaceSpendLimitOUTSchema, Type.Null()], {
        description: 'Workspace spending limit.',
      }),
    ),
    is_default: Type.Boolean({
      description: 'Whether this is the default Workspace for the Organization.',
    }),
    raw_roles: Type.Array(Type.Union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema]), {
      minItems: 1,
      description: 'Roles granted for the Workspace.',
    }),
    raw_role: Type.Union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema], {
      description: "Deprecated single role for the Workspace. Use 'raw_roles' instead.",
      deprecated: true,
    }),
  },
  { ref: 'WorkspaceEnrichedOUT' },
)

export type WorkspaceEnrichedOUT = Static<typeof WorkspaceEnrichedOUTSchema>

export const AdminWorkspaceInSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 255,
      description: 'Workspace name.',
      examples: ['Product Team'],
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Workspace description.',
        examples: ['Workspace for product and design teams'],
        default: '',
      }),
    ),
    icon: Type.Optional(
      Type.String({ maxLength: 2, description: 'Workspace icon.', examples: ['★'], default: '' }),
    ),
    add_all_org_members: Type.Optional(
      Type.Boolean({
        description: 'Whether to add all Organization members to the Workspace.',
        default: false,
      }),
    ),
    admin_user_id: Type.String({
      format: 'uuid',
      description: 'User ID to grant the Workspace Admin role to.',
    }),
  },
  { ref: 'AdminWorkspaceIn' },
)

export type AdminWorkspaceIn = Static<typeof AdminWorkspaceInSchema>

export const UpdateWorkspaceINSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Updated Workspace name.',
        examples: ['Product Team'],
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Updated Workspace description.',
        examples: ['Workspace for product and design teams'],
      }),
    ),
    icon: Type.Optional(
      Type.Union([Type.String({ maxLength: 2 }), Type.Null()], {
        description: 'Updated Workspace icon.',
        examples: ['★'],
      }),
    ),
  },
  { ref: 'UpdateWorkspaceIN' },
)

export type UpdateWorkspaceIN = Static<typeof UpdateWorkspaceINSchema>

export const AdminWorkspaceGroupGrantOUTSchema = Type.Object(
  {
    group_id: Type.String({
      format: 'uuid',
      description: 'ID of the group assigned to the Workspace.',
    }),
    group_name: Type.String({
      description: 'Name of the group assigned to the Workspace.',
      examples: ['Engineering'],
    }),
    roles: Type.Array(
      Type.Union([
        Type.Literal('user'),
        Type.Literal('dev'),
        Type.Literal('mistral_code_user'),
        Type.Literal('cloud_user'),
        Type.Literal('workspace_contributor'),
        Type.Literal('workspace_admin'),
      ]),
      {
        description: 'Names of the Workspace roles the group assignment grants.',
        examples: [['user']],
      },
    ),
  },
  { ref: 'AdminWorkspaceGroupGrantOUT' },
)

export type AdminWorkspaceGroupGrantOUT = Static<typeof AdminWorkspaceGroupGrantOUTSchema>

export const AdminWorkspaceMemberOUTSchema = Type.Object(
  {
    user_id: Type.String({ format: 'uuid', description: 'User ID of the Workspace member.' }),
    name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the Workspace member.',
      examples: ['Alice Martin'],
    }),
    email: Type.Union([Type.String(), Type.Null()], {
      description: 'Email address of the Workspace member.',
      examples: ['alice.martin@example.com'],
    }),
    direct_member: Type.Boolean({
      description:
        'Whether the user is a direct member of the Workspace. Members who only belong to it through a group are managed by changing the group.',
      examples: [true],
    }),
    roles: Type.Array(
      Type.Union([
        Type.Literal('user'),
        Type.Literal('dev'),
        Type.Literal('mistral_code_user'),
        Type.Literal('cloud_user'),
        Type.Literal('workspace_contributor'),
        Type.Literal('workspace_admin'),
      ]),
      {
        description: 'Names of the Workspace roles assigned directly to the member.',
        examples: [['workspace_admin']],
      },
    ),
    group_grants: Type.Array(AdminWorkspaceGroupGrantOUTSchema, {
      description:
        'Groups assigned to the Workspace that grant the member roles, with the roles each one grants.',
    }),
    externally_managed: Type.Boolean({
      description:
        'Whether the member is managed by an external identity provider, through SSO or SCIM.',
      examples: [false],
    }),
    status: MemberStatusSchema,
  },
  { ref: 'AdminWorkspaceMemberOUT' },
)

export type AdminWorkspaceMemberOUT = Static<typeof AdminWorkspaceMemberOUTSchema>

export const AdminWorkspaceUsersOUTSchema = Type.Object(
  {
    items: Type.Array(AdminWorkspaceMemberOUTSchema, {
      description: 'Members of the Workspace on this page, direct or through a group.',
    }),
    total: Type.Integer({
      description: 'Total number of members of the Workspace.',
      examples: [42],
    }),
    page: Type.Integer({ description: 'Page number returned.', examples: [1] }),
    page_size: Type.Integer({ description: 'Maximum number of results per page.', examples: [25] }),
  },
  { ref: 'AdminWorkspaceUsersOUT' },
)

export type AdminWorkspaceUsersOUT = Static<typeof AdminWorkspaceUsersOUTSchema>

export const AddOrUpdateUsersToWorkspaceOUTSchema = Type.Object(
  {
    added_members_count: Type.Integer({ description: 'Number of users added to the Workspace.' }),
    updated_members_count: Type.Integer({ description: 'Number of Workspace members updated.' }),
  },
  { ref: 'AddOrUpdateUsersToWorkspaceOUT' },
)

export type AddOrUpdateUsersToWorkspaceOUT = Static<typeof AddOrUpdateUsersToWorkspaceOUTSchema>

export const WorkspaceRoleSchema = Type.Union([Type.Literal('A'), Type.Literal('M')], {
  ref: 'WorkspaceRole',
})

export type WorkspaceRole = Static<typeof WorkspaceRoleSchema>

export const AdminWorkspaceMemberUpsertSingleINSchema = Type.Object(
  {
    add_roles: Type.Optional(
      Type.Union([Type.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), Type.Null()], {
        description:
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        examples: [['48436751-ee56-44bd-8a2d-712233977821']],
      }),
    ),
    add_role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        {
          description:
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
          examples: [['user']],
        },
      ),
    ),
    remove_roles: Type.Optional(
      Type.Union([Type.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), Type.Null()], {
        description:
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
      }),
    ),
    remove_role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        {
          description:
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
          examples: [['dev']],
        },
      ),
    ),
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(WorkspaceRoleSchema, { minItems: 1 }),
          Type.Array(StaticWorkspaceRolesSchema, { minItems: 1 }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role_name: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('user'),
            Type.Literal('dev'),
            Type.Literal('mistral_code_user'),
            Type.Literal('cloud_user'),
            Type.Literal('workspace_contributor'),
            Type.Literal('workspace_admin'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: Type.Optional(
      Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Type.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    user_uuid: Type.String({ format: 'uuid', description: 'User ID of the Workspace member.' }),
  },
  {
    ref: 'AdminWorkspaceMemberUpsertSingleIN',
    description:
      'Workspace member to add or update, either by setting its roles or by adding and removing some.',
  },
)

export type AdminWorkspaceMemberUpsertSingleIN = Static<
  typeof AdminWorkspaceMemberUpsertSingleINSchema
>

export const AdminWorkspaceMemberUpsertINSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Union([Type.Array(AdminWorkspaceMemberUpsertSingleINSchema), Type.Null()], {
        description:
          "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
      }),
    ),
  },
  { ref: 'AdminWorkspaceMemberUpsertIN' },
)

export type AdminWorkspaceMemberUpsertIN = Static<typeof AdminWorkspaceMemberUpsertINSchema>

export const AddUsersToWorkspaceOUTSchema = Type.Object(
  { added_members_count: Type.Integer({ description: 'Number of users added to the Workspace.' }) },
  { ref: 'AddUsersToWorkspaceOUT' },
)

export type AddUsersToWorkspaceOUT = Static<typeof AddUsersToWorkspaceOUTSchema>

export const AdminWorkspaceMemberSingleINSchema = Type.Object(
  {
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(WorkspaceRoleSchema, { minItems: 1 }),
          Type.Array(StaticWorkspaceRolesSchema, { minItems: 1 }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role_name: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('user'),
            Type.Literal('dev'),
            Type.Literal('mistral_code_user'),
            Type.Literal('cloud_user'),
            Type.Literal('workspace_contributor'),
            Type.Literal('workspace_admin'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: Type.Optional(
      Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Type.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    user_uuid: Type.String({ format: 'uuid', description: 'User ID of the Workspace member.' }),
  },
  { ref: 'AdminWorkspaceMemberSingleIN' },
)

export type AdminWorkspaceMemberSingleIN = Static<typeof AdminWorkspaceMemberSingleINSchema>

export const AdminWorkspaceMemberINSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Union([Type.Array(AdminWorkspaceMemberSingleINSchema), Type.Null()], {
        description: 'Workspace members to add or update.',
      }),
    ),
  },
  { ref: 'AdminWorkspaceMemberIN' },
)

export type AdminWorkspaceMemberIN = Static<typeof AdminWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersOUTSchema = Type.Object(
  {
    deleted_members_count: Type.Integer({ description: 'Number of Workspace members removed.' }),
    not_deleted_members: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()], {
        description: 'Users that could not be removed.',
      }),
    ),
  },
  { ref: 'RemoveWorkspaceMembersOUT' },
)

export type RemoveWorkspaceMembersOUT = Static<typeof RemoveWorkspaceMembersOUTSchema>

export const BaseWorkspaceMemberINSchema = Type.Object(
  { user_uuid: Type.String({ format: 'uuid', description: 'User ID of the Workspace member.' }) },
  { ref: 'BaseWorkspaceMemberIN' },
)

export type BaseWorkspaceMemberIN = Static<typeof BaseWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersINSchema = Type.Object(
  {
    members: Type.Array(BaseWorkspaceMemberINSchema, {
      description: 'Workspace members to remove.',
    }),
  },
  { ref: 'RemoveWorkspaceMembersIN' },
)

export type RemoveWorkspaceMembersIN = Static<typeof RemoveWorkspaceMembersINSchema>

export const TokenLimitsByModelSchema = Type.Object(
  {
    tokens_per_minute: Type.Integer({ description: 'Maximum tokens allowed per minute.' }),
    tokens_per_month: Type.Integer({ description: 'Maximum tokens allowed per month.' }),
  },
  { ref: 'TokenLimitsByModel' },
)

export type TokenLimitsByModel = Static<typeof TokenLimitsByModelSchema>

export const RateLimitsOUTSchema = Type.Object(
  {
    requests_per_second: Type.Integer({ description: 'Maximum API requests allowed per second.' }),
    tokens_limits_by_model: Type.Record(Type.String(), TokenLimitsByModelSchema, {
      description: 'Token limits for each model.',
    }),
  },
  { ref: 'RateLimitsOUT' },
)

export type RateLimitsOUT = Static<typeof RateLimitsOUTSchema>

export const UsageLimitsSchema = Type.Object(
  {
    no_monthly_limit: Type.Optional(
      Type.Boolean({
        description: 'Whether no monthly usage limit is configured.',
        default: false,
      }),
    ),
    monthly_limit_reached: Type.Boolean({
      description: 'Whether the monthly usage limit has been reached.',
    }),
    usage: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Current usage counted against the limit.',
      }),
    ),
    vibe_usage: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Current Vibe usage counted against the limit.',
      }),
    ),
    total_usage: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'Total current usage counted against the limit.',
      }),
    ),
    usage_limit: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], { description: 'Current usage limit.' }),
    ),
  },
  { ref: 'UsageLimits' },
)

export type UsageLimits = Static<typeof UsageLimitsSchema>

export const LimitsContextSchema = Type.Object(
  {
    completion: UsageLimitsSchema,
    last_payment_failure: Type.Boolean({
      description: 'Whether the latest payment attempt failed.',
    }),
    last_payment_failure_protection: Type.Union([Type.Boolean(), Type.Null()], {
      description: 'Whether payment failure protection is enabled.',
    }),
    currency: Type.String({
      description: 'Currency used for usage and limit amounts.',
      examples: ['USD'],
    }),
  },
  { ref: 'LimitsContext' },
)

export type LimitsContext = Static<typeof LimitsContextSchema>

export const LimitsOUTSchema = Type.Object({ limits: LimitsContextSchema }, { ref: 'LimitsOUT' })

export type LimitsOUT = Static<typeof LimitsOUTSchema>

export const NewUsageLimitINSchema = Type.Object(
  {
    amount: Type.Integer({
      description: 'The monthly cap on what the organization is billed beyond its included usage.',
    }),
    no_monthly_limit: Type.Optional(
      Type.Boolean({ description: 'Whether to remove the monthly cap.', default: false }),
    ),
  },
  { ref: 'NewUsageLimitIN' },
)

export type NewUsageLimitIN = Static<typeof NewUsageLimitINSchema>

export const ApiZoneSchema = Type.Union(
  [Type.Literal('global'), Type.Literal('us'), Type.Literal('eu')],
  { ref: 'ApiZone' },
)

export type ApiZone = Static<typeof ApiZoneSchema>

export const BasicModelUsageDataJSONSchema = Type.Object(
  {
    models: Type.Record(Type.String(), Type.Record(Type.String(), Type.Array(Type.Any())), {
      description: 'Usage data grouped by model.',
    }),
  },
  { ref: 'BasicModelUsageDataJSON' },
)

export type BasicModelUsageDataJSON = Static<typeof BasicModelUsageDataJSONSchema>

export const FineTuningDataJSONSchema = Type.Object(
  {
    training: Type.Record(Type.String(), Type.Record(Type.String(), Type.Array(Type.Any())), {
      description: 'Fine-tuning training usage.',
    }),
    storage: Type.Record(Type.String(), Type.Integer(), {
      description: 'Fine-tuning storage usage.',
    }),
  },
  { ref: 'FineTuningDataJSON' },
)

export type FineTuningDataJSON = Static<typeof FineTuningDataJSONSchema>

export const LagoEventTypeSchema = Type.Union(
  [
    Type.Literal('api_tokens'),
    Type.Literal('api_pages'),
    Type.Literal('api_audio_seconds'),
    Type.Literal('api_audio_characters'),
    Type.Literal('api_connectors'),
    Type.Literal('api_libraries_tokens'),
    Type.Literal('api_libraries_pages'),
    Type.Literal('api_libraries_audio'),
    Type.Literal('api_managed_index_storage_bytes'),
    Type.Literal('api_managed_index_written_bytes'),
    Type.Literal('api_managed_index_searches'),
    Type.Literal('deployment_tokens'),
    Type.Literal('gpu_hour'),
    Type.Literal('reserved_instance'),
    Type.Literal('vibe_tokens'),
    Type.Literal('vibe_connectors'),
    Type.Literal('vibe_pages'),
    Type.Literal('vibe_audio_seconds'),
    Type.Literal('vibe_audio_characters'),
  ],
  { ref: 'LagoEventType' },
)

export type LagoEventType = Static<typeof LagoEventTypeSchema>

export const LibrariesAPIUsageDataJSONSchema = Type.Object(
  {
    pages: BasicModelUsageDataJSONSchema,
    tokens: BasicModelUsageDataJSONSchema,
    audio_seconds: BasicModelUsageDataJSONSchema,
  },
  { ref: 'LibrariesAPIUsageDataJSON' },
)

export type LibrariesAPIUsageDataJSON = Static<typeof LibrariesAPIUsageDataJSONSchema>

export const ServiceTierSchema = Type.Union([Type.Literal('standard'), Type.Literal('priority')], {
  ref: 'ServiceTier',
  description: 'The service tier a request is resolved to and routed on.',
})

export type ServiceTier = Static<typeof ServiceTierSchema>

export const PriceDataSchema = Type.Object(
  {
    event_type: Type.Union([LagoEventTypeSchema, Type.Null()], {
      description: 'Billing event type for the price.',
    }),
    billing_metric: Type.String({ description: 'Billing metric this price applies to.' }),
    billing_group: Type.String({ description: 'Billing metric group this price applies to.' }),
    api_zone: ApiZoneSchema,
    service_tier: ServiceTierSchema,
    price: Type.Union([Type.Number(), Type.String()], {
      description: 'Unit price for the billing metric.',
    }),
  },
  { ref: 'PriceData' },
)

export type PriceData = Static<typeof PriceDataSchema>

export const VibeCodeUsageDataJSONSchema = Type.Object(
  {
    completion: BasicModelUsageDataJSONSchema,
    ocr: BasicModelUsageDataJSONSchema,
    connectors: BasicModelUsageDataJSONSchema,
    audio: BasicModelUsageDataJSONSchema,
    audio_characters: BasicModelUsageDataJSONSchema,
  },
  { ref: 'VibeCodeUsageDataJSON' },
)

export type VibeCodeUsageDataJSON = Static<typeof VibeCodeUsageDataJSONSchema>

export const UsageOUTJSONSchema = Type.Object(
  {
    completion: BasicModelUsageDataJSONSchema,
    ocr: BasicModelUsageDataJSONSchema,
    connectors: BasicModelUsageDataJSONSchema,
    libraries_api: LibrariesAPIUsageDataJSONSchema,
    fine_tuning: FineTuningDataJSONSchema,
    audio: BasicModelUsageDataJSONSchema,
    audio_characters: BasicModelUsageDataJSONSchema,
    audio_agents: BasicModelUsageDataJSONSchema,
    vibe_usage: Type.Number({
      description: 'Legacy Vibe usage field. Always 0; use the Vibe usage API instead.',
    }),
    vibe_code: VibeCodeUsageDataJSONSchema,
    chat: BasicModelUsageDataJSONSchema,
    date: Type.String({ format: 'date-time', description: 'Reference date for the usage period.' }),
    previous_month: Type.Union([Type.String(), Type.Null()], {
      description: 'Previous month in the usage report.',
    }),
    next_month: Type.Union([Type.String(), Type.Null()], {
      description: 'Next month in the usage report.',
    }),
    start_date: Type.String({ format: 'date-time', description: 'Start of the usage period.' }),
    end_date: Type.String({ format: 'date-time', description: 'End of the usage period.' }),
    currency: Type.Union([Type.String(), Type.Null()], {
      description: 'Currency used for usage prices.',
    }),
    currency_symbol: Type.Union([Type.String(), Type.Null()], {
      description: 'Currency symbol used for usage prices.',
    }),
    prices: Type.Union([Type.Array(PriceDataSchema), Type.Null()], {
      description: 'Prices used to calculate usage amounts.',
    }),
  },
  { ref: 'UsageOUTJSON' },
)

export type UsageOUTJSON = Static<typeof UsageOUTJSONSchema>

export const TargetTypeSchema = Type.Union(
  [
    Type.Literal('USER'),
    Type.Literal('USER_GROUP'),
    Type.Literal('ORGANIZATION'),
    Type.Literal('ENTERPRISE_ACCOUNT'),
    Type.Literal('WORKSPACE'),
    Type.Literal('API_KEY'),
    Type.Literal('ADMIN_API_KEY'),
    Type.Literal('API_KEY_POLICY'),
    Type.Literal('SERVICE_ACCOUNT'),
    Type.Literal('AGENT'),
    Type.Literal('SKILL'),
    Type.Literal('PLUGIN'),
    Type.Literal('PROMPT'),
    Type.Literal('KNOWLEDGE_BASE'),
    Type.Literal('CUSTOM_VOICE'),
    Type.Literal('CAPABILITY_REGISTRY'),
    Type.Literal('CAPABILITY'),
    Type.Literal('DATASET'),
    Type.Literal('FINE_TUNING_JOB'),
    Type.Literal('BATCH_JOB'),
    Type.Literal('DATA_CAPTURE_EXTRACT_JOB'),
    Type.Literal('LE_CHAT_CONVERSATION'),
    Type.Literal('LE_CHAT_MEMORIES'),
    Type.Literal('LE_CHAT_FLASH_ANSWERS'),
    Type.Literal('LE_CHAT_LOCALISATION'),
    Type.Literal('LE_CHAT_DATA'),
    Type.Literal('INVOICE'),
    Type.Literal('WALLET'),
    Type.Literal('MONTHLY_LIMIT'),
    Type.Literal('WORKSPACE_MONTHLY_LIMIT'),
    Type.Literal('SPENDING_LIMIT'),
    Type.Literal('SHARED_BUDGET'),
    Type.Literal('AUTO_RECHARGE'),
    Type.Literal('PAYMENT_METHOD'),
    Type.Literal('SUBSCRIPTION'),
    Type.Literal('BILLING_INFO'),
    Type.Literal('LIBRARY'),
    Type.Literal('LIBRARY_DOCUMENT'),
    Type.Literal('INTEGRATION'),
    Type.Literal('CONNECTORS_GATEWAY'),
    Type.Literal('CONNECTORS_DEBUGGER'),
    Type.Literal('FEATURE_PERMISSION'),
    Type.Literal('SECRET_STORE_ENTRY'),
    Type.Literal('CRAWLER_CONFIG'),
    Type.Literal('WEB_SEARCH_FILTER'),
    Type.Literal('WEB_FILTERS'),
    Type.Literal('SHARED_RESOURCE'),
    Type.Literal('RATE_LIMIT_RULE'),
    Type.Literal('APP'),
    Type.Literal('DEPLOYMENT'),
    Type.Literal('DOMAIN'),
    Type.Literal('PERSISTENT_VOLUME'),
    Type.Literal('SECRET'),
    Type.Literal('SERVICE'),
    Type.Literal('TRUSTED_ISSUER'),
    Type.Literal('WORKFLOW'),
    Type.Literal('SCHEDULE'),
    Type.Literal('OBSERVABILITY_DESTINATION'),
  ],
  { ref: 'TargetType' },
)

export type TargetType = Static<typeof TargetTypeSchema>

export const AuditLogEventTypeSchema = Type.Union(
  [
    Type.Literal('user.create'),
    Type.Literal('user.delete'),
    Type.Literal('user.log_in'),
    Type.Literal('user.info.update'),
    Type.Literal('user.password.update'),
    Type.Literal('user.phone_number.verify'),
    Type.Literal('user.deactivate'),
    Type.Literal('user.reactivate'),
    Type.Literal('user.organization.leave'),
    Type.Literal('user.organization.role.update'),
    Type.Literal('user.organization.delete'),
    Type.Literal('user.organization.join'),
    Type.Literal('organization.create'),
    Type.Literal('organization.delete'),
    Type.Literal('organization.update'),
    Type.Literal('organization.members.export'),
    Type.Literal('organization.invite.send'),
    Type.Literal('organization.invite.resend'),
    Type.Literal('organization.invite.accepted'),
    Type.Literal('organization.invite.revoked'),
    Type.Literal('organization.join_by_email_domain'),
    Type.Literal('organization.domain_verification.disable'),
    Type.Literal('organization.domain_verification.enable'),
    Type.Literal('organization.email_domain_authentication.enable'),
    Type.Literal('organization.email_domain_authentication.disable'),
    Type.Literal('organization.saml_authentication.enable'),
    Type.Literal('organization.saml_authentication.disable'),
    Type.Literal('organization.saml_authentication.sso_user_provisioning.update'),
    Type.Literal('organization.scim_sync.trigger'),
    Type.Literal('organization.scim.secret.rotate'),
    Type.Literal('organization.seat_auto_assign.enable'),
    Type.Literal('organization.seat_auto_assign.disable'),
    Type.Literal('organization.kind.update'),
    Type.Literal('organization.sso_seat_auto_assign.enable'),
    Type.Literal('organization.sso_seat_auto_assign.disable'),
    Type.Literal('workspace.create'),
    Type.Literal('workspace.update'),
    Type.Literal('workspace.delete'),
    Type.Literal('workspace.members.export'),
    Type.Literal('workspace.member.add'),
    Type.Literal('workspace.member.remove'),
    Type.Literal('workspace.member.role.update'),
    Type.Literal('user_group.create'),
    Type.Literal('user_group.update'),
    Type.Literal('user_group.delete'),
    Type.Literal('user_group.member.add'),
    Type.Literal('user_group.member.remove'),
    Type.Literal('user_group.workspace.provision'),
    Type.Literal('user_group.workspace.deprovision'),
    Type.Literal('user_group.workspace.update'),
    Type.Literal('enterprise_account.user.added'),
    Type.Literal('enterprise_account.user.removed'),
    Type.Literal('billing.information.updated'),
    Type.Literal('billing.payment_method.added'),
    Type.Literal('billing.payment_method.removed'),
    Type.Literal('billing.payment_method.default_changed'),
    Type.Literal('billing.invoice.retried'),
    Type.Literal('billing.subscription.subscribe'),
    Type.Literal('billing.subscription.unsubscribe'),
    Type.Literal('billing.subscription.cancel_unsubscribe'),
    Type.Literal('billing.subscription.add_seats'),
    Type.Literal('billing.subscription.remove_seats'),
    Type.Literal('billing.subscription.termination_date.updated'),
    Type.Literal('billing.credits.added'),
    Type.Literal('billing.gift_code.used'),
    Type.Literal('billing.credit_coupon.used'),
    Type.Literal('billing.subscription_coupon.used'),
    Type.Literal('billing.monthly_limit.updated'),
    Type.Literal('billing.workspace_monthly_limit.updated'),
    Type.Literal('billing.shared_budget_override.updated'),
    Type.Literal('billing.spending_limit.created'),
    Type.Literal('billing.spending_limit.updated'),
    Type.Literal('billing.spending_limit.deleted'),
    Type.Literal('billing.auto_recharge.updated'),
    Type.Literal('billing.seat.grant'),
    Type.Literal('billing.seat.revoke'),
    Type.Literal('billing.priority_service_tier.updated'),
    Type.Literal('billing.priority_service_tier.removed'),
    Type.Literal('le_chat.conversation.created'),
    Type.Literal('le_chat.temporary_conversation.created'),
    Type.Literal('le_chat.temporary_conversation.converted'),
    Type.Literal('le_chat.conversation.deleted'),
    Type.Literal('le_chat.conversation_batch.deleted'),
    Type.Literal('le_chat.conversation.public_sharing.enabled'),
    Type.Literal('le_chat.conversation.public_sharing.disabled'),
    Type.Literal('le_chat.flash_answers.enabled'),
    Type.Literal('le_chat.flash_answers.disabled'),
    Type.Literal('le_chat.localisation_sharing.enabled'),
    Type.Literal('le_chat.localisation_sharing.disabled'),
    Type.Literal('le_chat.memories.enabled'),
    Type.Literal('le_chat.memories.disabled'),
    Type.Literal('le_chat.data.training_enabled'),
    Type.Literal('le_chat.data.training_disabled'),
    Type.Literal('le_chat.actions.external_link'),
    Type.Literal('admin_api_key.created'),
    Type.Literal('admin_api_key.delete'),
    Type.Literal('api_key.create'),
    Type.Literal('api_key.rotate'),
    Type.Literal('api_key.delete'),
    Type.Literal('api_key.expiration.update'),
    Type.Literal('api_key_policy.update'),
    Type.Literal('secret_store.entry.create'),
    Type.Literal('secret_store.entry.update'),
    Type.Literal('secret_store.entry.delete'),
    Type.Literal('service_account.create'),
    Type.Literal('service_account.update'),
    Type.Literal('service_account.delete'),
    Type.Literal('service_account.client_secret.create'),
    Type.Literal('service_account.client_secret.delete'),
    Type.Literal('service_account.roles.set'),
    Type.Literal('workload_identity.credential_registration.create'),
    Type.Literal('workload_identity.credential.create'),
    Type.Literal('trusted_issuer.create'),
    Type.Literal('trusted_issuer.update'),
    Type.Literal('trusted_issuer.delete'),
    Type.Literal('agent.create'),
    Type.Literal('agent.delete'),
    Type.Literal('agent.update'),
    Type.Literal('skill.create'),
    Type.Literal('skill.delete'),
    Type.Literal('skill.enable'),
    Type.Literal('skill.disable'),
    Type.Literal('skill.update'),
    Type.Literal('skill.share'),
    Type.Literal('skill.unshare'),
    Type.Literal('skill.load'),
    Type.Literal('skill.force_load'),
    Type.Literal('skill.version.create'),
    Type.Literal('plugin.create'),
    Type.Literal('plugin.update'),
    Type.Literal('plugin.delete'),
    Type.Literal('prompt.create'),
    Type.Literal('prompt.delete'),
    Type.Literal('prompt.update'),
    Type.Literal('prompt.version.create'),
    Type.Literal('knowledge_base.create'),
    Type.Literal('knowledge_base.delete'),
    Type.Literal('knowledge_base.update'),
    Type.Literal('knowledge_base.load'),
    Type.Literal('knowledge_base.version.create'),
    Type.Literal('custom_voice.create'),
    Type.Literal('custom_voice.update'),
    Type.Literal('custom_voice.delete'),
    Type.Literal('capability_registry.create'),
    Type.Literal('capability_registry.default_workspace_access.enable'),
    Type.Literal('capability_registry.default_workspace_access.disable'),
    Type.Literal('capability_registry.workspace_access.enable'),
    Type.Literal('capability_registry.workspace_access.disable'),
    Type.Literal('capability_registry.workspace_access.remove'),
    Type.Literal('capability.version.create'),
    Type.Literal('capability.version.disable'),
    Type.Literal('capability.version.enable'),
    Type.Literal('capability.disable'),
    Type.Literal('capability.enable'),
    Type.Literal('feature_permission.override.created'),
    Type.Literal('feature_permission.override.deleted'),
    Type.Literal('resource.share'),
    Type.Literal('resource.unshare'),
    Type.Literal('la_plateforme.training.enabled'),
    Type.Literal('la_plateforme.training.disabled'),
    Type.Literal('cloud_runtime.app.created'),
    Type.Literal('cloud_runtime.app.updated'),
    Type.Literal('cloud_runtime.app.deleted'),
    Type.Literal('cloud_runtime.app.paused'),
    Type.Literal('cloud_runtime.app.resumed'),
    Type.Literal('cloud_runtime.deployment.created'),
    Type.Literal('cloud_runtime.deployment.succeeded'),
    Type.Literal('cloud_runtime.deployment.canceled'),
    Type.Literal('cloud_runtime.deployment.stopped'),
    Type.Literal('cloud_runtime.deployment.failed'),
    Type.Literal('cloud_runtime.deployment.autoscaled'),
    Type.Literal('cloud_runtime.domain.created'),
    Type.Literal('cloud_runtime.domain.updated'),
    Type.Literal('cloud_runtime.domain.deleted'),
    Type.Literal('cloud_runtime.secret.created'),
    Type.Literal('cloud_runtime.secret.updated'),
    Type.Literal('cloud_runtime.secret.deleted'),
    Type.Literal('cloud_runtime.service.created'),
    Type.Literal('cloud_runtime.service.paused'),
    Type.Literal('cloud_runtime.service.resumed'),
    Type.Literal('cloud_runtime.service.deleted'),
    Type.Literal('cloud_runtime.service.manually_scaled'),
    Type.Literal('cloud_runtime.service.manual_scaling_deleted'),
    Type.Literal('cloud_runtime.persistent_volume.created'),
    Type.Literal('cloud_runtime.persistent_volume.deleted'),
    Type.Literal('cloud_runtime.persistent_volume.attached'),
    Type.Literal('cloud_runtime.persistent_volume.detached'),
    Type.Literal('fine_tuning_job.create'),
    Type.Literal('fine_tuning_job.cancel'),
    Type.Literal('batch_job.create'),
    Type.Literal('batch_job.cancel'),
    Type.Literal('batch_job.delete'),
    Type.Literal('data_capture.extract_job.create'),
    Type.Literal('data_capture.extract_job.cancel'),
    Type.Literal('dataset.create'),
    Type.Literal('dataset.delete'),
    Type.Literal('library.create'),
    Type.Literal('library.delete'),
    Type.Literal('library.update'),
    Type.Literal('library.share'),
    Type.Literal('library.unshare'),
    Type.Literal('library.document.create'),
    Type.Literal('library.document.delete'),
    Type.Literal('library.document.bulk_delete'),
    Type.Literal('library.document.update'),
    Type.Literal('library.document.reprocess'),
    Type.Literal('integration.connected'),
    Type.Literal('integration.disconnected'),
    Type.Literal('indexing.workflow.completed'),
    Type.Literal('indexing.deleted'),
    Type.Literal('connection.admin.setup_index'),
    Type.Literal('connection.admin.deleted'),
    Type.Literal('integration.activated_for_org'),
    Type.Literal('integration.deactivated_for_org'),
    Type.Literal('integration.activated_for_workspace'),
    Type.Literal('integration.deactivated_for_workspace'),
    Type.Literal('integration.activated_for_user'),
    Type.Literal('integration.deactivated_for_user'),
    Type.Literal('integration.created'),
    Type.Literal('integration.updated'),
    Type.Literal('integration.deleted'),
    Type.Literal('integration.tool_called'),
    Type.Literal('integration.tool_activated'),
    Type.Literal('integration.tool_deactivated'),
    Type.Literal('integration.credentials.created_or_updated'),
    Type.Literal('integration.credentials.deleted'),
    Type.Literal('integration.credentials.revoked'),
    Type.Literal('integration.credentials.revocation_failed'),
    Type.Literal('integration.preferences.created_or_updated'),
    Type.Literal('integration.preferences.deleted'),
    Type.Literal('integration.authentication_method.created_or_updated'),
    Type.Literal('integration.connection.created'),
    Type.Literal('integration.shared'),
    Type.Literal('integration.unshared'),
    Type.Literal('connectors_gateway.tool_called'),
    Type.Literal('connectors_debugger.tool_called'),
    Type.Literal('crawler.config.create'),
    Type.Literal('crawler.config.update'),
    Type.Literal('crawler.config.delete'),
    Type.Literal('crawler.run.create'),
    Type.Literal('crawler.run.cancel'),
    Type.Literal('web_search.filter_config.update'),
    Type.Literal('web_search.filter_domain.add'),
    Type.Literal('web_search.filter_domain.remove'),
    Type.Literal('web_filters.config.update'),
    Type.Literal('web_filters.domain.add'),
    Type.Literal('web_filters.domain.remove'),
    Type.Literal('secrets_manager.secret.created'),
    Type.Literal('secrets_manager.secret.updated'),
    Type.Literal('secrets_manager.secret.revealed'),
    Type.Literal('secrets_manager.secret.metadata_updated'),
    Type.Literal('secrets_manager.secret.deleted'),
    Type.Literal('secrets_manager.secret.destroyed'),
    Type.Literal('secrets_manager.secret.version.deleted'),
    Type.Literal('secrets_manager.secret.version.restored'),
    Type.Literal('rate_limit.rule.create'),
    Type.Literal('rate_limit.rule.update'),
    Type.Literal('rate_limit.rule.delete'),
    Type.Literal('workflow.execution.started'),
    Type.Literal('workflow.execution.canceled'),
    Type.Literal('workflow.execution.terminated'),
    Type.Literal('workflow.execution.completed'),
    Type.Literal('workflow.execution.failed'),
    Type.Literal('workflow.execution.signal'),
    Type.Literal('workflow.execution.query'),
    Type.Literal('workflow.execution.update'),
    Type.Literal('workflow.worker.registered'),
    Type.Literal('workflow.schedule.created'),
    Type.Literal('workflow.schedule.updated'),
    Type.Literal('workflow.schedule.paused'),
    Type.Literal('workflow.schedule.resumed'),
    Type.Literal('workflow.schedule.deleted'),
    Type.Literal('workflow.schedule.triggered'),
    Type.Literal('workflow.archived'),
    Type.Literal('workflow.unarchived'),
    Type.Literal('workflow.deployment.authorized_credential.granted'),
    Type.Literal('workflow.deployment.authorized_credential.revoked'),
    Type.Literal('workflow.managed_deployment.created'),
    Type.Literal('workflow.managed_deployment.updated'),
    Type.Literal('workflow.managed_deployment.stopped'),
    Type.Literal('workflow.managed_deployment.started'),
    Type.Literal('workflow.managed_deployment.restarted'),
    Type.Literal('workflow.managed_deployment.deleted'),
    Type.Literal('workflow.managed_deployment.credential.provisioned'),
    Type.Literal('workflow.managed_deployment.credential.revoked'),
    Type.Literal('workflow.managed_deployment.status.changed'),
    Type.Literal('observability.destination.created'),
    Type.Literal('observability.destination.updated'),
    Type.Literal('observability.destination.deleted'),
  ],
  { ref: 'AuditLogEventType' },
)

export type AuditLogEventType = Static<typeof AuditLogEventTypeSchema>

export const AuditLogOutSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'Time when the audit log entry was created.',
    }),
    actor_type: ActorTypeSchema,
    actor_metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Details about who performed the action.',
    }),
    event_type: AuditLogEventTypeSchema,
    event_metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Details about the recorded action.',
    }),
    target_type: TargetTypeSchema,
    target_metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Details about the affected resource.',
    }),
    log_id: Type.Integer({ description: 'Audit log entry ID.' }),
    organization_uuid: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'Organization ID for the audit log entry.',
      }),
    ),
    workspace_uuid: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'Workspace ID for the audit log entry.',
      }),
    ),
  },
  { ref: 'AuditLogOut' },
)

export type AuditLogOut = Static<typeof AuditLogOutSchema>

export const AdminUserGroupOutSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'User group ID.' }),
    name: Type.String({
      maxLength: 255,
      description: 'Name of the user group.',
      examples: ['Engineering Team'],
    }),
    description: Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
      description: 'Optional description of the user group.',
      examples: ['Members of the platform engineering team'],
    }),
    externally_managed: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description: 'Whether the group is managed by an external system.',
      }),
    ),
    organization_role: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Organization role assigned to the group.',
      }),
    ),
  },
  { ref: 'AdminUserGroupOut' },
)

export type AdminUserGroupOut = Static<typeof AdminUserGroupOutSchema>

export const AdminUserGroupsOutSchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total number of user groups that match the request.' }),
    items: Type.Array(AdminUserGroupOutSchema, { description: 'User groups on this page.' }),
    page: Type.Integer({ description: 'Page number returned.' }),
    page_size: Type.Integer({ description: 'Maximum number of results per page.' }),
  },
  { ref: 'AdminUserGroupsOut' },
)

export type AdminUserGroupsOut = Static<typeof AdminUserGroupsOutSchema>

export const AdminUserGroupInSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 255,
      description: 'Name of the user group.',
      examples: ['Engineering Team'],
    }),
    description: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Optional description of the user group.',
        examples: ['Members of the platform engineering team'],
      }),
    ),
  },
  { ref: 'AdminUserGroupIn' },
)

export type AdminUserGroupIn = Static<typeof AdminUserGroupInSchema>

export const AdminProvisionGroupToWorkspaceInSchema = Type.Object(
  {
    user_group_uuid: Type.String({ format: 'uuid', description: 'User group ID to provision.' }),
    workspace_uuid: Type.String({
      format: 'uuid',
      description: 'Workspace ID where the group is provisioned.',
    }),
    workspace_role: Type.Optional(
      Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Type.Null()], {
        description:
          "Workspace role value to assign to the group. Mutually exclusive with 'workspace_role_name'.",
      }),
    ),
    workspace_role_name: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('user'),
            Type.Literal('dev'),
            Type.Literal('mistral_code_user'),
            Type.Literal('cloud_user'),
            Type.Literal('workspace_contributor'),
            Type.Literal('workspace_admin'),
          ]),
          Type.Null(),
        ],
        {
          description:
            "Workspace role name to assign to the group. Mutually exclusive with 'workspace_role'.",
        },
      ),
    ),
  },
  { ref: 'AdminProvisionGroupToWorkspaceIn' },
)

export type AdminProvisionGroupToWorkspaceIn = Static<typeof AdminProvisionGroupToWorkspaceInSchema>

export const AdminUpdateUserGroupInSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Updated name of the user group.',
        examples: ['Engineering Team'],
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description:
          'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
        examples: ['Members of the platform engineering team'],
      }),
    ),
  },
  { ref: 'AdminUpdateUserGroupIn' },
)

export type AdminUpdateUserGroupIn = Static<typeof AdminUpdateUserGroupInSchema>

export const AdminUserGroupMemberOutSchema = Type.Object(
  {
    user_uuid: Type.String({ format: 'uuid', description: 'User ID of the group member.' }),
    name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the group member.',
      examples: ['Alice Martin'],
    }),
    email: Type.Union([Type.String(), Type.Null()], {
      description: 'Email address of the group member.',
      examples: ['alice.martin@example.com'],
    }),
  },
  { ref: 'AdminUserGroupMemberOut' },
)

export type AdminUserGroupMemberOut = Static<typeof AdminUserGroupMemberOutSchema>

export const AdminUserGroupMembersOutSchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total number of group members that match the request.' }),
    members: Type.Array(AdminUserGroupMemberOutSchema, {
      description: 'Group members on this page.',
    }),
    page: Type.Integer({ description: 'Page number returned.' }),
    page_size: Type.Integer({ description: 'Maximum number of results per page.' }),
  },
  { ref: 'AdminUserGroupMembersOut' },
)

export type AdminUserGroupMembersOut = Static<typeof AdminUserGroupMembersOutSchema>

export const AdminAssignUsersToGroupInSchema = Type.Object(
  {
    user_uuids: Type.Array(Type.String({ format: 'uuid' }), {
      description: 'User IDs to add to the group.',
    }),
  },
  { ref: 'AdminAssignUsersToGroupIn' },
)

export type AdminAssignUsersToGroupIn = Static<typeof AdminAssignUsersToGroupInSchema>

export const WorkspaceRoleRefSchema = Type.Object(
  { name: Type.String(), uuid: Type.String({ format: 'uuid' }) },
  { ref: 'WorkspaceRoleRef' },
)

export type WorkspaceRoleRef = Static<typeof WorkspaceRoleRefSchema>

export const GroupWorkspaceAssignmentOutSchema = Type.Object(
  {
    roles: Type.Array(WorkspaceRoleRefSchema),
    role_uuid: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          'Deprecated: Workspace assignments now support multiple roles. This field only contains the UUID of the first entry in `roles`; use `roles` instead.',
        deprecated: true,
      }),
    ),
    role_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Deprecated: Workspace assignments now support multiple roles. This field only contains the name of the first entry in `roles`; use `roles` instead.',
        deprecated: true,
      }),
    ),
    workspace_uuid: Type.String({ format: 'uuid' }),
    workspace_name: Type.String({
      description: 'Name of the Workspace.',
      examples: ['Product Team'],
    }),
    created: Type.String({ format: 'date-time' }),
  },
  { ref: 'GroupWorkspaceAssignmentOut' },
)

export type GroupWorkspaceAssignmentOut = Static<typeof GroupWorkspaceAssignmentOutSchema>

export const GroupWorkspaceAssignmentsOutSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of Workspace assignments that match the request.',
    }),
    items: Type.Array(GroupWorkspaceAssignmentOutSchema, {
      description: 'Workspace assignments on this page.',
    }),
    page: Type.Integer({ description: 'Page number returned.' }),
    page_size: Type.Integer({ description: 'Maximum number of results per page.' }),
  },
  { ref: 'GroupWorkspaceAssignmentsOut' },
)

export type GroupWorkspaceAssignmentsOut = Static<typeof GroupWorkspaceAssignmentsOutSchema>

export const AdminAssignGroupToWorkspaceInSchema = Type.Object(
  {
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema]), {
            minItems: 1,
          }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role: Type.Optional(
      Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Type.Null()], {
        description: "Deprecated single role value. Use 'role_names' instead.",
        deprecated: true,
      }),
    ),
    workspace_uuid: Type.String({ format: 'uuid' }),
  },
  { ref: 'AdminAssignGroupToWorkspaceIn' },
)

export type AdminAssignGroupToWorkspaceIn = Static<typeof AdminAssignGroupToWorkspaceInSchema>

export const AdminUpdateGroupWorkspaceAssignmentInSchema = Type.Object(
  {
    add_roles: Type.Optional(
      Type.Union([Type.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), Type.Null()], {
        description:
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        examples: [['48436751-ee56-44bd-8a2d-712233977821']],
      }),
    ),
    add_role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        {
          description:
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
          examples: [['user']],
        },
      ),
    ),
    remove_roles: Type.Optional(
      Type.Union([Type.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), Type.Null()], {
        description:
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
      }),
    ),
    remove_role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        {
          description:
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
          examples: [['dev']],
        },
      ),
    ),
    role_names: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('dev'),
              Type.Literal('mistral_code_user'),
              Type.Literal('cloud_user'),
              Type.Literal('workspace_contributor'),
              Type.Literal('workspace_admin'),
            ]),
            { minItems: 1 },
          ),
          Type.Null(),
        ],
        { description: "Simplified role names to assign. Mutually exclusive with 'roles'." },
      ),
    ),
    roles: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema]), {
            minItems: 1,
          }),
          Type.Null(),
        ],
        { description: "Role values to assign. Mutually exclusive with 'role_names'." },
      ),
    ),
    role: Type.Optional(
      Type.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Type.Null()], {
        description: "Deprecated single role value. Use 'role_names' instead.",
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AdminUpdateGroupWorkspaceAssignmentIn',
    description: "Either set the group's roles on the Workspace, or add and remove some of them.",
  },
)

export type AdminUpdateGroupWorkspaceAssignmentIn = Static<
  typeof AdminUpdateGroupWorkspaceAssignmentInSchema
>

export const AdminUpdateUserGroupOrganizationRoleInSchema = Type.Object(
  {
    organization_role: Type.Union(
      [
        Type.Union([
          Type.Literal('member'),
          Type.Literal('billing_manager'),
          Type.Literal('organization_admin'),
        ]),
        UserRoleSchema,
        StaticOrganizationRolesSchema,
      ],
      {
        description:
          'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
      },
    ),
  },
  { ref: 'AdminUpdateUserGroupOrganizationRoleIn' },
)

export type AdminUpdateUserGroupOrganizationRoleIn = Static<
  typeof AdminUpdateUserGroupOrganizationRoleInSchema
>

export const ActionAvailableSchema = Type.Object(
  { status: Type.Optional(Type.Literal('available', { default: 'available' })) },
  { ref: 'ActionAvailable', description: 'The viewer may perform the action on the resource.' },
)

export type ActionAvailable = Static<typeof ActionAvailableSchema>

export const RotateUnavailableReasonSchema = Type.Union(
  [Type.Literal('unsupported_scope'), Type.Literal('key_expired'), Type.Literal('not_allowed')],
  {
    ref: 'RotateUnavailableReason',
    description:
      'Machine-readable reason why an API key cannot be rotated.\n\nThis is the single field shared across services to describe rotation eligibility. An absent\nreason (None) means the key can be rotated; any value means it cannot, and identifies why so\nconsumers (e.g. the dashboard rotate button) can show an appropriate message without hardcoding\nthe rules. Consumers should treat unknown values as "rotation unavailable".\n\nKey-state reasons depend on the key\'s own state (e.g. expiry) and are determined where the key\nlives, e.g. Albe. Permission-based reasons are request-scoped (they depend on who is asking) and can\nonly be determined where the acting user is known, e.g. the dashboard. When both apply, the\nkey-state reason wins.',
  },
)

export type RotateUnavailableReason = Static<typeof RotateUnavailableReasonSchema>

export const ActionUnavailableRotateUnavailableReasonSchema = Type.Object(
  {
    status: Type.Optional(Type.Literal('unavailable', { default: 'unavailable' })),
    reason: Type.Optional(Type.Union([RotateUnavailableReasonSchema, Type.Null()])),
  },
  { ref: 'ActionUnavailable_RotateUnavailableReason_' },
)

export type ActionUnavailableRotateUnavailableReason = Static<
  typeof ActionUnavailableRotateUnavailableReasonSchema
>

export const DeleteUnavailableReasonSchema = Type.Literal('not_allowed', {
  ref: 'DeleteUnavailableReason',
  description:
    'Machine-readable reason why an API key cannot be deleted.\n\nDeletion eligibility currently turns on a single request-scoped permission: whether the acting\nuser may delete (archive) the key. The reason is therefore determined where the acting user is\nknown (e.g. the dashboard), not from the key\'s scope or state. Consumers should treat unknown\nvalues as "delete unavailable".',
})

export type DeleteUnavailableReason = Static<typeof DeleteUnavailableReasonSchema>

export const ActionUnavailableDeleteUnavailableReasonSchema = Type.Object(
  {
    status: Type.Optional(Type.Literal('unavailable', { default: 'unavailable' })),
    reason: Type.Optional(Type.Union([DeleteUnavailableReasonSchema, Type.Null()])),
  },
  { ref: 'ActionUnavailable_DeleteUnavailableReason_' },
)

export type ActionUnavailableDeleteUnavailableReason = Static<
  typeof ActionUnavailableDeleteUnavailableReasonSchema
>

export const APIKeyActionsSchema = Type.Object(
  {
    rotate: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([
            ActionAvailableSchema,
            Type.Object({ status: Type.Literal('available') }),
          ]),
          Type.Intersect([
            ActionUnavailableRotateUnavailableReasonSchema,
            Type.Object({ status: Type.Literal('unavailable') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
    delete: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([
            ActionAvailableSchema,
            Type.Object({ status: Type.Literal('available') }),
          ]),
          Type.Intersect([
            ActionUnavailableDeleteUnavailableReasonSchema,
            Type.Object({ status: Type.Literal('unavailable') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'APIKeyActions',
    description:
      'Per-action availability for an API key, keyed by action name.\n\nThis is the generic, reusable shape for surfacing what a viewer may do with a resource on\nget/list endpoints: each action maps to a value that is either available or unavailable with an\noptional reason code. Add fields here as more actions are exposed.\n\nEvery action is opt-in: fields default to ``None`` (the action is absent), and an absent action\nmeans "unavailable, with no specified reason". An action is only available when a producer\nexplicitly sets it to ``ActionAvailable``. This keeps permissions opt-in rather than opt-out, so\nforgetting to populate an action can never accidentally expose it.',
  },
)

export type APIKeyActions = Static<typeof APIKeyActionsSchema>

export const APIKeyProductSchema = Type.Union(
  [Type.Literal('API'), Type.Literal('Mistral Code'), Type.Literal('Vibe')],
  { ref: 'APIKeyProduct' },
)

export type APIKeyProduct = Static<typeof APIKeyProductSchema>

export const APIKeyExtendedOUTSchema = Type.Object(
  {
    key_id: Type.String({ format: 'uuid', description: 'API key ID.' }),
    key: Type.Union([Type.String(), Type.Null()], {
      description: 'Plaintext API key value. Only returned at creation time.',
      examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'],
    }),
    name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the API key.',
      examples: ['Production API Key'],
    }),
    hidden_key: Type.String({
      description: 'Masked API key value for display.',
      examples: ['HQSx...Ug6Y'],
    }),
    created_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'Time when the API key was created.',
    }),
    expiration_date: Type.Union([Type.String({ format: 'date' }), Type.Null()], {
      description: 'Date when the API key expires.',
    }),
    actions: APIKeyActionsSchema,
    workspace_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
      description: 'Workspace ID for the API key.',
    }),
    workspace_name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the Workspace for the API key.',
      examples: ['Product Team'],
    }),
    created_by: Type.Union([Type.String(), Type.Null()], {
      description: 'User or API key that created this API key.',
      examples: ['alice.martin@example.com'],
    }),
    user_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description: 'ID of the user who owns the API key. Null for keys not owned by a user.',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    ),
    service_account_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          'ID of the service account that owns the API key. Null for keys not owned by a service account.',
        examples: ['6d3f9a1c-2b7e-4c8a-9f10-1a2b3c4d5e6f'],
      }),
    ),
    product: Type.Union([APIKeyProductSchema, Type.Null()], {
      description: 'Product the API key belongs to.',
    }),
    last_used: Type.Union([Type.String({ format: 'date' }), Type.Null()], {
      description: 'Date when the API key was last used.',
    }),
    can_delete: Type.Union([Type.Boolean(), Type.Null()], {
      description: 'Whether you can delete this API key.',
    }),
  },
  { ref: 'APIKeyExtendedOUT' },
)

export type APIKeyExtendedOUT = Static<typeof APIKeyExtendedOUTSchema>

export const APIKeysExtendedOUTSchema = Type.Object(
  { keys: Type.Array(APIKeyExtendedOUTSchema, { description: 'API keys for the Organization.' }) },
  { ref: 'APIKeysExtendedOUT' },
)

export type APIKeysExtendedOUT = Static<typeof APIKeysExtendedOUTSchema>

export const APIKeyOUTSchema = Type.Object(
  {
    key_id: Type.String({ format: 'uuid', description: 'API key ID.' }),
    key: Type.Union([Type.String(), Type.Null()], {
      description: 'Plaintext API key value. Only returned at creation time.',
      examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'],
    }),
    name: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the API key.',
      examples: ['Production API Key'],
    }),
    hidden_key: Type.String({
      description: 'Masked API key value for display.',
      examples: ['HQSx...Ug6Y'],
    }),
    created_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'Time when the API key was created.',
    }),
    expiration_date: Type.Union([Type.String({ format: 'date' }), Type.Null()], {
      description: 'Date when the API key expires.',
    }),
    actions: APIKeyActionsSchema,
  },
  { ref: 'APIKeyOUT' },
)

export type APIKeyOUT = Static<typeof APIKeyOUTSchema>

export const AdminCreateAPIKeyINSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Optional name for the API key.',
        examples: ['Production API Key'],
      }),
    ),
    expiration: Type.Optional(
      Type.Union([Type.String({ format: 'date' }), Type.Null()], {
        description: 'Date when the API key should expire.',
      }),
    ),
    workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID for the API key.' }),
    user_id: Type.String({
      format: 'uuid',
      description: 'ID of the user the API key is created for.',
    }),
  },
  { ref: 'AdminCreateAPIKeyIN' },
)

export type AdminCreateAPIKeyIN = Static<typeof AdminCreateAPIKeyINSchema>

export const DeleteAPIKeyOUTSchema = Type.Object(
  {
    detail: Type.String({
      description: 'API key deletion result message.',
      examples: ['API key deleted successfully'],
    }),
  },
  { ref: 'DeleteAPIKeyOUT' },
)

export type DeleteAPIKeyOUT = Static<typeof DeleteAPIKeyOUTSchema>

export const AdminScimSyncTriggerOUTSchema = Type.Object(
  {
    run_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the created SCIM synchronization run.',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
    }),
  },
  { ref: 'AdminScimSyncTriggerOUT' },
)

export type AdminScimSyncTriggerOUT = Static<typeof AdminScimSyncTriggerOUTSchema>

export const ScimSyncRunStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCESS'),
    Type.Literal('SKIPPED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ScimSyncRunStatus' },
)

export type ScimSyncRunStatus = Static<typeof ScimSyncRunStatusSchema>

export const AdminScimSyncActiveRunOUTSchema = Type.Object(
  {
    run_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the already active SCIM synchronization run.',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
    }),
    status: ScimSyncRunStatusSchema,
  },
  { ref: 'AdminScimSyncActiveRunOUT' },
)

export type AdminScimSyncActiveRunOUT = Static<typeof AdminScimSyncActiveRunOUTSchema>

export const AdminScimSyncConfigSchema = Type.Object(
  {
    delete_missing_groups: Type.Optional(
      Type.Boolean({
        description: 'Delete Organization groups that are absent from the SCIM provider.',
        examples: [false],
        default: false,
      }),
    ),
    deprovision_users: Type.Optional(
      Type.Boolean({
        description:
          'Remove Organization users that are inactive or absent from the SCIM provider.',
        examples: [false],
        default: false,
      }),
    ),
    sync_users: Type.Boolean({
      description: 'Add users found in the SCIM provider to the Organization.',
      examples: [true],
    }),
    sync_groups: Type.Boolean({
      description: 'Synchronize group metadata from the SCIM provider.',
      examples: [true],
    }),
    sync_memberships: Type.Boolean({
      description: 'Synchronize additions and removals of users in SCIM groups.',
      examples: [true],
    }),
  },
  { ref: 'AdminScimSyncConfig' },
)

export type AdminScimSyncConfig = Static<typeof AdminScimSyncConfigSchema>

export const AdminScimSyncTriggerINSchema = Type.Object(
  {
    dry_run: Type.Optional(
      Type.Boolean({
        description: 'Preview all synchronization changes without applying them.',
        examples: [true],
        default: true,
      }),
    ),
    sync_config: Type.Optional(
      Type.Union([AdminScimSyncConfigSchema, Type.Null()], {
        description:
          'Categories to synchronize. Required when dry_run is false; ignored for dry runs.',
        examples: [
          {
            delete_missing_groups: false,
            deprovision_users: false,
            sync_groups: true,
            sync_memberships: true,
            sync_users: true,
          },
        ],
      }),
    ),
  },
  { ref: 'AdminScimSyncTriggerIN' },
)

export type AdminScimSyncTriggerIN = Static<typeof AdminScimSyncTriggerINSchema>

export const ScimSyncUserRefOutSchema = Type.Object(
  {
    uuid: Type.String({ examples: ['11111111-1111-4111-8111-000000000001'] }),
    userName: Type.Optional(Type.String({ examples: ['ada@example.com'] })),
  },
  { ref: 'ScimSyncUserRefOut' },
)

export type ScimSyncUserRefOut = Static<typeof ScimSyncUserRefOutSchema>

export const ScimSyncUserActionOutSchema = Type.Object(
  { user: ScimSyncUserRefOutSchema },
  { ref: 'ScimSyncUserActionOut' },
)

export type ScimSyncUserActionOut = Static<typeof ScimSyncUserActionOutSchema>

export const ScimSyncUsersSummaryOutSchema = Type.Object(
  {
    provision: Type.Array(ScimSyncUserActionOutSchema),
    deprovision: Type.Array(ScimSyncUserActionOutSchema),
  },
  { ref: 'ScimSyncUsersSummaryOut' },
)

export type ScimSyncUsersSummaryOut = Static<typeof ScimSyncUsersSummaryOutSchema>

export const ScimSyncGroupRefOutSchema = Type.Object(
  {
    uuid: Type.String({ examples: ['33333333-3333-4333-8333-000000000001'] }),
    groupName: Type.String({ examples: ['Platform Team'] }),
  },
  { ref: 'ScimSyncGroupRefOut' },
)

export type ScimSyncGroupRefOut = Static<typeof ScimSyncGroupRefOutSchema>

export const ScimSyncGroupActionOutSchema = Type.Object(
  { group: ScimSyncGroupRefOutSchema },
  { ref: 'ScimSyncGroupActionOut' },
)

export type ScimSyncGroupActionOut = Static<typeof ScimSyncGroupActionOutSchema>

export const ScimSyncGroupUpdateActionOutSchema = Type.Object(
  {
    group: ScimSyncGroupRefOutSchema,
    previous_groupName: Type.String({ examples: ['Platform Engineering'] }),
  },
  { ref: 'ScimSyncGroupUpdateActionOut' },
)

export type ScimSyncGroupUpdateActionOut = Static<typeof ScimSyncGroupUpdateActionOutSchema>

export const ScimSyncGroupsSummaryOutSchema = Type.Object(
  {
    create: Type.Array(ScimSyncGroupActionOutSchema),
    update: Type.Array(ScimSyncGroupUpdateActionOutSchema),
    delete: Type.Array(ScimSyncGroupActionOutSchema),
  },
  { ref: 'ScimSyncGroupsSummaryOut' },
)

export type ScimSyncGroupsSummaryOut = Static<typeof ScimSyncGroupsSummaryOutSchema>

export const ScimSyncMembershipActionOutSchema = Type.Object(
  {
    group: ScimSyncGroupRefOutSchema,
    users_added: Type.Array(ScimSyncUserRefOutSchema),
    users_removed: Type.Array(ScimSyncUserRefOutSchema),
  },
  { ref: 'ScimSyncMembershipActionOut' },
)

export type ScimSyncMembershipActionOut = Static<typeof ScimSyncMembershipActionOutSchema>

export const ScimSyncSummaryOutSchema = Type.Object(
  {
    users: ScimSyncUsersSummaryOutSchema,
    groups: ScimSyncGroupsSummaryOutSchema,
    memberships: Type.Array(ScimSyncMembershipActionOutSchema),
  },
  { ref: 'ScimSyncSummaryOut' },
)

export type ScimSyncSummaryOut = Static<typeof ScimSyncSummaryOutSchema>

export const AdminScimSyncRunOUTSchema = Type.Object(
  {
    run_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the SCIM synchronization run.',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
    }),
    status: ScimSyncRunStatusSchema,
    dry_run: Type.Boolean({
      description: 'Whether the run only previewed changes.',
      examples: [true],
    }),
    sync_config: Type.Union([AdminScimSyncConfigSchema, Type.Null()], {
      description: 'Categories selected for this synchronization run.',
      examples: [
        {
          delete_missing_groups: true,
          deprovision_users: true,
          sync_groups: true,
          sync_memberships: true,
          sync_users: true,
        },
      ],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Time at which the synchronization run was created.',
      examples: ['2026-07-28T10:00:00Z'],
    }),
    started_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'Time at which processing started, if it has started.',
      examples: ['2026-07-28T10:00:01Z'],
    }),
    finished_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'Time at which processing finished, if it has finished.',
      examples: ['2026-07-28T10:00:05Z'],
    }),
    summary: Type.Union([ScimSyncSummaryOutSchema, Type.Null()], {
      description: 'Preview or result summary, available after the synchronization plan is built.',
    }),
    error_message: Type.Union([Type.String(), Type.Null()], {
      description: 'Failure detail when the synchronization run could not complete.',
    }),
  },
  { ref: 'AdminScimSyncRunOUT' },
)

export type AdminScimSyncRunOUT = Static<typeof AdminScimSyncRunOUTSchema>

export const VibeActiveUsersStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    nb_active_users_total: Type.Integer({ examples: [148] }),
    nb_active_users_cli: Type.Integer({ examples: [96] }),
    nb_active_users_acp: Type.Integer({ examples: [40] }),
    nb_active_users_programmatic: Type.Integer({ examples: [12] }),
  },
  { ref: 'VibeActiveUsersStat' },
)

export type VibeActiveUsersStat = Static<typeof VibeActiveUsersStatSchema>

export const VibeConsumedTokensStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    model: Type.String({ examples: ['codestral-latest'] }),
    cached_tokens: Type.Integer({ examples: [128000] }),
    input_tokens: Type.Integer({ examples: [512000] }),
    output_tokens: Type.Integer({ examples: [98000] }),
  },
  { ref: 'VibeConsumedTokensStat' },
)

export type VibeConsumedTokensStat = Static<typeof VibeConsumedTokensStatSchema>

export const VibeNextEditActiveUsersStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    nb_active_users: Type.Integer({ examples: [87] }),
  },
  { ref: 'VibeNextEditActiveUsersStat' },
)

export type VibeNextEditActiveUsersStat = Static<typeof VibeNextEditActiveUsersStatSchema>

export const VibeNextEditModifiedLOCStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    lines_inserted: Type.Integer({ examples: [4200] }),
    lines_deleted: Type.Integer({ examples: [1800] }),
    lines_unchanged: Type.Integer({ examples: [12000] }),
    lines_total: Type.Integer({ examples: [18000] }),
  },
  { ref: 'VibeNextEditModifiedLOCStat' },
)

export type VibeNextEditModifiedLOCStat = Static<typeof VibeNextEditModifiedLOCStatSchema>

export const VibeNextEditSuggestionStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    total_suggestions: Type.Integer({ examples: [5400] }),
    outcome_accepted: Type.Integer({ examples: [3100] }),
    outcome_rejected: Type.Integer({ examples: [1500] }),
    outcome_timeout: Type.Integer({ examples: [400] }),
    outcome_aborted: Type.Integer({ examples: [250] }),
    outcome_dismissed: Type.Integer({ examples: [150] }),
    force_generated_true: Type.Integer({ examples: [900] }),
    force_generated_false: Type.Integer({ examples: [4500] }),
    surface_widget: Type.Integer({ examples: [2000] }),
    surface_ghost_text: Type.Integer({ examples: [3400] }),
  },
  { ref: 'VibeNextEditSuggestionStat' },
)

export type VibeNextEditSuggestionStat = Static<typeof VibeNextEditSuggestionStatSchema>

export const VibeOrganizationStatsOUTSchema = Type.Object(
  {
    start_time: Type.Integer({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
    end_time: Type.Integer({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
    next_edit_suggestions: Type.Array(VibeNextEditSuggestionStatSchema),
    next_edit_active_users: Type.Array(VibeNextEditActiveUsersStatSchema),
    next_edit_modified_loc: Type.Array(VibeNextEditModifiedLOCStatSchema),
  },
  { ref: 'VibeOrganizationStatsOUT' },
)

export type VibeOrganizationStatsOUT = Static<typeof VibeOrganizationStatsOUTSchema>

export const VibeSessionDurationStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    total_duration_hours: Type.Number({ examples: [214.5] }),
  },
  { ref: 'VibeSessionDurationStat' },
)

export type VibeSessionDurationStat = Static<typeof VibeSessionDurationStatSchema>

export const VibeSessionStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    nb_sessions: Type.Integer({ examples: [342] }),
    nb_sessions_cli: Type.Integer({ examples: [210] }),
    nb_sessions_acp: Type.Integer({ examples: [98] }),
    nb_sessions_programmatic: Type.Integer({ examples: [34] }),
  },
  { ref: 'VibeSessionStat' },
)

export type VibeSessionStat = Static<typeof VibeSessionStatSchema>

export const VibeToolCallsByNameStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    tool_name: Type.String({ examples: ['run_command'] }),
    count: Type.Integer({ examples: [342] }),
  },
  { ref: 'VibeToolCallsByNameStat' },
)

export type VibeToolCallsByNameStat = Static<typeof VibeToolCallsByNameStatSchema>

export const VibeToolCallsStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    total: Type.Integer({ examples: [890] }),
    status_success: Type.Integer({ examples: [780] }),
    status_failure: Type.Integer({ examples: [62] }),
    status_skipped: Type.Integer({ examples: [48] }),
    approval_ask: Type.Integer({ examples: [120] }),
    approval_always: Type.Integer({ examples: [700] }),
    approval_never: Type.Integer({ examples: [70] }),
  },
  { ref: 'VibeToolCallsStat' },
)

export type VibeToolCallsStat = Static<typeof VibeToolCallsStatSchema>

export const VibeUserPromptsStatSchema = Type.Object(
  {
    day: Type.String({ format: 'date', examples: ['2025-12-17'] }),
    nb_prompts_total: Type.Integer({ examples: [2450] }),
    nb_prompts_cli: Type.Integer({ examples: [1500] }),
    nb_prompts_acp: Type.Integer({ examples: [720] }),
    nb_prompts_programmatic: Type.Integer({ examples: [230] }),
  },
  { ref: 'VibeUserPromptsStat' },
)

export type VibeUserPromptsStat = Static<typeof VibeUserPromptsStatSchema>

export const VibeWorkByAgentStatSchema = Type.Object(
  {
    messages_count: Type.Integer({ examples: [1543] }),
    files_count: Type.Integer({ examples: [87] }),
    images_count: Type.Integer({ examples: [42] }),
    spreadsheets_count: Type.Integer({ examples: [15] }),
    unique_conversations_count: Type.Integer({ examples: [312] }),
    agent_id: Type.String({ examples: ['5d1f2a3b-4c5d-6e7f-8a9b-0c1d2e3f4a5b'] }),
    last_message_at: Type.String({ format: 'date-time', examples: ['2025-12-17T10:25:07Z'] }),
    unique_users_count: Type.Integer({ examples: [64] }),
  },
  { ref: 'VibeWorkByAgentStat' },
)

export type VibeWorkByAgentStat = Static<typeof VibeWorkByAgentStatSchema>

export const VibeWorkByAgentStatsOUTSchema = Type.Object(
  {
    start_time: Type.Integer({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
    end_time: Type.Integer({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
    data: Type.Array(VibeWorkByAgentStatSchema),
  },
  { ref: 'VibeWorkByAgentStatsOUT' },
)

export type VibeWorkByAgentStatsOUT = Static<typeof VibeWorkByAgentStatsOUTSchema>

export const VibeWorkByTimeStatSchema = Type.Object(
  {
    messages_count: Type.Integer({ examples: [1543] }),
    files_count: Type.Integer({ examples: [87] }),
    images_count: Type.Integer({ examples: [42] }),
    spreadsheets_count: Type.Integer({ examples: [15] }),
    unique_conversations_count: Type.Integer({ examples: [312] }),
    time_bucket: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      examples: ['2025-12-17T00:00:00Z'],
    }),
    unique_users_count: Type.Integer({ examples: [128] }),
    messages_to_agents_count: Type.Integer({ examples: [640] }),
    unique_agents_count: Type.Integer({ examples: [12] }),
  },
  { ref: 'VibeWorkByTimeStat' },
)

export type VibeWorkByTimeStat = Static<typeof VibeWorkByTimeStatSchema>

export const VibeWorkByTimeStatsOUTSchema = Type.Object(
  {
    start_time: Type.Integer({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
    end_time: Type.Integer({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
    data: Type.Array(VibeWorkByTimeStatSchema),
  },
  { ref: 'VibeWorkByTimeStatsOUT' },
)

export type VibeWorkByTimeStatsOUT = Static<typeof VibeWorkByTimeStatsOUTSchema>

export const VibeWorkByUserStatSchema = Type.Object(
  {
    messages_count: Type.Integer({ examples: [1543] }),
    files_count: Type.Integer({ examples: [87] }),
    images_count: Type.Integer({ examples: [42] }),
    spreadsheets_count: Type.Integer({ examples: [15] }),
    unique_conversations_count: Type.Integer({ examples: [312] }),
    user_id: Type.String({ examples: ['9c0ab39f-0cd0-46cd-bd30-8bf2d50be5ce'] }),
    last_message_at: Type.String({ format: 'date-time', examples: ['2025-12-17T10:25:07Z'] }),
    unique_agents_count: Type.Integer({ examples: [8] }),
    messages_to_agents_count: Type.Integer({ examples: [214] }),
  },
  { ref: 'VibeWorkByUserStat' },
)

export type VibeWorkByUserStat = Static<typeof VibeWorkByUserStatSchema>

export const VibeWorkByUserStatsOUTSchema = Type.Object(
  {
    start_time: Type.Integer({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
    end_time: Type.Integer({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
    data: Type.Array(VibeWorkByUserStatSchema),
  },
  { ref: 'VibeWorkByUserStatsOUT' },
)

export type VibeWorkByUserStatsOUT = Static<typeof VibeWorkByUserStatsOUTSchema>

export const VibeWorkspaceStatsOUTSchema = Type.Object(
  {
    start_time: Type.Integer({
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
      examples: [1764547200],
    }),
    end_time: Type.Integer({
      description: 'End of the queried window, as a Unix timestamp in seconds.',
      examples: [1767225600],
    }),
    sessions: Type.Array(VibeSessionStatSchema),
    user_prompts: Type.Array(VibeUserPromptsStatSchema),
    active_users: Type.Array(VibeActiveUsersStatSchema),
    consumed_tokens: Type.Array(VibeConsumedTokensStatSchema),
    tool_calls: Type.Array(VibeToolCallsStatSchema),
    tool_calls_by_name: Type.Array(VibeToolCallsByNameStatSchema),
    session_durations: Type.Array(VibeSessionDurationStatSchema),
  },
  { ref: 'VibeWorkspaceStatsOUT' },
)

export type VibeWorkspaceStatsOUT = Static<typeof VibeWorkspaceStatsOUTSchema>

export const ResponseBaseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['cmpl-e5cc70bb28c444948073e77776eb30ef'] })),
    object: Type.Optional(Type.String({ examples: ['chat.completion'] })),
    model: Type.Optional(Type.String({ examples: ['mistral-small-latest'] })),
    usage: Type.Optional(UsageInfoSchema),
  },
  { ref: 'ResponseBase' },
)

export type ResponseBase = Static<typeof ResponseBaseSchema>

export const DeltaMessageSchema = Type.Object(
  {
    role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    content: Type.Optional(
      Type.Union([Type.String(), Type.Null(), Type.Array(ContentChunkSchema)]),
    ),
    tool_calls: Type.Optional(Type.Union([Type.Null(), Type.Array(ToolCallSchema)])),
    tool_call_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    index: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()], {
        description:
          'If the completion returns multiple messages, this is to specify which message this delta is for.',
      }),
    ),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'DeltaMessage' },
)

export type DeltaMessage = Static<typeof DeltaMessageSchema>

export const ChatCompletionResponseTokenLogprobsSchema = Type.Object(
  {
    token: Type.String(),
    logprob: Type.Number(),
    bytes: Type.Array(Type.Integer()),
    token_id: Type.Integer(),
  },
  { ref: 'ChatCompletionResponseTokenLogprobs' },
)

export type ChatCompletionResponseTokenLogprobs = Static<
  typeof ChatCompletionResponseTokenLogprobsSchema
>

export const ChatCompletionResponseTokenLogprobsTopKSchema = Type.Object(
  {
    token: Type.String(),
    logprob: Type.Number(),
    bytes: Type.Array(Type.Integer()),
    token_id: Type.Integer(),
    top_logprobs: Type.Optional(
      Type.Union([Type.Array(ChatCompletionResponseTokenLogprobsSchema), Type.Null()]),
    ),
  },
  { ref: 'ChatCompletionResponseTokenLogprobsTopK' },
)

export type ChatCompletionResponseTokenLogprobsTopK = Static<
  typeof ChatCompletionResponseTokenLogprobsTopKSchema
>

export const ChatCompletionResponseChoiceLogprobsSchema = Type.Object(
  { content: Type.Array(ChatCompletionResponseTokenLogprobsTopKSchema) },
  { ref: 'ChatCompletionResponseChoiceLogprobs' },
)

export type ChatCompletionResponseChoiceLogprobs = Static<
  typeof ChatCompletionResponseChoiceLogprobsSchema
>

export const ChatCompletionChoiceSchema = Type.Object(
  {
    index: Type.Integer({ examples: [0] }),
    message: Type.Optional(AssistantMessageSchema),
    messages: Type.Optional(Type.Array(DeltaMessageSchema)),
    finish_reason: Type.Union(
      [
        Type.Literal('stop'),
        Type.Literal('length'),
        Type.Literal('model_length'),
        Type.Literal('error'),
        Type.Literal('tool_calls'),
      ],
      { examples: ['stop'] },
    ),
    logprobs: Type.Optional(Type.Union([ChatCompletionResponseChoiceLogprobsSchema, Type.Null()])),
    prompt_logprobs: Type.Optional(
      Type.Union([ChatCompletionResponseChoiceLogprobsSchema, Type.Null()]),
    ),
  },
  { ref: 'ChatCompletionChoice' },
)

export type ChatCompletionChoice = Static<typeof ChatCompletionChoiceSchema>

export const ChatCompletionResponseBaseSchema = Type.Intersect(
  [
    ResponseBaseSchema,
    Type.Object({ created: Type.Optional(Type.Integer({ examples: [1702256327] })) }),
  ],
  { ref: 'ChatCompletionResponseBase' },
)

export type ChatCompletionResponseBase = Static<typeof ChatCompletionResponseBaseSchema>

export const ChatCompletionResponseSchema = Type.Intersect(
  [
    ChatCompletionResponseBaseSchema,
    Type.Object({
      choices: Type.Array(ChatCompletionChoiceSchema),
      id: Type.Unknown(),
      object: Type.Unknown(),
      data: Type.Unknown(),
      model: Type.Unknown(),
      usage: Type.Unknown(),
      created: Type.Unknown(),
    }),
  ],
  { ref: 'ChatCompletionResponse' },
)

export type ChatCompletionResponse = Static<typeof ChatCompletionResponseSchema>

export const FIMCompletionResponseSchema = Type.Intersect(
  [
    ChatCompletionResponseSchema,
    Type.Object({ model: Type.Optional(Type.String({ examples: ['codestral-latest'] })) }),
  ],
  { ref: 'FIMCompletionResponse' },
)

export type FIMCompletionResponse = Static<typeof FIMCompletionResponseSchema>

export const EmbeddingResponseDataSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ examples: ['embedding'] })),
    embedding: Type.Optional(Type.Array(Type.Number(), { examples: [[0.1, 0.2, 0.3]] })),
    index: Type.Optional(Type.Integer({ examples: [0] })),
  },
  {
    ref: 'EmbeddingResponseData',
    examples: [
      { object: 'embedding', embedding: [0.1, 0.2, 0.3], index: 0 },
      { object: 'embedding', embedding: [0.4, 0.5, 0.6], index: 1 },
    ],
  },
)

export type EmbeddingResponseData = Static<typeof EmbeddingResponseDataSchema>

export const EmbeddingResponseSchema = Type.Intersect(
  [
    ResponseBaseSchema,
    Type.Object({
      data: Type.Array(EmbeddingResponseDataSchema),
      id: Type.Unknown(),
      object: Type.Unknown(),
      model: Type.Unknown(),
      usage: Type.Unknown(),
    }),
  ],
  { ref: 'EmbeddingResponse' },
)

export type EmbeddingResponse = Static<typeof EmbeddingResponseSchema>

export const CompletionResponseStreamChoiceSchema = Type.Object(
  {
    index: Type.Integer(),
    delta: DeltaMessageSchema,
    finish_reason: Type.Union([
      Type.Union([
        Type.Literal('stop'),
        Type.Literal('length'),
        Type.Literal('error'),
        Type.Literal('tool_calls'),
      ]),
      Type.Null(),
    ]),
    logprobs: Type.Optional(Type.Union([ChatCompletionResponseChoiceLogprobsSchema, Type.Null()])),
    prompt_logprobs: Type.Optional(
      Type.Union([ChatCompletionResponseChoiceLogprobsSchema, Type.Null()]),
    ),
  },
  { ref: 'CompletionResponseStreamChoice' },
)

export type CompletionResponseStreamChoice = Static<typeof CompletionResponseStreamChoiceSchema>

export const CompletionChunkSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.String()),
    created: Type.Optional(Type.Integer()),
    model: Type.String(),
    usage: Type.Optional(UsageInfoSchema),
    choices: Type.Array(CompletionResponseStreamChoiceSchema),
  },
  { ref: 'CompletionChunk' },
)

export type CompletionChunk = Static<typeof CompletionChunkSchema>

export const CompletionEventSchema = Type.Object(
  { data: CompletionChunkSchema },
  { ref: 'CompletionEvent' },
)

export type CompletionEvent = Static<typeof CompletionEventSchema>

export const SpeechStreamEventTypesSchema = Type.Union(
  [Type.Literal('speech.audio.delta'), Type.Literal('speech.audio.done')],
  { ref: 'SpeechStreamEventTypes' },
)

export type SpeechStreamEventTypes = Static<typeof SpeechStreamEventTypesSchema>

export const SummaryChunkSchema = Type.Object(
  { content: Type.String() },
  { ref: 'SummaryChunk', description: 'Regular content.' },
)

export type SummaryChunk = Static<typeof SummaryChunkSchema>

export const SummaryErrorSchema = Type.Object(
  { error: Type.String() },
  {
    ref: 'SummaryError',
    description: 'If an error is encountered while streaming responses this is returned.',
  },
)

export type SummaryError = Static<typeof SummaryErrorSchema>

export const SummaryStatus1Schema = Type.Union(
  [Type.Literal('handwritten'), Type.Literal('generated'), Type.Literal('generated_confirmed')],
  { ref: 'SummaryStatus1' },
)

export type SummaryStatus1 = Static<typeof SummaryStatus1Schema>

export const SummaryMetadataSchema = Type.Object(
  { status: SummaryStatus1Schema, translated: Type.Boolean() },
  {
    ref: 'SummaryMetadata',
    description: 'Summary content. Expected to be the first value returned.',
  },
)

export type SummaryMetadata = Static<typeof SummaryMetadataSchema>

export const DeleteModelResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the deleted model.',
      examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
    }),
    object: Type.Optional(
      Type.String({ description: 'The object type that was deleted.', default: 'model' }),
    ),
    deleted: Type.Optional(
      Type.Boolean({ description: 'The deletion status.', examples: [true], default: true }),
    ),
  },
  { ref: 'DeleteModelResponse' },
)

export type DeleteModelResponse = Static<typeof DeleteModelResponseSchema>

export const CreateRealtimeSessionResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.Literal('client.session', { default: 'client.session' })),
    purpose: ClientSessionPurposeSchema,
    expires_at: Type.String({ format: 'date-time' }),
    client_secret: ClientSecretSchema,
  },
  { ref: 'CreateRealtimeSessionResponse' },
)

export type CreateRealtimeSessionResponse = Static<typeof CreateRealtimeSessionResponseSchema>

export const CreateRealtimeSessionRequestSchema = Type.Object(
  {
    purpose: Type.Optional(Type.Literal('realtime', { default: 'realtime' })),
    model: Type.String({ minLength: 1 }),
    ttl_seconds: Type.Optional(Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([MetadataDictSchema, Type.Null()], {
        description:
          'Request metadata applied to the realtime session, as if sent in the `x-metadata` header.',
      }),
    ),
  },
  {
    ref: 'CreateRealtimeSessionRequest',
    description: 'Payload used to create realtime client sessions.',
  },
)

export type CreateRealtimeSessionRequest = Static<typeof CreateRealtimeSessionRequestSchema>

export const CreateServiceAccountRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 255 }),
    workspace_id: Type.String({ format: 'uuid' }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    role_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        maxItems: 16,
        description:
          'Workspace role UUIDs to assign. Omitted or empty lists default to member, which grants no role permissions. Workspace-wide sharing may still grant access.',
        default: [],
      }),
    ),
  },
  { ref: 'CreateServiceAccountRequest' },
)

export type CreateServiceAccountRequest = Static<typeof CreateServiceAccountRequestSchema>

export const AssignableServiceAccountRoleSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid' }),
    name: Type.String(),
    description: Type.String(),
    is_custom_role: Type.Boolean(),
  },
  {
    ref: 'AssignableServiceAccountRole',
    description: 'A workspace role that may be assigned to a service account.',
  },
)

export type AssignableServiceAccountRole = Static<typeof AssignableServiceAccountRoleSchema>

export const ListAssignableServiceAccountRolesResponseSchema = Type.Object(
  { items: Type.Array(AssignableServiceAccountRoleSchema) },
  { ref: 'ListAssignableServiceAccountRolesResponse' },
)

export type ListAssignableServiceAccountRolesResponse = Static<
  typeof ListAssignableServiceAccountRolesResponseSchema
>

export const ServiceAccountSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    customer_id: Type.String({ format: 'uuid' }),
    organization_id: Type.String({ format: 'uuid' }),
    workspace_id: Type.String({ format: 'uuid' }),
    description: Type.Union([Type.String(), Type.Null()]),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  },
  { ref: 'ServiceAccount' },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const ListServiceAccountsResponseSchema = Type.Object(
  { items: Type.Array(ServiceAccountSchema) },
  { ref: 'ListServiceAccountsResponse' },
)

export type ListServiceAccountsResponse = Static<typeof ListServiceAccountsResponseSchema>

export const ServiceAccountRoleSchema = Type.Object(
  { role_id: Type.String({ format: 'uuid' }) },
  {
    ref: 'ServiceAccountRole',
    description: 'A single workspace-role binding held by a service account.',
  },
)

export type ServiceAccountRole = Static<typeof ServiceAccountRoleSchema>

export const ListServiceAccountRolesResponseSchema = Type.Object(
  { items: Type.Array(ServiceAccountRoleSchema) },
  { ref: 'ListServiceAccountRolesResponse' },
)

export type ListServiceAccountRolesResponse = Static<typeof ListServiceAccountRolesResponseSchema>

export const SetServiceAccountRolesRequestSchema = Type.Object(
  {
    role_ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 16,
      description:
        'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
      examples: [['7e69e493-caf6-4671-af60-84951754d9fc']],
    }),
  },
  {
    ref: 'SetServiceAccountRolesRequest',
    description: 'Request body for replacing the workspace roles assigned to a service account.',
  },
)

export type SetServiceAccountRolesRequest = Static<typeof SetServiceAccountRolesRequestSchema>

export const UpdateServiceAccountRequestSchema = Type.Object(
  { description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])) },
  { ref: 'UpdateServiceAccountRequest' },
)

export type UpdateServiceAccountRequest = Static<typeof UpdateServiceAccountRequestSchema>

export const CreateAgentRequestSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([FunctionToolSchema, Type.Object({ type: Type.Literal('function') })]),
          Type.Intersect([WebSearchToolSchema, Type.Object({ type: Type.Literal('web_search') })]),
          Type.Intersect([
            WebSearchPremiumToolSchema,
            Type.Object({ type: Type.Literal('web_search_premium') }),
          ]),
          Type.Intersect([
            CodeInterpreterToolSchema,
            Type.Object({ type: Type.Literal('code_interpreter') }),
          ]),
          Type.Intersect([
            ImageGenerationToolSchema,
            Type.Object({ type: Type.Literal('image_generation') }),
          ]),
          Type.Intersect([
            DocumentLibraryToolSchema,
            Type.Object({ type: Type.Literal('document_library') }),
          ]),
          Type.Intersect([CustomConnectorSchema, Type.Object({ type: Type.Literal('connector') })]),
        ]),
        { description: 'List of tools which are available to the model during the conversation.' },
      ),
    ),
    completion_args: Type.Optional(CompletionArgsSchema),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    model: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    handoffs: Type.Optional(Type.Union([Type.Array(Type.String(), { minItems: 1 }), Type.Null()])),
    metadata: Type.Optional(Type.Union([MetadataDictSchema, Type.Null()])),
    version_message: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
  },
  { ref: 'CreateAgentRequest', additionalProperties: false },
)

export type CreateAgentRequest = Static<typeof CreateAgentRequestSchema>

export const UpdateAgentRequestSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([FunctionToolSchema, Type.Object({ type: Type.Literal('function') })]),
          Type.Intersect([WebSearchToolSchema, Type.Object({ type: Type.Literal('web_search') })]),
          Type.Intersect([
            WebSearchPremiumToolSchema,
            Type.Object({ type: Type.Literal('web_search_premium') }),
          ]),
          Type.Intersect([
            CodeInterpreterToolSchema,
            Type.Object({ type: Type.Literal('code_interpreter') }),
          ]),
          Type.Intersect([
            ImageGenerationToolSchema,
            Type.Object({ type: Type.Literal('image_generation') }),
          ]),
          Type.Intersect([
            DocumentLibraryToolSchema,
            Type.Object({ type: Type.Literal('document_library') }),
          ]),
          Type.Intersect([CustomConnectorSchema, Type.Object({ type: Type.Literal('connector') })]),
        ]),
        { description: 'List of tools which are available to the model during the conversation.' },
      ),
    ),
    completion_args: Type.Optional(CompletionArgsSchema),
    guardrails: Type.Optional(Type.Union([Type.Array(GuardrailConfigSchema), Type.Null()])),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    handoffs: Type.Optional(Type.Union([Type.Array(Type.String(), { minItems: 1 }), Type.Null()])),
    deployment_chat: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    metadata: Type.Optional(Type.Union([MetadataDictSchema, Type.Null()])),
    version_message: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
  },
  { ref: 'UpdateAgentRequest', additionalProperties: false },
)

export type UpdateAgentRequest = Static<typeof UpdateAgentRequestSchema>

export const CreateFileResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
    object: Type.String({
      description: 'The object type, which is always "file".',
      examples: ['file'],
    }),
    bytes: Type.Integer({ description: 'The size of the file, in bytes.', examples: [13000] }),
    created_at: Type.Integer({
      description: 'The UNIX timestamp (in seconds) of the event.',
      examples: [1716963433],
    }),
    filename: Type.String({
      description: 'The name of the uploaded file.',
      examples: ['files_upload.jsonl'],
    }),
    purpose: FilePurposeSchema,
    sample_type: SampleTypeSchema,
    num_lines: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mimetype: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: SourceSchema,
    signature: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expires_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    visibility: Type.Optional(Type.Union([FileVisibilitySchema, Type.Null()])),
  },
  { ref: 'CreateFileResponse' },
)

export type CreateFileResponse = Static<typeof CreateFileResponseSchema>

export const ListFilesResponseSchema = Type.Object(
  {
    data: Type.Array(FileSchemaSchema),
    object: Type.String(),
    total: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ListFilesResponse' },
)

export type ListFilesResponse = Static<typeof ListFilesResponseSchema>

export const GetFileResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
    object: Type.String({
      description: 'The object type, which is always "file".',
      examples: ['file'],
    }),
    bytes: Type.Integer({ description: 'The size of the file, in bytes.', examples: [13000] }),
    created_at: Type.Integer({
      description: 'The UNIX timestamp (in seconds) of the event.',
      examples: [1716963433],
    }),
    filename: Type.String({
      description: 'The name of the uploaded file.',
      examples: ['files_upload.jsonl'],
    }),
    purpose: FilePurposeSchema,
    sample_type: SampleTypeSchema,
    num_lines: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mimetype: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: SourceSchema,
    signature: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expires_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    visibility: Type.Optional(Type.Union([FileVisibilitySchema, Type.Null()])),
    deleted: Type.Boolean(),
  },
  { ref: 'GetFileResponse' },
)

export type GetFileResponse = Static<typeof GetFileResponseSchema>

export const DeleteFileResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the deleted file.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
    }),
    object: Type.String({ description: 'The object type that was deleted', examples: ['file'] }),
    deleted: Type.Boolean({ description: 'The deletion status.', examples: [true] }),
  },
  { ref: 'DeleteFileResponse' },
)

export type DeleteFileResponse = Static<typeof DeleteFileResponseSchema>

export const GetSignedUrlResponseSchema = Type.Object(
  { url: Type.String() },
  { ref: 'GetSignedUrlResponse' },
)

export type GetSignedUrlResponse = Static<typeof GetSignedUrlResponseSchema>

export const FineTunedModelCapabilitiesSchema = Type.Object(
  {
    completion_chat: Type.Optional(Type.Boolean({ default: true })),
    completion_fim: Type.Optional(Type.Boolean({ default: false })),
    function_calling: Type.Optional(Type.Boolean({ default: false })),
    fine_tuning: Type.Optional(Type.Boolean({ default: false })),
    classification: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'FineTunedModelCapabilities' },
)

export type FineTunedModelCapabilities = Static<typeof FineTunedModelCapabilitiesSchema>

export const ClassifierTargetResultSchema = Type.Object(
  {
    name: Type.String(),
    labels: Type.Array(Type.String()),
    weight: Type.Number(),
    loss_function: FTClassifierLossFunctionSchema,
  },
  { ref: 'ClassifierTargetResult' },
)

export type ClassifierTargetResult = Static<typeof ClassifierTargetResultSchema>

export const ClassifierFineTunedModelSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('model', { default: 'model' })),
    created: Type.Integer(),
    owned_by: Type.String(),
    workspace_id: Type.String(),
    root: Type.String(),
    root_version: Type.String(),
    archived: Type.Boolean(),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    capabilities: FineTunedModelCapabilitiesSchema,
    max_context_length: Type.Optional(Type.Integer({ default: 32768 })),
    aliases: Type.Optional(Type.Array(Type.String(), { default: [] })),
    job: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    classifier_targets: Type.Array(ClassifierTargetResultSchema),
    model_type: Type.Optional(Type.Literal('classifier', { default: 'classifier' })),
  },
  { ref: 'ClassifierFineTunedModel' },
)

export type ClassifierFineTunedModel = Static<typeof ClassifierFineTunedModelSchema>

export const CompletionFineTunedModelSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('model', { default: 'model' })),
    created: Type.Integer(),
    owned_by: Type.String(),
    workspace_id: Type.String(),
    root: Type.String(),
    root_version: Type.String(),
    archived: Type.Boolean(),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    capabilities: FineTunedModelCapabilitiesSchema,
    max_context_length: Type.Optional(Type.Integer({ default: 32768 })),
    aliases: Type.Optional(Type.Array(Type.String(), { default: [] })),
    job: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    model_type: Type.Optional(Type.Literal('completion', { default: 'completion' })),
  },
  { ref: 'CompletionFineTunedModel' },
)

export type CompletionFineTunedModel = Static<typeof CompletionFineTunedModelSchema>

export const UpdateModelRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateModelRequest' },
)

export type UpdateModelRequest = Static<typeof UpdateModelRequestSchema>

export const ArchiveModelResponseSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('model', { default: 'model' })),
    archived: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ArchiveModelResponse' },
)

export type ArchiveModelResponse = Static<typeof ArchiveModelResponseSchema>

export const UnarchiveModelResponseSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('model', { default: 'model' })),
    archived: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'UnarchiveModelResponse' },
)

export type UnarchiveModelResponse = Static<typeof UnarchiveModelResponseSchema>

export const BatchJobSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('batch', { default: 'batch' })),
    input_files: Type.Array(Type.String({ format: 'uuid' })),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    endpoint: Type.String(),
    model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    output_file: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    error_file: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    errors: Type.Array(BatchErrorSchema),
    outputs: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    status: BatchJobStatusSchema,
    created_at: Type.Integer(),
    total_requests: Type.Integer(),
    completed_requests: Type.Integer(),
    succeeded_requests: Type.Integer(),
    failed_requests: Type.Integer(),
    started_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    completed_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'BatchJob' },
)

export type BatchJob = Static<typeof BatchJobSchema>

export const ListBatchJobsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(BatchJobSchema, { default: [] })),
    object: Type.Optional(Type.Literal('list', { default: 'list' })),
    total: Type.Integer(),
  },
  { ref: 'ListBatchJobsResponse' },
)

export type ListBatchJobsResponse = Static<typeof ListBatchJobsResponseSchema>

export const CreateBatchJobRequestSchema = Type.Object(
  {
    input_files: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()], {
        description:
          'A list of `.jsonl` files for batch inference.\nEach line must be a JSON object with a `body` field containing the request payload:\n```json\n{"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n{"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}}\n```',
      }),
    ),
    requests: Type.Optional(
      Type.Union([Type.Array(BatchRequestSchema, { maxItems: 10000 }), Type.Null()]),
    ),
    endpoint: ApiEndpointSchema,
    model: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The model to be used for batch inference.',
        examples: ['mistral-small-latest', 'mistral-medium-latest'],
      }),
    ),
    agent_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), Type.String({ minLength: 1, maxLength: 512 }), {
            propertyNames: Type.Any(),
          }),
          Type.Null(),
        ],
        {
          description: 'The metadata of your choice to be associated with the batch inference job.',
        },
      ),
    ),
    timeout_hours: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 168,
        description: 'The timeout in hours for the batch inference job.',
        default: 24,
      }),
    ),
  },
  { ref: 'CreateBatchJobRequest' },
)

export type CreateBatchJobRequest = Static<typeof CreateBatchJobRequestSchema>

export const DeleteBatchJobResponseSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('batch', { default: 'batch' })),
    deleted: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'DeleteBatchJobResponse' },
)

export type DeleteBatchJobResponse = Static<typeof DeleteBatchJobResponseSchema>

export const DocumentSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    library_id: Type.String({ format: 'uuid' }),
    hash: Type.Union([Type.String(), Type.Null()], { deprecated: true }),
    mime_type: Type.Union([Type.String(), Type.Null()]),
    extension: Type.Union([Type.String(), Type.Null()]),
    size: Type.Union([Type.Integer(), Type.Null()]),
    name: Type.String(),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    last_processed_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    number_of_pages: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    process_status: ProcessStatusSchema,
    uploaded_by_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    uploaded_by_type: Type.String(),
    tokens_processing_main_content: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], { deprecated: true }),
    ),
    tokens_processing_summary: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], { deprecated: true }),
    ),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    attributes: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    expires_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'If set, the document will be automatically deleted after this date.',
      }),
    ),
    processing_status: Type.String({ deprecated: true, readOnly: true }),
    tokens_processing_total: Type.Integer({ readOnly: true }),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const UpdateDocumentRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    attributes: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Boolean(),
            Type.String(),
            Type.Integer(),
            Type.Number(),
            Type.String({ format: 'date-time' }),
            Type.Array(Type.String()),
            Type.Array(Type.Integer()),
            Type.Array(Type.Number()),
            Type.Array(Type.Boolean()),
          ]),
        ),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'If set, the document will be automatically deleted after this date.',
      }),
    ),
  },
  { ref: 'UpdateDocumentRequest' },
)

export type UpdateDocumentRequest = Static<typeof UpdateDocumentRequestSchema>

export const CreateLibraryRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chunk_size: Type.Optional(
      Type.Union([Type.Integer({ minimum: 256, maximum: 32768 }), Type.Null()], {
        description:
          'The size of the chunks (in characters) to split document text into. Must be between 256 and 32768.',
        deprecated: true,
      }),
    ),
    owner_type: Type.Optional(
      Type.Union([Type.Union([Type.Literal('User'), Type.Literal('Workspace')]), Type.Null()], {
        description:
          "Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries.",
      }),
    ),
  },
  { ref: 'CreateLibraryRequest' },
)

export type CreateLibraryRequest = Static<typeof CreateLibraryRequestSchema>

export const UpdateLibraryRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateLibraryRequest' },
)

export type UpdateLibraryRequest = Static<typeof UpdateLibraryRequestSchema>

export const LibrarySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    owner_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    owner_type: Type.String(),
    total_size: Type.Integer(),
    nb_documents: Type.Integer(),
    chunk_size: Type.Union([Type.Integer(), Type.Null()], { deprecated: true }),
    emoji: Type.Optional(Type.Union([Type.String(), Type.Null()], { deprecated: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    generated_description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { deprecated: true }),
    ),
    explicit_user_members_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], { deprecated: true }),
    ),
    explicit_workspace_members_count: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], { deprecated: true }),
    ),
    org_sharing_role: Type.Optional(Type.Union([Type.String(), Type.Null()], { deprecated: true })),
    generated_name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Generated Name', deprecated: true }),
    ),
  },
  { ref: 'Library' },
)

export type Library = Static<typeof LibrarySchema>

export const ListDocumentsResponseSchema = Type.Object(
  { pagination: PaginationInfoSchema, data: Type.Array(DocumentSchema) },
  { ref: 'ListDocumentsResponse' },
)

export type ListDocumentsResponse = Static<typeof ListDocumentsResponseSchema>

export const ListLibrariesResponseSchema = Type.Object(
  {
    pagination: Type.Optional(
      Type.Union([PaginationInfoSchema, Type.Null()], {
        description:
          'Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired.',
        deprecated: true,
      }),
    ),
    data: Type.Array(LibrarySchema),
    next_page_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter.',
      }),
    ),
  },
  { ref: 'ListLibrariesResponse' },
)

export type ListLibrariesResponse = Static<typeof ListLibrariesResponseSchema>

export const SharingSchema = Type.Object(
  {
    library_id: Type.String({ format: 'uuid' }),
    user_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], { deprecated: true }),
    ),
    org_id: Type.String({ format: 'uuid', deprecated: true }),
    role: Type.String(),
    share_with_type: Type.String(),
    share_with_uuid: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
  },
  { ref: 'Sharing' },
)

export type Sharing = Static<typeof SharingSchema>

export const ListSharingResponseSchema = Type.Object(
  { data: Type.Array(SharingSchema) },
  { ref: 'ListSharingResponse' },
)

export type ListSharingResponse = Static<typeof ListSharingResponseSchema>

export const ProcessingStatusSchema = Type.Object(
  {
    document_id: Type.String({ format: 'uuid' }),
    process_status: ProcessStatusSchema,
    processing_status: Type.String({ deprecated: true, readOnly: true }),
  },
  { ref: 'ProcessingStatus' },
)

export type ProcessingStatus = Static<typeof ProcessingStatusSchema>

export const SharingRequestSchema = Type.Object(
  {
    org_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], { deprecated: true }),
    ),
    level: ShareEnumSchema,
    share_with_uuid: Type.String({
      format: 'uuid',
      description: 'The id of the user or workspace to share with',
    }),
    share_with_type: EntityTypeSchema,
  },
  { ref: 'SharingRequest' },
)

export type SharingRequest = Static<typeof SharingRequestSchema>

export const AggregationRequestSchema = Type.Object(
  {
    metric: MetricDefinitionSchema,
    dimensions: Type.Optional(Type.Array(Type.String(), { default: [] })),
    time_dimension: Type.Optional(Type.Union([TimeDimensionSchema, Type.Null()])),
    search_expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order_by: Type.Optional(Type.Union([Type.Array(OrderByClauseSchema), Type.Null()])),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
  },
  { ref: 'AggregationRequest' },
)

export type AggregationRequest = Static<typeof AggregationRequestSchema>

export const ExportDatasetResponseSchema = Type.Object(
  { file_url: Type.String() },
  { ref: 'ExportDatasetResponse' },
)

export type ExportDatasetResponse = Static<typeof ExportDatasetResponseSchema>

export const PaginatedResultDatasetImportTaskSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(DatasetImportTaskSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultDatasetImportTask' },
)

export type PaginatedResultDatasetImportTask = Static<typeof PaginatedResultDatasetImportTaskSchema>

export const ListDatasetImportTasksResponseSchema = Type.Object(
  { tasks: PaginatedResultDatasetImportTaskSchema },
  { ref: 'ListDatasetImportTasksResponse' },
)

export type ListDatasetImportTasksResponse = Static<typeof ListDatasetImportTasksResponseSchema>

export const PaginatedResultDatasetPreviewSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(DatasetPreviewSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultDatasetPreview' },
)

export type PaginatedResultDatasetPreview = Static<typeof PaginatedResultDatasetPreviewSchema>

export const ListDatasetsResponseSchema = Type.Object(
  { datasets: PaginatedResultDatasetPreviewSchema },
  { ref: 'ListDatasetsResponse' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const CreateDatasetRecordsResponseSchema = Type.Object(
  {
    records: Type.Array(DatasetRecordSchema, {
      description: 'The created records, in the request order.',
    }),
  },
  { ref: 'CreateDatasetRecordsResponse' },
)

export type CreateDatasetRecordsResponse = Static<typeof CreateDatasetRecordsResponseSchema>

export const PaginatedResultDatasetRecordSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(DatasetRecordSchema)),
    count: Type.Integer(),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaginatedResultDatasetRecord' },
)

export type PaginatedResultDatasetRecord = Static<typeof PaginatedResultDatasetRecordSchema>

export const ListDatasetRecordsResponseSchema = Type.Object(
  { records: PaginatedResultDatasetRecordSchema },
  { ref: 'ListDatasetRecordsResponse' },
)

export type ListDatasetRecordsResponse = Static<typeof ListDatasetRecordsResponseSchema>

export const DeleteDatasetRecordsRequestSchema = Type.Object(
  {
    dataset_record_ids: Type.Array(Type.String({ format: 'uuid' }), { minItems: 1, maxItems: 500 }),
  },
  { ref: 'DeleteDatasetRecordsRequest' },
)

export type DeleteDatasetRecordsRequest = Static<typeof DeleteDatasetRecordsRequestSchema>

export const LogsRequestSchema = Type.Object(
  {
    search_expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
    ),
  },
  { ref: 'LogsRequest' },
)

export type LogsRequest = Static<typeof LogsRequestSchema>

export const PipelineResultsRequestSchema = Type.Object(
  {
    pipeline_config_slugs: Type.Array(Type.String(), { minItems: 1, maxItems: 100 }),
    search_expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PipelineResultsRequest' },
)

export type PipelineResultsRequest = Static<typeof PipelineResultsRequestSchema>

export const SpanEvaluationsRequestSchema = Type.Object(
  { search_expression: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'SpanEvaluationsRequest' },
)

export type SpanEvaluationsRequest = Static<typeof SpanEvaluationsRequestSchema>

export const SpansRequestSchema = Type.Object(
  { search_expression: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'SpansRequest' },
)

export type SpansRequest = Static<typeof SpansRequestSchema>

export const TracesRequestSchema = Type.Object(
  {
    search_expression: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
      }),
    ),
  },
  { ref: 'TracesRequest' },
)

export type TracesRequest = Static<typeof TracesRequestSchema>

export const UpdateDatasetRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String({ minLength: 5, maxLength: 50 }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 2000 }), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
  },
  { ref: 'UpdateDatasetRequest' },
)

export type UpdateDatasetRequest = Static<typeof UpdateDatasetRequestSchema>

export const ImportDatasetFromDatasetRequestSchema = Type.Object(
  {
    dataset_record_ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 10000,
    }),
  },
  { ref: 'ImportDatasetFromDatasetRequest' },
)

export type ImportDatasetFromDatasetRequest = Static<typeof ImportDatasetFromDatasetRequestSchema>

export const ImportDatasetFromFileRequestSchema = Type.Object(
  { file_id: Type.String() },
  { ref: 'ImportDatasetFromFileRequest' },
)

export type ImportDatasetFromFileRequest = Static<typeof ImportDatasetFromFileRequestSchema>

export const ImportDatasetFromSpansRequestSchema = Type.Object(
  {
    span_references: Type.Array(TelemetrySpanReferenceSchema, {
      minItems: 1,
      maxItems: 500,
      description:
        'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
    }),
    mapping_contract: SpanDatasetMappingContractSchema,
  },
  { ref: 'ImportDatasetFromSpansRequest' },
)

export type ImportDatasetFromSpansRequest = Static<typeof ImportDatasetFromSpansRequestSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 5, maxLength: 50 }),
    description: Type.String({ maxLength: 2000 }),
    metadata: Type.Optional(Type.Record(Type.String(), JsonValueSchema, { default: {} })),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreateDatasetRecordRequestSchema = Type.Object(
  {
    payload: DatasetRecordPayloadSchema,
    properties: Type.Optional(Type.Any()),
    source: Type.Optional(
      Type.Union([Type.Literal('DIRECT_INPUT'), Type.Literal('TELEMETRY_SPAN')], {
        description:
          'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
        default: 'DIRECT_INPUT',
      }),
    ),
  },
  { ref: 'CreateDatasetRecordRequest' },
)

export type CreateDatasetRecordRequest = Static<typeof CreateDatasetRecordRequestSchema>

export const CreateDatasetRecordsItemSchema = Type.Object(
  {
    payload: DatasetRecordPayloadSchema,
    properties: Type.Optional(Type.Any()),
    source: Type.Optional(
      Type.Union([Type.Literal('DIRECT_INPUT'), Type.Literal('TELEMETRY_SPAN')], {
        description:
          'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
        default: 'DIRECT_INPUT',
      }),
    ),
    id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
        description:
          'Optional client-generated record ID, to retry safely: a record with this ID that already exists in the dataset is returned as is instead of being created again.',
      }),
    ),
  },
  { ref: 'CreateDatasetRecordsItem' },
)

export type CreateDatasetRecordsItem = Static<typeof CreateDatasetRecordsItemSchema>

export const CreateDatasetRecordsRequestSchema = Type.Object(
  {
    records: Type.Array(CreateDatasetRecordsItemSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'Records to add. They are created together: if one is invalid, none is created.',
    }),
  },
  { ref: 'CreateDatasetRecordsRequest' },
)

export type CreateDatasetRecordsRequest = Static<typeof CreateDatasetRecordsRequestSchema>

export const UpdateDatasetRecordPayloadRequestSchema = Type.Object(
  { payload: DatasetRecordPayloadSchema },
  { ref: 'UpdateDatasetRecordPayloadRequest' },
)

export type UpdateDatasetRecordPayloadRequest = Static<
  typeof UpdateDatasetRecordPayloadRequestSchema
>

export const UpdateDatasetRecordPropertiesRequestSchema = Type.Object(
  { properties: Type.Any() },
  { ref: 'UpdateDatasetRecordPropertiesRequest' },
)

export type UpdateDatasetRecordPropertiesRequest = Static<
  typeof UpdateDatasetRecordPropertiesRequestSchema
>

export const ScorerVersionSchema = Type.Object(
  {
    version: Type.Integer(),
    config: LlmJudgeConfigSchema,
    variables: Type.Array(Type.String()),
    creator_id: Type.String({ format: 'uuid' }),
    creator_type: Type.Optional(Type.Intersect([PrincipalTypeSchema], { default: 'user' })),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ScorerVersion' },
)

export type ScorerVersion = Static<typeof ScorerVersionSchema>

export const ScorerSchema = Type.Object(
  {
    slug: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    kind: ScorerKindSchema,
    latest_version: ScorerVersionSchema,
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Scorer' },
)

export type Scorer = Static<typeof ScorerSchema>

export const CreateConnectorRequestSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: 'Optional scoped credentials to be sent with connector requests.',
      }),
    ),
    global_headers: Type.Optional(
      Type.Record(Type.String(), GlobalHeaderValueSchema, {
        description:
          'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
        default: {},
      }),
    ),
    oauth2_server_metadata: Type.Optional(
      Type.Union([ExtendedOAuthServerMetadataSchema, Type.Null()], {
        description:
          'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
      }),
    ),
    oauth2_server_metadata_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
        description:
          'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
      }),
    ),
    name: Type.String({
      description:
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    }),
    title: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    description: Type.String({ description: 'The description of the connector.' }),
    icon_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: Type.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The URL of the connector server.',
    }),
    visibility: Type.Optional(
      Type.Intersect([PublicResourceVisibilitySchema], { default: 'private' }),
    ),
    auth_methods: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([
                OAuth2AuthMethodSchema,
                Type.Object({ method_type: Type.Literal('oauth2') }),
              ]),
              Type.Intersect([
                BearerAuthMethodSchema,
                Type.Object({ method_type: Type.Literal('bearer') }),
              ]),
              Type.Intersect([
                NoneAuthMethodSchema,
                Type.Object({ method_type: Type.Literal('none') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        { description: 'Authentication methods supported by the connector.' },
      ),
    ),
    system_prompt: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional system prompt for the connector.',
      }),
    ),
    protocol: Type.Optional(
      Type.Literal('mcp', {
        description: "Protocol of the connector. Use 'mcp' for MCP connectors.",
        default: 'mcp',
      }),
    ),
  },
  { ref: 'CreateConnectorRequest' },
)

export type CreateConnectorRequest = Static<typeof CreateConnectorRequestSchema>

export const CreateHTTPConnectorRequestSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: 'Optional scoped credentials to be sent with connector requests.',
      }),
    ),
    global_headers: Type.Optional(
      Type.Record(Type.String(), GlobalHeaderValueSchema, {
        description:
          'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
        default: {},
      }),
    ),
    oauth2_server_metadata: Type.Optional(
      Type.Union([ExtendedOAuthServerMetadataSchema, Type.Null()], {
        description:
          'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
      }),
    ),
    oauth2_server_metadata_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
        description:
          'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
      }),
    ),
    name: Type.String({
      description:
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    }),
    title: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    description: Type.String({ description: 'The description of the connector.' }),
    icon_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: Type.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The URL of the connector server.',
    }),
    visibility: Type.Optional(
      Type.Intersect([PublicResourceVisibilitySchema], { default: 'private' }),
    ),
    auth_methods: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Intersect([
                OAuth2AuthMethodSchema,
                Type.Object({ method_type: Type.Literal('oauth2') }),
              ]),
              Type.Intersect([
                BearerAuthMethodSchema,
                Type.Object({ method_type: Type.Literal('bearer') }),
              ]),
              Type.Intersect([
                NoneAuthMethodSchema,
                Type.Object({ method_type: Type.Literal('none') }),
              ]),
            ]),
          ),
          Type.Null(),
        ],
        { description: 'Authentication methods supported by the connector.' },
      ),
    ),
    system_prompt: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional system prompt for the connector.',
      }),
    ),
    protocol: Type.Literal('http'),
  },
  { ref: 'CreateHTTPConnectorRequest' },
)

export type CreateHTTPConnectorRequest = Static<typeof CreateHTTPConnectorRequestSchema>

export const UpdateHTTPConnectorRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([Type.String({ maxLength: 255 }), Type.Null()], {
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'The name of the connector.' }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The description of the connector.',
      }),
    ),
    icon_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
        description:
          'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
      }),
    ),
    auth_methods: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Union([
                Type.Intersect([
                  OAuth2AuthMethodSchema,
                  Type.Object({ method_type: Type.Literal('oauth2') }),
                ]),
                Type.Intersect([
                  BearerAuthMethodSchema,
                  Type.Object({ method_type: Type.Literal('bearer') }),
                ]),
                Type.Intersect([
                  NoneAuthMethodSchema,
                  Type.Object({ method_type: Type.Literal('none') }),
                ]),
              ]),
              AuthenticationMethodCreateOrUpdateRequestSchema,
            ]),
          ),
          Type.Null(),
        ],
        { description: 'Authentication methods supported by the connector.' },
      ),
    ),
    protocol: Type.Literal('http'),
  },
  { ref: 'UpdateHTTPConnectorRequest', additionalProperties: false },
)

export type UpdateHTTPConnectorRequest = Static<typeof UpdateHTTPConnectorRequestSchema>

export const ConnectorToolResultMetadataSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean({ default: false })),
    structuredContent: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    _meta: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  {
    ref: 'ConnectorToolResultMetadata',
    description: 'MCP-specific result metadata (isError, structuredContent, _meta).',
  },
)

export type ConnectorToolResultMetadata = Static<typeof ConnectorToolResultMetadataSchema>

export const ConnectorToolCallMetadataSchema = Type.Object(
  { mcp_meta: Type.Optional(Type.Union([ConnectorToolResultMetadataSchema, Type.Null()])) },
  {
    ref: 'ConnectorToolCallMetadata',
    description:
      "Metadata wrapper for MCP tool call responses.\n\nNests MCP-specific fields under `mcp_meta` to avoid collisions with other\nmetadata keys (e.g. `tool_call_result`) in Harmattan's streaming deltas.",
  },
)

export type ConnectorToolCallMetadata = Static<typeof ConnectorToolCallMetadataSchema>

export const ConnectorCallToolRequestSchema = Type.Object(
  { arguments: Type.Optional(Type.Any()) },
  { ref: 'ConnectorCallToolRequest', description: 'Request body for calling an MCP tool.' },
)

export type ConnectorCallToolRequest = Static<typeof ConnectorCallToolRequestSchema>

export const ConnectorToolCallResponseSchema = Type.Object(
  {
    content: Type.Array(
      Type.Union([
        Type.Intersect([TextContentSchema, Type.Object({ type: Type.Literal('text') })]),
        Type.Intersect([ImageContentSchema, Type.Object({ type: Type.Literal('image') })]),
        Type.Intersect([AudioContentSchema, Type.Object({ type: Type.Literal('audio') })]),
        Type.Intersect([ResourceLinkSchema, Type.Object({ type: Type.Literal('resource_link') })]),
        Type.Intersect([EmbeddedResourceSchema, Type.Object({ type: Type.Literal('resource') })]),
      ]),
    ),
    metadata: Type.Optional(Type.Union([ConnectorToolCallMetadataSchema, Type.Null()])),
  },
  {
    ref: 'ConnectorToolCallResponse',
    description:
      'Response from calling an MCP tool.\n\nWe override mcp_types.CallToolResult because:\n- Models only support `content`, not `structuredContent` at top level\n- Downstream consumers (le-chat, etc.) need structuredContent/isError/_meta via metadata\n\nSYNC: Keep in sync with Harmattan (orchestrator) for harmonized tool result processing.',
  },
)

export type ConnectorToolCallResponse = Static<typeof ConnectorToolCallResponseSchema>

export const CreateTriggerActionSchema = Type.Object(
  {
    primitive_id: Type.String({
      description: 'ID of the target primitive (workflow, agent, or app)',
    }),
    type: TriggerActionTypeSchema,
  },
  { ref: 'CreateTriggerAction' },
)

export type CreateTriggerAction = Static<typeof CreateTriggerActionSchema>

export const TriggerActionSchema = Type.Object(
  { primitive_id: Type.String(), type: TriggerActionTypeSchema },
  { ref: 'TriggerAction' },
)

export type TriggerAction = Static<typeof TriggerActionSchema>

export const CreateTriggerSchema = Type.Object(
  {
    event_source_id: Type.String({
      format: 'uuid',
      description: 'ID of the event source that fires this trigger',
    }),
    handler: TriggerHandlerSchema,
    action: CreateTriggerActionSchema,
    filters: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "jmespath expression to filter events, e.g. event_type == 'push' && repository.name == 'dashboard'",
      }),
    ),
    owner_type: TriggersOwnerTypeSchema,
    title: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable title of the trigger',
    }),
  },
  { ref: 'CreateTrigger' },
)

export type CreateTrigger = Static<typeof CreateTriggerSchema>

export const CreateWebhookSchema = Type.Object(
  {
    provider: WebhookProviderSchema,
    owner_type: Type.Optional(Type.Intersect([TriggersOwnerTypeSchema], { default: 'workspace' })),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for this webhook',
    }),
    description: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description: 'What this webhook is used for',
      }),
    ),
    secret: Type.Optional(
      Type.Union([Type.String({ minLength: 15, maxLength: 1024 }), Type.Null()], {
        description: 'Signing secret provided by the third-party provider',
      }),
    ),
    encryption_key: Type.Optional(
      Type.Union([Type.String({ minLength: 15, maxLength: 16384 }), Type.Null()], {
        description: 'Encryption key used to decrypt webhook payloads',
      }),
    ),
    url_verification_token: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 1024 }), Type.Null()], {
        description:
          'Token the provider echoes back when verifying the URL. Required for WhatsApp (paste the same value in the Verify token field of the Meta App Dashboard), forbidden for other providers',
      }),
    ),
    expires_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    signature_hash_algorithm: Type.Optional(
      Type.Union([WebhookSignatureHashAlgorithmSchema, Type.Null()]),
    ),
    signature_header_name: Type.Optional(
      Type.Union([Type.String({ maxLength: 256 }), Type.Null()]),
    ),
    validity_period_second: Type.Optional(
      Type.Union([Type.Integer({ exclusiveMinimum: 0, maximum: 604800 }), Type.Null()], {
        description:
          'Maximum allowed drift in seconds between the signed timestamp and reception time, eg 300',
      }),
    ),
    signature_extractor_regex: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description: 'Regex to extract signature, eg sha256=(.*)',
      }),
    ),
    timestamp_extractor_regex: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description:
          'Regex to extract the timestamp from the rendered timestamp_pattern (the signature header by default), used as {timestamp}, eg t=([^,]+). Defaults to the whole value when timestamp_pattern is set',
      }),
    ),
    timestamp_pattern: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description:
          'Pattern for the timestamp used as {timestamp}, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {headers.X-Slack-Request-Timestamp} or {body.webhookTimestamp}. Defaults to the signature header when timestamp_extractor_regex is set',
      }),
    ),
    signature_payload_pattern: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description: 'Pattern for signature payload, eg {body} or {timestamp}.{body}',
      }),
    ),
    signature_encoding: Type.Optional(Type.Union([WebhookSignatureEncodingSchema, Type.Null()])),
    success_status_code: Type.Optional(
      Type.Union([Type.Integer({ minimum: 200, maximum: 299 }), Type.Null()], {
        description: 'HTTP status code returned for accepted deliveries, eg 200',
      }),
    ),
    event_type_pattern: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description:
          'Pattern for the event type, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.type} or {headers.X-GitHub-Event}',
      }),
    ),
    event_id_pattern: Type.Optional(
      Type.Union([Type.String({ maxLength: 1024 }), Type.Null()], {
        description:
          'Pattern for a unique event identifier used to deduplicate deliveries, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.id} or {body.event_id}.{headers.X-Delivery-Id}. Defaults to a hash of the request body',
      }),
    ),
  },
  { ref: 'CreateWebhook' },
)

export type CreateWebhook = Static<typeof CreateWebhookSchema>

export const TriggerEventSchema = Type.Object(
  {
    event_id: Type.String({ format: 'uuid' }),
    trigger_id: Type.String({ format: 'uuid' }),
    source_id: Type.String({ format: 'uuid' }),
    status: TriggerStatusValueSchema,
    received_at: Type.String({ format: 'date-time' }),
    submitted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    triggered_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    detail: Type.Union([Type.String(), Type.Null()]),
    url: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'TriggerEvent' },
)

export type TriggerEvent = Static<typeof TriggerEventSchema>

export const TriggerEventListSchema = Type.Object(
  { data: Type.Array(TriggerEventSchema) },
  { ref: 'TriggerEventList' },
)

export type TriggerEventList = Static<typeof TriggerEventListSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    creator_id: Type.String({ format: 'uuid' }),
    organization_id: Type.String({ format: 'uuid' }),
    workspace_id: Type.String({ format: 'uuid' }),
    owner_type: TriggersOwnerTypeSchema,
    provider: WebhookProviderSchema,
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.String(),
    http_method: Type.String(),
    url_verified: Type.Union([Type.Boolean(), Type.Null()]),
    url_verification_token: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token the provider echoes back when verifying the URL (WhatsApp: the Verify token)',
      }),
    ),
    signature_hash_algorithm: Type.Union([WebhookSignatureHashAlgorithmSchema, Type.Null()]),
    signature_header_name: Type.Union([Type.String(), Type.Null()]),
    validity_period_second: Type.Union([Type.Integer(), Type.Null()]),
    signature_extractor_regex: Type.Union([Type.String(), Type.Null()]),
    timestamp_extractor_regex: Type.Union([Type.String(), Type.Null()]),
    signature_payload_pattern: Type.Union([Type.String(), Type.Null()]),
    signature_encoding: Type.Union([WebhookSignatureEncodingSchema, Type.Null()]),
    success_status_code: Type.Union([Type.Integer(), Type.Null()]),
    event_type_path: Type.Optional(Type.Union([Type.String(), Type.Null()], { deprecated: true })),
    event_type_pattern: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_id_pattern: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp_pattern: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expires_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const TriggerSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    creator_id: Type.String({ format: 'uuid' }),
    workspace_id: Type.String({ format: 'uuid' }),
    organization_id: Type.String({ format: 'uuid' }),
    customer_id: Type.String({ format: 'uuid' }),
    owner_type: TriggersOwnerTypeSchema,
    event_source: WebhookSchema,
    handler: TriggerHandlerSchema,
    action: TriggerActionSchema,
    filters: Type.Union([Type.String(), Type.Null()]),
    title: Type.String(),
  },
  { ref: 'Trigger' },
)

export type Trigger = Static<typeof TriggerSchema>

export const WebhookSigningSecretSchema = Type.Object(
  { signing_secret: Type.String() },
  {
    ref: 'WebhookSigningSecret',
    description: 'Signing secret for a Notion webhook, returned to complete URL verification',
  },
)

export type WebhookSigningSecret = Static<typeof WebhookSigningSecretSchema>

export const BudgetDetailSchema = Type.Object(
  {
    usage_percentage: Type.Number({
      description: 'Percentage of the budget consumed for the requested billing period (0-100).',
      examples: [42.5],
    }),
    initial_budget: Type.Number({
      description:
        'Initial budget allocated for the billing period, expressed in the budget currency.',
      examples: [300],
    }),
    currency: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'ISO 4217 currency code of the budget (e.g. EUR, USD). The applicable budget is lazily materialized for the requested period, so this is only null when no budget could be derived.',
        examples: ['EUR'],
      }),
    ),
    reset_at: Type.String({
      format: 'date-time',
      description:
        'Timestamp at which the requested billing period resets (start of the next period).',
      examples: ['2026-08-01T00:00:00Z'],
    }),
    payg_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether pay-as-you-go overage is enabled for this budget type. Only meaningful for the Vibe budget.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'BudgetDetail' },
)

export type BudgetDetail = Static<typeof BudgetDetailSchema>

export const GetBudgetResponseSchema = Type.Object(
  { vibe_budget: BudgetDetailSchema, api_budget: BudgetDetailSchema },
  { ref: 'GetBudgetResponse' },
)

export type GetBudgetResponse = Static<typeof GetBudgetResponseSchema>

export const GetSubscriptionResponseSchema = Type.Object(
  {
    plan_name: Type.String({
      description:
        'Unified plan name. One of: FREE, INDIVIDUAL, EDU, TEAM. Reflects the active Mistral licence (chat subscription) or FREE when no subscription exists.',
      examples: ['INDIVIDUAL', 'FREE'],
    }),
    payg_enabled: Type.Boolean({
      description: 'Whether pay-as-you-go is active (an API subscription is active).',
      examples: [false],
    }),
    vibe_payg_enabled: Type.Boolean({
      description: 'Whether pay-as-you-go is enabled for Vibe Code specifically.',
      examples: [false],
    }),
    enterprise: Type.Boolean({
      description: 'Whether the organization is on the Enterprise tier (org_tier == ENTERPRISE).',
      examples: [false],
    }),
  },
  { ref: 'GetSubscriptionResponse' },
)

export type GetSubscriptionResponse = Static<typeof GetSubscriptionResponseSchema>

export const DashboardUserContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
}
export const BearerUserContextAuthSecurityScheme = {
  type: 'http',
  description:
    'Bearer token. The gateway validates the token and forwards authenticated user context to the dashboard.',
  scheme: 'bearer',
}
export const DashboardUserOrServiceAccountContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
}
export const DashboardContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
}
export const AdminApiKeySecurityScheme = {
  type: 'http',
  description:
    'Admin-scoped API key passed as a bearer token. Standard workspace/inference API keys are rejected.',
  scheme: 'bearer',
}
export const ApiKeySecurityScheme = { type: 'http', scheme: 'bearer' }
