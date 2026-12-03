import { t } from 'elysia'

export const ListSortDirectionSchema = t.UnionEnum(
  ['list_sort_direction_unspecified', 'list_sort_direction_asc', 'list_sort_direction_desc'],
  { title: 'ListSortDirection', default: undefined },
)

export const ListSortFieldSchema = t.UnionEnum(
  [
    'list_sort_field_unspecified',
    'list_sort_field_created_at',
    'list_sort_field_last_modified_at',
    'list_sort_field_name',
    'list_sort_field_title',
  ],
  { title: 'ListSortField', default: undefined },
)

export const ShareRelationSchema = t.UnionEnum(['share_relation_unspecified', 'reader', 'writer'], {
  title: 'ShareRelation',
  description: 'Relation a subject holds on a shared registry object.',
  default: undefined,
})

export const RegistrySharingScopeSchema = t.UnionEnum(
  ['sharing_scope_unspecified', 'private', 'workspace'],
  { title: 'RegistrySharingScope', default: undefined },
)

export const AliasListSchema = t.Object(
  { values: t.Optional(t.Array(t.String(), { title: 'values' })) },
  {
    additionalProperties: false,
    title: 'AliasList',
    description:
      'Presence wrapper for a set of alias labels on update RPCs. As a message field it carries presence, so callers can distinguish "leave aliases unchanged" (field omitted) from "clear all aliases" (field set, empty ``values``).',
  },
)

export const PromptVariableSchema = t.Object(
  { name: t.Optional(t.String({ title: 'name', description: 'Stable object name.' })) },
  { additionalProperties: false, title: 'PromptVariable' },
)

export const PromptDefinitionSchema = t.Object(
  {
    content: t.String({ title: 'content', description: 'Prompt template content.' }),
    variables: t.Optional(
      t.Array(PromptVariableSchema, {
        title: 'variables',
        description: 'Variables used by the prompt.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PromptDefinition',
    description: 'Versioned prompt content.',
  },
)

export const CreatePromptRequestSchema = t.Object(
  {
    name: t.String({ title: 'name', description: 'Stable object name.' }),
    definition: PromptDefinitionSchema,
    title: t.Optional(
      t.Union([t.String({ title: 'title', description: 'Display title.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ title: 'description', description: 'Display description.' }), t.Null()]),
    ),
    notes: t.Optional(
      t.Union([t.String({ title: 'notes', description: 'Notes for this version.' }), t.Null()]),
    ),
    sharingScope: t.Optional(RegistrySharingScopeSchema),
    aliases: t.Optional(
      t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
    ),
    workspaceRelation: t.Optional(ShareRelationSchema),
  },
  { additionalProperties: false, title: 'CreatePromptRequest' },
)

export const CreatePromptVersionResponseSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    deduplicated: t.Optional(t.Boolean({ example: false, title: 'deduplicated' })),
  },
  { additionalProperties: false, title: 'CreatePromptVersionResponse' },
)

export const DeletePromptResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'DeletePromptResponse' },
)

export const TimestampSchema = t.Date({
  examples: ['1s', '1.000340012s'],
  title: 'Timestamp',
  description: 'RFC 3339 timestamp.',
})

export const PromptVersionSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    definition: t.Optional(PromptDefinitionSchema),
    notes: t.Optional(t.String({ title: 'notes', description: 'Notes for this version.' })),
    aliases: t.Optional(
      t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
    ),
    createdAt: t.Optional(TimestampSchema),
  },
  { additionalProperties: false, title: 'PromptVersion' },
)

export const ListPromptVersionsResponseSchema = t.Object(
  { data: t.Optional(t.Array(PromptVersionSchema, { title: 'data' })) },
  { additionalProperties: false, title: 'ListPromptVersionsResponse' },
)

export const PromptSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id' })),
    name: t.Optional(t.String({ title: 'name', description: 'Stable object name.' })),
    definition: t.Optional(PromptDefinitionSchema),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    notes: t.Optional(t.String({ title: 'notes', description: 'Notes for this version.' })),
    aliases: t.Optional(
      t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
    ),
    sharingScope: t.Optional(RegistrySharingScopeSchema),
    createdAt: t.Optional(TimestampSchema),
    updatedAt: t.Optional(TimestampSchema),
    latestVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'latest_version',
        description: 'Latest version number.',
      }),
    ),
    title: t.Optional(t.String({ title: 'title', description: 'Display title.' })),
    description: t.Optional(
      t.String({ title: 'description', description: 'Display description.' }),
    ),
    createdBy: t.Optional(t.String({ title: 'created_by' })),
    versionCreatedAt: t.Optional(TimestampSchema),
  },
  { additionalProperties: false, title: 'Prompt' },
)

export const ListPromptsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(PromptSchema, { title: 'data' })),
    nextPageToken: t.Optional(t.String({ title: 'next_page_token' })),
  },
  { additionalProperties: false, title: 'ListPromptsResponse' },
)

export const SkillAssetContentSchema = t.Union(
  [
    t.Object(
      { rawContent: t.String({ format: 'byte', title: 'raw_content' }) },
      { title: 'raw_content' },
    ),
    t.Object({ textContent: t.String({ title: 'text_content' }) }, { title: 'text_content' }),
  ],
  { title: 'SkillAssetContent' },
)

export const SkillDefinitionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'Model-facing trigger and usage description.',
      }),
    ),
    body: t.Optional(t.String({ title: 'body', description: 'Skill body content.' })),
    assets: t.Optional(
      t.Record(t.String(), SkillAssetContentSchema, {
        title: 'assets',
        description: 'Additional files available to the skill.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SkillDefinition',
    description: 'Versioned skill content.',
  },
)

export const CreateSkillRequestSchema = t.Object(
  {
    name: t.String({ title: 'name', description: 'Stable object name.' }),
    definition: SkillDefinitionSchema,
    notes: t.Optional(
      t.Union([t.String({ title: 'notes', description: 'Notes for this version.' }), t.Null()]),
    ),
    sharingScope: t.Optional(RegistrySharingScopeSchema),
    aliases: t.Optional(
      t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
    ),
    workspaceRelation: t.Optional(ShareRelationSchema),
  },
  { additionalProperties: false, title: 'CreateSkillRequest' },
)

export const CreateSkillVersionResponseSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    deduplicated: t.Optional(t.Boolean({ example: false, title: 'deduplicated' })),
  },
  { additionalProperties: false, title: 'CreateSkillVersionResponse' },
)

export const DeleteSkillResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'DeleteSkillResponse' },
)

export const SkillVersionSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    definition: t.Optional(SkillDefinitionSchema),
    notes: t.Optional(t.String({ title: 'notes', description: 'Notes for this version.' })),
    aliases: t.Optional(
      t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
    ),
    createdAt: t.Optional(TimestampSchema),
  },
  { additionalProperties: false, title: 'SkillVersion' },
)

export const ListSkillVersionsResponseSchema = t.Object(
  { data: t.Optional(t.Array(SkillVersionSchema, { title: 'data' })) },
  { additionalProperties: false, title: 'ListSkillVersionsResponse' },
)

export const SkillSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id' })),
    name: t.Optional(t.String({ title: 'name', description: 'Stable object name.' })),
    definition: t.Optional(SkillDefinitionSchema),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'version',
      }),
    ),
    notes: t.Optional(t.String({ title: 'notes', description: 'Notes for this version.' })),
    aliases: t.Optional(
      t.Array(t.String(), { title: 'aliases', description: 'Aliases pointing to this version.' }),
    ),
    sharingScope: t.Optional(RegistrySharingScopeSchema),
    createdAt: t.Optional(TimestampSchema),
    updatedAt: t.Optional(TimestampSchema),
    latestVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'latest_version',
        description: 'Latest version number.',
      }),
    ),
  },
  { additionalProperties: false, title: 'Skill' },
)

export const ListSkillsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SkillSchema, { title: 'data' })),
    nextPageToken: t.Optional(t.String({ title: 'next_page_token' })),
  },
  { additionalProperties: false, title: 'ListSkillsResponse' },
)

export const AudioSpeechCapabilitiesSchema = t.Object(
  {
    modes: t.Optional(
      t.Array(t.String(), {
        title: 'Modes',
        description: 'Supported modes: `offline` and/or `realtime`.',
      }),
    ),
    instruction: t.Optional(t.Boolean({ title: 'Instruction', default: false })),
    response_formats: t.Optional(
      t.Array(t.String(), {
        title: 'Response Formats',
        description: 'Accepted `response_format` values.',
      }),
    ),
  },
  { title: 'AudioSpeechCapabilities' },
)

export const StreamingDelayRangeSchema = t.Object(
  {
    min: t.Integer({ maximum: 9007199254740991, title: 'Min' }),
    max: t.Integer({ maximum: 9007199254740991, title: 'Max' }),
  },
  { title: 'StreamingDelayRange' },
)

export const AudioTranscriptionCapabilitiesSchema = t.Object(
  {
    modes: t.Optional(
      t.Array(t.String(), {
        title: 'Modes',
        description: 'Supported modes: `offline` and/or `realtime`.',
      }),
    ),
    diarization: t.Optional(t.Boolean({ title: 'Diarization', default: false })),
    context_bias: t.Optional(t.Boolean({ title: 'Context Bias', default: false })),
    turn_detection: t.Optional(
      t.Boolean({ title: 'Turn Detection', description: 'Realtime only.', default: false }),
    ),
    timestamp_granularities: t.Optional(
      t.Array(t.String(), {
        title: 'Timestamp Granularities',
        description: 'Offline only: `segment` and/or `word`.',
      }),
    ),
    languages: t.Optional(
      t.Array(t.String(), {
        title: 'Languages',
        description: 'ISO 639-1 codes accepted by `language`. Empty if it cannot be set.',
      }),
    ),
    streaming_delays_ms: t.Optional(
      t.Array(StreamingDelayRangeSchema, {
        title: 'Streaming Delays Ms',
        description: 'Realtime only: inclusive ranges of accepted target streaming delays.',
      }),
    ),
  },
  { title: 'AudioTranscriptionCapabilities' },
)

export const ModelCapabilitiesSchema = t.Object(
  {
    completion_chat: t.Optional(t.Boolean({ title: 'Completion Chat', default: false })),
    function_calling: t.Optional(t.Boolean({ title: 'Function Calling', default: false })),
    reasoning: t.Optional(t.Boolean({ title: 'Reasoning', default: false })),
    completion_fim: t.Optional(t.Boolean({ title: 'Completion Fim', default: false })),
    fine_tuning: t.Optional(t.Boolean({ title: 'Fine Tuning', default: false })),
    vision: t.Optional(t.Boolean({ title: 'Vision', default: false })),
    ocr: t.Optional(t.Boolean({ title: 'Ocr', default: false })),
    classification: t.Optional(t.Boolean({ title: 'Classification', default: false })),
    moderation: t.Optional(t.Boolean({ title: 'Moderation', default: false })),
    embedding: t.Optional(t.Boolean({ title: 'Embedding', default: false })),
    audio: t.Optional(t.Boolean({ title: 'Audio', default: false })),
    audio_transcription: t.Optional(t.Boolean({ title: 'Audio Transcription', default: false })),
    audio_transcription_realtime: t.Optional(
      t.Boolean({ title: 'Audio Transcription Realtime', default: false }),
    ),
    audio_speech: t.Optional(t.Boolean({ title: 'Audio Speech', default: false })),
    unified_resources: t.Optional(t.Boolean({ title: 'Unified Resources', default: false })),
  },
  {
    title: 'ModelCapabilities',
    description:
      "This is populated by Harmattan, but some fields have a name\nthat we don't want to expose in the API.",
  },
)

export const BaseModelCardSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.String({ title: 'Object', default: 'model' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created' })),
    owned_by: t.Optional(t.String({ title: 'Owned By', default: 'mistralai' })),
    capabilities: ModelCapabilitiesSchema,
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    max_context_length: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Context Length', default: 32768 }),
    ),
    aliases: t.Optional(t.Array(t.String(), { title: 'Aliases', default: [] })),
    deprecation: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Deprecation' })),
    deprecation_replacement_model: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Deprecation Replacement Model' }),
    ),
    default_model_temperature: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Default Model Temperature' }),
    ),
    internal: t.Optional(t.Boolean({ title: 'Internal', default: false })),
    billing_model_name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Billing Model Name' }),
    ),
    type: t.Optional(t.Literal('base', { title: 'Type', default: 'base' })),
    audio_transcription_capabilities: t.Optional(
      t.Union([AudioTranscriptionCapabilitiesSchema, t.Null()]),
    ),
    audio_speech_capabilities: t.Optional(t.Union([AudioSpeechCapabilitiesSchema, t.Null()])),
  },
  { title: 'BaseModelCard' },
)

export const FTModelCardSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.String({ title: 'Object', default: 'model' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Created' })),
    owned_by: t.Optional(t.String({ title: 'Owned By', default: 'mistralai' })),
    capabilities: ModelCapabilitiesSchema,
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    max_context_length: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Context Length', default: 32768 }),
    ),
    aliases: t.Optional(t.Array(t.String(), { title: 'Aliases', default: [] })),
    deprecation: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Deprecation' })),
    deprecation_replacement_model: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Deprecation Replacement Model' }),
    ),
    default_model_temperature: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Default Model Temperature' }),
    ),
    internal: t.Optional(t.Boolean({ title: 'Internal', default: false })),
    billing_model_name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Billing Model Name' }),
    ),
    type: t.Optional(t.Literal('fine-tuned', { title: 'Type', default: 'fine-tuned' })),
    job: t.String({ title: 'Job' }),
    root: t.String({ title: 'Root' }),
    archived: t.Optional(t.Boolean({ title: 'Archived', default: false })),
  },
  { title: 'FTModelCard', description: 'Extra fields for fine-tuned models.' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
    input: t.Optional(t.Unknown()),
    ctx: t.Optional(t.Object({}, { title: 'Context' })),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const IPAPhonemeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'IPAPhoneme',
    description:
      "The IPA phone inventory usable in pronunciation hints.\n\n``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS\nthe IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating\nat the API boundary (pydantic rejects any phone outside this set). **Append-only**: never\nreorder or remove entries, only add new phones (e.g. for future languages) at the end.",
    default: undefined,
  },
)

export const MetadataDictSchema = t.Object(
  {},
  { title: 'MetadataDict', description: 'Custom type for metadata with embedded validation.' },
)

export const ModelListSchema = t.Object(
  {
    object: t.Optional(t.String({ title: 'Object', default: 'list' })),
    data: t.Optional(t.Array(t.Union([BaseModelCardSchema, FTModelCardSchema]), { title: 'Data' })),
  },
  { title: 'ModelList' },
)

export const RawAudioSchema = t.Object(
  { data: t.Union([t.String(), t.String()], { title: 'Data' }) },
  { additionalProperties: false, title: 'RawAudio' },
)

export const SpeechAssistantTurnSchema = t.Object(
  {
    role: t.Literal('assistant', { title: 'Role' }),
    text: t.String({ title: 'Text', description: 'Text the assistant spoke on this turn.' }),
    audio: RawAudioSchema,
  },
  { additionalProperties: false, title: 'SpeechAssistantTurn' },
)

export const SpeechOutputFormatSchema = t.UnionEnum(['pcm', 'wav', 'mp3', 'flac', 'opus'], {
  title: 'SpeechOutputFormat',
  default: undefined,
})

export const SpeechUserTurnSchema = t.Object(
  { role: t.Literal('user', { title: 'Role' }), audio: RawAudioSchema },
  { additionalProperties: false, title: 'SpeechUserTurn' },
)

export const SpeechRequestSchema = t.Object(
  {
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    metadata: t.Optional(t.Union([MetadataDictSchema, t.Null()])),
    stream: t.Optional(t.Boolean({ title: 'Stream', default: false })),
    prompt_cache_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Prompt Cache Key' })),
    voice_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Voice Id',
        description: 'The preset or custom voice to use for generating the speech.',
      }),
    ),
    ref_audio: t.Optional(
      t.Union([t.String(), t.String(), t.Null()], {
        title: 'Ref Audio',
        description: 'The audio reference for generating the speech.',
      }),
    ),
    input: t.String({ title: 'Input', description: 'Text to generate a speech from' }),
    expressiveness: t.Optional(
      t.Union([t.Number({ minimum: 1, maximum: 5 }), t.Null()], {
        title: 'Expressiveness',
        description:
          'Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0.',
      }),
    ),
    phoneme_hints: t.Optional(
      t.Union([t.Record(t.String(), t.Array(IPAPhonemeSchema)), t.Null()], {
        title: 'Phoneme Hints',
        description:
          'Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones.',
      }),
    ),
    conversation_history: t.Optional(
      t.Union([t.Array(t.Union([SpeechUserTurnSchema, SpeechAssistantTurnSchema])), t.Null()], {
        title: 'Conversation History',
        description:
          'Prior turns, oldest first, alternating and ending on a user turn: `input` is the assistant reply to it. Conditions delivery, not speaker: set `voice_id` to choose the speaker. Requires `voice_id` to be a preset voice whose `kind` is `pvc`. Cannot be combined with `ref_audio`.',
      }),
    ),
    response_format: t.Optional(SpeechOutputFormatSchema),
  },
  { title: 'SpeechRequest' },
)

export const ResponsesAnnotationContainerFileCitationSchema = t.Object(
  {
    container_id: t.String({ title: 'Container Id' }),
    end_index: t.Integer({ maximum: 9007199254740991, title: 'End Index' }),
    file_id: t.String({ title: 'File Id' }),
    filename: t.String({ title: 'Filename' }),
    start_index: t.Integer({ maximum: 9007199254740991, title: 'Start Index' }),
    type: t.Literal('container_file_citation', { title: 'Type' }),
  },
  { title: 'ResponsesAnnotationContainerFileCitation' },
)

export const ResponsesAnnotationFileCitationSchema = t.Object(
  {
    file_id: t.String({ title: 'File Id' }),
    filename: t.String({ title: 'Filename' }),
    index: t.Integer({ maximum: 9007199254740991, title: 'Index' }),
    type: t.Literal('file_citation', { title: 'Type' }),
  },
  { title: 'ResponsesAnnotationFileCitation' },
)

export const ResponsesAnnotationFilePathSchema = t.Object(
  {
    file_id: t.String({ title: 'File Id' }),
    index: t.Integer({ maximum: 9007199254740991, title: 'Index' }),
    type: t.Literal('file_path', { title: 'Type' }),
  },
  { title: 'ResponsesAnnotationFilePath' },
)

export const ResponsesAnnotationURLCitationSchema = t.Object(
  {
    end_index: t.Integer({ maximum: 9007199254740991, title: 'End Index' }),
    start_index: t.Integer({ maximum: 9007199254740991, title: 'Start Index' }),
    title: t.String({ title: 'Title' }),
    type: t.Literal('url_citation', { title: 'Type' }),
    url: t.String({ title: 'Url' }),
  },
  { title: 'ResponsesAnnotationURLCitation' },
)

export const ResponsesCallerDirectSchema = t.Object(
  { type: t.Literal('direct', { title: 'Type' }) },
  { title: 'ResponsesCallerDirect' },
)

export const ResponsesCallerProgramSchema = t.Object(
  { caller_id: t.String({ title: 'Caller Id' }), type: t.Literal('program', { title: 'Type' }) },
  { title: 'ResponsesCallerProgram' },
)

export const ResponsesContentSchema = t.Object(
  { text: t.String({ title: 'Text' }), type: t.Literal('reasoning_text', { title: 'Type' }) },
  { title: 'ResponsesContent' },
)

export const ResponsesTextSchema = t.Object(
  { type: t.Literal('text', { title: 'Type' }) },
  { title: 'ResponsesText' },
)

export const ResponsesGrammarSchema = t.Object(
  {
    definition: t.String({ title: 'Definition' }),
    syntax: t.UnionEnum(['lark', 'regex'], { title: 'Syntax', default: undefined }),
    type: t.Literal('grammar', { title: 'Type' }),
  },
  { title: 'ResponsesGrammar' },
)

export const ResponsesCustomToolSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('custom', { title: 'Type' }),
    allowed_callers: t.Optional(
      t.Union(
        [t.Array(t.UnionEnum(['direct', 'programmatic'], { default: undefined })), t.Null()],
        { title: 'Allowed Callers', default: null },
      ),
    ),
    async: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Async', default: null })),
    defer_loading: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Defer Loading', default: null }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Description', default: null }),
    ),
    format: t.Optional(
      t.Union([ResponsesTextSchema, ResponsesGrammarSchema, t.Null()], {
        title: 'Format',
        default: null,
      }),
    ),
  },
  { title: 'ResponsesCustomTool' },
)

export const ResponsesPromptCacheBreakpointSchema = t.Object(
  {
    mode: t.Literal('explicit', { title: 'Mode' }),
    ttl: t.Optional(
      t.Union([t.UnionEnum(['30m', '12h'], { default: undefined }), t.Null()], { title: 'Ttl' }),
    ),
  },
  { title: 'ResponsesPromptCacheBreakpoint' },
)

export const ResponsesInputTextSchema = t.Object(
  {
    text: t.String({ title: 'Text' }),
    type: t.Literal('input_text', { title: 'Type' }),
    prompt_cache_breakpoint: t.Optional(t.Union([ResponsesPromptCacheBreakpointSchema, t.Null()])),
  },
  { title: 'ResponsesInputText' },
)

export const ResponsesInputImageSchema = t.Object(
  {
    detail: t.UnionEnum(['low', 'high', 'auto', 'original'], {
      title: 'Detail',
      default: undefined,
    }),
    type: t.Literal('input_image', { title: 'Type' }),
    file_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Id' })),
    image_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Image Url' })),
    prompt_cache_breakpoint: t.Optional(t.Union([ResponsesPromptCacheBreakpointSchema, t.Null()])),
  },
  { title: 'ResponsesInputImage' },
)

export const ResponsesInputFileSchema = t.Object(
  {
    type: t.Literal('input_file', { title: 'Type' }),
    detail: t.Optional(
      t.Union([t.UnionEnum(['auto', 'low', 'high'], { default: undefined }), t.Null()], {
        title: 'Detail',
      }),
    ),
    file_data: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Data' })),
    file_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Id' })),
    file_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Url' })),
    filename: t.Optional(t.Union([t.String(), t.Null()], { title: 'Filename' })),
    prompt_cache_breakpoint: t.Optional(t.Union([ResponsesPromptCacheBreakpointSchema, t.Null()])),
  },
  { title: 'ResponsesInputFile' },
)

export const ResponsesEasyInputMessageSchema = t.Object(
  {
    content: t.Union(
      [
        t.String(),
        t.Array(
          t.Union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
        ),
      ],
      { title: 'Content' },
    ),
    role: t.UnionEnum(['user', 'assistant', 'system', 'developer'], {
      title: 'Role',
      default: undefined,
    }),
    phase: t.Optional(
      t.Union([t.UnionEnum(['commentary', 'final_answer'], { default: undefined }), t.Null()], {
        title: 'Phase',
      }),
    ),
    type: t.Optional(t.Union([t.Literal('message'), t.Null()], { title: 'Type' })),
  },
  { title: 'ResponsesEasyInputMessage' },
)

export const ResponsesFunctionCallOutputCallerDirectSchema = t.Object(
  { type: t.Literal('direct', { title: 'Type' }) },
  { title: 'ResponsesFunctionCallOutputCallerDirect' },
)

export const ResponsesFunctionCallOutputCallerProgramSchema = t.Object(
  { caller_id: t.String({ title: 'Caller Id' }), type: t.Literal('program', { title: 'Type' }) },
  { title: 'ResponsesFunctionCallOutputCallerProgram' },
)

export const ResponsesFunctionToolSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    parameters: t.Optional(
      t.Union([t.Object({}), t.Null()], { title: 'Parameters', default: null }),
    ),
    strict: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Strict', default: null })),
    type: t.Literal('function', { title: 'Type' }),
    allowed_callers: t.Optional(
      t.Union(
        [t.Array(t.UnionEnum(['direct', 'programmatic'], { default: undefined })), t.Null()],
        { title: 'Allowed Callers', default: null },
      ),
    ),
    async: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Async', default: null })),
    defer_loading: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Defer Loading', default: null }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Description', default: null }),
    ),
    output_schema: t.Optional(
      t.Union([t.Object({}), t.Null()], { title: 'Output Schema', default: null }),
    ),
  },
  { title: 'ResponsesFunctionTool' },
)

export const ResponsesIncompleteDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.Union(
        [
          t.UnionEnum(['max_output_tokens', 'max_messages', 'content_filter', 'steered'], {
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Reason', default: null },
      ),
    ),
  },
  { title: 'ResponsesIncompleteDetails' },
)

export const CountResponseInputTokensResponseSchema = t.Object(
  {
    input_tokens: t.Integer({ maximum: 9007199254740991, title: 'Input Tokens' }),
    object: t.Literal('response.input_tokens', { title: 'Object' }),
  },
  { title: 'CountResponseInputTokensResponse' },
)

export const ResponsesInputTokensDetailsSchema = t.Object(
  {
    cache_write_tokens: t.Integer({ maximum: 9007199254740991, title: 'Cache Write Tokens' }),
    cached_tokens: t.Integer({ maximum: 9007199254740991, title: 'Cached Tokens' }),
  },
  { title: 'ResponsesInputTokensDetails' },
)

export const ResponsesMessageSchema = t.Object(
  {
    content: t.Array(
      t.Union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
      { title: 'Content' },
    ),
    role: t.UnionEnum(['user', 'system', 'developer'], { title: 'Role', default: undefined }),
    status: t.Optional(
      t.Union(
        [t.UnionEnum(['in_progress', 'completed', 'incomplete'], { default: undefined }), t.Null()],
        { title: 'Status' },
      ),
    ),
    type: t.Optional(t.Union([t.Literal('message'), t.Null()], { title: 'Type' })),
  },
  { title: 'ResponsesMessage' },
)

export const ResponsesMisalignmentSteerSchema = t.Object(
  { message: t.String({ title: 'Message' }) },
  { title: 'ResponsesMisalignmentSteer' },
)

export const ResponsesMisalignmentSchema = t.Object(
  {
    detailed_explanation: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Detailed Explanation', default: null }),
    ),
    error_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error Type', default: null })),
    review_target: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Review Target', default: null }),
    ),
    steer: t.Optional(t.Union([ResponsesMisalignmentSteerSchema, t.Null()], { default: null })),
  },
  { title: 'ResponsesMisalignment' },
)

export const ResponsesErrorSchema = t.Object(
  {
    code: t.UnionEnum(
      [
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
      ],
      { title: 'Code', default: undefined },
    ),
    message: t.String({ title: 'Message' }),
    misalignment: t.Optional(t.Union([ResponsesMisalignmentSchema, t.Null()], { default: null })),
    param: t.Optional(t.Union([t.String(), t.Null()], { title: 'Param', default: null })),
    type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Type', default: null })),
    reason: t.UnionEnum(['invalid_output_format', 'generation_failed', 'missing_finish_reason'], {
      title: 'Reason',
      default: undefined,
    }),
  },
  { title: 'ResponsesError' },
)

export const ResponsesOutputTextLogprobTopLogprobSchema = t.Object(
  {
    token: t.String({ title: 'Token' }),
    bytes: t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Bytes' }),
    logprob: t.Number({ title: 'Logprob' }),
  },
  { title: 'ResponsesOutputTextLogprobTopLogprob' },
)

export const ResponsesOutputTextLogprobSchema = t.Object(
  {
    token: t.String({ title: 'Token' }),
    bytes: t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Bytes' }),
    logprob: t.Number({ title: 'Logprob' }),
    top_logprobs: t.Array(ResponsesOutputTextLogprobTopLogprobSchema, { title: 'Top Logprobs' }),
  },
  { title: 'ResponsesOutputTextLogprob' },
)

export const ResponsesOutputTextSchema = t.Object(
  {
    annotations: t.Array(
      t.Union([
        ResponsesAnnotationFileCitationSchema,
        ResponsesAnnotationURLCitationSchema,
        ResponsesAnnotationContainerFileCitationSchema,
        ResponsesAnnotationFilePathSchema,
      ]),
      { title: 'Annotations' },
    ),
    text: t.String({ title: 'Text' }),
    type: t.Literal('output_text', { title: 'Type' }),
    logprobs: t.Optional(
      t.Union([t.Array(ResponsesOutputTextLogprobSchema), t.Null()], {
        title: 'Logprobs',
        default: null,
      }),
    ),
  },
  { title: 'ResponsesOutputText' },
)

export const ResponsesOutputRefusalSchema = t.Object(
  { refusal: t.String({ title: 'Refusal' }), type: t.Literal('refusal', { title: 'Type' }) },
  { title: 'ResponsesOutputRefusal' },
)

export const ResponsesOutputMessageSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    content: t.Array(t.Union([ResponsesOutputTextSchema, ResponsesOutputRefusalSchema]), {
      title: 'Content',
    }),
    role: t.Literal('assistant', { title: 'Role' }),
    status: t.UnionEnum(['in_progress', 'completed', 'incomplete'], {
      title: 'Status',
      default: undefined,
    }),
    type: t.Literal('message', { title: 'Type' }),
    phase: t.Optional(
      t.Union([t.UnionEnum(['commentary', 'final_answer'], { default: undefined }), t.Null()], {
        title: 'Phase',
        default: null,
      }),
    ),
  },
  { title: 'ResponsesOutputMessage' },
)

export const ResponsesFunctionToolCallSchema = t.Object(
  {
    arguments: t.String({ title: 'Arguments' }),
    call_id: t.String({ title: 'Call Id' }),
    name: t.String({ title: 'Name' }),
    type: t.Literal('function_call', { title: 'Type' }),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id', default: null })),
    async: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Async', default: null })),
    caller: t.Optional(
      t.Union([ResponsesCallerDirectSchema, ResponsesCallerProgramSchema, t.Null()], {
        title: 'Caller',
        default: null,
      }),
    ),
    namespace: t.Optional(t.Union([t.String(), t.Null()], { title: 'Namespace', default: null })),
    status: t.Optional(
      t.Union(
        [t.UnionEnum(['in_progress', 'completed', 'incomplete'], { default: undefined }), t.Null()],
        { title: 'Status', default: null },
      ),
    ),
  },
  { title: 'ResponsesFunctionToolCall' },
)

export const ResponsesSummarySchema = t.Object(
  { text: t.String({ title: 'Text' }), type: t.Literal('summary_text', { title: 'Type' }) },
  { title: 'ResponsesSummary' },
)

export const ResponsesReasoningItemSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    summary: t.Array(ResponsesSummarySchema, { title: 'Summary' }),
    type: t.Literal('reasoning', { title: 'Type' }),
    content: t.Optional(
      t.Union([t.Array(ResponsesContentSchema), t.Null()], { title: 'Content', default: null }),
    ),
    encrypted_content: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Encrypted Content', default: null }),
    ),
    status: t.Optional(
      t.Union(
        [t.UnionEnum(['in_progress', 'completed', 'incomplete'], { default: undefined }), t.Null()],
        { title: 'Status', default: null },
      ),
    ),
  },
  { title: 'ResponsesReasoningItem' },
)

export const ResponsesToolChoiceFunctionSchema = t.Object(
  { name: t.String({ title: 'Name' }), type: t.Literal('function', { title: 'Type' }) },
  { title: 'ResponsesToolChoiceFunction' },
)

export const ResponsesToolFunctionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('function', { title: 'Type' }),
    allowed_callers: t.Optional(
      t.Union(
        [t.Array(t.UnionEnum(['direct', 'programmatic'], { default: undefined })), t.Null()],
        { title: 'Allowed Callers', default: null },
      ),
    ),
    async: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Async', default: null })),
    defer_loading: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Defer Loading', default: null }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Description', default: null }),
    ),
    output_schema: t.Optional(
      t.Union([t.Object({}), t.Null()], { title: 'Output Schema', default: null }),
    ),
    parameters: t.Optional(
      t.Union([t.Unknown(), t.Null()], { title: 'Parameters', default: null }),
    ),
    strict: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Strict', default: null })),
  },
  { title: 'ResponsesToolFunction' },
)

export const ResponsesNamespaceToolSchema = t.Object(
  {
    description: t.String({ title: 'Description' }),
    name: t.String({ title: 'Name' }),
    tools: t.Array(t.Union([ResponsesToolFunctionSchema, ResponsesCustomToolSchema]), {
      title: 'Tools',
    }),
    type: t.Literal('namespace', { title: 'Type' }),
  },
  { title: 'ResponsesNamespaceTool' },
)

export const ResponsesSupportedReasoningSchema = t.Object(
  {
    effort: t.Optional(
      t.Union(
        [
          t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'], {
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Effort', default: null },
      ),
    ),
  },
  { title: 'ResponsesSupportedReasoning' },
)

export const ResponsesFormatTextSchema = t.Object(
  { type: t.Literal('text', { title: 'Type' }) },
  { title: 'ResponsesFormatText' },
)

export const ResponsesFormatTextJSONSchemaConfigSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    schema: t.Object({}, { title: 'Schema' }),
    type: t.Literal('json_schema', { title: 'Type' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Description', default: null }),
    ),
    strict: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Strict', default: null })),
  },
  { title: 'ResponsesFormatTextJSONSchemaConfig' },
)

export const ResponsesFormatJSONObjectSchema = t.Object(
  { type: t.Literal('json_object', { title: 'Type' }) },
  { title: 'ResponsesFormatJSONObject' },
)

export const ResponsesTextConfigSchema = t.Object(
  {
    format: t.Optional(
      t.Union(
        [
          ResponsesFormatTextSchema,
          ResponsesFormatTextJSONSchemaConfigSchema,
          ResponsesFormatJSONObjectSchema,
          t.Null(),
        ],
        { title: 'Format', default: null },
      ),
    ),
    verbosity: t.Optional(
      t.Union([t.UnionEnum(['low', 'medium', 'high'], { default: undefined }), t.Null()], {
        title: 'Verbosity',
        default: null,
      }),
    ),
  },
  { title: 'ResponsesTextConfig' },
)

export const ResponsesOutputTokensDetailsSchema = t.Object(
  { reasoning_tokens: t.Integer({ maximum: 9007199254740991, title: 'Reasoning Tokens' }) },
  { title: 'ResponsesOutputTokensDetails' },
)

export const ResponsesUsageSchema = t.Object(
  {
    input_tokens: t.Integer({ maximum: 9007199254740991, title: 'Input Tokens' }),
    input_tokens_details: ResponsesInputTokensDetailsSchema,
    output_tokens: t.Integer({ maximum: 9007199254740991, title: 'Output Tokens' }),
    output_tokens_details: ResponsesOutputTokensDetailsSchema,
    total_tokens: t.Integer({ maximum: 9007199254740991, title: 'Total Tokens' }),
  },
  { title: 'ResponsesUsage' },
)

export const CreateResponseResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Number({ title: 'Created At' }),
    error: t.Optional(t.Union([ResponsesErrorSchema, t.Null()], { default: null })),
    incomplete_details: t.Optional(
      t.Union([ResponsesIncompleteDetailsSchema, t.Null()], { default: null }),
    ),
    instructions: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Instructions', default: null }),
    ),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Metadata', default: null }),
    ),
    model: t.String({ title: 'Model' }),
    object: t.Literal('response', { title: 'Object' }),
    output: t.Array(
      t.Union([
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesReasoningItemSchema,
      ]),
      { title: 'Output' },
    ),
    parallel_tool_calls: t.Boolean({ title: 'Parallel Tool Calls' }),
    temperature: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Temperature', default: null }),
    ),
    tool_choice: t.Union(
      [
        t.UnionEnum(['none', 'auto', 'required'], { default: undefined }),
        ResponsesToolChoiceFunctionSchema,
      ],
      { title: 'Tool Choice' },
    ),
    tools: t.Array(t.Union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]), {
      title: 'Tools',
    }),
    top_p: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Top P', default: null })),
    background: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Background', default: null }),
    ),
    completed_at: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Completed At', default: null }),
    ),
    max_output_tokens: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Output Tokens',
        default: null,
      }),
    ),
    max_tool_calls: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tool Calls',
        default: null,
      }),
    ),
    previous_response_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Previous Response Id', default: null }),
    ),
    prompt_cache_key: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Prompt Cache Key', default: null }),
    ),
    prompt_cache_retention: t.Optional(
      t.Union([t.UnionEnum(['in_memory', '24h'], { default: undefined }), t.Null()], {
        title: 'Prompt Cache Retention',
        default: null,
      }),
    ),
    reasoning: t.Optional(
      t.Union([ResponsesSupportedReasoningSchema, t.Null()], { default: null }),
    ),
    safety_identifier: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Safety Identifier', default: null }),
    ),
    service_tier: t.Optional(
      t.Union(
        [
          t.UnionEnum(['auto', 'default', 'flex', 'scale', 'priority', 'fast', 'ultrafast'], {
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Service Tier', default: null },
      ),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['completed', 'failed', 'in_progress', 'cancelled', 'queued', 'incomplete'], {
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Status', default: null },
      ),
    ),
    text: t.Optional(t.Union([ResponsesTextConfigSchema, t.Null()], { default: null })),
    top_logprobs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Top Logprobs',
        default: null,
      }),
    ),
    truncation: t.Optional(
      t.Union([t.UnionEnum(['auto', 'disabled'], { default: undefined }), t.Null()], {
        title: 'Truncation',
        default: null,
      }),
    ),
    usage: t.Optional(t.Union([ResponsesUsageSchema, t.Null()], { default: null })),
    user: t.Optional(t.Union([t.String(), t.Null()], { title: 'User', default: null })),
  },
  { title: 'CreateResponseResponse' },
)

export const ResponsesPartReasoningTextSchema = t.Object(
  { text: t.String({ title: 'Text' }), type: t.Literal('reasoning_text', { title: 'Type' }) },
  { title: 'ResponsesPartReasoningText' },
)

export const ResponsesContentPartAddedEventSchema = t.Object(
  {
    content_index: t.Integer({ maximum: 9007199254740991, title: 'Content Index' }),
    item_id: t.String({ title: 'Item Id' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    part: t.Union(
      [ResponsesOutputTextSchema, ResponsesOutputRefusalSchema, ResponsesPartReasoningTextSchema],
      { title: 'Part' },
    ),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.content_part.added', { title: 'Type' }),
  },
  { title: 'ResponsesContentPartAddedEvent' },
)

export const ResponsesContentPartDoneEventSchema = t.Object(
  {
    content_index: t.Integer({ maximum: 9007199254740991, title: 'Content Index' }),
    item_id: t.String({ title: 'Item Id' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    part: t.Union(
      [ResponsesOutputTextSchema, ResponsesOutputRefusalSchema, ResponsesPartReasoningTextSchema],
      { title: 'Part' },
    ),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.content_part.done', { title: 'Type' }),
  },
  { title: 'ResponsesContentPartDoneEvent' },
)

export const ResponsesErrorEventSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()], { title: 'Code', default: null })),
    message: t.String({ title: 'Message' }),
    param: t.Optional(t.Union([t.String(), t.Null()], { title: 'Param', default: null })),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('error', { title: 'Type' }),
  },
  { title: 'ResponsesErrorEvent' },
)

export const ResponsesFunctionCallArgumentsDeltaEventSchema = t.Object(
  {
    delta: t.String({ title: 'Delta' }),
    item_id: t.String({ title: 'Item Id' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.function_call_arguments.delta', { title: 'Type' }),
  },
  { title: 'ResponsesFunctionCallArgumentsDeltaEvent' },
)

export const ResponsesFunctionCallArgumentsDoneEventSchema = t.Object(
  {
    arguments: t.String({ title: 'Arguments' }),
    item_id: t.String({ title: 'Item Id' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.function_call_arguments.done', { title: 'Type' }),
  },
  { title: 'ResponsesFunctionCallArgumentsDoneEvent' },
)

export const ResponsesInputFileContentSchema = t.Object(
  {
    type: t.Literal('input_file', { title: 'Type' }),
    detail: t.Optional(
      t.Union([t.UnionEnum(['auto', 'low', 'high'], { default: undefined }), t.Null()], {
        title: 'Detail',
      }),
    ),
    file_data: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Data' })),
    file_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Id' })),
    file_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Url' })),
    filename: t.Optional(t.Union([t.String(), t.Null()], { title: 'Filename' })),
    prompt_cache_breakpoint: t.Optional(t.Union([ResponsesPromptCacheBreakpointSchema, t.Null()])),
  },
  { title: 'ResponsesInputFileContent' },
)

export const ResponsesInputImageContentSchema = t.Object(
  {
    type: t.Literal('input_image', { title: 'Type' }),
    detail: t.Optional(
      t.Union(
        [t.UnionEnum(['low', 'high', 'auto', 'original'], { default: undefined }), t.Null()],
        { title: 'Detail' },
      ),
    ),
    file_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Id' })),
    image_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Image Url' })),
    prompt_cache_breakpoint: t.Optional(t.Union([ResponsesPromptCacheBreakpointSchema, t.Null()])),
  },
  { title: 'ResponsesInputImageContent' },
)

export const ResponsesInputTextContentSchema = t.Object(
  {
    text: t.String({ title: 'Text' }),
    type: t.Literal('input_text', { title: 'Type' }),
    prompt_cache_breakpoint: t.Optional(t.Union([ResponsesPromptCacheBreakpointSchema, t.Null()])),
  },
  { title: 'ResponsesInputTextContent' },
)

export const ResponsesReasoningTextDeltaEventSchema = t.Object(
  {
    content_index: t.Integer({ maximum: 9007199254740991, title: 'Content Index' }),
    delta: t.String({ title: 'Delta' }),
    item_id: t.String({ title: 'Item Id' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.reasoning_text.delta', { title: 'Type' }),
  },
  { title: 'ResponsesReasoningTextDeltaEvent' },
)

export const ResponsesReasoningTextDoneEventSchema = t.Object(
  {
    content_index: t.Integer({ maximum: 9007199254740991, title: 'Content Index' }),
    item_id: t.String({ title: 'Item Id' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    text: t.String({ title: 'Text' }),
    type: t.Literal('response.reasoning_text.done', { title: 'Type' }),
  },
  { title: 'ResponsesReasoningTextDoneEvent' },
)

export const ResponsesTextDeltaEventLogprobTopLogprobSchema = t.Object(
  {
    token: t.Optional(t.Union([t.String(), t.Null()], { title: 'Token', default: null })),
    logprob: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Logprob', default: null })),
  },
  { title: 'ResponsesTextDeltaEventLogprobTopLogprob' },
)

export const ResponsesTextDeltaEventLogprobSchema = t.Object(
  {
    token: t.String({ title: 'Token' }),
    logprob: t.Number({ title: 'Logprob' }),
    top_logprobs: t.Optional(
      t.Union([t.Array(ResponsesTextDeltaEventLogprobTopLogprobSchema), t.Null()], {
        title: 'Top Logprobs',
        default: null,
      }),
    ),
  },
  { title: 'ResponsesTextDeltaEventLogprob' },
)

export const ResponsesTextDeltaEventSchema = t.Object(
  {
    content_index: t.Integer({ maximum: 9007199254740991, title: 'Content Index' }),
    delta: t.String({ title: 'Delta' }),
    item_id: t.String({ title: 'Item Id' }),
    logprobs: t.Array(ResponsesTextDeltaEventLogprobSchema, { title: 'Logprobs' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.output_text.delta', { title: 'Type' }),
  },
  { title: 'ResponsesTextDeltaEvent' },
)

export const ResponsesTextDoneEventLogprobTopLogprobSchema = t.Object(
  {
    token: t.Optional(t.Union([t.String(), t.Null()], { title: 'Token', default: null })),
    logprob: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Logprob', default: null })),
  },
  { title: 'ResponsesTextDoneEventLogprobTopLogprob' },
)

export const ResponsesTextDoneEventLogprobSchema = t.Object(
  {
    token: t.String({ title: 'Token' }),
    logprob: t.Number({ title: 'Logprob' }),
    top_logprobs: t.Optional(
      t.Union([t.Array(ResponsesTextDoneEventLogprobTopLogprobSchema), t.Null()], {
        title: 'Top Logprobs',
        default: null,
      }),
    ),
  },
  { title: 'ResponsesTextDoneEventLogprob' },
)

export const ResponsesTextDoneEventSchema = t.Object(
  {
    content_index: t.Integer({ maximum: 9007199254740991, title: 'Content Index' }),
    item_id: t.String({ title: 'Item Id' }),
    logprobs: t.Array(ResponsesTextDoneEventLogprobSchema, { title: 'Logprobs' }),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    text: t.String({ title: 'Text' }),
    type: t.Literal('response.output_text.done', { title: 'Type' }),
  },
  { title: 'ResponsesTextDoneEvent' },
)

export const ResponsesCompletedEventSchema = t.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.completed', { title: 'Type' }),
  },
  { title: 'ResponsesCompletedEvent' },
)

export const ResponsesCreatedEventSchema = t.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.created', { title: 'Type' }),
  },
  { title: 'ResponsesCreatedEvent' },
)

export const ResponsesFailedEventSchema = t.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.failed', { title: 'Type' }),
  },
  { title: 'ResponsesFailedEvent' },
)

export const ResponsesInProgressEventSchema = t.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.in_progress', { title: 'Type' }),
  },
  { title: 'ResponsesInProgressEvent' },
)

export const ResponsesIncompleteEventSchema = t.Object(
  {
    response: CreateResponseResponseSchema,
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.incomplete', { title: 'Type' }),
  },
  { title: 'ResponsesIncompleteEvent' },
)

export const ResponsesFunctionCallOutputSchema = t.Object(
  {
    output: t.Union(
      [
        t.String(),
        t.Array(
          t.Union([
            ResponsesInputTextContentSchema,
            ResponsesInputImageContentSchema,
            ResponsesInputFileContentSchema,
          ]),
        ),
      ],
      { title: 'Output' },
    ),
    type: t.Literal('function_call_output', { title: 'Type' }),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id' })),
    call_id: t.String({ minLength: 1, title: 'Call Id' }),
    caller: t.Optional(
      t.Union(
        [
          ResponsesFunctionCallOutputCallerDirectSchema,
          ResponsesFunctionCallOutputCallerProgramSchema,
          t.Null(),
        ],
        { title: 'Caller' },
      ),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    namespace: t.Optional(t.Union([t.String(), t.Null()], { title: 'Namespace' })),
    status: t.Optional(
      t.Union(
        [t.UnionEnum(['in_progress', 'completed', 'incomplete'], { default: undefined }), t.Null()],
        { title: 'Status' },
      ),
    ),
  },
  { title: 'ResponsesFunctionCallOutput' },
)

export const CountResponseInputTokensRequestSchema = t.Object(
  {
    model: t.String({ minLength: 1, title: 'Model' }),
    input: t.Union(
      [
        t.String(),
        t.Array(
          t.Union([
            ResponsesEasyInputMessageSchema,
            ResponsesMessageSchema,
            ResponsesOutputMessageSchema,
            ResponsesFunctionToolCallSchema,
            ResponsesFunctionCallOutputSchema,
            ResponsesReasoningItemSchema,
          ]),
        ),
      ],
      { title: 'Input' },
    ),
    instructions: t.Optional(t.Union([t.String(), t.Null()], { title: 'Instructions' })),
    parallel_tool_calls: t.Optional(t.Boolean({ title: 'Parallel Tool Calls', default: true })),
    previous_response_id: t.Optional(t.Null()),
    truncation: t.Optional(t.Literal('disabled', { title: 'Truncation', default: 'disabled' })),
    tools: t.Optional(
      t.Array(t.Union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]), {
        title: 'Tools',
      }),
    ),
    tool_choice: t.Optional(
      t.Union(
        [
          t.UnionEnum(['none', 'auto', 'required'], { default: undefined }),
          ResponsesToolChoiceFunctionSchema,
        ],
        { title: 'Tool Choice', default: 'auto' },
      ),
    ),
    reasoning: t.Optional(t.Union([ResponsesSupportedReasoningSchema, t.Null()])),
    conversation: t.Optional(t.Null()),
    prompt: t.Optional(t.Null()),
    text: t.Optional(t.Union([ResponsesTextConfigSchema, t.Null()])),
  },
  { title: 'CountResponseInputTokensRequest' },
)

export const ResponsesOutputItemAddedEventSchema = t.Object(
  {
    item: t.Union(
      [ResponsesOutputMessageSchema, ResponsesFunctionToolCallSchema, ResponsesReasoningItemSchema],
      { title: 'Item' },
    ),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.output_item.added', { title: 'Type' }),
  },
  { title: 'ResponsesOutputItemAddedEvent' },
)

export const ResponsesOutputItemDoneEventSchema = t.Object(
  {
    item: t.Union(
      [ResponsesOutputMessageSchema, ResponsesFunctionToolCallSchema, ResponsesReasoningItemSchema],
      { title: 'Item' },
    ),
    output_index: t.Integer({ maximum: 9007199254740991, title: 'Output Index' }),
    sequence_number: t.Integer({ maximum: 9007199254740991, title: 'Sequence Number' }),
    type: t.Literal('response.output_item.done', { title: 'Type' }),
  },
  { title: 'ResponsesOutputItemDoneEvent' },
)

export const CreateResponseRequestSchema = t.Object(
  {
    model: t.String({ minLength: 1, title: 'Model' }),
    input: t.Union(
      [
        t.String(),
        t.Array(
          t.Union([
            ResponsesEasyInputMessageSchema,
            ResponsesMessageSchema,
            ResponsesOutputMessageSchema,
            ResponsesFunctionToolCallSchema,
            ResponsesFunctionCallOutputSchema,
            ResponsesReasoningItemSchema,
          ]),
        ),
      ],
      { title: 'Input' },
    ),
    instructions: t.Optional(t.Union([t.String(), t.Null()], { title: 'Instructions' })),
    parallel_tool_calls: t.Optional(t.Boolean({ title: 'Parallel Tool Calls', default: true })),
    previous_response_id: t.Optional(t.Null()),
    truncation: t.Optional(t.Literal('disabled', { title: 'Truncation', default: 'disabled' })),
    tools: t.Optional(
      t.Array(t.Union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]), {
        title: 'Tools',
      }),
    ),
    tool_choice: t.Optional(
      t.Union(
        [
          t.UnionEnum(['none', 'auto', 'required'], { default: undefined }),
          ResponsesToolChoiceFunctionSchema,
        ],
        { title: 'Tool Choice', default: 'auto' },
      ),
    ),
    reasoning: t.Optional(t.Union([ResponsesSupportedReasoningSchema, t.Null()])),
    conversation: t.Optional(t.Null()),
    prompt: t.Optional(t.Null()),
    text: t.Optional(t.Union([ResponsesTextConfigSchema, t.Null()])),
    background: t.Optional(t.Literal(false, { title: 'Background', default: false })),
    stream: t.Optional(t.Boolean({ title: 'Stream', default: false })),
    store: t.Optional(t.Union([t.Literal(false), t.Null()], { title: 'Store', default: false })),
    max_output_tokens: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Max Output Tokens',
      }),
    ),
    temperature: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1.5 }), t.Null()], { title: 'Temperature' }),
    ),
    top_p: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], { title: 'Top P' }),
    ),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Metadata' }),
    ),
    prompt_cache_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Prompt Cache Key' })),
    max_tool_calls: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Max Tool Calls' }),
    ),
    moderation: t.Optional(t.Null()),
    top_logprobs: t.Optional(t.Union([t.Literal(0), t.Null()], { title: 'Top Logprobs' })),
  },
  { title: 'CreateResponseRequest' },
)

export const ResponsesStreamFrameSchema = t.Object(
  {
    event: t.String({ title: 'Event' }),
    data: t.Union(
      [
        ResponsesCreatedEventSchema,
        ResponsesInProgressEventSchema,
        ResponsesCompletedEventSchema,
        ResponsesIncompleteEventSchema,
        ResponsesFailedEventSchema,
        ResponsesErrorEventSchema,
        ResponsesOutputItemAddedEventSchema,
        ResponsesOutputItemDoneEventSchema,
        ResponsesContentPartAddedEventSchema,
        ResponsesContentPartDoneEventSchema,
        ResponsesTextDeltaEventSchema,
        ResponsesTextDoneEventSchema,
        ResponsesReasoningTextDeltaEventSchema,
        ResponsesReasoningTextDoneEventSchema,
        ResponsesFunctionCallArgumentsDeltaEventSchema,
        ResponsesFunctionCallArgumentsDoneEventSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'ResponsesStreamFrame' },
)

export const ClientSecretSchema = t.Object(
  { value: t.String({ title: 'Value' }), expires_at: t.Date({ title: 'Expires At' }) },
  { title: 'ClientSecret' },
)

export const ClientSessionPurposeSchema = t.Literal('realtime', {
  title: 'ClientSessionPurpose',
  description: 'Supported purposes for client sessions.',
})

export const SortOrderSchema = t.UnionEnum(['asc', 'desc'], {
  title: 'SortOrder',
  description: 'Direction to sort a service-account listing by creation time.',
  default: undefined,
})

export const APIKeyAuthSchema = t.Object(
  {
    type: t.Optional(t.Literal('api-key', { title: 'Type', default: 'api-key' })),
    value: t.String({ title: 'Value' }),
  },
  { additionalProperties: false, title: 'APIKeyAuth' },
)

export const FunctionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.String({ title: 'Description', default: '' })),
    strict: t.Optional(t.Boolean({ title: 'Strict', default: false })),
    parameters: t.Object({}, { title: 'Parameters' }),
  },
  { additionalProperties: false, title: 'Function' },
)

export const FunctionToolSchema = t.Object(
  {
    type: t.Optional(t.Literal('function', { title: 'Type', default: 'function' })),
    function: FunctionSchema,
  },
  { additionalProperties: false, title: 'FunctionTool' },
)

export const ToolConfigurationSchema = t.Object(
  {
    exclude: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Exclude' })),
    include: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Include' })),
    requires_confirmation: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Requires Confirmation' }),
    ),
  },
  { additionalProperties: false, title: 'ToolConfiguration' },
)

export const WebSearchToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(t.Literal('web_search', { title: 'Type', default: 'web_search' })),
  },
  { additionalProperties: false, title: 'WebSearchTool' },
)

export const WebSearchPremiumToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(
      t.Literal('web_search_premium', { title: 'Type', default: 'web_search_premium' }),
    ),
  },
  { additionalProperties: false, title: 'WebSearchPremiumTool' },
)

export const CodeInterpreterToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(t.Literal('code_interpreter', { title: 'Type', default: 'code_interpreter' })),
  },
  { additionalProperties: false, title: 'CodeInterpreterTool' },
)

export const ImageGenerationToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(t.Literal('image_generation', { title: 'Type', default: 'image_generation' })),
  },
  { additionalProperties: false, title: 'ImageGenerationTool' },
)

export const DocumentLibraryToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(t.Literal('document_library', { title: 'Type', default: 'document_library' })),
    library_ids: t.Array(t.String(), {
      minItems: 1,
      title: 'Library Ids',
      description: 'Ids of the library in which to search.',
    }),
  },
  { additionalProperties: false, title: 'DocumentLibraryTool' },
)

export const OAuth2TokenAuthSchema = t.Object(
  {
    type: t.Optional(t.Literal('oauth2-token', { title: 'Type', default: 'oauth2-token' })),
    value: t.String({ title: 'Value' }),
  },
  { additionalProperties: false, title: 'OAuth2TokenAuth' },
)

export const CustomConnectorSchema = t.Object(
  {
    type: t.Optional(t.Literal('connector', { title: 'Type', default: 'connector' })),
    connector_id: t.String({ title: 'Connector Id' }),
    authorization: t.Optional(
      t.Union([t.Union([OAuth2TokenAuthSchema, APIKeyAuthSchema]), t.Null()], {
        title: 'Authorization',
        description:
          'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
        deprecated: true,
      }),
    ),
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
  },
  { additionalProperties: false, title: 'CustomConnector' },
)

export const CompletionArgsStopSchema = t.Union([t.String(), t.Array(t.String()), t.Null()], {
  title: 'CompletionArgsStop',
})

export const PredictionSchema = t.Object(
  {
    type: t.Optional(t.Literal('content', { title: 'Type', default: 'content' })),
    content: t.Optional(t.String({ title: 'Content', default: '' })),
  },
  {
    additionalProperties: false,
    title: 'Prediction',
    description:
      'Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content.',
  },
)

export const ResponseFormatsSchema = t.UnionEnum(['text', 'json_object', 'json_schema'], {
  title: 'ResponseFormats',
  default: undefined,
})

export const JsonSchemaSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    schema: t.Object({}, { title: 'Schema' }),
    strict: t.Optional(t.Boolean({ title: 'Strict', default: false })),
  },
  { additionalProperties: false, title: 'JsonSchema' },
)

export const ResponseFormatSchema = t.Object(
  {
    type: t.Optional(ResponseFormatsSchema),
    json_schema: t.Optional(t.Union([JsonSchemaSchema, t.Null()])),
  },
  {
    additionalProperties: false,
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
    title: 'ResponseFormat',
    description:
      'Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt.',
  },
)

export const ToolChoiceEnumSchema = t.UnionEnum(['auto', 'none', 'any', 'required'], {
  title: 'ToolChoiceEnum',
  default: undefined,
})

export const ReasoningEffortSchema = t.UnionEnum(
  ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'],
  { title: 'ReasoningEffort', default: undefined },
)

export const CompletionArgsSchema = t.Object(
  {
    stop: t.Optional(CompletionArgsStopSchema),
    presence_penalty: t.Optional(
      t.Union([t.Number({ minimum: -2, maximum: 2 }), t.Null()], { title: 'Presence Penalty' }),
    ),
    frequency_penalty: t.Optional(
      t.Union([t.Number({ minimum: -2, maximum: 2 }), t.Null()], { title: 'Frequency Penalty' }),
    ),
    temperature: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], { title: 'Temperature' }),
    ),
    top_p: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], { title: 'Top P' }),
    ),
    max_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tokens',
      }),
    ),
    random_seed: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Random Seed',
      }),
    ),
    prediction: t.Optional(t.Union([PredictionSchema, t.Null()])),
    response_format: t.Optional(t.Union([ResponseFormatSchema, t.Null()])),
    tool_choice: t.Optional(ToolChoiceEnumSchema),
    reasoning_effort: t.Optional(t.Union([ReasoningEffortSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'CompletionArgs',
    description: 'White-listed arguments from the completion API',
  },
)

export const ModerationLLMV1CategoryThresholdsSchema = t.Object(
  {
    sexual: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Sexual' })),
    hate_and_discrimination: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Hate And Discrimination' }),
    ),
    violence_and_threats: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Violence And Threats' }),
    ),
    dangerous_and_criminal_content: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Dangerous And Criminal Content' }),
    ),
    selfharm: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Selfharm' })),
    health: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Health' })),
    financial: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Financial' })),
    law: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Law' })),
    pii: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Pii' })),
  },
  { title: 'ModerationLLMV1CategoryThresholds' },
)

export const ModerationLLMActionSchema = t.UnionEnum(['none', 'block'], {
  title: 'ModerationLLMAction',
  default: undefined,
})

export const ModerationLLMV1ConfigSchema = t.Object(
  {
    model_name: t.Optional(
      t.String({
        title: 'Model Name',
        description: 'Override model name. Should be omitted in general.',
        default: 'mistral-moderation-2411',
      }),
    ),
    custom_category_thresholds: t.Optional(
      t.Union([ModerationLLMV1CategoryThresholdsSchema, t.Null()]),
    ),
    ignore_other_categories: t.Optional(
      t.Boolean({
        title: 'Ignore Other Categories',
        description:
          'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
        default: false,
      }),
    ),
    action: t.Optional(ModerationLLMActionSchema),
  },
  { title: 'ModerationLLMV1Config' },
)

export const ModerationLLMV2CategoryThresholdsSchema = t.Object(
  {
    sexual: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Sexual' })),
    hate_and_discrimination: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Hate And Discrimination' }),
    ),
    violence_and_threats: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Violence And Threats' }),
    ),
    dangerous: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Dangerous' })),
    criminal: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Criminal' })),
    selfharm: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Selfharm' })),
    health: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Health' })),
    financial: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Financial' })),
    law: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Law' })),
    pii: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Pii' })),
    jailbreaking: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Jailbreaking' })),
  },
  { title: 'ModerationLLMV2CategoryThresholds' },
)

export const ModerationLLMV2ConfigSchema = t.Object(
  {
    model_name: t.Optional(
      t.String({
        title: 'Model Name',
        description: 'Override model name. Should be omitted in general.',
        default: 'mistral-moderation-2603',
      }),
    ),
    custom_category_thresholds: t.Optional(
      t.Union([ModerationLLMV2CategoryThresholdsSchema, t.Null()]),
    ),
    ignore_other_categories: t.Optional(
      t.Boolean({
        title: 'Ignore Other Categories',
        description:
          'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
        default: false,
      }),
    ),
    action: t.Optional(ModerationLLMActionSchema),
  },
  { title: 'ModerationLLMV2Config' },
)

export const GuardrailConfigSchema = t.Object(
  {
    block_on_error: t.Optional(
      t.Boolean({
        title: 'Block On Error',
        description:
          'If true, return HTTP 403 and block request in the event of a server-side error',
        default: false,
      }),
    ),
    moderation_llm_v1: t.Optional(t.Union([ModerationLLMV1ConfigSchema, t.Null()])),
    moderation_llm_v2: t.Optional(t.Union([ModerationLLMV2ConfigSchema, t.Null()])),
  },
  { title: 'GuardrailConfig' },
)

export const AgentSchema = t.Object(
  {
    instructions: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Instructions',
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: t.Optional(
      t.Array(
        t.Union([
          FunctionToolSchema,
          WebSearchToolSchema,
          WebSearchPremiumToolSchema,
          CodeInterpreterToolSchema,
          ImageGenerationToolSchema,
          DocumentLibraryToolSchema,
          CustomConnectorSchema,
        ]),
        {
          title: 'Tools',
          description: 'List of tools which are available to the model during the conversation.',
        },
      ),
    ),
    completion_args: t.Optional(CompletionArgsSchema),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    model: t.String({ title: 'Model' }),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    handoffs: t.Optional(
      t.Union([t.Array(t.String(), { minItems: 1 }), t.Null()], { title: 'Handoffs' }),
    ),
    metadata: t.Optional(t.Union([MetadataDictSchema, t.Null()])),
    object: t.Optional(t.Literal('agent', { title: 'Object', default: 'agent' })),
    id: t.String({ title: 'Id' }),
    version: t.Integer({ maximum: 9007199254740991, title: 'Version' }),
    versions: t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Versions' }),
    owner_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Owner Id' })),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deployment_chat: t.Boolean({ title: 'Deployment Chat' }),
    source: t.String({ title: 'Source' }),
    version_message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Version Message' })),
  },
  { additionalProperties: false, title: 'Agent' },
)

export const AgentAliasResponseSchema = t.Object(
  {
    alias: t.String({ title: 'Alias' }),
    version: t.Integer({ maximum: 9007199254740991, title: 'Version' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { additionalProperties: false, title: 'AgentAliasResponse' },
)

export const AgentConversationSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'Name given to the conversation.',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the what the conversation is about.',
      }),
    ),
    metadata: t.Optional(
      t.Union([MetadataDictSchema, t.Null()], {
        description: 'Custom metadata for the conversation.',
      }),
    ),
    object: t.Optional(t.Literal('conversation', { title: 'Object', default: 'conversation' })),
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    agent_id: t.String({ title: 'Agent Id' }),
    agent_version: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Agent Version',
      }),
    ),
  },
  { additionalProperties: false, title: 'AgentConversation' },
)

export const AgentHandoffEntrySchema = t.Object(
  {
    object: t.Optional(t.Literal('entry', { title: 'Object', default: 'entry' })),
    type: t.Optional(t.Literal('agent.handoff', { title: 'Type', default: 'agent.handoff' })),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Completed At' })),
    id: t.Optional(t.String({ title: 'Id' })),
    previous_agent_id: t.String({ title: 'Previous Agent Id' }),
    previous_agent_name: t.String({ title: 'Previous Agent Name' }),
    next_agent_id: t.String({ title: 'Next Agent Id' }),
    next_agent_name: t.String({ title: 'Next Agent Name' }),
  },
  { additionalProperties: false, title: 'AgentHandoffEntry' },
)

export const AgentListPageSchema = t.Object(
  {
    object: t.Optional(t.Literal('list', { title: 'Object', default: 'list' })),
    data: t.Array(AgentSchema, { title: 'Data' }),
    next_page_token: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next Page Token' })),
  },
  { additionalProperties: false, title: 'AgentListPage' },
)

export const BuiltInConnectorsSchema = t.UnionEnum(
  [
    'web_search',
    'web_search_premium',
    'code_interpreter',
    'image_generation',
    'document_library',
    'mistral_mcp',
  ],
  { title: 'BuiltInConnectors', default: undefined },
)

export const TextChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('text', { title: 'Type', default: 'text' })),
    text: t.String({ title: 'Text' }),
  },
  { additionalProperties: false, title: 'TextChunk' },
)

export const ImageDetailSchema = t.UnionEnum(['low', 'auto', 'high'], {
  title: 'ImageDetail',
  default: undefined,
})

export const ImageURLSchema = t.Object(
  { url: t.String({ title: 'Url' }), detail: t.Optional(t.Union([ImageDetailSchema, t.Null()])) },
  { additionalProperties: false, title: 'ImageURL' },
)

export const ImageURLChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('image_url', { title: 'Type', default: 'image_url' })),
    image_url: t.Union([ImageURLSchema, t.String()], { title: 'Image Url' }),
  },
  {
    additionalProperties: false,
    title: 'ImageURLChunk',
    description: '{"type":"image_url","image_url":"data:image/png;base64,iVBORw0"}',
  },
)

export const ToolFileChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('tool_file', { title: 'Type', default: 'tool_file' })),
    tool: t.Union([BuiltInConnectorsSchema, t.String()], { title: 'Tool' }),
    file_id: t.String({ title: 'File Id' }),
    file_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Name' })),
    file_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'File Type' })),
  },
  { additionalProperties: false, title: 'ToolFileChunk' },
)

export const DocumentURLChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('document_url', { title: 'Type', default: 'document_url' })),
    document_url: t.String({ title: 'Document Url' }),
    document_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Document Name',
        description: 'The filename of the document',
      }),
    ),
  },
  { additionalProperties: false, title: 'DocumentURLChunk' },
)

export const ToolReferenceChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('tool_reference', { title: 'Type', default: 'tool_reference' })),
    tool: t.Union([BuiltInConnectorsSchema, t.String()], { title: 'Tool' }),
    title: t.String({ title: 'Title' }),
    url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Url' })),
    favicon: t.Optional(t.Union([t.String(), t.Null()], { title: 'Favicon' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
  },
  { additionalProperties: false, title: 'ToolReferenceChunk' },
)

export const ReferenceChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('reference', { title: 'Type', default: 'reference' })),
    reference_ids: t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
      title: 'Reference Ids',
    }),
  },
  { additionalProperties: false, title: 'ReferenceChunk' },
)

export const ThinkChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('thinking', { title: 'Type', default: 'thinking' })),
    thinking: t.Array(t.Union([TextChunkSchema, ToolReferenceChunkSchema, ReferenceChunkSchema]), {
      title: 'Thinking',
    }),
    signature: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Signature',
        description: 'Signature to replay some reasoning blocks across turns.',
      }),
    ),
    closed: t.Optional(
      t.Boolean({
        title: 'Closed',
        description:
          'Whether the thinking chunk is closed or not. Currently only used for prefixing.',
        default: true,
      }),
    ),
  },
  { additionalProperties: false, title: 'ThinkChunk' },
)

export const MessageInputContentChunksSchema = t.Array(
  t.Union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
  ]),
  { title: 'MessageInputContentChunks' },
)

export const MessageInputEntrySchema = t.Object(
  {
    object: t.Optional(t.Literal('entry', { title: 'Object', default: 'entry' })),
    type: t.Optional(t.Literal('message.input', { title: 'Type', default: 'message.input' })),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Completed At' })),
    id: t.Optional(t.String({ title: 'Id' })),
    role: t.UnionEnum(['assistant', 'user'], { title: 'Role', default: undefined }),
    content: t.Union([t.String(), MessageInputContentChunksSchema], { title: 'Content' }),
    prefix: t.Optional(t.Boolean({ title: 'Prefix', default: false })),
  },
  {
    additionalProperties: false,
    title: 'MessageInputEntry',
    description: 'Representation of an input message inside the conversation.',
  },
)

export const MessageOutputContentChunksSchema = t.Array(
  t.Union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ]),
  { title: 'MessageOutputContentChunks' },
)

export const MessageOutputEntrySchema = t.Object(
  {
    object: t.Optional(t.Literal('entry', { title: 'Object', default: 'entry' })),
    type: t.Optional(t.Literal('message.output', { title: 'Type', default: 'message.output' })),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Completed At' })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id' })),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    id: t.Optional(t.String({ title: 'Id' })),
    role: t.Optional(t.Literal('assistant', { title: 'Role', default: 'assistant' })),
    content: t.Union([t.String(), MessageOutputContentChunksSchema], { title: 'Content' }),
  },
  { additionalProperties: false, title: 'MessageOutputEntry' },
)

export const FunctionResultEntrySchema = t.Object(
  {
    object: t.Optional(t.Literal('entry', { title: 'Object', default: 'entry' })),
    type: t.Optional(t.Literal('function.result', { title: 'Type', default: 'function.result' })),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Completed At' })),
    id: t.Optional(t.String({ title: 'Id' })),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    result: t.String({ title: 'Result' }),
  },
  { additionalProperties: false, title: 'FunctionResultEntry' },
)

export const FunctionCallEntryArgumentsSchema = t.Union([t.Object({}), t.String()], {
  title: 'FunctionCallEntryArguments',
})

export const FunctionCallEntrySchema = t.Object(
  {
    object: t.Optional(t.Literal('entry', { title: 'Object', default: 'entry' })),
    type: t.Optional(t.Literal('function.call', { title: 'Type', default: 'function.call' })),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Completed At' })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id' })),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    id: t.Optional(t.String({ title: 'Id' })),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    name: t.String({ title: 'Name' }),
    arguments: FunctionCallEntryArgumentsSchema,
    confirmation_status: t.Optional(
      t.Union([t.UnionEnum(['pending', 'allowed', 'denied'], { default: undefined }), t.Null()], {
        title: 'Confirmation Status',
      }),
    ),
  },
  { additionalProperties: false, title: 'FunctionCallEntry' },
)

export const ToolExecutionInfoSchema = t.Object({}, { title: 'ToolExecutionInfo' })

export const ToolExecutionEntrySchema = t.Object(
  {
    object: t.Optional(t.Literal('entry', { title: 'Object', default: 'entry' })),
    type: t.Optional(t.Literal('tool.execution', { title: 'Type', default: 'tool.execution' })),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Completed At' })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id' })),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    id: t.Optional(t.String({ title: 'Id' })),
    name: t.Union([BuiltInConnectorsSchema, t.String()], { title: 'Name' }),
    arguments: t.String({ title: 'Arguments' }),
    info: t.Optional(ToolExecutionInfoSchema),
  },
  { additionalProperties: false, title: 'ToolExecutionEntry' },
)

export const InputEntriesSchema = t.Array(
  t.Union([
    MessageInputEntrySchema,
    MessageOutputEntrySchema,
    FunctionResultEntrySchema,
    FunctionCallEntrySchema,
    ToolExecutionEntrySchema,
    AgentHandoffEntrySchema,
  ]),
  { title: 'InputEntries' },
)

export const ConversationInputsSchema = t.Union([t.String(), InputEntriesSchema], {
  title: 'ConversationInputs',
})

export const ToolCallConfirmationSchema = t.Object(
  {
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    confirmation: t.UnionEnum(['allow', 'deny'], { title: 'Confirmation', default: undefined }),
  },
  { additionalProperties: false, title: 'ToolCallConfirmation' },
)

export const AppendConversationRequestSchema = t.Object(
  {
    inputs: t.Optional(ConversationInputsSchema),
    stream: t.Optional(
      t.Boolean({
        title: 'Stream',
        description:
          'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    store: t.Optional(
      t.Boolean({
        title: 'Store',
        description: 'Whether to store the results into our servers or not.',
        default: true,
      }),
    ),
    handoff_execution: t.Optional(
      t.UnionEnum(['client', 'server'], { title: 'Handoff Execution', default: 'server' }),
    ),
    completion_args: t.Optional(CompletionArgsSchema),
    tool_confirmations: t.Optional(
      t.Union([t.Array(ToolCallConfirmationSchema), t.Null()], { title: 'Tool Confirmations' }),
    ),
  },
  { additionalProperties: false, title: 'AppendConversationRequest' },
)

export const ConversationAppendRequestSchema = t.Intersect([
  AppendConversationRequestSchema,
  t.Object({ stream: t.Optional(t.Literal(false, { default: false })) }),
])

export const ConversationHistorySchema = t.Object(
  {
    object: t.Optional(
      t.Literal('conversation.history', { title: 'Object', default: 'conversation.history' }),
    ),
    conversation_id: t.String({ title: 'Conversation Id' }),
    entries: t.Array(
      t.Union([
        MessageInputEntrySchema,
        MessageOutputEntrySchema,
        FunctionResultEntrySchema,
        FunctionCallEntrySchema,
        ToolExecutionEntrySchema,
        AgentHandoffEntrySchema,
      ]),
      { title: 'Entries' },
    ),
  },
  {
    additionalProperties: false,
    title: 'ConversationHistory',
    description: 'Retrieve all entries in a conversation.',
  },
)

export const MessageEntriesSchema = t.Array(
  t.Union([MessageInputEntrySchema, MessageOutputEntrySchema]),
  { title: 'MessageEntries' },
)

export const ConversationMessagesSchema = t.Object(
  {
    object: t.Optional(
      t.Literal('conversation.messages', { title: 'Object', default: 'conversation.messages' }),
    ),
    conversation_id: t.String({ title: 'Conversation Id' }),
    messages: MessageEntriesSchema,
  },
  {
    additionalProperties: false,
    title: 'ConversationMessages',
    description: 'Similar to the conversation history but only keep the messages',
  },
)

export const RestartConversationRequestSchema = t.Object(
  {
    inputs: t.Optional(ConversationInputsSchema),
    stream: t.Optional(
      t.Boolean({
        title: 'Stream',
        description:
          'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    store: t.Optional(
      t.Boolean({
        title: 'Store',
        description: 'Whether to store the results into our servers or not.',
        default: true,
      }),
    ),
    handoff_execution: t.Optional(
      t.UnionEnum(['client', 'server'], { title: 'Handoff Execution', default: 'server' }),
    ),
    completion_args: t.Optional(CompletionArgsSchema),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    metadata: t.Optional(
      t.Union([MetadataDictSchema, t.Null()], {
        description: 'Custom metadata for the conversation.',
      }),
    ),
    from_entry_id: t.String({ title: 'From Entry Id' }),
    agent_version: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Agent Version',
        description:
          'Specific version of the agent to use when restarting. If not provided, uses the current version.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'RestartConversationRequest',
    description: 'Request to restart a new conversation from a given entry in the conversation.',
  },
)

export const ConversationRestartRequestSchema = t.Intersect([
  RestartConversationRequestSchema,
  t.Object({ stream: t.Optional(t.Literal(false, { default: false })) }),
])

export const ModelConversationSchema = t.Object(
  {
    instructions: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Instructions',
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: t.Optional(
      t.Array(
        t.Union([
          FunctionToolSchema,
          WebSearchToolSchema,
          WebSearchPremiumToolSchema,
          CodeInterpreterToolSchema,
          ImageGenerationToolSchema,
          DocumentLibraryToolSchema,
          CustomConnectorSchema,
        ]),
        {
          title: 'Tools',
          description: 'List of tools which are available to the model during the conversation.',
        },
      ),
    ),
    completion_args: t.Optional(CompletionArgsSchema),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'Name given to the conversation.',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the what the conversation is about.',
      }),
    ),
    metadata: t.Optional(
      t.Union([MetadataDictSchema, t.Null()], {
        description: 'Custom metadata for the conversation.',
      }),
    ),
    object: t.Optional(t.Literal('conversation', { title: 'Object', default: 'conversation' })),
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    model: t.String({ title: 'Model' }),
  },
  { additionalProperties: false, title: 'ModelConversation' },
)

export const RequestSourceSchema = t.UnionEnum(['api', 'playground', 'agent_builder_v1'], {
  title: 'RequestSource',
  default: undefined,
})

export const ConversationUsageInfoSchema = t.Object(
  {
    prompt_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Prompt Tokens', default: 0 }),
    ),
    completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Completion Tokens', default: 0 }),
    ),
    total_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Total Tokens', default: 0 }),
    ),
    connector_tokens: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Connector Tokens',
        default: null,
      }),
    ),
    connectors: t.Optional(
      t.Union([t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })), t.Null()], {
        title: 'Connectors',
        default: null,
      }),
    ),
  },
  { additionalProperties: false, title: 'ConversationUsageInfo' },
)

export const ConversationResponseSchema = t.Object(
  {
    object: t.Optional(
      t.Literal('conversation.response', { title: 'Object', default: 'conversation.response' }),
    ),
    conversation_id: t.String({ title: 'Conversation Id' }),
    outputs: t.Array(
      t.Union([
        MessageOutputEntrySchema,
        ToolExecutionEntrySchema,
        FunctionCallEntrySchema,
        AgentHandoffEntrySchema,
      ]),
      { title: 'Outputs' },
    ),
    usage: ConversationUsageInfoSchema,
    guardrails: t.Optional(
      t.Union([t.Array(t.Object({})), t.Null()], { title: 'Guardrails', default: null }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ConversationResponse',
    description: 'The response after appending new entries to the conversation.',
  },
)

export const ConversationRequestBaseSchema = t.Object(
  {
    inputs: ConversationInputsSchema,
    stream: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Stream', default: null })),
    store: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Store', default: null })),
    handoff_execution: t.Optional(
      t.Union([t.UnionEnum(['client', 'server'], { default: undefined }), t.Null()], {
        title: 'Handoff Execution',
        default: null,
      }),
    ),
    instructions: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Instructions', default: null }),
    ),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              FunctionToolSchema,
              WebSearchToolSchema,
              WebSearchPremiumToolSchema,
              CodeInterpreterToolSchema,
              ImageGenerationToolSchema,
              DocumentLibraryToolSchema,
              CustomConnectorSchema,
            ]),
          ),
          t.Null(),
        ],
        { title: 'Tools', default: null },
      ),
    ),
    completion_args: t.Optional(t.Union([CompletionArgsSchema, t.Null()], { default: null })),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails', default: null }),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name', default: null })),
    description: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Description', default: null }),
    ),
    metadata: t.Optional(t.Union([MetadataDictSchema, t.Null()], { default: null })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id', default: null })),
    agent_version: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Agent Version',
        default: null,
      }),
    ),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model', default: null })),
  },
  { title: 'ConversationRequest' },
)

export const ConversationRequestSchema = t.Intersect([
  ConversationRequestBaseSchema,
  t.Object({ stream: t.Optional(t.Literal(false, { default: false })) }),
])

export const AgentHandoffDoneEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('agent.handoff.done', { title: 'Type', default: 'agent.handoff.done' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    next_agent_id: t.String({ title: 'Next Agent Id' }),
    next_agent_name: t.String({ title: 'Next Agent Name' }),
  },
  { additionalProperties: false, title: 'AgentHandoffDoneEvent' },
)

export const AgentHandoffStartedEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('agent.handoff.started', { title: 'Type', default: 'agent.handoff.started' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    previous_agent_id: t.String({ title: 'Previous Agent Id' }),
    previous_agent_name: t.String({ title: 'Previous Agent Name' }),
  },
  { additionalProperties: false, title: 'AgentHandoffStartedEvent' },
)

export const FunctionCallEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('function.call.delta', { title: 'Type', default: 'function.call.delta' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model', default: null })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id', default: null })),
    name: t.String({ title: 'Name' }),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    arguments: t.String({ title: 'Arguments' }),
    confirmation_status: t.Optional(
      t.Union([t.UnionEnum(['pending', 'allowed', 'denied'], { default: undefined }), t.Null()], {
        title: 'Confirmation Status',
        default: null,
      }),
    ),
  },
  { additionalProperties: false, title: 'FunctionCallEvent' },
)

export const OutputContentChunksSchema = t.Union(
  [
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ],
  { title: 'OutputContentChunks' },
)

export const MessageOutputEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('message.output.delta', { title: 'Type', default: 'message.output.delta' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    content_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Content Index', default: 0 }),
    ),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model', default: null })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id', default: null })),
    role: t.Optional(t.Literal('assistant', { title: 'Role', default: 'assistant' })),
    content: t.Union([t.String(), OutputContentChunksSchema], { title: 'Content' }),
  },
  { additionalProperties: false, title: 'MessageOutputEvent' },
)

export const ResponseDoneEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation.response.done', {
        title: 'Type',
        default: 'conversation.response.done',
      }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    usage: ConversationUsageInfoSchema,
  },
  { additionalProperties: false, title: 'ResponseDoneEvent' },
)

export const ResponseErrorEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation.response.error', {
        title: 'Type',
        default: 'conversation.response.error',
      }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    message: t.String({ title: 'Message' }),
    code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
  },
  { additionalProperties: false, title: 'ResponseErrorEvent' },
)

export const ResponseStartedEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation.response.started', {
        title: 'Type',
        default: 'conversation.response.started',
      }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    conversation_id: t.String({ title: 'Conversation Id' }),
  },
  { additionalProperties: false, title: 'ResponseStartedEvent' },
)

export const SSETypesSchema = t.UnionEnum(
  [
    'conversation.response.started',
    'conversation.response.done',
    'conversation.response.error',
    'message.output.delta',
    'tool.execution.started',
    'tool.execution.delta',
    'tool.execution.done',
    'agent.handoff.started',
    'agent.handoff.done',
    'function.call.delta',
  ],
  {
    title: 'SSETypes',
    description: 'Server side events sent when streaming a conversation response.',
    default: undefined,
  },
)

export const ToolExecutionDeltaEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('tool.execution.delta', { title: 'Type', default: 'tool.execution.delta' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    name: t.Union([BuiltInConnectorsSchema, t.String()], { title: 'Name' }),
    arguments: t.String({ title: 'Arguments' }),
  },
  { additionalProperties: false, title: 'ToolExecutionDeltaEvent' },
)

export const ToolExecutionDoneEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('tool.execution.done', { title: 'Type', default: 'tool.execution.done' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    name: t.Union([BuiltInConnectorsSchema, t.String()], { title: 'Name' }),
    info: t.Optional(ToolExecutionInfoSchema),
  },
  { additionalProperties: false, title: 'ToolExecutionDoneEvent' },
)

export const ToolExecutionStartedEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('tool.execution.started', { title: 'Type', default: 'tool.execution.started' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    output_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Output Index', default: 0 }),
    ),
    id: t.String({ title: 'Id' }),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model', default: null })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id', default: null })),
    name: t.Union([BuiltInConnectorsSchema, t.String()], { title: 'Name' }),
    arguments: t.String({ title: 'Arguments' }),
  },
  { additionalProperties: false, title: 'ToolExecutionStartedEvent' },
)

export const ConversationEventsSchema = t.Object(
  {
    event: SSETypesSchema,
    data: t.Union(
      [
        ResponseStartedEventSchema,
        ResponseDoneEventSchema,
        ResponseErrorEventSchema,
        ToolExecutionStartedEventSchema,
        ToolExecutionDeltaEventSchema,
        ToolExecutionDoneEventSchema,
        MessageOutputEventSchema,
        FunctionCallEventSchema,
        AgentHandoffStartedEventSchema,
        AgentHandoffDoneEventSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'ConversationEvents' },
)

export const ConversationStreamRequestSchema = t.Intersect([
  ConversationRequestBaseSchema,
  t.Object({ stream: t.Optional(t.Literal(true, { default: true })) }),
])

export const ConversationAppendStreamRequestSchema = t.Intersect([
  AppendConversationRequestSchema,
  t.Object({ stream: t.Optional(t.Literal(true, { default: true })) }),
])

export const ConversationRestartStreamRequestSchema = t.Intersect([
  RestartConversationRequestSchema,
  t.Object({ stream: t.Optional(t.Literal(true, { default: true })) }),
])

export const FilePurposeSchema = t.UnionEnum(['fine-tune', 'batch', 'ocr', 'agentic_safety'], {
  title: 'FilePurpose',
  default: undefined,
})

export const FileVisibilitySchema = t.UnionEnum(['workspace', 'user'], {
  title: 'FileVisibility',
  default: undefined,
})

export const SampleTypeSchema = t.UnionEnum(
  ['pretrain', 'instruct', 'batch_request', 'batch_result', 'batch_error'],
  { title: 'SampleType', default: undefined },
)

export const SourceSchema = t.UnionEnum(['upload', 'repository', 'mistral'], {
  title: 'Source',
  default: undefined,
})

export const FileSchemaSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
      title: 'Id',
      description: 'The unique identifier of the file.',
    }),
    object: t.String({
      examples: ['file'],
      title: 'Object',
      description: 'The object type, which is always "file".',
    }),
    bytes: t.Integer({
      maximum: 9007199254740991,
      examples: [13000],
      title: 'Bytes',
      description: 'The size of the file, in bytes.',
    }),
    created_at: t.Integer({
      maximum: 9007199254740991,
      examples: [1716963433],
      title: 'Created At',
      description: 'The UNIX timestamp (in seconds) of the event.',
    }),
    filename: t.String({
      examples: ['files_upload.jsonl'],
      title: 'Filename',
      description: 'The name of the uploaded file.',
    }),
    purpose: FilePurposeSchema,
    sample_type: SampleTypeSchema,
    num_lines: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Num Lines' }),
    ),
    mimetype: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    source: SourceSchema,
    signature: t.Optional(t.Union([t.String(), t.Null()], { title: 'Signature' })),
    expires_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expires At' }),
    ),
    visibility: t.Optional(t.Union([FileVisibilitySchema, t.Null()])),
  },
  { title: 'FileSchema' },
)

export const FTClassifierLossFunctionSchema = t.UnionEnum(['single_class', 'multi_class'], {
  title: 'FTClassifierLossFunction',
  default: undefined,
})

export const BatchJobStatusSchema = t.UnionEnum(
  [
    'QUEUED',
    'RUNNING',
    'SUCCESS',
    'FAILED',
    'TIMEOUT_EXCEEDED',
    'CANCELLATION_REQUESTED',
    'CANCELLED',
  ],
  { title: 'BatchJobStatus', default: undefined },
)

export const BatchErrorSchema = t.Object(
  {
    message: t.String({ title: 'Message' }),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Count', default: 1 })),
  },
  { title: 'BatchError' },
)

export const ApiEndpointSchema = t.UnionEnum(
  [
    '/v1/chat/completions',
    '/v1/embeddings',
    '/v1/fim/completions',
    '/v1/moderations',
    '/v1/chat/moderations',
    '/v1/ocr',
    '/v1/classifications',
    '/v1/chat/classifications',
    '/v1/conversations',
    '/v1/audio/transcriptions',
  ],
  { title: 'ApiEndpoint', default: undefined },
)

export const BatchRequestSchema = t.Object(
  {
    custom_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Custom Id' })),
    body: t.Object({}, { title: 'Body' }),
  },
  { title: 'BatchRequest' },
)

export const FileChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('file', { title: 'Type', default: 'file' })),
    file_id: t.String({ format: 'uuid', title: 'File Id' }),
  },
  { additionalProperties: false, title: 'FileChunk' },
)

export const AudioChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('input_audio', { title: 'Type', default: 'input_audio' })),
    input_audio: t.Union([t.String(), t.String()], { title: 'Input Audio' }),
  },
  { additionalProperties: false, title: 'AudioChunk' },
)

export const ResourceChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('resource', { title: 'Type', default: 'resource' })),
    uri: t.String({ title: 'Uri' }),
    content: t.Union([TextChunkSchema, ImageURLChunkSchema], { title: 'Content' }),
  },
  { additionalProperties: false, title: 'ResourceChunk' },
)

export const ResourceLinkChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('resource_link', { title: 'Type', default: 'resource_link' })),
    uri: t.String({ title: 'Uri' }),
    metadata: t.Optional(
      t.Union(
        [
          t.Record(
            t.String(),
            t.Union([
              t.String(),
              t.Integer({ maximum: 9007199254740991 }),
              t.Number(),
              t.Boolean(),
            ]),
          ),
          t.Null(),
        ],
        { title: 'Metadata' },
      ),
    ),
  },
  { additionalProperties: false, title: 'ResourceLinkChunk' },
)

export const ContentChunkSchema = t.Union(
  [
    TextChunkSchema,
    ImageURLChunkSchema,
    DocumentURLChunkSchema,
    ReferenceChunkSchema,
    FileChunkSchema,
    ThinkChunkSchema,
    AudioChunkSchema,
    ResourceChunkSchema,
    ResourceLinkChunkSchema,
  ],
  { title: 'ContentChunk' },
)

export const ToolTypesSchema = t.Literal('function', { title: 'ToolTypes' })

export const FunctionCallSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    arguments: t.Union([t.Object({}), t.String()], { title: 'Arguments' }),
  },
  { additionalProperties: false, title: 'FunctionCall' },
)

export const ToolCallSchema = t.Object(
  {
    type: t.Optional(ToolTypesSchema),
    function: FunctionCallSchema,
    index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Index', default: 0 })),
    id: t.Optional(t.String({ title: 'Id' })),
  },
  { additionalProperties: false, title: 'ToolCall' },
)

export const AssistantMessageSchema = t.Object(
  {
    role: t.Optional(t.Literal('assistant', { title: 'Role', default: 'assistant' })),
    content: t.Optional(
      t.Union([t.String(), t.Null(), t.Array(ContentChunkSchema)], { title: 'Content' }),
    ),
    tool_calls: t.Optional(t.Union([t.Array(ToolCallSchema), t.Null()], { title: 'Tool Calls' })),
    prefix: t.Optional(
      t.Boolean({
        title: 'Prefix',
        description:
          'Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false, title: 'AssistantMessage' },
)

export const SystemMessageContentChunksSchema = t.Union([TextChunkSchema, ThinkChunkSchema], {
  title: 'SystemMessageContentChunks',
})

export const SystemMessageSchema = t.Object(
  {
    role: t.Optional(t.Literal('system', { title: 'Role', default: 'system' })),
    content: t.Union([t.String(), t.Array(SystemMessageContentChunksSchema)], { title: 'Content' }),
  },
  { additionalProperties: false, title: 'SystemMessage' },
)

export const UserMessageSchema = t.Object(
  {
    role: t.Optional(t.Literal('user', { title: 'Role', default: 'user' })),
    content: t.Union([t.String(), t.Null(), t.Array(ContentChunkSchema)], { title: 'Content' }),
  },
  { additionalProperties: false, title: 'UserMessage' },
)

export const ToolMessageSchema = t.Object(
  {
    role: t.Optional(t.Literal('tool', { title: 'Role', default: 'tool' })),
    content: t.Union([t.String(), t.Null(), t.Array(ContentChunkSchema)], { title: 'Content' }),
    tool_call_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Tool Call Id' })),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
  },
  { additionalProperties: false, title: 'ToolMessage' },
)

export const ToolSchema = t.Object(
  { type: t.Optional(ToolTypesSchema), function: FunctionSchema },
  { additionalProperties: false, title: 'Tool' },
)

export const FunctionNameSchema = t.Object(
  { name: t.String({ title: 'Name' }) },
  {
    additionalProperties: false,
    title: 'FunctionName',
    description: 'this restriction of `Function` is used to select a specific function to call',
  },
)

export const NamedToolChoiceSchema = t.Object(
  { type: t.Optional(ToolTypesSchema), function: FunctionNameSchema },
  { additionalProperties: false, title: 'NamedToolChoice' },
)

export const MistralPromptModeSchema = t.Literal('reasoning', {
  title: 'MistralPromptMode',
  description:
    'Available options to the prompt_mode argument on the chat completion endpoint.\nValues represent high-level intent. Assignment to actual SPs is handled internally.\nSystem prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc.',
})

export const RequestedServiceTierSchema = t.UnionEnum(
  ['auto', 'priority', 'fast', 'standard_only'],
  { title: 'RequestedServiceTier', default: undefined },
)

export const ChatCompletionRequestSchema = t.Object(
  {
    model: t.String({
      examples: ['mistral-large-latest'],
      title: 'Model',
      description:
        'ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions.',
    }),
    temperature: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1.5 }), t.Null()], {
        title: 'Temperature',
        description:
          'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
      }),
    ),
    top_p: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Top P',
        description:
          'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
      }),
    ),
    max_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tokens',
        description:
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      }),
    ),
    stream: t.Optional(
      t.Boolean({
        title: 'Stream',
        description:
          'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    stop: t.Optional(
      t.Union([t.String(), t.Array(t.String()), t.Null()], {
        title: 'Stop',
        description:
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      }),
    ),
    random_seed: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9223372036854776000 }), t.Null()], {
        title: 'Random Seed',
        description:
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      }),
    ),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    messages: t.Array(
      t.Union([SystemMessageSchema, UserMessageSchema, AssistantMessageSchema, ToolMessageSchema]),
      {
        examples: [
          [
            {
              role: 'user',
              content: 'Who is the best French painter? Answer in one short sentence.',
            },
          ],
        ],
        title: 'Messages',
        description:
          'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
      },
    ),
    response_format: t.Optional(ResponseFormatSchema),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              ToolSchema,
              ImageGenerationToolSchema,
              DocumentLibraryToolSchema,
              CustomConnectorSchema,
            ]),
          ),
          t.Null(),
        ],
        {
          title: 'Tools',
          description:
            'A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for.',
        },
      ),
    ),
    tool_choice: t.Optional(
      t.Union([ToolChoiceEnumSchema, NamedToolChoiceSchema], {
        title: 'Tool Choice',
        description:
          'Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool.',
        default: 'auto',
      }),
    ),
    presence_penalty: t.Optional(
      t.Union([t.Number({ minimum: -2, maximum: 2 }), t.Null()], {
        title: 'Presence Penalty',
        description:
          'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
      }),
    ),
    frequency_penalty: t.Optional(
      t.Union([t.Number({ minimum: -2, maximum: 2 }), t.Null()], {
        title: 'Frequency Penalty',
        description:
          'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
      }),
    ),
    min_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Min Tokens',
      }),
    ),
    repetition_penalty: t.Optional(
      t.Union([t.Number({ maximum: 2, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Repetition Penalty',
      }),
    ),
    top_k: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Top K',
      }),
    ),
    logprobs: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Logprobs' })),
    top_logprobs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Top Logprobs' }),
    ),
    prompt_logprobs: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Prompt Logprobs' })),
    top_prompt_logprobs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Top Prompt Logprobs',
      }),
    ),
    n: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'N',
        description:
          'Number of completions to return for each request, input tokens are only billed once.',
      }),
    ),
    prediction: t.Optional(PredictionSchema),
    parallel_tool_calls: t.Optional(
      t.Boolean({
        title: 'Parallel Tool Calls',
        description:
          'Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel.',
        default: true,
      }),
    ),
    reasoning_effort: t.Optional(t.Union([ReasoningEffortSchema, t.Null()])),
    prompt_mode: t.Optional(
      t.Union([MistralPromptModeSchema, t.Null()], {
        description:
          'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
      }),
    ),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    prompt_cache_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Prompt Cache Key' })),
    service_tier: t.Optional(
      t.Union([RequestedServiceTierSchema, t.Null()], {
        description:
          'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
      }),
    ),
    safe_prompt: t.Optional(
      t.Boolean({
        description: 'Whether to inject a safety prompt before all conversations.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false, title: 'ChatCompletionRequest' },
)

export const ChatModerationRequestSchema = t.Object(
  {
    input: t.Union(
      [
        t.Array(
          t.Union([
            SystemMessageSchema,
            UserMessageSchema,
            AssistantMessageSchema,
            ToolMessageSchema,
          ]),
        ),
        t.Array(
          t.Array(
            t.Union([
              SystemMessageSchema,
              UserMessageSchema,
              AssistantMessageSchema,
              ToolMessageSchema,
            ]),
          ),
        ),
      ],
      { title: 'Input', description: 'Chat to classify.' },
    ),
    model: t.String({ title: 'Model' }),
  },
  { additionalProperties: false, title: 'ChatModerationRequest' },
)

export const ClassificationRequestSchema = t.Object(
  {
    model: t.String({
      examples: ['mistral-moderation-latest'],
      title: 'Model',
      description: 'ID of the model to use.',
    }),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    input: t.Union([t.String(), t.Array(t.String())], {
      title: 'Input',
      description: 'Text to classify.',
    }),
  },
  { additionalProperties: false, title: 'ClassificationRequest' },
)

export const EmbeddingDtypeSchema = t.UnionEnum(['float', 'int8', 'uint8', 'binary', 'ubinary'], {
  title: 'EmbeddingDtype',
  default: undefined,
})

export const EncodingFormatSchema = t.UnionEnum(['float', 'base64'], {
  title: 'EncodingFormat',
  default: undefined,
})

export const EmbeddingInputSchema = t.Union([t.String(), ImageURLChunkSchema, AudioChunkSchema], {
  title: 'EmbeddingInput',
})

export const EmbeddingRequestSchema = t.Object(
  {
    model: t.String({
      example: 'mistral-embed',
      title: 'Model',
      description: 'ID of the model to use.',
    }),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    output_dimension: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Output Dimension',
        description:
          'The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used.',
      }),
    ),
    output_dtype: t.Optional(EmbeddingDtypeSchema),
    encoding_format: t.Optional(EncodingFormatSchema),
    input: t.Union(
      [
        t.String(),
        ImageURLChunkSchema,
        AudioChunkSchema,
        t.Array(t.String()),
        t.Array(EmbeddingInputSchema, { minItems: 1 }),
      ],
      {
        example: ['Embed this sentence.', 'As well as this one.'],
        title: 'Input',
        description: 'Text to embed.',
      },
    ),
  },
  { additionalProperties: false, title: 'EmbeddingRequest' },
)

export const FIMCompletionRequestSchema = t.Object(
  {
    model: t.String({
      examples: ['codestral-latest'],
      title: 'Model',
      description: 'ID of the model with FIM to use.',
      default: 'codestral-2404',
    }),
    temperature: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1.5 }), t.Null()], {
        title: 'Temperature',
        description:
          'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
      }),
    ),
    top_p: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Top P',
        description:
          'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
      }),
    ),
    max_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tokens',
        description:
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      }),
    ),
    stream: t.Optional(
      t.Boolean({
        title: 'Stream',
        description:
          'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    stop: t.Optional(
      t.Union([t.String(), t.Array(t.String()), t.Null()], {
        title: 'Stop',
        description:
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      }),
    ),
    random_seed: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9223372036854776000 }), t.Null()], {
        title: 'Random Seed',
        description:
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      }),
    ),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    prompt: t.String({
      examples: ['def'],
      title: 'Prompt',
      description: 'The text/code to complete.',
    }),
    suffix: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['return a+b'],
        title: 'Suffix',
        description:
          'Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`.',
        default: '',
      }),
    ),
    min_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Min Tokens',
        description: 'The minimum number of tokens to generate in the completion.',
      }),
    ),
    prompt_cache_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Prompt Cache Key' })),
  },
  { additionalProperties: false, title: 'FIMCompletionRequest' },
)

export const ModerationRequestSchema = t.Object(
  {
    model: t.String({
      examples: ['mistral-moderation-latest'],
      title: 'Model',
      description: 'ID of the model to use.',
    }),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    queries: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { minProperties: 1 }), t.Null()], {
        title: 'Queries',
        description: 'Named moderation queries to evaluate.',
      }),
    ),
    input: t.Union([t.String(), t.Array(t.String())], {
      title: 'Input',
      description: 'Text to moderate.',
    }),
  },
  { additionalProperties: false, title: 'ModerationRequest' },
)

export const OCRBlockConfidenceScoresSchema = t.Object(
  {
    average_content_confidence_score: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
        title: 'Average Content Confidence Score',
        description:
          "Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry).",
      }),
    ),
    minimum_content_confidence_score: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
        title: 'Minimum Content Confidence Score',
        description:
          'Minimum per-word content confidence in the block. None when the block has no textual content.',
      }),
    ),
    block_type_confidence_score: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
        title: 'Block Type Confidence Score',
        description:
          "Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located.",
      }),
    ),
  },
  {
    title: 'OCRBlockConfidenceScores',
    description:
      "Per-block confidence scores, computed per-word from model logprobs.\n\nAll fields ``None`` when the block couldn't be scored.\nIndividual fields ``None`` when that signal is absent — e.g. an image-only block has\nno caption, so content scores are ``None``.",
  },
)

export const OCRAsideTextBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('aside_text', { title: 'Type', default: 'aside_text' })),
  },
  { title: 'OCRAsideTextBlock' },
)

export const OCRCaptionBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('caption', { title: 'Type', default: 'caption' })),
  },
  { title: 'OCRCaptionBlock' },
)

export const OCRCodeBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('code', { title: 'Type', default: 'code' })),
  },
  { title: 'OCRCodeBlock' },
)

export const OCRConfidenceScoreSchema = t.Object(
  {
    text: t.String({ title: 'Text', description: 'The word or text segment' }),
    confidence: t.Number({
      minimum: 0,
      maximum: 1,
      title: 'Confidence',
      description: 'Confidence score (0-1)',
    }),
    start_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Start Index',
      description: 'Start index of the text in the page markdown string',
    }),
  },
  {
    title: 'OCRConfidenceScore',
    description: 'Confidence score for a token or word in OCR output.',
  },
)

export const OCREquationBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('equation', { title: 'Type', default: 'equation' })),
  },
  { title: 'OCREquationBlock' },
)

export const OCRFooterBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('footer', { title: 'Type', default: 'footer' })),
  },
  { title: 'OCRFooterBlock' },
)

export const OCRHeaderBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('header', { title: 'Type', default: 'header' })),
  },
  { title: 'OCRHeaderBlock' },
)

export const OCRImageBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('image', { title: 'Type', default: 'image' })),
    image_id: t.String({
      title: 'Image Id',
      description: 'References the corresponding entry in OCRPageObject.images',
    }),
  },
  { title: 'OCRImageBlock' },
)

export const OCRImageObjectSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'Image ID for extracted image in a page' }),
    top_left_x: t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
      title: 'Top Left X',
      description: 'X coordinate of top-left corner of the extracted image',
    }),
    top_left_y: t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
      title: 'Top Left Y',
      description: 'Y coordinate of top-left corner of the extracted image',
    }),
    bottom_right_x: t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
      title: 'Bottom Right X',
      description: 'X coordinate of bottom-right corner of the extracted image',
    }),
    bottom_right_y: t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
      title: 'Bottom Right Y',
      description: 'Y coordinate of bottom-right corner of the extracted image',
    }),
    image_base64: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Image Base64',
        description: 'Base64 string of the extracted image',
      }),
    ),
    image_annotation: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Image Annotation',
        description: 'Annotation of the extracted image in json str',
      }),
    ),
  },
  { title: 'OCRImageObject' },
)

export const OCRListBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('list', { title: 'Type', default: 'list' })),
  },
  { title: 'OCRListBlock' },
)

export const OCRPageConfidenceScoresSchema = t.Object(
  {
    word_confidence_scores: t.Optional(
      t.Array(OCRConfidenceScoreSchema, {
        title: 'Word Confidence Scores',
        description: "Word-level confidence scores (populated only for 'word' granularity)",
      }),
    ),
    average_page_confidence_score: t.Number({
      minimum: 0,
      maximum: 1,
      title: 'Average Page Confidence Score',
      description: 'Average confidence score for the page',
    }),
    minimum_page_confidence_score: t.Number({
      minimum: 0,
      maximum: 1,
      title: 'Minimum Page Confidence Score',
      description: 'Minimum confidence score for the page',
    }),
  },
  {
    title: 'OCRPageConfidenceScores',
    description:
      "Confidence scores for an OCR page at various granularities.\n\nNote on page-level stats:\n- For 'page' and 'block' granularity: average/minimum are computed from per-token\n  exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.\n  Per-block scores are attached to response blocks separately for 'block' granularity.\n- For 'word' granularity: average/minimum are computed from per-word confidence, where\n  each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the\n  word's subword tokens. ``word_confidence_scores`` is populated.\n- For 'token' granularity (internal): average/minimum are computed from\n  ``token_scores``; ``token_scores`` is populated.",
  },
)

export const OCRPageDimensionsSchema = t.Object(
  {
    dpi: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Dpi',
      description: 'Dots per inch of the page-image',
    }),
    height: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Height',
      description: 'Height of the image in pixels',
    }),
    width: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Width',
      description: 'Width of the image in pixels',
    }),
  },
  { title: 'OCRPageDimensions' },
)

export const OCRTableObjectSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'Table ID for extracted table in a page' }),
    content: t.String({
      title: 'Content',
      description: 'Content of the table in the given format',
    }),
    format: t.UnionEnum(['markdown', 'html'], {
      title: 'Format',
      description: 'Format of the table',
      default: undefined,
    }),
    word_confidence_scores: t.Optional(
      t.Union([t.Array(OCRConfidenceScoreSchema), t.Null()], {
        title: 'Word Confidence Scores',
        description:
          "Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'.",
      }),
    ),
  },
  { title: 'OCRTableObject' },
)

export const OCRTextBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('text', { title: 'Type', default: 'text' })),
  },
  { title: 'OCRTextBlock' },
)

export const OCRTableBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('table', { title: 'Type', default: 'table' })),
    table_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Table Id',
        description:
          'References the corresponding entry in OCRPageObject.tables, when tables are extracted',
      }),
    ),
  },
  { title: 'OCRTableBlock' },
)

export const OCRTitleBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('title', { title: 'Type', default: 'title' })),
  },
  { title: 'OCRTitleBlock' },
)

export const OCRReferencesBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('references', { title: 'Type', default: 'references' })),
  },
  { title: 'OCRReferencesBlock' },
)

export const OCRSignatureBlockSchema = t.Object(
  {
    top_left_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left X' }),
    top_left_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Top Left Y' }),
    bottom_right_x: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right X' }),
    bottom_right_y: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Bottom Right Y' }),
    content: t.String({
      title: 'Content',
      description: 'Text/markdown/html content of this block',
    }),
    confidence_scores: t.Optional(
      t.Union([OCRBlockConfidenceScoresSchema, t.Null()], {
        description:
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      }),
    ),
    type: t.Optional(t.Literal('signature', { title: 'Type', default: 'signature' })),
  },
  {
    title: 'OCRSignatureBlock',
    description: 'Signature region. ``content`` is the transcribed name when legible, else ``""``.',
  },
)

export const OCRPageObjectSchema = t.Object(
  {
    index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Index',
      description: 'The page index in a pdf document starting from 0',
    }),
    markdown: t.String({
      title: 'Markdown',
      description: 'The markdown string response of the page',
    }),
    images: t.Array(OCRImageObjectSchema, {
      title: 'Images',
      description: 'List of all extracted images in the page',
    }),
    tables: t.Optional(
      t.Array(OCRTableObjectSchema, {
        title: 'Tables',
        description: 'List of all extracted tables in the page',
      }),
    ),
    hyperlinks: t.Optional(
      t.Array(t.String(), {
        title: 'Hyperlinks',
        description: 'List of all hyperlinks in the page',
      }),
    ),
    header: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Header', description: 'Header of the page' }),
    ),
    footer: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Footer', description: 'Footer of the page' }),
    ),
    dimensions: t.Union([OCRPageDimensionsSchema, t.Null()], {
      description: "The dimensions of the PDF Page's screenshot image",
    }),
    confidence_scores: t.Optional(
      t.Union([OCRPageConfidenceScoresSchema, t.Null()], {
        description:
          'Confidence scores for the OCR page (populated when confidence_scores_granularity is set)',
      }),
    ),
    blocks: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              OCRTextBlockSchema,
              OCRListBlockSchema,
              OCRImageBlockSchema,
              OCRTableBlockSchema,
              OCRTitleBlockSchema,
              OCREquationBlockSchema,
              OCRCaptionBlockSchema,
              OCRCodeBlockSchema,
              OCRReferencesBlockSchema,
              OCRAsideTextBlockSchema,
              OCRHeaderBlockSchema,
              OCRFooterBlockSchema,
              OCRSignatureBlockSchema,
            ]),
          ),
          t.Null(),
        ],
        {
          title: 'Blocks',
          description:
            'Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True)',
        },
      ),
    ),
  },
  { title: 'OCRPageObject' },
)

export const OCRRequestSchema = t.Object(
  {
    model: t.Union([t.String(), t.Null()], { title: 'Model' }),
    document: t.Union([FileChunkSchema, DocumentURLChunkSchema, ImageURLChunkSchema], {
      title: 'Document',
      description: 'Document to run OCR on',
    }),
    pages: t.Optional(
      t.Union([t.String(), t.Array(t.Integer({ maximum: 9007199254740991 })), t.Null()], {
        title: 'Pages',
        description:
          "Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0.",
      }),
    ),
    include_image_base64: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Include Image Base64',
        description: 'Include image URLs in response',
      }),
    ),
    image_limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Image Limit',
        description: 'Max images to extract',
      }),
    ),
    image_min_size: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Image Min Size',
        description: 'Minimum height and width of image to extract',
      }),
    ),
    bbox_annotation_format: t.Optional(
      t.Union([ResponseFormatSchema, t.Null()], {
        description:
          'Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field',
      }),
    ),
    document_annotation_format: t.Optional(
      t.Union([ResponseFormatSchema, t.Null()], {
        description:
          'Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field',
      }),
    ),
    document_annotation_prompt: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Document Annotation Prompt',
        description:
          'Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided.',
      }),
    ),
    table_format: t.Optional(
      t.Union([t.UnionEnum(['markdown', 'html'], { default: undefined }), t.Null()], {
        title: 'Table Format',
      }),
    ),
    extract_header: t.Optional(
      t.Boolean({
        title: 'Extract Header',
        description:
          "Extract the page header into the response's `header` field and remove it from the markdown content",
        default: false,
      }),
    ),
    extract_footer: t.Optional(
      t.Boolean({
        title: 'Extract Footer',
        description:
          "Extract the page footer into the response's `footer` field and remove it from the markdown content",
        default: false,
      }),
    ),
    include_blocks: t.Optional(
      t.Boolean({
        title: 'Include Blocks',
        description: 'Return paragraph-level bounding boxes for all content blocks in the response',
        default: true,
      }),
    ),
    confidence_scores_granularity: t.Optional(
      t.Union([t.UnionEnum(['word', 'page', 'block'], { default: undefined }), t.Null()], {
        description:
          "Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small.",
      }),
    ),
  },
  { additionalProperties: false, title: 'OCRRequest' },
)

export const OCRUsageInfoSchema = t.Object(
  {
    pages_processed: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Pages Processed',
      description: 'Number of pages processed',
    }),
    doc_size_bytes: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Doc Size Bytes',
        description: 'Document size in bytes',
      }),
    ),
  },
  { title: 'OCRUsageInfo' },
)

export const OCRResponseSchema = t.Object(
  {
    pages: t.Array(OCRPageObjectSchema, {
      title: 'Pages',
      description: 'List of OCR info for pages.',
    }),
    model: t.String({ title: 'Model', description: 'The model used to generate the OCR.' }),
    document_annotation: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Document Annotation',
        description: 'Formatted response in the request_format if provided in json str',
      }),
    ),
    usage_info: OCRUsageInfoSchema,
  },
  { title: 'OCRResponse' },
)

export const PromptTokensDetailsSchema = t.Object(
  {
    cached_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Cached Tokens', default: 0 }),
    ),
    audio_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Audio Tokens', default: 0 }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PromptTokensDetails',
    description: 'Token usage details for the prompt.',
  },
)

export const TranscriptionSegmentChunkSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('transcription_segment', { title: 'Type', default: 'transcription_segment' }),
    ),
    text: t.String({ title: 'Text' }),
    start: t.Union([t.Number(), t.Null()], { title: 'Start' }),
    end: t.Union([t.Number(), t.Null()], { title: 'End' }),
    score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Score' })),
    speaker_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Speaker Id' })),
  },
  { additionalProperties: false, title: 'TranscriptionSegmentChunk' },
)

export const UsageInfoSchema = t.Object(
  {
    prompt_tokens: t.Integer({ maximum: 9007199254740991, title: 'Prompt Tokens', default: 0 }),
    completion_tokens: t.Integer({
      maximum: 9007199254740991,
      title: 'Completion Tokens',
      default: 0,
    }),
    total_tokens: t.Integer({ maximum: 9007199254740991, title: 'Total Tokens', default: 0 }),
    prompt_audio_seconds: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Prompt Audio Seconds',
      }),
    ),
    prompt_tokens_details: t.Optional(t.Union([PromptTokensDetailsSchema, t.Null()])),
    service_tier: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Service Tier',
        description: 'The service tier at which the request was processed: standard or priority.',
      }),
    ),
  },
  { additionalProperties: false, title: 'UsageInfo' },
)

export const TranscriptionResponseSchema = t.Object(
  {
    model: t.String({ title: 'Model' }),
    text: t.String({ title: 'Text' }),
    language: t.Union([t.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), t.Null()], {
      title: 'Language',
    }),
    segments: t.Optional(t.Array(TranscriptionSegmentChunkSchema, { title: 'Segments' })),
    usage: UsageInfoSchema,
  },
  { additionalProperties: false, title: 'TranscriptionResponse' },
)

export const FileSchema = t.File({
  title: 'File',
  description:
    'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
})

export const TimestampGranularitySchema = t.UnionEnum(['segment', 'word'], {
  title: 'TimestampGranularity',
  default: undefined,
})

export const AudioTranscriptionRequestSchema = t.Object(
  {
    model: t.String({
      examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
      title: 'Model',
      description: 'ID of the model to be used.',
    }),
    file: t.Optional(t.Union([FileSchema, t.Null()], { title: 'File', default: null })),
    file_url: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
        title: 'File Url',
        description: 'Url of a file to be transcribed',
        default: null,
      }),
    ),
    file_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'File Id',
        description: 'ID of a file uploaded to /v1/files',
        default: null,
      }),
    ),
    language: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), t.Null()], {
        title: 'Language',
        description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
        default: null,
      }),
    ),
    temperature: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Temperature', default: null }),
    ),
    stream: t.Optional(t.Literal(false, { title: 'Stream', default: false })),
    diarize: t.Optional(t.Boolean({ title: 'Diarize', default: false })),
    context_bias: t.Optional(t.Array(t.String(), { title: 'Context Bias', default: [] })),
    speaker_references: t.Optional(
      t.Record(t.String(), t.String(), {
        title: 'Speaker References',
        description:
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      }),
    ),
    timestamp_granularities: t.Optional(
      t.Array(TimestampGranularitySchema, {
        title: 'Timestamp Granularities',
        description: 'Granularities of timestamps to include in the response.',
      }),
    ),
  },
  { title: 'AudioTranscriptionRequest' },
)

export const AudioTranscriptionRequestStreamSchema = t.Object(
  {
    model: t.String({ title: 'Model' }),
    file: t.Optional(t.Union([FileSchema, t.Null()], { title: 'File', default: null })),
    file_url: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
        title: 'File Url',
        description: 'Url of a file to be transcribed',
        default: null,
      }),
    ),
    file_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'File Id',
        description: 'ID of a file uploaded to /v1/files',
        default: null,
      }),
    ),
    language: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), t.Null()], {
        title: 'Language',
        description: "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
        default: null,
      }),
    ),
    temperature: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Temperature', default: null }),
    ),
    stream: t.Optional(t.Literal(true, { title: 'Stream', default: true })),
    diarize: t.Optional(t.Boolean({ title: 'Diarize', default: false })),
    context_bias: t.Optional(t.Array(t.String(), { title: 'Context Bias', default: [] })),
    speaker_references: t.Optional(
      t.Record(t.String(), t.String(), {
        title: 'Speaker References',
        description:
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      }),
    ),
    timestamp_granularities: t.Optional(
      t.Array(TimestampGranularitySchema, {
        title: 'Timestamp Granularities',
        description: 'Granularities of timestamps to include in the response.',
      }),
    ),
  },
  { title: 'AudioTranscriptionRequestStream' },
)

export const TranscriptionStreamLanguageSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('transcription.language', { title: 'Type', default: 'transcription.language' }),
    ),
    audio_language: t.String({
      pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$',
      title: 'Audio Language',
    }),
  },
  { additionalProperties: false, title: 'TranscriptionStreamLanguage' },
)

export const TranscriptionStreamSegmentDeltaSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('transcription.segment', { title: 'Type', default: 'transcription.segment' }),
    ),
    text: t.String({ title: 'Text' }),
    start: t.Union([t.Number(), t.Null()], { title: 'Start' }),
    end: t.Union([t.Number(), t.Null()], { title: 'End' }),
    speaker_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Speaker Id', default: null })),
  },
  { additionalProperties: false, title: 'TranscriptionStreamSegmentDelta' },
)

export const TranscriptionStreamTextDeltaSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('transcription.text.delta', { title: 'Type', default: 'transcription.text.delta' }),
    ),
    text: t.String({ title: 'Text' }),
  },
  { additionalProperties: false, title: 'TranscriptionStreamTextDelta' },
)

export const TranscriptionStreamDoneSchema = t.Object(
  {
    model: t.String({ title: 'Model' }),
    text: t.String({ title: 'Text' }),
    language: t.Union([t.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), t.Null()], {
      title: 'Language',
    }),
    segments: t.Optional(t.Array(TranscriptionSegmentChunkSchema, { title: 'Segments' })),
    usage: UsageInfoSchema,
    type: t.Optional(
      t.Literal('transcription.done', { title: 'Type', default: 'transcription.done' }),
    ),
  },
  { additionalProperties: false, title: 'TranscriptionStreamDone' },
)

export const TranscriptionStreamEventTypesSchema = t.UnionEnum(
  [
    'transcription.language',
    'transcription.segment',
    'transcription.text.delta',
    'transcription.done',
    'turn.start',
    'turn.eager_end',
    'turn.resume',
    'turn.end',
  ],
  { title: 'TranscriptionStreamEventTypes', default: undefined },
)

export const TurnDetectionStartEventSchema = t.Object(
  {
    time_s: t.Number({ minimum: 0, title: 'Time S' }),
    type: t.Optional(t.Literal('turn.start', { title: 'Type', default: 'turn.start' })),
  },
  { additionalProperties: false, title: 'TurnDetectionStartEvent' },
)

export const TurnDetectionEagerEndEventSchema = t.Object(
  {
    time_s: t.Number({ minimum: 0, title: 'Time S' }),
    type: t.Optional(t.Literal('turn.eager_end', { title: 'Type', default: 'turn.eager_end' })),
  },
  { additionalProperties: false, title: 'TurnDetectionEagerEndEvent' },
)

export const TurnDetectionResumeEventSchema = t.Object(
  {
    time_s: t.Number({ minimum: 0, title: 'Time S' }),
    type: t.Optional(t.Literal('turn.resume', { title: 'Type', default: 'turn.resume' })),
  },
  { additionalProperties: false, title: 'TurnDetectionResumeEvent' },
)

export const TurnDetectionEndReasonSchema = t.UnionEnum(['threshold', 'timeout'], {
  title: 'TurnDetectionEndReason',
  default: undefined,
})

export const TurnDetectionEndEventSchema = t.Object(
  {
    time_s: t.Number({ minimum: 0, title: 'Time S' }),
    type: t.Optional(t.Literal('turn.end', { title: 'Type', default: 'turn.end' })),
    end_reason: TurnDetectionEndReasonSchema,
  },
  { additionalProperties: false, title: 'TurnDetectionEndEvent' },
)

export const TranscriptionStreamEventsSchema = t.Object(
  {
    event: TranscriptionStreamEventTypesSchema,
    data: t.Union(
      [
        TranscriptionStreamTextDeltaSchema,
        TranscriptionStreamLanguageSchema,
        TranscriptionStreamSegmentDeltaSchema,
        TranscriptionStreamDoneSchema,
        TurnDetectionStartEventSchema,
        TurnDetectionEagerEndEventSchema,
        TurnDetectionResumeEventSchema,
        TurnDetectionEndEventSchema,
      ],
      { title: 'Data' },
    ),
  },
  { additionalProperties: false, title: 'TranscriptionStreamEvents' },
)

export const SpeechStreamAudioDeltaSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('speech.audio.delta', { title: 'Type', default: 'speech.audio.delta' }),
    ),
    audio_data: t.String({ title: 'Audio Data' }),
  },
  { additionalProperties: false, title: 'SpeechStreamAudioDelta' },
)

export const SpeechStreamDoneSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('speech.audio.done', { title: 'Type', default: 'speech.audio.done' }),
    ),
    usage: UsageInfoSchema,
  },
  { additionalProperties: false, title: 'SpeechStreamDone' },
)

export const InstructRequestSchema = t.Object(
  {
    messages: t.Array(
      t.Union([SystemMessageSchema, UserMessageSchema, AssistantMessageSchema, ToolMessageSchema]),
      { title: 'Messages' },
    ),
  },
  { additionalProperties: false, title: 'InstructRequest' },
)

export const AgentsCompletionRequestSchema = t.Object(
  {
    max_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tokens',
        description:
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      }),
    ),
    stream: t.Optional(
      t.Boolean({
        title: 'Stream',
        description:
          'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        default: false,
      }),
    ),
    stop: t.Optional(
      t.Union([t.String(), t.Array(t.String()), t.Null()], {
        title: 'Stop',
        description:
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      }),
    ),
    random_seed: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9223372036854776000 }), t.Null()], {
        title: 'Random Seed',
        description:
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      }),
    ),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    messages: t.Array(
      t.Union([SystemMessageSchema, UserMessageSchema, AssistantMessageSchema, ToolMessageSchema]),
      {
        examples: [
          [
            {
              role: 'user',
              content: 'Who is the best French painter? Answer in one short sentence.',
            },
          ],
        ],
        title: 'Messages',
        description:
          'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
      },
    ),
    response_format: t.Optional(ResponseFormatSchema),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              ToolSchema,
              ImageGenerationToolSchema,
              DocumentLibraryToolSchema,
              CustomConnectorSchema,
            ]),
          ),
          t.Null(),
        ],
        { title: 'Tools' },
      ),
    ),
    tool_choice: t.Optional(
      t.Union([ToolChoiceEnumSchema, NamedToolChoiceSchema], {
        title: 'Tool Choice',
        default: 'auto',
      }),
    ),
    presence_penalty: t.Optional(
      t.Union([t.Number({ minimum: -2, maximum: 2 }), t.Null()], {
        title: 'Presence Penalty',
        description:
          'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
      }),
    ),
    frequency_penalty: t.Optional(
      t.Union([t.Number({ minimum: -2, maximum: 2 }), t.Null()], {
        title: 'Frequency Penalty',
        description:
          'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
      }),
    ),
    min_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Min Tokens',
      }),
    ),
    repetition_penalty: t.Optional(
      t.Union([t.Number({ maximum: 2, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Repetition Penalty',
      }),
    ),
    top_k: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Top K',
      }),
    ),
    logprobs: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Logprobs' })),
    top_logprobs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Top Logprobs' }),
    ),
    prompt_logprobs: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Prompt Logprobs' })),
    top_prompt_logprobs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Top Prompt Logprobs',
      }),
    ),
    n: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'N',
        description:
          'Number of completions to return for each request, input tokens are only billed once.',
      }),
    ),
    prediction: t.Optional(PredictionSchema),
    parallel_tool_calls: t.Optional(t.Boolean({ title: 'Parallel Tool Calls', default: true })),
    reasoning_effort: t.Optional(t.Union([ReasoningEffortSchema, t.Null()])),
    prompt_mode: t.Optional(
      t.Union([MistralPromptModeSchema, t.Null()], {
        description:
          'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
      }),
    ),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    prompt_cache_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Prompt Cache Key' })),
    service_tier: t.Optional(
      t.Union([RequestedServiceTierSchema, t.Null()], {
        description:
          'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
      }),
    ),
    agent_id: t.String({ description: 'The ID of the agent to use for this completion.' }),
  },
  { additionalProperties: false, title: 'AgentsCompletionRequest' },
)

export const ChatClassificationRequestInputsSchema = t.Union(
  [InstructRequestSchema, t.Array(InstructRequestSchema)],
  { title: 'ChatClassificationRequestInputs', description: 'Chat to classify' },
)

export const ChatClassificationRequestSchema = t.Object(
  { model: t.String({ title: 'Model' }), input: ChatClassificationRequestInputsSchema },
  { additionalProperties: false, title: 'ChatClassificationRequest' },
)

export const ClassificationTargetResultSchema = t.Object(
  { scores: t.Record(t.String(), t.Number(), { title: 'ClassifierTargetResultScores' }) },
  { title: 'ClassificationTargetResult' },
)

export const ClassificationResponseSchema = t.Object(
  {
    id: t.String({ example: 'mod-e5cc70bb28c444948073e77776eb30ef' }),
    model: t.String(),
    results: t.Array(
      t.Record(t.String(), ClassificationTargetResultSchema, {
        title: 'ClassificationTargetResult',
      }),
    ),
  },
  { title: 'ClassificationResponse' },
)

export const ModerationObjectSchema = t.Object(
  {
    categories: t.Optional(
      t.Record(t.String(), t.Boolean(), { description: 'Moderation result thresholds' }),
    ),
    category_scores: t.Optional(
      t.Record(t.String(), t.Number(), { description: 'Moderation result' }),
    ),
  },
  { title: 'ModerationObject' },
)

export const ModerationResponseSchema = t.Object(
  {
    id: t.String({ example: 'mod-e5cc70bb28c444948073e77776eb30ef' }),
    model: t.String(),
    results: t.Array(ModerationObjectSchema),
  },
  { title: 'ModerationResponse' },
)

export const DocumentTextContentSchema = t.Object(
  { text: t.String({ title: 'Text' }) },
  { title: 'DocumentTextContent' },
)

export const PaginationInfoSchema = t.Object(
  {
    total_items: t.Integer({ maximum: 9007199254740991, title: 'Total Items' }),
    total_pages: t.Integer({ maximum: 9007199254740991, title: 'Total Pages' }),
    current_page: t.Integer({ maximum: 9007199254740991, title: 'Current Page' }),
    page_size: t.Integer({ maximum: 9007199254740991, title: 'Page Size' }),
    has_more: t.Boolean({ title: 'Has More' }),
  },
  { title: 'PaginationInfo' },
)

export const ProcessStatusSchema = t.UnionEnum(
  [
    'self_managed',
    'missing_content',
    'noop',
    'done',
    'todo',
    'in_progress',
    'error',
    'waiting_for_capacity',
  ],
  { title: 'ProcessStatus', default: undefined },
)

export const ShareEnumSchema = t.UnionEnum(['Viewer', 'Editor'], {
  title: 'ShareEnum',
  default: undefined,
})

export const EntityTypeSchema = t.UnionEnum(['User', 'Workspace'], {
  title: 'EntityType',
  description: 'The type of entity, used to share a library.',
  default: undefined,
})

export const SharingDeleteSchema = t.Object(
  {
    org_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Org Id', deprecated: true }),
    ),
    share_with_uuid: t.String({
      format: 'uuid',
      description: 'The id of the entity to stop sharing with, as returned by the list endpoint',
    }),
    share_with_type: EntityTypeSchema,
  },
  { title: 'SharingDelete' },
)

export const AggregationMetaSchema = t.Object(
  {
    from_timestamp: t.Date({ title: 'From Timestamp' }),
    to_timestamp: t.Date({ title: 'To Timestamp' }),
    granularity_seconds: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Granularity Seconds',
      }),
    ),
  },
  { title: 'AggregationMeta' },
)

export const AggregationRowSchema = t.Object(
  {
    time_bucket: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Time Bucket' })),
    dimensions: t.Optional(t.Object({}, { title: 'Dimensions' })),
    metric_name: t.String({ title: 'Metric Name' }),
    metric_value: t.Optional(
      t.Union([t.Number(), t.Integer({ maximum: 9007199254740991 }), t.Date(), t.Null()], {
        title: 'Metric Value',
      }),
    ),
  },
  { title: 'AggregationRow' },
)

export const AggregationSchema = t.Object(
  { data: t.Array(AggregationRowSchema, { title: 'Data' }), meta: AggregationMetaSchema },
  { title: 'Aggregation' },
)

export const AttributeHashSamplingSchema = t.Object(
  {
    type: t.Optional(t.Literal('attribute_hash', { title: 'Type', default: 'attribute_hash' })),
    attribute: t.String({ minLength: 1, maxLength: 500, title: 'Attribute' }),
    percentage: t.Number({ maximum: 100, exclusiveMinimum: 0, title: 'Percentage' }),
  },
  { title: 'AttributeHashSampling' },
)

export const BaseTaskStatusSchema = t.UnionEnum(
  [
    'RUNNING',
    'COMPLETED',
    'FAILED',
    'CANCELED',
    'TERMINATED',
    'CONTINUED_AS_NEW',
    'TIMED_OUT',
    'UNKNOWN',
  ],
  { title: 'BaseTaskStatus', default: undefined },
)

export const ScalarStatisticValueSchema = t.Object(
  {
    type: t.Optional(t.Literal('scalar', { title: 'Type', default: 'scalar' })),
    id: t.String({ title: 'Id' }),
    value: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Value' })),
    sample_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Sample Count' }),
    ),
  },
  {
    title: 'ScalarStatisticValue',
    description:
      'A single scalar computed run-level statistic: its canonical id and numeric value.\n\n``value`` is ``None`` when the statistic is not evaluable (e.g. a ``sum`` or percentile over an\nempty numeric sample). A declared ``count`` is always evaluable and is ``0`` on an empty sample.\n\nThe ``type`` discriminator lets future result shapes (e.g. a categorical ``categories`` or a\n``distribution``) join a union without overloading this model; consumers dispatch on ``type``.',
  },
)

export const ConfusionMatrixSchema = t.Object(
  {
    labels: t.Array(t.String(), { title: 'Labels' }),
    matrix: t.Array(t.Array(t.Integer({ maximum: 9007199254740991 })), { title: 'Matrix' }),
  },
  {
    title: 'ConfusionMatrix',
    description:
      'A confusion matrix over ``(expected, predicted)`` label pairs.\n\n``matrix[i][j]`` is the number of samples whose expected label is ``labels[i]`` and predicted\nlabel is ``labels[j]``. It is the complete, aggregatable representation: precision/recall/f1 for\nany class derive from it, and matrices from several runs merge by element-wise sum.',
  },
)

export const CategoricalStatisticsSchema = t.Object(
  {
    type: t.Optional(t.Literal('categorical', { title: 'Type', default: 'categorical' })),
    frequencies: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      title: 'Frequencies',
    }),
    mode: t.Array(t.String(), { title: 'Mode' }),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    values: t.Optional(
      t.Union([t.Array(ScalarStatisticValueSchema), t.Null()], { title: 'Values' }),
    ),
    excluded_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Excluded Count', default: 0 }),
    ),
    confusion_matrix: t.Optional(t.Union([ConfusionMatrixSchema, t.Null()])),
    expected_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expected Count' }),
    ),
    task_error_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Task Error Count' }),
    ),
    scorer_error_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Scorer Error Count',
      }),
    ),
  },
  { title: 'CategoricalStatistics' },
)

export const JsonValueSchema = t.Unknown()

export const GoalSpecSchema = t.Object(
  {
    operator: t.Optional(t.Union([t.String(), t.Null()], { title: 'Operator' })),
    value: t.Optional(t.Union([JsonValueSchema, t.Null()])),
    min: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min' })),
    max: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max' })),
    values: t.Optional(t.Union([t.Array(JsonValueSchema), t.Null()], { title: 'Values' })),
    metric: t.Optional(t.Union([t.String(), t.Null()], { title: 'Metric' })),
    min_coverage: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Coverage' })),
  },
  { title: 'GoalSpec' },
)

export const ClassificationStatisticSpecSchema = t.Object(
  {
    kind: t.UnionEnum(['precision', 'recall', 'f1'], { title: 'Kind', default: undefined }),
    positive_label: t.Optional(t.Union([t.String(), t.Null()], { title: 'Positive Label' })),
    average: t.Optional(
      t.Union([t.UnionEnum(['macro', 'micro', 'weighted'], { default: undefined }), t.Null()], {
        title: 'Average',
      }),
    ),
    expected_key: t.Optional(t.String({ title: 'Expected Key', default: 'expected' })),
    labels: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Labels' })),
    goal: t.Optional(t.Union([GoalSpecSchema, t.Null()])),
  },
  {
    title: 'ClassificationStatisticSpec',
    description:
      'A classification metric (``precision``/``recall``/``f1``) over ``(expected, predicted)`` pairs.\n\nThe predicted label is the score ``value``; the expected label is read from the score ``metadata``\nunder ``expected_key`` (default ``"expected"``). Provide **exactly one** of ``positive_label`` (a\nbinary metric scored against that one class) or ``average`` (a multi-class averaging scheme).\n\n``labels`` pins the class universe so filtered views keep a stable, comparable denominator.',
  },
)

export const ContentSearchOperatorSchema = t.UnionEnum(['contains', 'equals'], {
  title: 'ContentSearchOperator',
  default: undefined,
})

export const ContentSearchFilterSchema = t.Object(
  {
    path: t.Optional(t.Union([t.String(), t.Null()], { title: 'Path' })),
    value: t.String({ title: 'Value' }),
    operator: t.Optional(ContentSearchOperatorSchema),
  },
  { title: 'ContentSearchFilter' },
)

export const FilterCombinatorSchema = t.UnionEnum(['and', 'or'], {
  title: 'FilterCombinator',
  default: undefined,
})

export const ContentSearchFilterGroupSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    filters: t.Optional(t.Array(ContentSearchFilterSchema, { title: 'Filters', default: [] })),
  },
  { title: 'ContentSearchFilterGroup' },
)

export const SourceKindSchema = t.UnionEnum(['span', 'log', 'metric'], {
  title: 'SourceKind',
  default: undefined,
})

export const PipelineConfigSelectorSchema = t.Object(
  {
    source_kind: SourceKindSchema,
    filter: t.Optional(t.Union([t.String(), t.Null()], { title: 'Filter' })),
  },
  { title: 'PipelineConfigSelector' },
)

export const ProbabilisticSamplingSchema = t.Object(
  {
    type: t.Optional(t.Literal('probabilistic', { title: 'Type', default: 'probabilistic' })),
    percentage: t.Number({ maximum: 100, exclusiveMinimum: 0, title: 'Percentage' }),
  },
  { title: 'ProbabilisticSampling' },
)

export const PipelineConfigSamplingSchema = t.Union([
  ProbabilisticSamplingSchema,
  AttributeHashSamplingSchema,
])

export const LlmJudgeReferenceSchema = t.Object(
  {
    slug: t.String({
      pattern: '^[a-z0-9][a-z0-9-]*$',
      minLength: 1,
      maxLength: 200,
      title: 'Slug',
    }),
    mapping: t.Optional(t.Record(t.String(), t.String(), { title: 'Mapping' })),
    sampling: t.Optional(t.Union([PipelineConfigSamplingSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'LlmJudgeReference',
    description: 'The scorer selected to build a judge pipeline configuration.',
  },
)

export const CreatePipelineRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 200, title: 'Name' }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 2000 }), t.Null()], { title: 'Description' }),
    ),
    selectors: t.Array(PipelineConfigSelectorSchema, { minItems: 1, title: 'Selectors' }),
    definitions: t.Array(LlmJudgeReferenceSchema, { minItems: 1, title: 'Definitions' }),
    enabled: t.Optional(t.Boolean({ title: 'Enabled', default: true })),
  },
  { title: 'CreatePipelineRequest' },
)

export const ScorerKindSchema = t.Literal('llm_judge', { title: 'ScorerKind' })

export const LlmJudgeParamsSchema = t.Object(
  {
    temperature: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1.5 }), t.Null()], { title: 'Temperature' }),
    ),
    top_p: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], { title: 'Top P' }),
    ),
    max_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tokens',
      }),
    ),
    random_seed: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Random Seed',
      }),
    ),
  },
  { additionalProperties: false, title: 'LlmJudgeParams' },
)

export const EvaluationBooleanResultSpecSchema = t.Object(
  { type: t.Optional(t.Literal('boolean', { title: 'Type', default: 'boolean' })) },
  { title: 'EvaluationBooleanResultSpec' },
)

export const EvaluationCategoricalResultSpecSchema = t.Object(
  {
    type: t.Optional(t.Literal('categorical', { title: 'Type', default: 'categorical' })),
    labels: t.Array(t.String(), { minItems: 1, title: 'Labels' }),
  },
  { title: 'EvaluationCategoricalResultSpec' },
)

export const EvaluationNumericResultSpecSchema = t.Object(
  {
    type: t.Optional(t.Literal('numeric', { title: 'Type', default: 'numeric' })),
    min: t.Number({ title: 'Min' }),
    max: t.Number({ title: 'Max' }),
  },
  { title: 'EvaluationNumericResultSpec' },
)

export const EvaluationResultSpecSchema = t.Union([
  EvaluationBooleanResultSpecSchema,
  EvaluationCategoricalResultSpecSchema,
  EvaluationNumericResultSpecSchema,
])

export const LlmJudgeConfigSchema = t.Object(
  {
    model: t.String({ minLength: 1, maxLength: 500, title: 'Model' }),
    params: t.Optional(t.Union([LlmJudgeParamsSchema, t.Null()])),
    prompt_template: t.String({ minLength: 1, maxLength: 20000, title: 'Prompt Template' }),
    output_spec: EvaluationResultSpecSchema,
  },
  { additionalProperties: false, title: 'LlmJudgeConfig' },
)

export const CreateScorerRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 200, title: 'Name' }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 2000 }), t.Null()], { title: 'Description' }),
    ),
    kind: ScorerKindSchema,
    config: LlmJudgeConfigSchema,
  },
  { title: 'CreateScorerRequest' },
)

export const DatasetImportResultSchema = t.Object(
  {
    requested_record_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Requested Record Count',
    }),
    imported_record_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Imported Record Count',
    }),
    skipped_record_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      title: 'Skipped Record Count',
    }),
  },
  {
    title: 'DatasetImportResult',
    description: 'Source-agnostic counts for a completed dataset import.',
  },
)

export const PrincipalTypeSchema = t.UnionEnum(['api_key', 'service_account', 'user'], {
  title: 'PrincipalType',
  default: undefined,
})

export const DatasetImportTaskSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    dataset_id: t.String({ format: 'uuid', title: 'Dataset Id' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    status: BaseTaskStatusSchema,
    progress: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 100 }), t.Null()], { title: 'Progress' }),
    ),
    message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Message' })),
    result: t.Optional(t.Union([DatasetImportResultSchema, t.Null()])),
  },
  { title: 'DatasetImportTask' },
)

export const DatasetSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
    description: t.String({ title: 'Description' }),
    owner_id: t.String({ format: 'uuid', title: 'Owner Id' }),
    owner_type: t.Optional(PrincipalTypeSchema),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    metadata: t.Optional(t.Record(t.String(), JsonValueSchema, { title: 'Metadata' })),
  },
  { title: 'Dataset' },
)

export const DatasetPreviewSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
    description: t.String({ title: 'Description' }),
    owner_id: t.String({ format: 'uuid', title: 'Owner Id' }),
    owner_type: t.Optional(PrincipalTypeSchema),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    metadata: t.Optional(t.Record(t.String(), JsonValueSchema, { title: 'Metadata' })),
  },
  { title: 'DatasetPreview' },
)

export const DatasetQuerySplitSchema = t.Object(
  {
    key: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Key',
      description: 'The split the selected records carry as their label, e.g. `test`.',
    }),
    path: t.Optional(
      t.String({
        maxLength: 512,
        title: 'Path',
        description:
          'Where the label is read in each record: `payload` or `properties`, then the nested keys.',
        default: 'properties.split',
      }),
    ),
    record_count: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Record Count',
        description: 'Records in the split when the run started. Set by the server.',
      }),
    ),
  },
  {
    title: 'DatasetQuerySplit',
    description: 'The split a run evaluated: the records whose label at `path` equals `key`.',
  },
)

export const DatasetQuerySchema = t.Object(
  {
    offset: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Offset',
        description:
          'Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one).',
      }),
    ),
    limit: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Limit',
        description:
          'Range selection: most records selected from `offset`. Null means up to the end of the dataset.',
      }),
    ),
    record_ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 10000 }), t.Null()], {
        title: 'Record Ids',
        description:
          'Record selection: the dataset records the run evaluated, in the order it evaluated them.',
      }),
    ),
    split: t.Optional(
      t.Union([DatasetQuerySplitSchema, t.Null()], {
        description: 'Split selection: the records whose label at `split.path` equals `split.key`.',
      }),
    ),
    dataset_record_count: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Dataset Record Count',
        description:
          'Range or split selection: records in the dataset when the run started. Set by the server.',
      }),
    ),
  },
  {
    title: 'DatasetQuery',
    description:
      'The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range\nwithin the split), or a list of `record_ids`.\n\nNull on a run that covers the whole dataset, or that has no dataset.',
  },
)

export const DatasetRecordPayloadSchema = t.Object(
  {},
  {
    title: 'DatasetRecordPayload',
    description: 'Caller-authored input object stored on a dataset record.',
  },
)

export const DatasetRecordSourceSchema = t.UnionEnum(
  ['EXPLORER', 'UPLOADED_FILE', 'DIRECT_INPUT', 'PLAYGROUND', 'TELEMETRY_SPAN'],
  { title: 'DatasetRecordSource', default: undefined },
)

export const DatasetRecordSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    dataset_id: t.String({ format: 'uuid', title: 'Dataset Id' }),
    payload: DatasetRecordPayloadSchema,
    properties: t.Object({}, { title: 'Properties' }),
    source: DatasetRecordSourceSchema,
  },
  { title: 'DatasetRecord' },
)

export const DetectionPatternSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 200, title: 'Name' }),
    regex: t.String({ minLength: 1, title: 'Regex' }),
    category: t.String({ minLength: 1, maxLength: 200, title: 'Category' }),
    confidence: t.String({ minLength: 1, maxLength: 50, title: 'Confidence' }),
  },
  { additionalProperties: false, title: 'DetectionPattern' },
)

export const DetectionDefinitionV1Schema = t.Object(
  {
    target_attributes: t.Array(t.String(), { minItems: 1, title: 'Target Attributes' }),
    patterns: t.Array(DetectionPatternSchema, { minItems: 1, title: 'Patterns' }),
  },
  { additionalProperties: false, title: 'DetectionDefinitionV1' },
)

export const DisplayFormatSchema = t.UnionEnum(['number', 'percent', 'integer'], {
  title: 'DisplayFormat',
  description: "How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.",
  default: undefined,
})

export const DisplaySpecSchema = t.Object(
  {
    format: t.Optional(t.Union([DisplayFormatSchema, t.Null()])),
    unit: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 20 }), t.Null()], { title: 'Unit' }),
    ),
    decimals: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 10 }), t.Null()], { title: 'Decimals' }),
    ),
    metric: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 100 }), t.Null()], { title: 'Metric' }),
    ),
  },
  {
    title: 'DisplaySpec',
    description:
      'How the UI renders an evaluator\'s numeric values (scores, score-scale statistics, goal thresholds).\n\nDisplay only: stored values and computed statistics never change. ``percent`` reads the value as a\nfraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.\n``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).\nAll fields unset = the default rendering.\n\n``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the\nspec formats the main value and is the default format of every metric.',
  },
)

export const EditScorerRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 200 }), t.Null()], { title: 'Name' }),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 2000 }), t.Null()], { title: 'Description' }),
    ),
    config: t.Optional(t.Union([LlmJudgeConfigSchema, t.Null()])),
  },
  { title: 'EditScorerRequest' },
)

export const EnumConstraintsSchema = t.Object(
  { options: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Options' })) },
  { title: 'EnumConstraints' },
)

export const RunOwnershipFilterSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    creator_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { title: 'Creator Ids', default: [] }),
    ),
    project_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { title: 'Project Ids', default: [] }),
    ),
    starred_by_me: t.Optional(t.Boolean({ title: 'Starred By Me', default: false })),
  },
  {
    title: 'RunOwnershipFilter',
    description:
      'OR-able group isolating the "runs I care about" default (created by me OR in my starred projects).\n\nKept separate from the plain generic filters so it can OR internally while still AND-ing with\neverything else. The UI drives it via two sugar chips: "Created by me" writes `creator_ids`, and\n"Starred projects" sets `starred_by_me`. Dropping a chip clears its term and the OR collapses to the\nremaining one; dropping both leaves the group empty (no ownership scoping).\n\n`starred_by_me` is resolved server-side against the caller\'s favorites, so the client never has to\npage through projects to collect starred ids — and a caller with zero starred projects correctly\nmatches no runs (rather than falling through to the whole workspace). `project_ids` remains for\nexplicit, caller-supplied project scoping.',
  },
)

export const TagFilterSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    values: t.Optional(t.Array(t.String(), { title: 'Values', default: [] })),
  },
  { title: 'TagFilter' },
)

export const ScoreOperatorSchema = t.UnionEnum(['gt', 'gte', 'lt', 'lte', 'eq'], {
  title: 'ScoreOperator',
  default: undefined,
})

export const ScoreFilterSchema = t.Object(
  {
    evaluator_name: t.String({ title: 'Evaluator Name' }),
    metric: t.String({ title: 'Metric' }),
    operator: ScoreOperatorSchema,
    value: t.Union([t.Number(), t.String()], { title: 'Value' }),
  },
  { title: 'ScoreFilter' },
)

export const ScoreFilterGroupSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    filters: t.Optional(t.Array(ScoreFilterSchema, { title: 'Filters', default: [] })),
  },
  { title: 'ScoreFilterGroup' },
)

export const GoalStatusSchema = t.UnionEnum(['passed', 'failed', 'not_evaluated'], {
  title: 'GoalStatus',
  default: undefined,
})

export const GoalStatusFilterSchema = t.Object(
  {
    evaluator_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Evaluator Name' })),
    values: t.Array(GoalStatusSchema, { minItems: 1, title: 'Values' }),
  },
  { title: 'GoalStatusFilter' },
)

export const GoalStatusFilterGroupSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    filters: t.Optional(t.Array(GoalStatusFilterSchema, { title: 'Filters', default: [] })),
  },
  { title: 'GoalStatusFilterGroup' },
)

export const SystemNameFilterSchema = t.Object(
  { value: t.String({ title: 'Value' }), operator: t.Optional(ContentSearchOperatorSchema) },
  { title: 'SystemNameFilter' },
)

export const SystemNameFilterGroupSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    filters: t.Optional(t.Array(SystemNameFilterSchema, { title: 'Filters', default: [] })),
  },
  { title: 'SystemNameFilterGroup' },
)

export const SystemParamOperatorSchema = t.UnionEnum(['eq', 'contains', 'gt', 'gte', 'lt', 'lte'], {
  title: 'SystemParamOperator',
  default: undefined,
})

export const SystemParamFilterSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    operator: SystemParamOperatorSchema,
    value: t.Union([t.Number(), t.String(), t.Boolean()], { title: 'Value' }),
  },
  { title: 'SystemParamFilter' },
)

export const SystemParamFilterGroupSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    filters: t.Optional(t.Array(SystemParamFilterSchema, { title: 'Filters', default: [] })),
  },
  { title: 'SystemParamFilterGroup' },
)

export const SystemFilterSchema = t.Object(
  {
    name: t.Optional(t.Union([SystemNameFilterGroupSchema, t.Null()])),
    params: t.Optional(t.Union([SystemParamFilterGroupSchema, t.Null()])),
  },
  { title: 'SystemFilter' },
)

export const MetadataFilterSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    operator: SystemParamOperatorSchema,
    value: t.Union([t.Number(), t.String(), t.Boolean()], { title: 'Value' }),
  },
  { title: 'MetadataFilter' },
)

export const MetadataFilterGroupSchema = t.Object(
  {
    combinator: t.Optional(FilterCombinatorSchema),
    filters: t.Optional(t.Array(MetadataFilterSchema, { title: 'Filters', default: [] })),
  },
  { title: 'MetadataFilterGroup' },
)

export const EvaluationRunFilterInputSchema = t.Object(
  {
    run_ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], { title: 'Run Ids' }),
    ),
    evaluation_ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], { title: 'Evaluation Ids' }),
    ),
    creator_ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], { title: 'Creator Ids' }),
    ),
    project_ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], { title: 'Project Ids' }),
    ),
    ownership: t.Optional(t.Union([RunOwnershipFilterSchema, t.Null()])),
    tags: t.Optional(t.Union([TagFilterSchema, t.Null()])),
    score_filters: t.Optional(t.Union([ScoreFilterGroupSchema, t.Null()])),
    goal_filters: t.Optional(t.Union([GoalStatusFilterGroupSchema, t.Null()])),
    system: t.Optional(t.Union([SystemFilterSchema, t.Null()])),
    metadata: t.Optional(t.Union([MetadataFilterGroupSchema, t.Null()])),
  },
  { title: 'EvaluationRunFilterInput' },
)

export const EvaluationRunScoreV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    value: t.Union([JsonValueSchema, t.Null()]),
    rationale: t.Optional(t.Union([t.String(), t.Null()], { title: 'Rationale' })),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    status: t.String({ title: 'Status' }),
    error: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error' })),
  },
  { title: 'EvaluationRunScoreV2' },
)

export const NumericStatisticsSchema = t.Object(
  {
    type: t.Optional(t.Literal('numeric', { title: 'Type', default: 'numeric' })),
    values: t.Optional(
      t.Union([t.Array(ScalarStatisticValueSchema), t.Null()], { title: 'Values' }),
    ),
    sample_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Sample Count', default: 0 }),
    ),
    avg: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Avg' })),
    min: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min' })),
    max: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max' })),
    std: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Std' })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Count', default: 0 })),
    expected_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expected Count' }),
    ),
    task_error_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Task Error Count' }),
    ),
    scorer_error_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Scorer Error Count',
      }),
    ),
    std_error: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Std Error' })),
  },
  { title: 'NumericStatistics' },
)

export const UnsupportedStatisticsSchema = t.Object(
  {
    type: t.Optional(t.Literal('unsupported', { title: 'Type', default: 'unsupported' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    expected_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expected Count' }),
    ),
    task_error_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Task Error Count' }),
    ),
    scorer_error_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Scorer Error Count',
      }),
    ),
  },
  { title: 'UnsupportedStatistics' },
)

export const EvaluatorStatisticsSchema = t.Union([
  NumericStatisticsSchema,
  CategoricalStatisticsSchema,
  UnsupportedStatisticsSchema,
])

export const GoalResultItemSchema = t.Object(
  {
    metric: t.String({ title: 'Metric' }),
    operator: t.String({ title: 'Operator' }),
    target: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Target' })),
    target_min: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Target Min' })),
    target_max: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Target Max' })),
    actual: t.Number({ title: 'Actual' }),
    passed: t.Boolean({ title: 'Passed' }),
    direction: t.Optional(
      t.Union(
        [t.UnionEnum(['higher_is_better', 'lower_is_better'], { default: undefined }), t.Null()],
        { title: 'Direction' },
      ),
    ),
    coverage: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Coverage' })),
    min_coverage: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Coverage' })),
  },
  { title: 'GoalResultItem' },
)

export const MissingGoalItemSchema = t.Object(
  {
    metric: t.String({ title: 'Metric' }),
    operator: t.String({ title: 'Operator' }),
    target: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Target' })),
    target_min: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Target Min' })),
    target_max: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Target Max' })),
    message: t.String({ title: 'Message' }),
  },
  {
    title: 'MissingGoalItem',
    description:
      'A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,\nor a goal whose statistic has no value and whose coverage is below its ``min_coverage``.\n\nKept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.',
  },
)

export const GoalResultSchema = t.Object(
  {
    passed: t.Union([t.Boolean(), t.Null()], { title: 'Passed' }),
    results: t.Array(GoalResultItemSchema, { title: 'Results' }),
    missing: t.Optional(t.Array(MissingGoalItemSchema, { title: 'Missing', default: [] })),
  },
  { title: 'GoalResult' },
)

export const EvaluationRunGenerationV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    output: t.Union([JsonValueSchema, t.Null()]),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    status: t.String({ title: 'Status' }),
    error: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error' })),
    scores: t.Optional(
      t.Record(t.String(), t.Array(EvaluationRunScoreV2Schema), { title: 'Scores', default: {} }),
    ),
    statistics: t.Optional(
      t.Record(t.String(), EvaluatorStatisticsSchema, { title: 'Statistics', default: {} }),
    ),
    goal_results: t.Optional(
      t.Record(t.String(), GoalResultSchema, { title: 'Goal Results', default: {} }),
    ),
  },
  { title: 'EvaluationRunGenerationV2' },
)

export const EvaluationRunOutputRecordV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    record_info: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Record Info' }),
    ),
    generations: t.Optional(
      t.Array(EvaluationRunGenerationV2Schema, { title: 'Generations', default: [] }),
    ),
    statistics: t.Optional(
      t.Record(t.String(), EvaluatorStatisticsSchema, { title: 'Statistics', default: {} }),
    ),
    goal_results: t.Optional(
      t.Record(t.String(), GoalResultSchema, { title: 'Goal Results', default: {} }),
    ),
  },
  { title: 'EvaluationRunOutputRecordV2' },
)

export const RecordSortFieldSchema = t.Literal('created_at', { title: 'RecordSortField' })

export const SortDirectionSchema = t.UnionEnum(['asc', 'desc'], {
  title: 'SortDirection',
  default: undefined,
})

export const FieldSortInputSchema = t.Object(
  {
    kind: t.Optional(t.Literal('field', { title: 'Kind', default: 'field' })),
    field: RecordSortFieldSchema,
    direction: t.Optional(SortDirectionSchema),
  },
  { title: 'FieldSortInput' },
)

export const NumericScoreMetricSchema = t.UnionEnum(['avg', 'min', 'max', 'std'], {
  title: 'NumericScoreMetric',
  default: undefined,
})

export const ScoreSortInputSchema = t.Object(
  {
    kind: t.Optional(t.Literal('score', { title: 'Kind', default: 'score' })),
    evaluator_name: t.String({ title: 'Evaluator Name' }),
    metric: t.Optional(NumericScoreMetricSchema),
    direction: t.Optional(SortDirectionSchema),
  },
  { title: 'ScoreSortInput' },
)

export const EvaluationRunRecordFilterInputSchema = t.Object(
  {
    input_filters: t.Optional(t.Union([ContentSearchFilterGroupSchema, t.Null()])),
    output_filters: t.Optional(t.Union([ContentSearchFilterGroupSchema, t.Null()])),
    score_filters: t.Optional(t.Union([ScoreFilterGroupSchema, t.Null()])),
    goal_filters: t.Optional(t.Union([GoalStatusFilterGroupSchema, t.Null()])),
    sort: t.Optional(
      t.Union([t.Union([FieldSortInputSchema, ScoreSortInputSchema]), t.Null()], { title: 'Sort' }),
    ),
  },
  { title: 'EvaluationRunRecordFilterInput' },
)

export const EvaluationRunRecordV2ResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    input: JsonValueSchema,
    dataset_record_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Dataset Record Id' }),
    ),
    output_record: t.Optional(t.Union([EvaluationRunOutputRecordV2Schema, t.Null()])),
  },
  { title: 'EvaluationRunRecordV2Response' },
)

export const ScoreMetricSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 100, title: 'Name' }),
    value: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number()], { title: 'Value' }),
  },
  {
    title: 'ScoreMetric',
    description:
      'One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).',
  },
)

export const EvaluationRunRunScoreV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    value: t.Union([JsonValueSchema, t.Null()]),
    rationale: t.Optional(t.Union([t.String(), t.Null()], { title: 'Rationale' })),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    status: t.String({ title: 'Status' }),
    error: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error' })),
    metrics: t.Optional(t.Array(ScoreMetricSchema, { title: 'Metrics', default: [] })),
  },
  {
    title: 'EvaluationRunRunScoreV2',
    description: "A run evaluator's score: a per-record score plus its metrics.",
  },
)

export const SimpleNumericStatisticSpecSchema = t.Object(
  {
    kind: t.UnionEnum(['avg', 'sum', 'min', 'max', 'std', 'count'], {
      title: 'Kind',
      default: undefined,
    }),
    weight_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Weight Key' })),
    goal: t.Optional(t.Union([GoalSpecSchema, t.Null()])),
  },
  {
    title: 'SimpleNumericStatisticSpec',
    description:
      "A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).\n\n``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where\neach score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is\nmissing, non-numeric or negative are left out of that statistic.",
  },
)

export const PercentileStatisticSpecSchema = t.Object(
  {
    kind: t.Optional(t.Literal('percentile', { title: 'Kind', default: 'percentile' })),
    percentile: t.Union([t.Number(), t.Integer({ maximum: 9007199254740991 })], {
      title: 'Percentile',
    }),
    goal: t.Optional(t.Union([GoalSpecSchema, t.Null()])),
  },
  {
    title: 'PercentileStatisticSpec',
    description:
      'The ``p``-th percentile (``0 &lt;= p &lt;= 100``), computed with the type-7 algorithm.',
  },
)

export const PassStatisticSpecSchema = t.Object(
  {
    kind: t.UnionEnum(['pass_at', 'pass_k'], { title: 'Kind', default: undefined }),
    k: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'K' })),
    threshold: t.Union([t.Number(), t.Integer({ maximum: 9007199254740991 })], {
      title: 'Threshold',
    }),
    goal: t.Optional(t.Union([GoalSpecSchema, t.Null()])),
  },
  {
    title: 'PassStatisticSpec',
    description:
      'A pass statistic over the generations of each output record (``pass_at`` = pass@k,\n``pass_k`` = pass^k).\n\nA pass statistic counts GENERATIONS, not scores (the recompute path carries each score\'s\n``output_record_id`` and its generation id). A generation scored several times\n(``num_scores > 1``) takes the mean of its successful numeric scores and passes when that mean is\n``>= threshold``. With ``n`` generations that have a successful score and ``c`` passing ones on\none record, ``pass_at`` contributes ``1 - C(n-c, k)/C(n, k)`` and ``pass_k`` contributes\n``C(c, k)/C(n, k)`` (the unbiased Codex / tau-bench estimators; with ``n = k`` they reduce to\n"any passed" / "all passed"). Records with ``n &lt; k`` are excluded, so a record with an errored\ngeneration (no successful score) drops out when ``k = num_generations``. The value is the mean\nover the included records, with ``sample_count`` = their number (``None`` when none).\n\n``k`` must be an explicit integer >= 1: the SDKs resolve ``k=None`` (the run\'s\n``num_generations``) before the declaration reaches the backend.',
  },
)

export const MetricDirectionSpecSchema = t.Object(
  {
    metric: t.String({ minLength: 1, maxLength: 100, title: 'Metric' }),
    direction: t.UnionEnum(['maximize', 'minimize'], { title: 'Direction', default: undefined }),
  },
  {
    title: 'MetricDirectionSpec',
    description:
      "Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.",
  },
)

export const EvaluatorV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    tags: t.Array(t.String(), { title: 'Tags' }),
    num_scores: t.Integer({ maximum: 9007199254740991, title: 'Num Scores' }),
    goal: t.Optional(t.Union([GoalSpecSchema, t.Null()])),
    aggregate_goal: t.Optional(t.Union([GoalSpecSchema, t.Null()])),
    statistics: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              SimpleNumericStatisticSpecSchema,
              PercentileStatisticSpecSchema,
              ClassificationStatisticSpecSchema,
              PassStatisticSpecSchema,
            ]),
          ),
          t.Null(),
        ],
        { title: 'Statistics' },
      ),
    ),
    weight: t.Optional(t.Number({ title: 'Weight', default: 1 })),
    direction: t.Optional(
      t.Union([t.UnionEnum(['maximize', 'minimize'], { default: undefined }), t.Null()], {
        title: 'Direction',
      }),
    ),
    min_value: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Value' })),
    max_value: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max Value' })),
    display: t.Optional(t.Union([t.Array(DisplaySpecSchema), t.Null()], { title: 'Display' })),
    goals: t.Optional(t.Union([t.Array(GoalSpecSchema), t.Null()], { title: 'Goals' })),
    metric_directions: t.Optional(
      t.Union([t.Array(MetricDirectionSpecSchema), t.Null()], { title: 'Metric Directions' }),
    ),
  },
  { title: 'EvaluatorV2' },
)

export const SystemV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    name: t.String({ title: 'Name' }),
    params: t.Record(
      t.String(),
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Boolean()]),
      { title: 'Params' },
    ),
    kind: t.Optional(t.String({ title: 'Kind', default: 'custom' })),
    spec: t.Optional(t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Spec' })),
  },
  { title: 'SystemV2' },
)

export const RunOptimizationRefSchema = t.Object(
  {
    optimization_id: t.String({ format: 'uuid', title: 'Optimization Id' }),
    name: t.String({ title: 'Name' }),
  },
  {
    title: 'RunOptimizationRef',
    description:
      'Typed run→optimization back-ref, derived at read from the optimization_run link.\n\nNot stored on the run (single source of truth = optimization_run); lets a run row show\nits optimization (id + name) without an extra request per run.',
  },
)

export const EvaluationRunV2ResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    evaluation_id: t.String({ format: 'uuid', title: 'Evaluation Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    tags: t.Array(t.String(), { title: 'Tags' }),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    num_generations: t.Integer({ maximum: 9007199254740991, title: 'Num Generations' }),
    run_info: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Run Info' }),
    ),
    status: t.Optional(t.String({ title: 'Status', default: 'completed' })),
    record_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Record Count',
        description:
          'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
      }),
    ),
    failed_record_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Failed Record Count',
        description:
          'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
      }),
    ),
    dataset_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Dataset Id' }),
    ),
    dataset_query: t.Optional(t.Union([DatasetQuerySchema, t.Null()])),
    evaluators: t.Array(EvaluatorV2Schema, { title: 'Evaluators' }),
    run_evaluators: t.Optional(
      t.Array(EvaluatorV2Schema, { title: 'Run Evaluators', default: [] }),
    ),
    system: t.Optional(t.Union([SystemV2Schema, t.Null()])),
    statistics: t.Optional(
      t.Record(t.String(), EvaluatorStatisticsSchema, { title: 'Statistics', default: {} }),
    ),
    goal_results: t.Optional(
      t.Record(t.String(), GoalResultSchema, { title: 'Goal Results', default: {} }),
    ),
    passed: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Passed' })),
    run_scores: t.Optional(
      t.Record(t.String(), EvaluationRunRunScoreV2Schema, { title: 'Run Scores', default: {} }),
    ),
    optimization: t.Optional(t.Union([RunOptimizationRefSchema, t.Null()])),
  },
  { title: 'EvaluationRunV2Response' },
)

export const RunEvaluationSummarySchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
  },
  { title: 'RunEvaluationSummary' },
)

export const RunProjectSummarySchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
  },
  { title: 'RunProjectSummary' },
)

export const EvaluationRunV2WithRefsResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    evaluation_id: t.String({ format: 'uuid', title: 'Evaluation Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    tags: t.Array(t.String(), { title: 'Tags' }),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    num_generations: t.Integer({ maximum: 9007199254740991, title: 'Num Generations' }),
    run_info: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Run Info' }),
    ),
    status: t.Optional(t.String({ title: 'Status', default: 'completed' })),
    record_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Record Count',
        description:
          'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
      }),
    ),
    failed_record_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Failed Record Count',
        description:
          'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
      }),
    ),
    dataset_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Dataset Id' }),
    ),
    dataset_query: t.Optional(t.Union([DatasetQuerySchema, t.Null()])),
    evaluators: t.Array(EvaluatorV2Schema, { title: 'Evaluators' }),
    run_evaluators: t.Optional(
      t.Array(EvaluatorV2Schema, { title: 'Run Evaluators', default: [] }),
    ),
    system: t.Optional(t.Union([SystemV2Schema, t.Null()])),
    statistics: t.Optional(
      t.Record(t.String(), EvaluatorStatisticsSchema, { title: 'Statistics', default: {} }),
    ),
    goal_results: t.Optional(
      t.Record(t.String(), GoalResultSchema, { title: 'Goal Results', default: {} }),
    ),
    passed: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Passed' })),
    run_scores: t.Optional(
      t.Record(t.String(), EvaluationRunRunScoreV2Schema, { title: 'Run Scores', default: {} }),
    ),
    optimization: t.Optional(t.Union([RunOptimizationRefSchema, t.Null()])),
    evaluation: t.Optional(t.Union([RunEvaluationSummarySchema, t.Null()])),
    project: t.Optional(t.Union([RunProjectSummarySchema, t.Null()])),
  },
  { title: 'EvaluationRunV2WithRefsResponse' },
)

export const EvaluationV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    project_id: t.String({ format: 'uuid', title: 'Project Id' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    tags: t.Array(t.String(), { title: 'Tags' }),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    is_favorite: t.Optional(t.Boolean({ title: 'Is Favorite', default: false })),
  },
  { title: 'EvaluationV2' },
)

export const PaginatedResultEvaluationV2Schema = t.Object(
  {
    results: t.Optional(t.Array(EvaluationV2Schema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultEvaluationV2' },
)

export const EvaluationsV2Schema = t.Object(
  { evaluations: PaginatedResultEvaluationV2Schema },
  { title: 'EvaluationsV2' },
)

export const PipelineConfigHeaderSchema = t.Object(
  { value: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()], { title: 'Value' })) },
  { additionalProperties: false, title: 'PipelineConfigHeader' },
)

export const OTLPDestinationSchema = t.Object(
  {
    protocol: t.String({ minLength: 1, maxLength: 50, title: 'Protocol' }),
    endpoint: t.String({ minLength: 1, maxLength: 1000, title: 'Endpoint' }),
    insecure: t.Optional(t.Boolean({ title: 'Insecure', default: false })),
    headers: t.Optional(t.Record(t.String(), PipelineConfigHeaderSchema, { title: 'Headers' })),
  },
  { additionalProperties: false, title: 'OTLPDestination' },
)

export const ExportDefinitionV1Schema = t.Object(
  { destination: OTLPDestinationSchema },
  { additionalProperties: false, title: 'ExportDefinitionV1' },
)

export const FloatConstraintsSchema = t.Object(
  {
    min: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min' })),
    max: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max' })),
  },
  { title: 'FloatConstraints' },
)

export const GetLogFieldOptionsSchema = t.Object(
  { options: t.Union([t.Array(t.String()), t.Null()], { title: 'Options' }) },
  { title: 'GetLogFieldOptions' },
)

export const MetricAggregationSchema = t.UnionEnum(
  ['count', 'count_distinct', 'sum', 'avg', 'min', 'max', 'p50', 'p90', 'p95', 'p99'],
  { title: 'MetricAggregation', default: undefined },
)

export const OtelFieldDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    label: t.String({ title: 'Label' }),
    type: t.UnionEnum(['ENUM', 'TEXT', 'INT', 'FLOAT', 'BOOL', 'TIMESTAMP', 'ARRAY', 'MAP'], {
      title: 'Type',
      default: undefined,
    }),
    group: t.Optional(t.Union([t.String(), t.Null()], { title: 'Group' })),
    source_attribute_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Source Attribute Key',
        description:
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      }),
    ),
    supported_operators: t.Readonly(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { title: 'Supported Operators', readOnly: true },
      ),
    ),
    supported_aggregations: t.Readonly(
      t.Array(MetricAggregationSchema, { title: 'Supported Aggregations', readOnly: true }),
    ),
  },
  { title: 'OtelFieldDefinition' },
)

export const GetLogFieldsSchema = t.Object(
  { field_definitions: t.Array(OtelFieldDefinitionSchema, { title: 'Field Definitions' }) },
  { title: 'GetLogFields' },
)

export const GetLogSchema = t.Object(
  {
    customer_id: t.String({ title: 'Customer Id' }),
    organization_id: t.String({ title: 'Organization Id' }),
    workspace_id: t.String({ title: 'Workspace Id' }),
    user_id: t.String({ title: 'User Id' }),
    service_account_id: t.Optional(t.String({ title: 'Service Account Id', default: '' })),
    timestamp: t.Date({ title: 'Timestamp' }),
    trace_id: t.String({ title: 'Trace Id' }),
    span_id: t.String({ title: 'Span Id' }),
    trace_flags: t.Integer({ maximum: 9007199254740991, title: 'Trace Flags' }),
    severity_text: t.String({ title: 'Severity Text' }),
    severity_number: t.Integer({ maximum: 9007199254740991, title: 'Severity Number' }),
    service_name: t.String({ title: 'Service Name' }),
    body: t.String({ title: 'Body' }),
    event_name: t.String({ title: 'Event Name' }),
    resource_schema_url: t.String({ title: 'Resource Schema Url' }),
    resource_attributes: t.Record(t.String(), t.String(), { title: 'Resource Attributes' }),
    scope_schema_url: t.String({ title: 'Scope Schema Url' }),
    scope_name: t.String({ title: 'Scope Name' }),
    scope_version: t.String({ title: 'Scope Version' }),
    scope_attributes: t.Record(t.String(), t.String(), { title: 'Scope Attributes' }),
    log_attributes: t.Record(t.String(), t.String(), { title: 'Log Attributes' }),
  },
  { title: 'GetLog' },
)

export const FeedResultGetLogSchema = t.Object(
  {
    results: t.Optional(t.Array(GetLogSchema, { title: 'Results' })),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  },
  { title: 'FeedResultGetLog' },
)

export const GetLogsSchema = t.Object({ logs: FeedResultGetLogSchema }, { title: 'GetLogs' })

export const OtelEnumFieldDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    label: t.String({ title: 'Label' }),
    type: t.Optional(t.Literal('ENUM', { title: 'Type', default: 'ENUM' })),
    group: t.Optional(t.Union([t.String(), t.Null()], { title: 'Group' })),
    source_attribute_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Source Attribute Key',
        description:
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      }),
    ),
    constraints: t.Optional(t.Union([EnumConstraintsSchema, t.Null()])),
    supported_operators: t.Readonly(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { title: 'Supported Operators', readOnly: true },
      ),
    ),
    supported_aggregations: t.Readonly(
      t.Array(MetricAggregationSchema, { title: 'Supported Aggregations', readOnly: true }),
    ),
  },
  { title: 'OtelEnumFieldDefinition' },
)

export const OtelFloatFieldDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    label: t.String({ title: 'Label' }),
    type: t.Optional(t.Literal('FLOAT', { title: 'Type', default: 'FLOAT' })),
    group: t.Optional(t.Union([t.String(), t.Null()], { title: 'Group' })),
    source_attribute_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Source Attribute Key',
        description:
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      }),
    ),
    constraints: t.Optional(t.Union([FloatConstraintsSchema, t.Null()])),
    supported_operators: t.Readonly(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { title: 'Supported Operators', readOnly: true },
      ),
    ),
    supported_aggregations: t.Readonly(
      t.Array(MetricAggregationSchema, { title: 'Supported Aggregations', readOnly: true }),
    ),
  },
  { title: 'OtelFloatFieldDefinition' },
)

export const GetPipelineResultFieldsSchema = t.Object(
  {
    field_definitions: t.Array(
      t.Union([OtelEnumFieldDefinitionSchema, OtelFloatFieldDefinitionSchema]),
      { title: 'Field Definitions' },
    ),
  },
  { title: 'GetPipelineResultFields' },
)

export const PipelineResultSchema = t.Object(
  {
    trace_id: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Trace Id' }),
    span_id: t.String({ pattern: '^[0-9a-f]{16}$', title: 'Span Id' }),
    span_name: t.String({ title: 'Span Name' }),
    operation_name: t.String({ title: 'Operation Name' }),
    tool_name: t.String({ title: 'Tool Name' }),
    duration_ns: t.Integer({ maximum: 9007199254740991, title: 'Duration Ns' }),
    evaluated_at: t.Date({ title: 'Evaluated At' }),
    judge_scores: t.Record(t.String(), t.Number(), { title: 'Judge Scores' }),
    judge_labels: t.Record(t.String(), t.String(), { title: 'Judge Labels' }),
    judge_explanations: t.Record(t.String(), t.String(), { title: 'Judge Explanations' }),
  },
  { title: 'PipelineResult' },
)

export const FeedResultGetPipelineResultSchema = t.Object(
  {
    results: t.Optional(t.Array(PipelineResultSchema, { title: 'Results' })),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  },
  { title: 'FeedResultGetPipelineResult' },
)

export const GetPipelineResultsSchema = t.Object(
  { pipeline_results: FeedResultGetPipelineResultSchema },
  { title: 'GetPipelineResults' },
)

export const GetSpanEvaluationFieldOptionsSchema = t.Object(
  { options: t.Union([t.Array(t.String()), t.Null()], { title: 'Options' }) },
  { title: 'GetSpanEvaluationFieldOptions' },
)

export const GetSpanEvaluationFieldsSchema = t.Object(
  { field_definitions: t.Array(OtelFieldDefinitionSchema, { title: 'Field Definitions' }) },
  { title: 'GetSpanEvaluationFields' },
)

export const GetSpanEvaluationSchema = t.Object(
  {
    customer_id: t.String({ title: 'Customer Id' }),
    organization_id: t.String({ title: 'Organization Id' }),
    workspace_id: t.String({ title: 'Workspace Id' }),
    user_id: t.String({ title: 'User Id' }),
    service_account_id: t.Optional(t.String({ title: 'Service Account Id', default: '' })),
    trace_id: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Trace Id' }),
    span_id: t.String({ pattern: '^[0-9a-f]{16}$', title: 'Span Id' }),
    response_id: t.String({ title: 'Response Id' }),
    conversation_id: t.String({ title: 'Conversation Id' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    evaluation_name: t.String({ title: 'Evaluation Name' }),
    score_value: t.Number({ title: 'Score Value' }),
    score_label: t.String({ title: 'Score Label' }),
    explanation: t.String({ title: 'Explanation' }),
    metadata: t.Record(t.String(), t.String(), { title: 'Metadata' }),
  },
  { title: 'GetSpanEvaluation' },
)

export const FeedResultGetSpanEvaluationSchema = t.Object(
  {
    results: t.Optional(t.Array(GetSpanEvaluationSchema, { title: 'Results' })),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  },
  { title: 'FeedResultGetSpanEvaluation' },
)

export const GetSpanEvaluationsSchema = t.Object(
  { span_evaluations: FeedResultGetSpanEvaluationSchema },
  { title: 'GetSpanEvaluations' },
)

export const GetSpanFieldOptionsSchema = t.Object(
  { options: t.Union([t.Array(t.String()), t.Null()], { title: 'Options' }) },
  { title: 'GetSpanFieldOptions' },
)

export const GetSpanFieldsSchema = t.Object(
  { field_definitions: t.Array(OtelFieldDefinitionSchema, { title: 'Field Definitions' }) },
  { title: 'GetSpanFields' },
)

export const GetSpanSchema = t.Object(
  {
    customer_id: t.String({ title: 'Customer Id' }),
    organization_id: t.String({ title: 'Organization Id' }),
    workspace_id: t.String({ title: 'Workspace Id' }),
    user_id: t.String({ title: 'User Id' }),
    service_account_id: t.Optional(t.String({ title: 'Service Account Id', default: '' })),
    trace_id: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Trace Id' }),
    span_id: t.String({ pattern: '^[0-9a-f]{16}$', title: 'Span Id' }),
    parent_span_id: t.String({ title: 'Parent Span Id' }),
    trace_state: t.String({ title: 'Trace State' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
    duration_ns: t.Integer({ maximum: 9007199254740991, title: 'Duration Ns' }),
    span_name: t.String({ title: 'Span Name' }),
    span_kind: t.String({ title: 'Span Kind' }),
    service_name: t.String({ title: 'Service Name' }),
    status_code: t.UnionEnum(['Error', 'Ok', 'Unset'], {
      title: 'Status Code',
      default: undefined,
    }),
    status_message: t.String({ title: 'Status Message' }),
    error_type: t.String({ title: 'Error Type' }),
    operation_name: t.String({ title: 'Operation Name' }),
    provider_name: t.String({ title: 'Provider Name' }),
    request_model: t.String({ title: 'Request Model' }),
    response_model: t.String({ title: 'Response Model' }),
    response_id: t.String({ title: 'Response Id' }),
    output_type: t.String({ title: 'Output Type' }),
    conversation_id: t.String({ title: 'Conversation Id' }),
    data_source_id: t.String({ title: 'Data Source Id' }),
    agent_id: t.String({ title: 'Agent Id' }),
    agent_name: t.String({ title: 'Agent Name' }),
    agent_version: t.String({ title: 'Agent Version' }),
    agent_description: t.String({ title: 'Agent Description' }),
    workflow_name: t.String({ title: 'Workflow Name' }),
    prompt_name: t.String({ title: 'Prompt Name' }),
    tool_name: t.String({ title: 'Tool Name' }),
    tool_type: t.String({ title: 'Tool Type' }),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    input_messages: t.String({ title: 'Input Messages' }),
    output_messages: t.String({ title: 'Output Messages' }),
    system_instructions: t.String({ title: 'System Instructions' }),
    tool_definitions: t.String({ title: 'Tool Definitions' }),
    tool_call_arguments: t.String({ title: 'Tool Call Arguments' }),
    tool_call_result: t.String({ title: 'Tool Call Result' }),
    request_choice_count: t.Integer({ maximum: 9007199254740991, title: 'Request Choice Count' }),
    request_max_tokens: t.Integer({ maximum: 9007199254740991, title: 'Request Max Tokens' }),
    request_temperature: t.Union([t.Number(), t.Null()], { title: 'Request Temperature' }),
    request_top_p: t.Union([t.Number(), t.Null()], { title: 'Request Top P' }),
    request_top_k: t.Union([t.Number(), t.Null()], { title: 'Request Top K' }),
    request_presence_penalty: t.Union([t.Number(), t.Null()], {
      title: 'Request Presence Penalty',
    }),
    request_frequency_penalty: t.Union([t.Number(), t.Null()], {
      title: 'Request Frequency Penalty',
    }),
    request_seed: t.Integer({ maximum: 9007199254740991, title: 'Request Seed' }),
    request_stop_sequences: t.Array(t.String(), { title: 'Request Stop Sequences' }),
    request_encoding_formats: t.Array(t.String(), { title: 'Request Encoding Formats' }),
    response_finish_reasons: t.Array(t.String(), { title: 'Response Finish Reasons' }),
    usage_input_tokens: t.Integer({ maximum: 9007199254740991, title: 'Usage Input Tokens' }),
    usage_output_tokens: t.Integer({ maximum: 9007199254740991, title: 'Usage Output Tokens' }),
    usage_cache_read_input_tokens: t.Integer({
      maximum: 9007199254740991,
      title: 'Usage Cache Read Input Tokens',
    }),
    usage_cache_creation_input_tokens: t.Integer({
      maximum: 9007199254740991,
      title: 'Usage Cache Creation Input Tokens',
    }),
    resource_attributes: t.Record(t.String(), t.String(), { title: 'Resource Attributes' }),
    span_attributes: t.Record(t.String(), t.String(), { title: 'Span Attributes' }),
    scope_name: t.String({ title: 'Scope Name' }),
    scope_version: t.String({ title: 'Scope Version' }),
  },
  { title: 'GetSpan' },
)

export const FeedResultGetSpanSchema = t.Object(
  {
    results: t.Optional(t.Array(GetSpanSchema, { title: 'Results' })),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  },
  { title: 'FeedResultGetSpan' },
)

export const GetSpansSchema = t.Object({ spans: FeedResultGetSpanSchema }, { title: 'GetSpans' })

export const GetTraceFieldOptionsSchema = t.Object(
  { options: t.Union([t.Array(t.String()), t.Null()], { title: 'Options' }) },
  { title: 'GetTraceFieldOptions' },
)

export const GetTraceFieldsSchema = t.Object(
  { field_definitions: t.Array(OtelFieldDefinitionSchema, { title: 'Field Definitions' }) },
  { title: 'GetTraceFields' },
)

export const GetTraceSchema = t.Object(
  {
    customer_id: t.String({ title: 'Customer Id' }),
    organization_id: t.String({ title: 'Organization Id' }),
    workspace_id: t.String({ title: 'Workspace Id' }),
    user_id: t.String({ title: 'User Id' }),
    service_account_id: t.Optional(t.String({ title: 'Service Account Id', default: '' })),
    trace_id: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Trace Id' }),
    root_span_id: t.String({ pattern: '^[0-9a-f]{16}$', title: 'Root Span Id' }),
    root_span_name: t.String({ title: 'Root Span Name' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
    duration_ns: t.Integer({ maximum: 9007199254740991, title: 'Duration Ns' }),
    service_name: t.String({ title: 'Service Name' }),
    environment: t.String({ title: 'Environment' }),
    conversation_id: t.String({ title: 'Conversation Id' }),
    workflow_name: t.String({ title: 'Workflow Name' }),
    agent_id: t.String({ title: 'Agent Id' }),
    agent_name: t.String({ title: 'Agent Name' }),
    status_code: t.UnionEnum(['Error', 'Unset'], { title: 'Status Code', default: undefined }),
    error_count: t.Integer({ maximum: 9007199254740991, title: 'Error Count' }),
    span_count: t.Integer({ maximum: 9007199254740991, title: 'Span Count' }),
    gen_ai_span_count: t.Integer({ maximum: 9007199254740991, title: 'Gen Ai Span Count' }),
    llm_call_count: t.Integer({ maximum: 9007199254740991, title: 'Llm Call Count' }),
    tool_call_count: t.Integer({ maximum: 9007199254740991, title: 'Tool Call Count' }),
    retrieval_count: t.Integer({ maximum: 9007199254740991, title: 'Retrieval Count' }),
    evaluation_count: t.Integer({ maximum: 9007199254740991, title: 'Evaluation Count' }),
    input_tokens: t.Integer({ maximum: 9007199254740991, title: 'Input Tokens' }),
    output_tokens: t.Integer({ maximum: 9007199254740991, title: 'Output Tokens' }),
    cache_read_input_tokens: t.Integer({
      maximum: 9007199254740991,
      title: 'Cache Read Input Tokens',
    }),
    cache_creation_input_tokens: t.Integer({
      maximum: 9007199254740991,
      title: 'Cache Creation Input Tokens',
    }),
    models_used: t.Array(t.String(), { title: 'Models Used' }),
    tools_used: t.Array(t.String(), { title: 'Tools Used' }),
    first_turn_last_input_message: t.String({ title: 'First Turn Last Input Message' }),
    first_turn_last_output_message: t.String({ title: 'First Turn Last Output Message' }),
    last_turn_last_input_message: t.String({ title: 'Last Turn Last Input Message' }),
    last_turn_last_output_message: t.String({ title: 'Last Turn Last Output Message' }),
  },
  { title: 'GetTrace' },
)

export const FeedResultGetTraceSchema = t.Object(
  {
    results: t.Optional(t.Array(GetTraceSchema, { title: 'Results' })),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  },
  { title: 'FeedResultGetTrace' },
)

export const GetTracesSchema = t.Object(
  { traces: FeedResultGetTraceSchema },
  { title: 'GetTraces' },
)

export const GranularitySchema = t.UnionEnum(
  ['auto', 'second', 'minute', 'hour', 'day', 'week', 'month'],
  { title: 'Granularity', default: undefined },
)

export const JudgeDefinitionV1Schema = t.Object(
  {
    model: t.String({ minLength: 1, maxLength: 500, title: 'Model' }),
    prompt: t.String({ minLength: 1, maxLength: 20000, title: 'Prompt' }),
    temperature: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1.5 }), t.Null()], { title: 'Temperature' }),
    ),
    top_p: t.Optional(
      t.Union([t.Number({ maximum: 1, exclusiveMinimum: 0 }), t.Null()], { title: 'Top P' }),
    ),
    max_tokens: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Tokens',
      }),
    ),
    random_seed: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Random Seed',
      }),
    ),
    result_spec: EvaluationResultSpecSchema,
    mapping: t.Optional(t.Record(t.String(), t.String(), { title: 'Mapping' })),
    use_cache: t.Optional(t.Boolean({ title: 'Use Cache', default: true })),
  },
  {
    additionalProperties: false,
    title: 'JudgeDefinitionV1',
    description: 'The fully materialized LLM judge behavior stored in a pipeline config.',
  },
)

export const PaginatedResultEvaluationRunRecordV2ResponseSchema = t.Object(
  {
    results: t.Optional(t.Array(EvaluationRunRecordV2ResponseSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultEvaluationRunRecordV2Response' },
)

export const ListEvaluationRunRecordsResponseSchema = t.Object(
  { records: PaginatedResultEvaluationRunRecordV2ResponseSchema },
  { title: 'ListEvaluationRunRecordsResponse' },
)

export const PaginatedResultEvaluationRunV2ResponseSchema = t.Object(
  {
    results: t.Optional(t.Array(EvaluationRunV2ResponseSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultEvaluationRunV2Response' },
)

export const ListEvaluationRunsResponseSchema = t.Object(
  { runs: PaginatedResultEvaluationRunV2ResponseSchema },
  { title: 'ListEvaluationRunsResponse' },
)

export const OptimizationTrialObservationSchema = t.Object(
  {
    observation_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Observation Type' })),
    score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Score' })),
    metadata: t.Optional(t.Record(t.String(), JsonValueSchema, { title: 'Metadata', default: {} })),
    run: EvaluationRunV2ResponseSchema,
  },
  { title: 'OptimizationTrialObservation' },
)

export const OptimizationTrialWithObservationsSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    optimization_id: t.String({ format: 'uuid', title: 'Optimization Id' }),
    algorithm_trial_key: t.String({ title: 'Algorithm Trial Key' }),
    status: t.String({ title: 'Status' }),
    parent_trial_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Parent Trial Id' }),
    ),
    hypothesis: t.Optional(t.Union([t.String(), t.Null()], { title: 'Hypothesis' })),
    resolution: t.Optional(t.Union([t.String(), t.Null()], { title: 'Resolution' })),
    metadata_: t.Record(t.String(), JsonValueSchema, { title: 'Metadata' }),
    observations: t.Optional(
      t.Array(OptimizationTrialObservationSchema, { title: 'Observations', default: [] }),
    ),
  },
  { title: 'OptimizationTrialWithObservations' },
)

export const PaginatedResultOptimizationTrialWithObservationsSchema = t.Object(
  {
    results: t.Optional(t.Array(OptimizationTrialWithObservationsSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultOptimizationTrialWithObservations' },
)

export const ListOptimizationTrialsResponseSchema = t.Object(
  { trials: PaginatedResultOptimizationTrialWithObservationsSchema },
  { title: 'ListOptimizationTrialsResponse' },
)

export const OptimizationSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    project_id: t.String({ format: 'uuid', title: 'Project Id' }),
    evaluation_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Evaluation Id' }),
    ),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    steer: t.Optional(t.Union([t.String(), t.Null()], { title: 'Steer' })),
    tags: t.Optional(t.Array(t.String(), { title: 'Tags', default: [] })),
    algorithm: t.String({ title: 'Algorithm' }),
    status: t.String({ title: 'Status' }),
    source: t.String({ title: 'Source' }),
    workflow_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Workflow Execution Id' }),
    ),
    workflow_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Workflow Run Id' })),
    objective_spec: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Objective Spec' }),
    ),
    config: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Config' }),
    ),
    outcome: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Outcome' }),
    ),
  },
  { title: 'Optimization' },
)

export const PaginatedResultOptimizationSchema = t.Object(
  {
    results: t.Optional(t.Array(OptimizationSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultOptimization' },
)

export const ListOptimizationsResponseSchema = t.Object(
  { optimizations: PaginatedResultOptimizationSchema },
  { title: 'ListOptimizationsResponse' },
)

export const ScorerSummarySchema = t.Object(
  {
    slug: t.String({ title: 'Slug' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    kind: ScorerKindSchema,
    is_ootb: t.Boolean({ title: 'Is Ootb' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { title: 'ScorerSummary' },
)

export const PaginatedResultScorerSummarySchema = t.Object(
  {
    results: t.Optional(t.Array(ScorerSummarySchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultScorerSummary' },
)

export const ListScorersResponseSchema = t.Object(
  { scorers: PaginatedResultScorerSummarySchema },
  { title: 'ListScorersResponse' },
)

export const MetricDefinitionSchema = t.Object(
  { measure: t.String({ title: 'Measure' }), aggregation: MetricAggregationSchema },
  { title: 'MetricDefinition' },
)

export const ModerationDefinitionV1Schema = t.Object(
  {
    model: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        title: 'Model',
        default: 'mistral-moderation-latest',
      }),
    ),
    target_attributes: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        title: 'Target Attributes',
        default: ['gen_ai.input.messages', 'gen_ai.output.messages'],
      }),
    ),
  },
  { additionalProperties: false, title: 'ModerationDefinitionV1' },
)

export const ObservabilityErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'ObservabilityErrorCode', default: undefined },
)

export const ObservabilityErrorDetailSchema = t.Object(
  {
    message: t.String({ title: 'Message' }),
    error_code: t.Union([ObservabilityErrorCodeSchema, t.Null()]),
  },
  { title: 'ObservabilityErrorDetail' },
)

export const ObservabilityErrorSchema = t.Object(
  { detail: ObservabilityErrorDetailSchema },
  { title: 'ObservabilityError' },
)

export const OptimizationReferenceSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    slug: t.String({ title: 'Slug' }),
    name: t.String({ title: 'Name' }),
  },
  { title: 'OptimizationReference' },
)

export const OptimizationDetailSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    project_id: t.String({ format: 'uuid', title: 'Project Id' }),
    evaluation_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Evaluation Id' }),
    ),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    steer: t.Optional(t.Union([t.String(), t.Null()], { title: 'Steer' })),
    tags: t.Optional(t.Array(t.String(), { title: 'Tags', default: [] })),
    algorithm: t.String({ title: 'Algorithm' }),
    status: t.String({ title: 'Status' }),
    source: t.String({ title: 'Source' }),
    workflow_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Workflow Execution Id' }),
    ),
    workflow_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Workflow Run Id' })),
    objective_spec: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Objective Spec' }),
    ),
    config: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Config' }),
    ),
    outcome: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Outcome' }),
    ),
    evaluation: t.Optional(t.Union([OptimizationReferenceSchema, t.Null()])),
    project: t.Optional(t.Union([OptimizationReferenceSchema, t.Null()])),
  },
  { title: 'OptimizationDetail' },
)

export const OrderByClauseSchema = t.Object(
  {
    field: t.String({ title: 'Field' }),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { title: 'Direction', default: 'asc' })),
  },
  { title: 'OrderByClause' },
)

export const PipelineConfigScopeSchema = t.UnionEnum(['workspace', 'shared'], {
  title: 'PipelineConfigScope',
  default: undefined,
})

export const PipelineKindSchema = t.UnionEnum(
  ['detection-v1', 'moderation-v1', 'judge-v1', 'export-v1'],
  { title: 'PipelineKind', default: undefined },
)

export const PipelineConfigDefinitionSchema = t.Union([
  DetectionDefinitionV1Schema,
  ModerationDefinitionV1Schema,
  JudgeDefinitionV1Schema,
  ExportDefinitionV1Schema,
])

export const PipelineConfigSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    scope: PipelineConfigScopeSchema,
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
    pipeline_kind: PipelineKindSchema,
    selectors: t.Array(PipelineConfigSelectorSchema, { title: 'Selectors' }),
    sampling: t.Optional(t.Union([PipelineConfigSamplingSchema, t.Null()])),
    enabled: t.Boolean({ title: 'Enabled' }),
    definition: PipelineConfigDefinitionSchema,
    scorer_slug: t.Optional(t.Union([t.String(), t.Null()], { title: 'Scorer Slug' })),
    scorer_version: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Scorer Version' }),
    ),
  },
  { title: 'PipelineConfig' },
)

export const PipelineSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    selectors: t.Array(PipelineConfigSelectorSchema, { title: 'Selectors' }),
    enabled: t.Boolean({ title: 'Enabled' }),
    creator_id: t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Creator Id' }),
    pipeline_configs: t.Array(PipelineConfigSchema, { title: 'Pipeline Configs' }),
  },
  {
    title: 'Pipeline',
    description: 'Pipeline response schema. Pipelines are hard-deleted — no deleted_at field.',
  },
)

export const PaginatedResultPipelineSchema = t.Object(
  {
    results: t.Optional(t.Array(PipelineSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultPipeline' },
)

export const PipelinesResponseSchema = t.Object(
  { pipelines: PaginatedResultPipelineSchema },
  { title: 'PipelinesResponse' },
)

export const ProjectEvaluationSummarySchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
  },
  {
    title: 'ProjectEvaluationSummary',
    description:
      "A lightweight evaluation reference embedded in the projects listing, so the client can render a\nproject's evaluations without firing one request per project.",
  },
)

export const ProjectSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    name: t.String({ title: 'Name' }),
    slug: t.String({ title: 'Slug' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    is_favorite: t.Optional(t.Boolean({ title: 'Is Favorite', default: false })),
    evaluations: t.Optional(
      t.Array(ProjectEvaluationSummarySchema, { title: 'Evaluations', default: [] }),
    ),
  },
  { title: 'Project' },
)

export const PaginatedResultProjectSchema = t.Object(
  {
    results: t.Optional(t.Array(ProjectSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultProject' },
)

export const ProjectsSchema = t.Object(
  { projects: PaginatedResultProjectSchema },
  { title: 'Projects' },
)

export const RunStatisticsResponseSchema = t.Object(
  {
    run_id: t.String({ format: 'uuid', title: 'Run Id' }),
    statistics: t.Record(t.String(), EvaluatorStatisticsSchema, { title: 'Statistics' }),
    goal_results: t.Optional(
      t.Record(t.String(), GoalResultSchema, { title: 'Goal Results', default: {} }),
    ),
    passed: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Passed' })),
  },
  { title: 'RunStatisticsResponse' },
)

export const PaginatedResultEvaluationRunV2WithRefsResponseSchema = t.Object(
  {
    results: t.Optional(t.Array(EvaluationRunV2WithRefsResponseSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultEvaluationRunV2WithRefsResponse' },
)

export const SearchAllEvaluationRunsResponseSchema = t.Object(
  { runs: PaginatedResultEvaluationRunV2WithRefsResponseSchema },
  { title: 'SearchAllEvaluationRunsResponse' },
)

export const SpanDatasetSourceNamespaceSchema = t.UnionEnum(
  ['span_attributes', 'resource_attributes'],
  {
    title: 'SpanDatasetSourceNamespace',
    description: 'Attribute maps that may supply dataset payload values.',
    default: undefined,
  },
)

export const SpanDatasetSourceReferenceSchema = t.Object(
  {
    namespace: SpanDatasetSourceNamespaceSchema,
    key: t.String({
      minLength: 1,
      title: 'Key',
      description: 'Literal attribute dictionary key; dots do not denote a nested path.',
    }),
  },
  { title: 'SpanDatasetSourceReference' },
)

export const SpanDatasetMappingSchema = t.Object(
  {
    target_field: t.String({
      minLength: 1,
      title: 'Target Field',
      description: 'Literal top-level key to create in the dataset record payload.',
    }),
    source_field: SpanDatasetSourceReferenceSchema,
  },
  { title: 'SpanDatasetMapping' },
)

export const SpanDatasetMappingContractSchema = t.Object(
  {
    version: t.Literal(1, { title: 'Version' }),
    mappings: t.Array(SpanDatasetMappingSchema, { title: 'Mappings' }),
  },
  {
    title: 'SpanDatasetMappingContract',
    description:
      'Mapping rules applied independently to every requested telemetry span.\n\nVersion 1 mappings are optional per span: a missing, null, blank-string, or empty-array\nsource omits the target key. JSON object and array strings become structured values;\nscalar-looking and malformed JSON strings remain strings.',
  },
)

export const TelemetrySpanReferenceSchema = t.Object(
  {
    trace_id: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Trace Id' }),
    span_id: t.String({ pattern: '^[0-9a-f]{16}$', title: 'Span Id' }),
  },
  {
    title: 'TelemetrySpanReference',
    description: 'Immutable provenance used to identify a telemetry span.',
  },
)

export const TimeDimensionSchema = t.Object(
  { granularity: t.Optional(GranularitySchema) },
  { title: 'TimeDimension' },
)

export const UpdatePipelineRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, maxLength: 200, title: 'Name' })),
    description: t.Optional(
      t.Union([t.String({ maxLength: 2000 }), t.Null()], { title: 'Description' }),
    ),
    selectors: t.Optional(
      t.Array(PipelineConfigSelectorSchema, { minItems: 1, title: 'Selectors' }),
    ),
    definitions: t.Optional(
      t.Array(LlmJudgeReferenceSchema, { minItems: 1, title: 'Definitions' }),
    ),
    enabled: t.Optional(t.Boolean({ title: 'Enabled' })),
  },
  { title: 'UpdatePipelineRequest' },
)

export const AnnotationsSchema = t.Object(
  {
    audience: t.Optional(
      t.Union([t.Array(t.UnionEnum(['user', 'assistant'], { default: undefined })), t.Null()], {
        title: 'Audience',
      }),
    ),
    priority: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], { title: 'Priority' }),
    ),
    lastModified: t.Optional(t.Union([t.String(), t.Null()], { title: 'Lastmodified' })),
  },
  {
    title: 'Annotations',
    description:
      'Optional annotations the client can use to inform how objects are used or displayed.',
  },
)

export const AudioContentSchema = t.Object(
  {
    type: t.Optional(t.Literal('audio', { title: 'Type', default: 'audio' })),
    data: t.String({ title: 'Data' }),
    mimeType: t.String({ title: 'Mimetype' }),
    annotations: t.Optional(t.Union([AnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  { title: 'AudioContent', description: 'Audio provided to or from an LLM.' },
)

export const AuthDataSchema = t.Object(
  {
    client_id: t.String({ title: 'Client Id' }),
    client_secret: t.Optional(
      t.Union([t.String({ writeOnly: true }), t.Null()], { title: 'Client Secret' }),
    ),
    client_scopes: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Client Scopes' })),
  },
  { title: 'AuthData' },
)

export const AuthStatusSchema = t.UnionEnum(['valid', 'invalid', 'error'], {
  title: 'AuthStatus',
  default: undefined,
})

export const AuthUrlResponseSchema = t.Object(
  {
    auth_url: t.String({ title: 'Auth Url' }),
    ttl: t.Integer({ maximum: 9007199254740991, title: 'Ttl' }),
  },
  { title: 'AuthUrlResponse' },
)

export const AuthenticationTypeSchema = t.UnionEnum(
  ['oauth2', 'bearer', 'none', 'github_app', 'slack_app'],
  { title: 'AuthenticationType', default: undefined },
)

export const ConsumerTypeSchema = t.UnionEnum(['user', 'org', 'workspace', 'system'], {
  title: 'ConsumerType',
  default: undefined,
})

export const HTTPStatusSchema = t.UnionEnum(
  [
    100, 101, 102, 103, 200, 201, 202, 203, 204, 205, 206, 207, 208, 226, 300, 301, 302, 303, 304,
    305, 307, 308, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415,
    416, 417, 418, 421, 422, 423, 424, 425, 426, 428, 429, 431, 451, 500, 501, 502, 503, 504, 505,
    506, 507, 508, 510, 511,
  ],
  {
    title: 'HTTPStatus',
    description:
      'HTTP status codes and reason phrases\n\nStatus codes from the following RFCs are all observed:\n\n    * RFC 7231: Hypertext Transfer Protocol (HTTP/1.1), obsoletes 2616\n    * RFC 6585: Additional HTTP Status Codes\n    * RFC 3229: Delta encoding in HTTP\n    * RFC 4918: HTTP Extensions for WebDAV, obsoletes 2518\n    * RFC 5842: Binding Extensions to WebDAV\n    * RFC 7238: Permanent Redirect\n    * RFC 2295: Transparent Content Negotiation in HTTP\n    * RFC 2774: An HTTP Extension Framework\n    * RFC 7725: An HTTP Status Code to Report Legal Obstacles\n    * RFC 7540: Hypertext Transfer Protocol Version 2 (HTTP/2)\n    * RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)\n    * RFC 8297: An HTTP Status Code for Indicating Hints\n    * RFC 8470: Using Early Data in HTTP',
    default: undefined,
  },
)

export const CredentialsStatusErrorReasonSchema = t.UnionEnum(
  [
    'oauth expired',
    'oauth near expiry',
    'empty credentials',
    'blank bearer token',
    'unparsable credentials',
    'you need to reconnect',
    'oauth refresh error',
    'MCP server unreachable',
    'MCP server timed out',
    'MCP server error',
    'unknown error',
  ],
  { title: 'CredentialsStatusErrorReason', default: undefined },
)

export const CredentialsStatusSchema = t.Object(
  {
    status_type: AuthStatusSchema,
    last_checked_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Last Checked At' })),
    error_http_code: t.Optional(t.Union([HTTPStatusSchema, t.Null()])),
    error_message: t.Optional(t.Union([CredentialsStatusErrorReasonSchema, t.Null()])),
  },
  { title: 'CredentialsStatus' },
)

export const AuthenticationConfigurationSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    authentication_type: AuthenticationTypeSchema,
    scope: ConsumerTypeSchema,
    status: t.Optional(t.Union([CredentialsStatusSchema, t.Null()])),
    is_default: t.Optional(t.Boolean({ title: 'Is Default', default: false })),
    creator_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Creator Id' }),
    ),
  },
  { title: 'AuthenticationConfiguration' },
)

export const ConnectorAuthenticationHeaderSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    is_required: t.Optional(t.Boolean({ title: 'Is Required', default: true })),
    is_secret: t.Optional(t.Boolean({ title: 'Is Secret', default: true })),
  },
  { title: 'ConnectorAuthenticationHeader' },
)

export const GlobalHeaderValueSchema = t.Object(
  {
    is_secret: t.Optional(t.Boolean({ title: 'Is Secret', default: true })),
    value: t.String({ title: 'Value' }),
  },
  {
    title: 'GlobalHeaderValue',
    description:
      'Value of a connector-wide header. ``value`` is plaintext in memory so create\nround-trips and encryption-at-rest keep the real value; secrets are redacted only\non JSON serialization (API responses).',
  },
)

export const Oauth2MetadataSecretsSchema = t.Object(
  {
    client_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Client Id' })),
    client_secret: t.Optional(
      t.Union([t.String({ writeOnly: true }), t.Null()], { title: 'Client Secret' }),
    ),
    client_id_issued_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Client Id Issued At',
      }),
    ),
    client_secret_expires_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Client Secret Expires At',
      }),
    ),
  },
  {
    title: 'Oauth2MetadataSecrets',
    description:
      "OAuth2 client credentials stored alongside a connector's authentication method.\n\nUsed by OAuth2 and Slack App auth types for token exchange and refresh flows.\nContains the client credentials obtained during OAuth2 Dynamic Client Registration\nor provided at connector creation time.",
  },
)

export const OAuthMetadataSourceSchema = t.UnionEnum(['autodiscovery', 'provided'], {
  title: 'OAuthMetadataSource',
  description: "How a connector's OAuth server metadata was obtained.",
  default: undefined,
})

export const ExtendedOAuthServerMetadataSchema = t.Object(
  {
    issuer: t.String({ format: 'uri', minLength: 1, title: 'Issuer' }),
    authorization_endpoint: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], {
        title: 'Authorization Endpoint',
      }),
    ),
    token_endpoint: t.String({ format: 'uri', minLength: 1, title: 'Token Endpoint' }),
    registration_endpoint: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], {
        title: 'Registration Endpoint',
      }),
    ),
    scopes_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Scopes Supported' }),
    ),
    response_types_supported: t.Optional(
      t.Array(t.String(), { title: 'Response Types Supported', default: ['code'] }),
    ),
    response_modes_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Response Modes Supported' }),
    ),
    grant_types_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Grant Types Supported' }),
    ),
    token_endpoint_auth_methods_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Token Endpoint Auth Methods Supported' }),
    ),
    token_endpoint_auth_signing_alg_values_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Token Endpoint Auth Signing Alg Values Supported',
      }),
    ),
    service_documentation: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], {
        title: 'Service Documentation',
      }),
    ),
    ui_locales_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Ui Locales Supported' }),
    ),
    op_policy_uri: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], { title: 'Op Policy Uri' }),
    ),
    op_tos_uri: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], { title: 'Op Tos Uri' }),
    ),
    revocation_endpoint: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], {
        title: 'Revocation Endpoint',
      }),
    ),
    revocation_endpoint_auth_methods_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Revocation Endpoint Auth Methods Supported',
      }),
    ),
    revocation_endpoint_auth_signing_alg_values_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Revocation Endpoint Auth Signing Alg Values Supported',
      }),
    ),
    introspection_endpoint: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1 }), t.Null()], {
        title: 'Introspection Endpoint',
      }),
    ),
    introspection_endpoint_auth_methods_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Introspection Endpoint Auth Methods Supported',
      }),
    ),
    introspection_endpoint_auth_signing_alg_values_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Introspection Endpoint Auth Signing Alg Values Supported',
      }),
    ),
    code_challenge_methods_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Code Challenge Methods Supported' }),
    ),
    client_id_metadata_document_supported: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Client Id Metadata Document Supported' }),
    ),
    authorization_response_iss_parameter_supported: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Authorization Response Iss Parameter Supported' }),
    ),
    authorization_grant_profiles_supported: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Authorization Grant Profiles Supported' }),
    ),
    x_source: t.Optional(t.Union([OAuthMetadataSourceSchema, t.Null()])),
    x_resource_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'X Resource Url' })),
    x_scope: t.Optional(t.Union([t.String(), t.Null()], { title: 'X Scope' })),
  },
  {
    title: 'ExtendedOAuthServerMetadata',
    description:
      'Custom superset of RFC 8414 OAuth 2.0 Authorization Server Metadata.\n\nStored at connector creation time (provided for HTTP connectors, discovered via .well-known for MCP).\nMirrors the shape of .well-known/oauth-authorization-server responses.',
  },
)

export const AuthenticationMethodCreateOrUpdateRequestSchema = t.Object(
  {
    method_type: AuthenticationTypeSchema,
    headers: t.Optional(
      t.Union([t.Array(ConnectorAuthenticationHeaderSchema), t.Null()], {
        title: 'Headers',
        description: 'Set of headers to connect to the connector',
      }),
    ),
    global_headers: t.Optional(
      t.Record(t.String(), GlobalHeaderValueSchema, {
        title: 'Global Headers',
        description:
          'Connector-wide headers keyed by header name, applied to every credential. Secret values are encrypted at rest and never returned in clear.',
        default: {},
      }),
    ),
    oauth2_metadata_secrets: t.Optional(
      t.Union([Oauth2MetadataSecretsSchema, t.Null()], {
        description: 'New OAuth2 client credentials (client_id and client_secret).',
      }),
    ),
    oauth2_server_metadata: t.Optional(
      t.Union([ExtendedOAuthServerMetadataSchema, t.Null()], {
        description: 'New OAuth2 authorization server metadata.',
      }),
    ),
  },
  { title: 'AuthenticationMethodCreateOrUpdateRequest' },
)

export const BearerAuthMethodSchema = t.Object(
  {
    method_type: t.Optional(t.Literal('bearer', { title: 'Method Type', default: 'bearer' })),
    headers: t.Optional(
      t.Union([t.Array(ConnectorAuthenticationHeaderSchema), t.Null()], {
        title: 'Headers',
        description: 'Optional additional headers sent with requests.',
      }),
    ),
  },
  { additionalProperties: false, title: 'BearerAuthMethod' },
)

export const BlobResourceContentsSchema = t.Object(
  {
    uri: t.String({ title: 'Uri' }),
    mimeType: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
    blob: t.String({ title: 'Blob' }),
  },
  { title: 'BlobResourceContents', description: 'Binary contents of a resource.' },
)

export const SamplingContextCapabilitySchema = t.Object(
  {},
  {
    title: 'SamplingContextCapability',
    description:
      "Capability for context inclusion during sampling.\n\nIndicates support for non-'none' values in the includeContext parameter.\nSOFT-DEPRECATED: New implementations should use tools parameter instead.",
  },
)

export const SamplingToolsCapabilitySchema = t.Object(
  {},
  {
    title: 'SamplingToolsCapability',
    description:
      'Capability indicating support for tool calling during sampling.\n\nWhen present in ClientCapabilities.sampling, indicates that the client\nsupports the tools and toolChoice parameters in sampling requests.',
  },
)

export const SamplingCapabilitySchema = t.Object(
  {
    context: t.Optional(t.Union([SamplingContextCapabilitySchema, t.Null()])),
    tools: t.Optional(t.Union([SamplingToolsCapabilitySchema, t.Null()])),
  },
  {
    title: 'SamplingCapability',
    description:
      'Sampling capability structure. Deprecated in 2026-07-28 (SEP-2577); shape unchanged.',
  },
)

export const FormElicitationCapabilitySchema = t.Object(
  {},
  { title: 'FormElicitationCapability', description: 'Capability for form mode elicitation.' },
)

export const UrlElicitationCapabilitySchema = t.Object(
  {},
  {
    title: 'UrlElicitationCapability',
    description: 'Capability for URL mode elicitation (2025-11-25+).',
  },
)

export const ElicitationCapabilitySchema = t.Object(
  {
    form: t.Optional(t.Union([FormElicitationCapabilitySchema, t.Null()])),
    url: t.Optional(t.Union([UrlElicitationCapabilitySchema, t.Null()])),
  },
  {
    title: 'ElicitationCapability',
    description:
      'Capability for elicitation operations.\n\nClients must support at least one mode (form or url).',
  },
)

export const RootsCapabilitySchema = t.Object(
  { listChanged: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Listchanged' })) },
  {
    title: 'RootsCapability',
    description:
      'Capability for root operations.\n\nDeprecated in protocol 2026-07-28 (SEP-2577) but still carried there as an\nempty object (`list_changed` exists only through 2025-11-25).',
  },
)

export const TasksListCapabilitySchema = t.Object(
  {},
  {
    title: 'TasksListCapability',
    description: 'Capability for tasks listing operations (2025-11-25 only).',
  },
)

export const TasksCancelCapabilitySchema = t.Object(
  {},
  {
    title: 'TasksCancelCapability',
    description: 'Capability for tasks cancel operations (2025-11-25 only).',
  },
)

export const TasksCreateMessageCapabilitySchema = t.Object(
  {},
  {
    title: 'TasksCreateMessageCapability',
    description: 'Capability for task-augmented sampling/createMessage requests (2025-11-25 only).',
  },
)

export const TasksSamplingCapabilitySchema = t.Object(
  { createMessage: t.Optional(t.Union([TasksCreateMessageCapabilitySchema, t.Null()])) },
  {
    title: 'TasksSamplingCapability',
    description: 'Capability for task-augmented sampling operations (2025-11-25 only).',
  },
)

export const TasksCreateElicitationCapabilitySchema = t.Object(
  {},
  {
    title: 'TasksCreateElicitationCapability',
    description: 'Capability for task-augmented elicitation/create requests (2025-11-25 only).',
  },
)

export const TasksElicitationCapabilitySchema = t.Object(
  { create: t.Optional(t.Union([TasksCreateElicitationCapabilitySchema, t.Null()])) },
  {
    title: 'TasksElicitationCapability',
    description: 'Capability for task-augmented elicitation operations (2025-11-25 only).',
  },
)

export const ClientTasksRequestsCapabilitySchema = t.Object(
  {
    sampling: t.Optional(t.Union([TasksSamplingCapabilitySchema, t.Null()])),
    elicitation: t.Optional(t.Union([TasksElicitationCapabilitySchema, t.Null()])),
  },
  {
    title: 'ClientTasksRequestsCapability',
    description:
      'Specifies which request types the client can augment with tasks (2025-11-25 only).',
  },
)

export const ClientTasksCapabilitySchema = t.Object(
  {
    list: t.Optional(t.Union([TasksListCapabilitySchema, t.Null()])),
    cancel: t.Optional(t.Union([TasksCancelCapabilitySchema, t.Null()])),
    requests: t.Optional(t.Union([ClientTasksRequestsCapabilitySchema, t.Null()])),
  },
  {
    title: 'ClientTasksCapability',
    description: 'Capability for client tasks operations (2025-11-25 only).',
  },
)

export const ClientCapabilitiesSchema = t.Object(
  {
    experimental: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Experimental' }),
    ),
    sampling: t.Optional(t.Union([SamplingCapabilitySchema, t.Null()])),
    elicitation: t.Optional(t.Union([ElicitationCapabilitySchema, t.Null()])),
    roots: t.Optional(t.Union([RootsCapabilitySchema, t.Null()])),
    extensions: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Extensions' }),
    ),
    tasks: t.Optional(t.Union([ClientTasksCapabilitySchema, t.Null()])),
  },
  {
    title: 'ClientCapabilities',
    description:
      'Capabilities a client may support.\n\nNot a closed set: any client can define additional capabilities. Sent once in\n`initialize` through 2025-11-25; per-request in `_meta` on 2026-07-28.',
  },
)

export const CompletionsCapabilitySchema = t.Object(
  {},
  { title: 'CompletionsCapability', description: 'Capability for completions operations.' },
)

export const OAuth2ClientCredentialsInputSchema = t.Object(
  {
    grant_type: t.Literal('client_credentials', { title: 'Grant Type' }),
    client_id: t.String({ minLength: 1, maxLength: 8192, title: 'Client Id' }),
    client_secret: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 8192, writeOnly: true }), t.Null()], {
        title: 'Client Secret',
      }),
    ),
    client_certificate: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 16384 }), t.Null()], {
        title: 'Client Certificate',
        description: 'PEM X.509 certificate registered on the OAuth2 client, for private_key_jwt.',
      }),
    ),
    client_private_key: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 16384, writeOnly: true }), t.Null()], {
        title: 'Client Private Key',
        description:
          'Unencrypted PEM RSA private key matching client_certificate, for private_key_jwt.',
      }),
    ),
  },
  { additionalProperties: false, title: 'OAuth2ClientCredentialsInput' },
)

export const ConnectionCredentialsInputSchema = t.Object(
  {
    oauth: t.Optional(t.Union([OAuth2ClientCredentialsInputSchema, t.Null()])),
    headers: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Headers' }),
    ),
    query_params: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Query Params' }),
    ),
    bearer_token: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bearer Token' })),
  },
  { additionalProperties: false, title: 'ConnectionCredentialsInput' },
)

export const ToolPropertiesSchema = t.Object(
  { read_only: t.Union([t.Boolean(), t.Null()], { title: 'Read Only' }) },
  { title: 'ToolProperties' },
)

export const LogicalExpressionSchema = t.Recursive((Self) =>
  t.Object(
    {
      type: t.UnionEnum(['and', 'or'], { title: 'Type', default: undefined }),
      expressions: t.Array(
        t.Union([t.Array(t.String(), { uniqueItems: true }), Self, ToolPropertiesSchema]),
        { title: 'Expressions' },
      ),
    },
    { title: 'LogicalExpression' },
  ),
)

export const ToolExecutionConfigurationSchema = t.Object(
  {
    requires_confirmation: t.Optional(
      t.Union(
        [
          t.Array(t.String(), { uniqueItems: true }),
          LogicalExpressionSchema,
          ToolPropertiesSchema,
          t.Null(),
        ],
        { title: 'Requires Confirmation' },
      ),
    ),
    skip_confirmation: t.Optional(
      t.Union(
        [
          t.Array(t.String(), { uniqueItems: true }),
          LogicalExpressionSchema,
          ToolPropertiesSchema,
          t.Null(),
        ],
        { title: 'Skip Confirmation' },
      ),
    ),
    include: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Include' })),
    exclude: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Exclude' })),
  },
  { title: 'ToolExecutionConfiguration' },
)

export const ConnectionPreferenceSchema = t.Object(
  {
    tool_configuration: ToolExecutionConfigurationSchema,
    consumer_type: t.Optional(t.Union([ConsumerTypeSchema, t.Null()])),
    http_proxy_enabled: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Http Proxy Enabled',
        description:
          'Whether raw HTTP calls through this connector are allowed at this level. Only applies to HTTP connectors: null when the level has no opinion, always the case for other connectors. False at any level switches them off for this level and the ones below.',
      }),
    ),
    name: t.Optional(
      t.String({
        title: 'Name',
        description: 'Deprecated: always `default`, a connection holds a single preference.',
        default: 'default',
        deprecated: true,
      }),
    ),
    is_default: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Default',
        description: 'Deprecated: always `true`.',
        default: true,
        deprecated: true,
      }),
    ),
  },
  { title: 'ConnectionPreference' },
)

export const LoggingCapabilitySchema = t.Object(
  {},
  { title: 'LoggingCapability', description: 'Capability for logging operations.' },
)

export const PromptsCapabilitySchema = t.Object(
  { listChanged: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Listchanged' })) },
  { title: 'PromptsCapability', description: 'Capability for prompts operations.' },
)

export const ResourcesCapabilitySchema = t.Object(
  {
    subscribe: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Subscribe' })),
    listChanged: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Listchanged' })),
  },
  { title: 'ResourcesCapability', description: 'Capability for resources operations.' },
)

export const ToolsCapabilitySchema = t.Object(
  { listChanged: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Listchanged' })) },
  { title: 'ToolsCapability', description: 'Capability for tools operations.' },
)

export const TasksCallCapabilitySchema = t.Object(
  {},
  {
    title: 'TasksCallCapability',
    description: 'Capability for task-augmented tools/call requests (2025-11-25 only).',
  },
)

export const TasksToolsCapabilitySchema = t.Object(
  { call: t.Optional(t.Union([TasksCallCapabilitySchema, t.Null()])) },
  {
    title: 'TasksToolsCapability',
    description: 'Capability for task-augmented tool operations (2025-11-25 only).',
  },
)

export const ServerTasksRequestsCapabilitySchema = t.Object(
  { tools: t.Optional(t.Union([TasksToolsCapabilitySchema, t.Null()])) },
  {
    title: 'ServerTasksRequestsCapability',
    description:
      'Specifies which request types the server can augment with tasks (2025-11-25 only).',
  },
)

export const ServerTasksCapabilitySchema = t.Object(
  {
    list: t.Optional(t.Union([TasksListCapabilitySchema, t.Null()])),
    cancel: t.Optional(t.Union([TasksCancelCapabilitySchema, t.Null()])),
    requests: t.Optional(t.Union([ServerTasksRequestsCapabilitySchema, t.Null()])),
  },
  {
    title: 'ServerTasksCapability',
    description: 'Capability for server tasks operations (2025-11-25 only).',
  },
)

export const ServerCapabilitiesSchema = t.Object(
  {
    experimental: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Experimental' }),
    ),
    logging: t.Optional(t.Union([LoggingCapabilitySchema, t.Null()])),
    prompts: t.Optional(t.Union([PromptsCapabilitySchema, t.Null()])),
    resources: t.Optional(t.Union([ResourcesCapabilitySchema, t.Null()])),
    tools: t.Optional(t.Union([ToolsCapabilitySchema, t.Null()])),
    completions: t.Optional(t.Union([CompletionsCapabilitySchema, t.Null()])),
    extensions: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Extensions' }),
    ),
    tasks: t.Optional(t.Union([ServerTasksCapabilitySchema, t.Null()])),
  },
  {
    title: 'ServerCapabilities',
    description: 'Capabilities that a server may support. Not a closed set.',
  },
)

export const MCPServerRepositorySchema = t.Object(
  {
    url: t.String({ title: 'Url', description: 'Repository URL' }),
    source: t.String({ title: 'Source', description: "Source identifier (e.g. 'github')" }),
    subfolder: t.Optional(t.Union([t.String(), t.Null()], { title: 'Subfolder' })),
  },
  { title: 'MCPServerRepository', description: 'Source repository information (SEP-2127).' },
)

export const MCPServerIconSchema = t.Object(
  {
    src: t.String({ title: 'Src' }),
    mimeType: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    sizes: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Sizes' })),
    theme: t.Optional(
      t.Union([t.UnionEnum(['light', 'dark'], { default: undefined }), t.Null()], {
        title: 'Theme',
      }),
    ),
  },
  {
    title: 'MCPServerIcon',
    description: 'An optionally-sized icon for display in a user interface (2025-11-25+).',
  },
)

export const MCPServerRemoteHeaderSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Header name' }),
    description: t.String({
      title: 'Description',
      description: 'Human-readable description of the header',
    }),
    isRequired: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Isrequired' })),
    isSecret: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Issecret' })),
    default: t.Optional(t.Union([t.String(), t.Null()], { title: 'Default' })),
    choices: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Choices' })),
  },
  {
    title: 'MCPServerRemoteHeader',
    description: 'Header definition for a remote transport (SEP-2127).',
  },
)

export const MCPServerAuthenticationRequirementSchema = t.Object(
  {
    required: t.Boolean({ title: 'Required', description: 'Whether authentication is mandatory' }),
    schemes: t.Optional(
      t.Array(t.String(), {
        title: 'Schemes',
        description: "Supported schemes (e.g. ['bearer', 'oauth2'])",
        default: [],
      }),
    ),
  },
  {
    title: 'MCPServerAuthenticationRequirement',
    description: 'Authentication requirements for a remote transport (SEP-2127).',
  },
)

export const MCPServerRemoteSchema = t.Object(
  {
    type: t.UnionEnum(['streamable-http', 'sse'], {
      title: 'Type',
      description: 'Transport type',
      default: undefined,
    }),
    url: t.String({ title: 'Url', description: 'Transport endpoint URL' }),
    supportedProtocolVersions: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Supportedprotocolversions' }),
    ),
    headers: t.Optional(
      t.Union([t.Array(MCPServerRemoteHeaderSchema), t.Null()], { title: 'Headers' }),
    ),
    authentication: t.Optional(t.Union([MCPServerAuthenticationRequirementSchema, t.Null()])),
  },
  { title: 'MCPServerRemote', description: 'Remote transport endpoint (SEP-2127).' },
)

export const MCPResourceSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    uri: t.String({ title: 'Uri' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    mimeType: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    size: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Size' }),
    ),
    icons: t.Optional(t.Union([t.Array(MCPServerIconSchema), t.Null()], { title: 'Icons' })),
    annotations: t.Optional(t.Union([AnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  { title: 'MCPResource' },
)

export const ToolExecutionSchema = t.Object(
  {
    taskSupport: t.Optional(
      t.Union(
        [t.UnionEnum(['forbidden', 'optional', 'required'], { default: undefined }), t.Null()],
        { title: 'Tasksupport' },
      ),
    ),
  },
  {
    title: 'ToolExecution',
    description: 'Execution-related properties for a tool (2025-11-25 only).',
  },
)

export const ToolAnnotationsSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    readOnlyHint: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Readonlyhint' })),
    destructiveHint: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Destructivehint' })),
    idempotentHint: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Idempotenthint' })),
    openWorldHint: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Openworldhint' })),
  },
  {
    title: 'ToolAnnotations',
    description:
      'Additional properties describing a Tool to clients.\n\nNOTE: all properties in ToolAnnotations are **hints**.\nThey are not guaranteed to provide a faithful description of\ntool behavior (including descriptive properties like `title`).\n\nClients should never make tool use decisions based on ToolAnnotations\nreceived from untrusted servers.',
  },
)

export const MCPUIToolMetaSchema = t.Object(
  {
    resourceUri: t.Optional(t.Union([t.String(), t.Null()], { title: 'Resourceuri' })),
    visibility: t.Optional(
      t.Union([t.Array(t.UnionEnum(['model', 'app'], { default: undefined })), t.Null()], {
        title: 'Visibility',
      }),
    ),
  },
  { title: 'MCPUIToolMeta', description: 'UI metadata for tools that reference UI resources.' },
)

export const MCPSupportedLanguageSchema = t.UnionEnum(
  ['en', 'fr', 'de', 'es', 'pl', 'it', 'ar', 'pt-BR', 'nl', 'uk', 'ko'],
  { title: 'MCPSupportedLanguage', default: undefined },
)

export const TurbineToolLocaleSchema = t.Object(
  {
    name: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Name' })),
    description: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Description' }),
    ),
    usage_sentence: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Usage Sentence' }),
    ),
    working_description: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Working Description' }),
    ),
    done_description: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Done Description' }),
    ),
  },
  { title: 'TurbineToolLocale' },
)

export const ToolTypeSchema = t.UnionEnum(['rag', 'image', 'code', 'event'], {
  title: 'ToolType',
  default: undefined,
})

export const TurbineToolMetaSchema = t.Object(
  {
    locale: t.Optional(t.Union([TurbineToolLocaleSchema, t.Null()])),
    tool_type: t.Optional(t.Union([ToolTypeSchema, t.Null()])),
    timeout: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Timeout' })),
    private_execution: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Private Execution' })),
  },
  { title: 'TurbineToolMeta' },
)

export const MCPToolMetaSchema = t.Object(
  {
    ui: t.Optional(t.Union([MCPUIToolMetaSchema, t.Null()])),
    'ai.mistral/turbine': t.Optional(t.Union([TurbineToolMetaSchema, t.Null()])),
  },
  {
    title: 'MCPToolMeta',
    description:
      'Typed _meta for MCP tools.\n\nOnly the \'ui\' field is typed. Other fields are allowed via extra="allow".',
  },
)

export const MCPServerCardToolSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    inputSchema: t.Object({}, { title: 'Inputschema' }),
    execution: t.Optional(t.Union([ToolExecutionSchema, t.Null()])),
    outputSchema: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Outputschema' })),
    icons: t.Optional(t.Union([t.Array(MCPServerIconSchema), t.Null()], { title: 'Icons' })),
    annotations: t.Optional(t.Union([ToolAnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([MCPToolMetaSchema, t.Null()])),
  },
  { title: 'MCPServerCardTool' },
)

export const PromptArgumentSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    required: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Required' })),
  },
  { title: 'PromptArgument', description: 'Describes an argument that a prompt can accept.' },
)

export const MCPPromptSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    arguments: t.Optional(
      t.Union([t.Array(PromptArgumentSchema), t.Null()], { title: 'Arguments' }),
    ),
    icons: t.Optional(t.Union([t.Array(MCPServerIconSchema), t.Null()], { title: 'Icons' })),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  { title: 'MCPPrompt' },
)

export const ServerLocaleSchema = t.Object(
  {
    name: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Name' })),
    description: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Description' }),
    ),
    usage_sentence: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Usage Sentence' }),
    ),
    working_description: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Working Description' }),
    ),
    done_description: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Done Description' }),
    ),
  },
  { title: 'ServerLocale' },
)

export const TurbineMetaSchema = t.Object(
  {
    system_prompt_name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'System Prompt Name' }),
    ),
    locale: t.Optional(t.Union([ServerLocaleSchema, t.Null()])),
  },
  { title: 'TurbineMeta' },
)

export const MCPServerCardMetaSchema = t.Object(
  { 'ai.mistral/turbine': t.Optional(t.Union([TurbineMetaSchema, t.Null()])) },
  {
    title: 'MCPServerCardMeta',
    description:
      'Typed _meta for MCP server cards.\n\nOnly the \'turbine\' field is typed. Other fields are allowed via extra="allow".',
  },
)

export const MCPServerCardSchema = t.Object(
  {
    $schema: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: '$Schema',
        description: 'URL to the JSON schema definition',
        default: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
      }),
    ),
    name: t.String({
      title: 'Name',
      description: 'Server identifier in reverse-DNS format with exactly one /',
    }),
    version: t.String({
      title: 'Version',
      description: 'Server version (semantic versioning preferred)',
    }),
    capabilities: t.Optional(ServerCapabilitiesSchema),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    websiteUrl: t.Optional(t.Union([t.String(), t.Null()], { title: 'Websiteurl' })),
    repository: t.Optional(t.Union([MCPServerRepositorySchema, t.Null()])),
    icons: t.Optional(t.Union([t.Array(MCPServerIconSchema), t.Null()], { title: 'Icons' })),
    remotes: t.Optional(t.Union([t.Array(MCPServerRemoteSchema), t.Null()], { title: 'Remotes' })),
    requires: t.Optional(t.Union([ClientCapabilitiesSchema, t.Null()])),
    resources: t.Optional(
      t.Union([t.Literal('dynamic'), t.Array(MCPResourceSchema), t.Null()], { title: 'Resources' }),
    ),
    tools: t.Optional(
      t.Union([t.Literal('dynamic'), t.Array(MCPServerCardToolSchema), t.Null()], {
        title: 'Tools',
      }),
    ),
    prompts: t.Optional(
      t.Union([t.Literal('dynamic'), t.Array(MCPPromptSchema), t.Null()], { title: 'Prompts' }),
    ),
    _meta: t.Optional(t.Union([MCPServerCardMetaSchema, t.Null()])),
  },
  { title: 'MCPServerCard' },
)

export const ResourceVisibilitySchema = t.UnionEnum(
  ['shared_global', 'shared_org', 'shared_workspace', 'private'],
  { title: 'ResourceVisibility', default: undefined },
)

export const ConnectorSupportedLanguageSchema = t.UnionEnum(
  ['en', 'fr', 'ar', 'es', 'de', 'pl', 'pt-BR', 'it', 'nl', 'uk', 'ko'],
  { title: 'ConnectorSupportedLanguage', default: undefined },
)

export const ConnectorLocaleSchema = t.Object(
  {
    name: t.Record(t.String(), t.String(), { title: 'Name' }),
    description: t.Record(t.String(), t.String(), { title: 'Description' }),
    usage_sentence: t.Record(t.String(), t.String(), { title: 'Usage Sentence' }),
  },
  { title: 'ConnectorLocale' },
)

export const OAuth2GrantTypeSchema = t.UnionEnum(['authorization_code', 'client_credentials'], {
  title: 'OAuth2GrantType',
  default: undefined,
})

export const OAuth2TokenEndpointAuthMethodSchema = t.UnionEnum(
  ['client_secret_post', 'client_secret_basic', 'private_key_jwt'],
  { title: 'OAuth2TokenEndpointAuthMethod', default: undefined },
)

export const PublicAuthenticationMethodSchema = t.Object(
  {
    method_type: AuthenticationTypeSchema,
    headers: t.Optional(
      t.Union([t.Array(ConnectorAuthenticationHeaderSchema), t.Null()], { title: 'Headers' }),
    ),
    global_headers: t.Optional(
      t.Record(t.String(), GlobalHeaderValueSchema, { title: 'Global Headers', default: {} }),
    ),
    has_default_credentials: t.Optional(
      t.Boolean({
        title: 'Has Default Credentials',
        description:
          'Deprecated: we removed the concept of connector level default credentials. Always false.',
        default: false,
        deprecated: true,
      }),
    ),
    grant_type: t.Optional(t.Union([OAuth2GrantTypeSchema, t.Null()])),
    token_endpoint_auth_method: t.Optional(
      t.Union([OAuth2TokenEndpointAuthMethodSchema, t.Null()]),
    ),
    oauth2_server_metadata: t.Optional(t.Union([ExtendedOAuthServerMetadataSchema, t.Null()])),
  },
  {
    title: 'PublicAuthenticationMethod',
    description: 'Public view of an authentication method, without secrets.',
  },
)

export const ConnectorToolLocaleSchema = t.Object(
  {
    name: t.Record(t.String(), t.String(), { title: 'Name' }),
    description: t.Record(t.String(), t.String(), { title: 'Description' }),
    usage_sentence: t.Record(t.String(), t.String(), { title: 'Usage Sentence' }),
  },
  { title: 'ConnectorToolLocale' },
)

export const ExecutionConfigSchema = t.Object(
  { type: t.String({ title: 'Type' }) },
  {
    title: 'ExecutionConfig',
    description:
      'Not typed since mcp config can changed / not stable\nwe allow all extra fields and this is a dict\nTODO: once mcp is stable, we need to type this',
  },
)

export const ConnectorToolSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.String({ title: 'Description' }),
    system_prompt: t.Optional(t.Union([t.String(), t.Null()], { title: 'System Prompt' })),
    locale: t.Optional(t.Union([ConnectorToolLocaleSchema, t.Null()])),
    jsonschema: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Jsonschema' })),
    execution_config: t.Union([ExecutionConfigSchema, t.Null()]),
    visibility: ResourceVisibilitySchema,
    created_at: t.Date({ title: 'Created At' }),
    modified_at: t.Date({ title: 'Modified At' }),
    active: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Active' })),
  },
  { title: 'ConnectorTool' },
)

export const MCPConnectorSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.String({ title: 'Description' }),
    created_at: t.Date({ title: 'Created At' }),
    modified_at: t.Date({ title: 'Modified At' }),
    server: t.Optional(t.Union([t.String(), t.Null()], { title: 'Server' })),
    icon_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon Url' })),
    server_card: t.Optional(t.Union([MCPServerCardSchema, t.Null()])),
    owner_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Owner Id' })),
    owner_type: ConsumerTypeSchema,
    visibility: ResourceVisibilitySchema,
    creator_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Creator Id' })),
    locale: t.Optional(t.Union([ConnectorLocaleSchema, t.Null()])),
    system_prompt: t.Optional(t.Union([t.String(), t.Null()], { title: 'System Prompt' })),
    supported_auth_methods: t.Optional(
      t.Union([t.Array(PublicAuthenticationMethodSchema), t.Null()], {
        title: 'Supported Auth Methods',
      }),
    ),
    connection_preferences: t.Optional(
      t.Union([t.Array(ConnectionPreferenceSchema), t.Null()], { title: 'Connection Preferences' }),
    ),
    connection_credentials: t.Optional(
      t.Union([t.Array(AuthenticationConfigurationSchema), t.Null()], {
        title: 'Connection Credentials',
      }),
    ),
    blocked_by: t.Optional(t.Array(ConsumerTypeSchema, { title: 'Blocked By', default: [] })),
    private_tool_execution: t.Boolean({ title: 'Private Tool Execution' }),
    supports_mcp: t.Boolean({
      title: 'Supports Mcp',
      description: 'Whether this connector exposes an MCP-compatible tool interface.',
    }),
    mistral: t.Optional(t.Boolean({ title: 'Mistral', default: false })),
    is_authenticated: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Authenticated' })),
    tools: t.Optional(t.Union([t.Array(ConnectorToolSchema), t.Null()], { title: 'Tools' })),
    protocol: t.Literal('mcp', { title: 'Protocol' }),
  },
  { title: 'MCPConnector' },
)

export const OpenApiUrlSourceSchema = t.Object(
  {
    type: t.Optional(t.Literal('url', { title: 'Type', default: 'url' })),
    url: t.String({
      title: 'Url',
      description:
        'The URL the spec was downloaded from, without its userinfo, query string and fragment.',
    }),
  },
  { title: 'OpenApiUrlSource' },
)

export const OpenApiFileSourceSchema = t.Object(
  {
    type: t.Optional(t.Literal('file', { title: 'Type', default: 'file' })),
    filename: t.String({ title: 'Filename', description: 'The name of the uploaded file.' }),
  },
  { title: 'OpenApiFileSource' },
)

export const OpenApiSpecSourceSchema = t.Union([OpenApiUrlSourceSchema, OpenApiFileSourceSchema])

export const ConnectorOpenApiSpecSchema = t.Object(
  {
    source: t.Union([OpenApiSpecSourceSchema, t.Null()], {
      description:
        'Where the spec came from. Null when unknown, e.g. a file uploaded without a name, or hidden, e.g. on Mistral connectors.',
    }),
  },
  { title: 'ConnectorOpenApiSpec' },
)

export const HTTPConnectorSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.String({ title: 'Description' }),
    created_at: t.Date({ title: 'Created At' }),
    modified_at: t.Date({ title: 'Modified At' }),
    server: t.Optional(t.Union([t.String(), t.Null()], { title: 'Server' })),
    icon_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon Url' })),
    server_card: t.Optional(t.Union([MCPServerCardSchema, t.Null()])),
    owner_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Owner Id' })),
    owner_type: ConsumerTypeSchema,
    visibility: ResourceVisibilitySchema,
    creator_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Creator Id' })),
    locale: t.Optional(t.Union([ConnectorLocaleSchema, t.Null()])),
    system_prompt: t.Optional(t.Union([t.String(), t.Null()], { title: 'System Prompt' })),
    supported_auth_methods: t.Optional(
      t.Union([t.Array(PublicAuthenticationMethodSchema), t.Null()], {
        title: 'Supported Auth Methods',
      }),
    ),
    connection_preferences: t.Optional(
      t.Union([t.Array(ConnectionPreferenceSchema), t.Null()], { title: 'Connection Preferences' }),
    ),
    connection_credentials: t.Optional(
      t.Union([t.Array(AuthenticationConfigurationSchema), t.Null()], {
        title: 'Connection Credentials',
      }),
    ),
    blocked_by: t.Optional(t.Array(ConsumerTypeSchema, { title: 'Blocked By', default: [] })),
    private_tool_execution: t.Boolean({ title: 'Private Tool Execution' }),
    supports_mcp: t.Boolean({
      title: 'Supports Mcp',
      description: 'Whether this connector exposes an MCP-compatible tool interface.',
    }),
    mistral: t.Optional(t.Boolean({ title: 'Mistral', default: false })),
    is_authenticated: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Authenticated' })),
    tools: t.Optional(t.Union([t.Array(ConnectorToolSchema), t.Null()], { title: 'Tools' })),
    protocol: t.Literal('http', { title: 'Protocol' }),
    openapi_spec: t.Optional(
      t.Union([ConnectorOpenApiSpecSchema, t.Null()], {
        description:
          'The OpenAPI spec the connector tools are converted from. Null when it has none.',
      }),
    ),
  },
  { title: 'HTTPConnector' },
)

export const ConnectorSchema = t.Union([MCPConnectorSchema, HTTPConnectorSchema])

export const ConnectorErrorCodeSchema = t.UnionEnum(
  [
    'connectors_count_limit_reached',
    'credentials_rejected',
    'server_unreachable',
    'custom_connectors_disabled',
    'connector_in_another_workspace',
    'connection_in_another_workspace',
  ],
  { title: 'ConnectorErrorCode', default: undefined },
)

export const ConnectorErrorResponseSchema = t.Object(
  {
    detail: t.String({ title: 'Detail' }),
    code: t.Optional(t.Union([ConnectorErrorCodeSchema, t.Null()])),
  },
  { title: 'ConnectorErrorResponse' },
)

export const OAuth2AuthorizationCodeAuthMethodSchema = t.Object(
  {
    method_type: t.Optional(t.Literal('oauth2', { title: 'Method Type', default: 'oauth2' })),
    headers: t.Optional(
      t.Union([t.Array(ConnectorAuthenticationHeaderSchema), t.Null()], {
        title: 'Headers',
        description: 'Optional headers sent with requests for this auth method.',
      }),
    ),
    grant_type: t.Optional(
      t.Literal('authorization_code', { title: 'Grant Type', default: 'authorization_code' }),
    ),
    auth_data: AuthDataSchema,
    oauth2_server_metadata: t.Optional(
      t.Union([ExtendedOAuthServerMetadataSchema, t.Null()], {
        description: 'OAuth2 authorization server metadata (endpoints, scopes_supported, ...).',
      }),
    ),
    token_endpoint_auth_method: t.Optional(
      t.Union(
        [
          t.UnionEnum(['client_secret_post', 'client_secret_basic'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Token Endpoint Auth Method',
          description:
            'How the client secret is sent to the token endpoint: in the request body (client_secret_post) or in an HTTP Basic header (client_secret_basic). Defaults to client_secret_post.',
        },
      ),
    ),
  },
  { additionalProperties: false, title: 'OAuth2AuthorizationCodeAuthMethod' },
)

export const OAuth2ClientCredentialsAuthMethodSchema = t.Object(
  {
    method_type: t.Optional(t.Literal('oauth2', { title: 'Method Type', default: 'oauth2' })),
    headers: t.Optional(
      t.Union([t.Array(ConnectorAuthenticationHeaderSchema), t.Null()], {
        title: 'Headers',
        description: 'Optional headers sent with requests for this auth method.',
      }),
    ),
    grant_type: t.Literal('client_credentials', { title: 'Grant Type' }),
    token_endpoint_auth_method: OAuth2TokenEndpointAuthMethodSchema,
    oauth2_server_metadata: ExtendedOAuthServerMetadataSchema,
  },
  { additionalProperties: false, title: 'OAuth2ClientCredentialsAuthMethod' },
)

export const OAuth2AuthMethodSchema = t.Union([
  OAuth2AuthorizationCodeAuthMethodSchema,
  OAuth2ClientCredentialsAuthMethodSchema,
])

export const NoneAuthMethodSchema = t.Object(
  {
    method_type: t.Optional(t.Literal('none', { title: 'Method Type', default: 'none' })),
    headers: t.Optional(
      t.Union([t.Array(ConnectorAuthenticationHeaderSchema), t.Null()], {
        title: 'Headers',
        description: 'Headers whose values must be provided as credentials.',
      }),
    ),
  },
  { additionalProperties: false, title: 'NoneAuthMethod' },
)

export const ConnectorMCPPublicUpdateSchema = t.Object(
  {
    title: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        title: 'Title',
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Name', description: 'The name of the connector.' }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'The description of the connector.',
      }),
    ),
    icon_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Icon Url',
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
        title: 'Server',
        description:
          'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
      }),
    ),
    auth_methods: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              t.Union([OAuth2AuthMethodSchema, BearerAuthMethodSchema, NoneAuthMethodSchema]),
              AuthenticationMethodCreateOrUpdateRequestSchema,
            ]),
          ),
          t.Null(),
        ],
        {
          title: 'Auth Methods',
          description: 'Authentication methods supported by the connector.',
        },
      ),
    ),
    protocol: t.Optional(t.Literal('mcp', { title: 'Protocol', default: 'mcp' })),
    system_prompt: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'System Prompt',
        description: 'Optional system prompt for the connector.',
      }),
    ),
  },
  { additionalProperties: false, title: 'ConnectorMCPPublicUpdate' },
)

export const ConnectorsQueryFiltersSchema = t.Object(
  {
    supports_mcp: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Supports Mcp',
        description: 'Filter connectors by whether they expose an MCP-compatible tool interface.',
      }),
    ),
  },
  { title: 'ConnectorsQueryFilters' },
)

export const CredentialsCreateOrUpdateSchema = t.Object(
  {
    name: t.String({
      title: 'Name',
      description: 'Name of the credentials. Use this name to access or modify your credentials.',
    }),
    title: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        title: 'Title',
        description: 'Human-readable title for the credentials.',
      }),
    ),
    is_default: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Default',
        description:
          'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
      }),
    ),
    credentials: t.Optional(
      t.Union([ConnectionCredentialsInputSchema, t.Null()], {
        description:
          'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
      }),
    ),
  },
  {
    title: 'CredentialsCreateOrUpdate',
    description: 'Request to create or update credentials for a connector.',
  },
)

export const CredentialsResponseSchema = t.Object(
  {
    credentials: t.Array(AuthenticationConfigurationSchema, { title: 'Credentials' }),
    connector_preset_credentials_for_auth: t.Optional(
      t.Array(AuthenticationTypeSchema, {
        title: 'Connector Preset Credentials For Auth',
        default: [],
        deprecated: true,
      }),
    ),
  },
  { title: 'CredentialsResponse' },
)

export const TextResourceContentsSchema = t.Object(
  {
    uri: t.String({ title: 'Uri' }),
    mimeType: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
    text: t.String({ title: 'Text' }),
  },
  { title: 'TextResourceContents', description: 'Text contents of a resource.' },
)

export const EmbeddedResourceSchema = t.Object(
  {
    type: t.Optional(t.Literal('resource', { title: 'Type', default: 'resource' })),
    resource: t.Union([TextResourceContentsSchema, BlobResourceContentsSchema], {
      title: 'Resource',
    }),
    annotations: t.Optional(t.Union([AnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  {
    title: 'EmbeddedResource',
    description:
      'The contents of a resource, embedded into a prompt or tool call result.\n\nIt is up to the client how best to render embedded resources for the benefit\nof the LLM and/or the user.',
  },
)

export const ImageContentSchema = t.Object(
  {
    type: t.Optional(t.Literal('image', { title: 'Type', default: 'image' })),
    data: t.String({ title: 'Data' }),
    mimeType: t.String({ title: 'Mimetype' }),
    annotations: t.Optional(t.Union([AnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  { title: 'ImageContent', description: 'An image provided to or from an LLM.' },
)

export const MCPToolSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    inputSchema: t.Object({}, { title: 'Inputschema' }),
    execution: t.Optional(t.Union([ToolExecutionSchema, t.Null()])),
    outputSchema: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Outputschema' })),
    icons: t.Optional(t.Union([t.Array(MCPServerIconSchema), t.Null()], { title: 'Icons' })),
    annotations: t.Optional(t.Union([ToolAnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([MCPToolMetaSchema, t.Null()])),
  },
  { title: 'MCPTool' },
)

export const MessageResponseSchema = t.Object(
  { message: t.String({ title: 'Message' }) },
  { title: 'MessageResponse' },
)

export const PaginationResponseSchema = t.Object(
  {
    next_cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next Cursor' })),
    page_size: t.Integer({ maximum: 9007199254740991, title: 'Page Size' }),
  },
  { title: 'PaginationResponse' },
)

export const PaginatedConnectorsSchema = t.Object(
  { items: t.Array(ConnectorSchema, { title: 'Items' }), pagination: PaginationResponseSchema },
  { title: 'PaginatedConnectors' },
)

export const PublicResourceVisibilitySchema = t.UnionEnum(
  ['shared_org', 'shared_workspace', 'private'],
  {
    title: 'PublicResourceVisibility',
    description: 'Connector visibility options.',
    default: undefined,
  },
)

export const ResourceLinkSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    uri: t.String({ title: 'Uri' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    mimeType: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    size: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Size' }),
    ),
    icons: t.Optional(t.Union([t.Array(MCPServerIconSchema), t.Null()], { title: 'Icons' })),
    annotations: t.Optional(t.Union([AnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
    type: t.Optional(t.Literal('resource_link', { title: 'Type', default: 'resource_link' })),
  },
  {
    title: 'ResourceLink',
    description:
      'A resource that the server is capable of reading, included in a prompt or tool call result.\n\nNote: resource links returned by tools are not guaranteed to appear in the results of `resources/list` requests.',
  },
)

export const TextContentSchema = t.Object(
  {
    type: t.Optional(t.Literal('text', { title: 'Type', default: 'text' })),
    text: t.String({ title: 'Text' }),
    annotations: t.Optional(t.Union([AnnotationsSchema, t.Null()])),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  { title: 'TextContent', description: 'Text provided to or from an LLM.' },
)

export const AmazonConnectContactSchema = t.Object(
  {
    type: t.Literal('amazon_connect', { title: 'Type' }),
    context_id: t.String({
      minLength: 1,
      maxLength: 1024,
      title: 'Context Id',
      description: 'Amazon Connect session context ID.',
    }),
    instance_arn: t.Optional(
      t.Union([t.String({ maxLength: 256 }), t.Null()], { title: 'Instance Arn' }),
    ),
    instance_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Instance Id' })),
    contact_arn: t.Optional(t.Union([t.String(), t.Null()], { title: 'Contact Arn' })),
    contact_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Contact Id' })),
    caller_number: t.Optional(t.Union([t.String(), t.Null()], { title: 'Caller Number' })),
    called_number: t.Optional(t.Union([t.String(), t.Null()], { title: 'Called Number' })),
    channel: t.Optional(t.Union([t.String(), t.Null()], { title: 'Channel' })),
  },
  {
    title: 'AmazonConnectContact',
    description: 'Contact metadata recorded when Amazon Connect starts a session.',
  },
)

export const AudioLLMConfigSchema = t.Object(
  { model: t.Optional(t.String({ title: 'Model' })) },
  { title: 'AudioLLMConfig' },
)

export const AudioTTSConfigSchema = t.Object(
  {
    model: t.Optional(t.String({ title: 'Model' })),
    voice_id: t.Optional(t.String({ title: 'Voice Id' })),
    expressiveness: t.Optional(
      t.Union([t.Number({ minimum: 1, maximum: 5 }), t.Null()], { title: 'Expressiveness' }),
    ),
  },
  { title: 'AudioTTSConfig' },
)

export const AudioTurnDetectionConfigSchema = t.Object(
  {
    start_threshold: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], { title: 'Start Threshold' }),
    ),
    eager_end_threshold: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], { title: 'Eager End Threshold' }),
    ),
    end_threshold: t.Optional(
      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], { title: 'End Threshold' }),
    ),
    min_silence_ms: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Min Silence Ms',
      }),
    ),
    end_timeout_ms: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'End Timeout Ms',
      }),
    ),
  },
  { title: 'AudioTurnDetectionConfig' },
)

export const AudioSTTConfigSchema = t.Object(
  {
    model: t.Optional(t.String({ title: 'Model' })),
    language: t.Optional(
      t.Union([t.String({ pattern: '^[a-z]{2}$' }), t.Null()], { title: 'Language' }),
    ),
    context_bias: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Context Bias' })),
    target_streaming_delay_ms: t.Optional(
      t.Union([t.Integer({ minimum: 80, maximum: 1200 }), t.Null()], {
        title: 'Target Streaming Delay Ms',
        default: 240,
      }),
    ),
    turn_detection: t.Optional(t.Union([AudioTurnDetectionConfigSchema, t.Null()])),
  },
  { title: 'AudioSTTConfig' },
)

export const AudioInactivityConfigSchema = t.Object(
  {
    timeout_ms: t.Integer({ minimum: 1000, maximum: 300000, title: 'Timeout Ms' }),
    messages: t.Optional(
      t.Array(t.String({ pattern: '\\S', minLength: 1, maxLength: 500 }), {
        maxItems: 5,
        title: 'Messages',
      }),
    ),
    max_reminders: t.Integer({ minimum: 1, maximum: 10, title: 'Max Reminders' }),
  },
  { title: 'AudioInactivityConfig' },
)

export const AudioTurnConfigSchema = t.Object(
  {
    allow_interruptions: t.Optional(t.Boolean({ title: 'Allow Interruptions' })),
    inactivity: t.Optional(t.Union([AudioInactivityConfigSchema, t.Null()])),
  },
  { title: 'AudioTurnConfig' },
)

export const StaticToolFillerSchema = t.Object(
  {
    type: t.Optional(t.Literal('static', { title: 'Type', default: 'static' })),
    text: t.String({ minLength: 1, maxLength: 200, title: 'Text' }),
  },
  { additionalProperties: false, title: 'StaticToolFiller' },
)

export const GeneratedToolFillerSchema = t.Object(
  {
    type: t.Optional(t.Literal('generated', { title: 'Type', default: 'generated' })),
    instructions: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 500 }), t.Null()], { title: 'Instructions' }),
    ),
    fallback: t.Optional(t.Union([StaticToolFillerSchema, t.Null()], { title: 'Fallback' })),
  },
  {
    additionalProperties: false,
    title: 'GeneratedToolFiller',
    description:
      "A filler the model writes for each call, in the user's language.\n\n`instructions` guide what it says. `fallback` is spoken when it writes none;\nwithout one, the call is silent.",
  },
)

export const VoiceAgentWebSearchToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(t.Literal('web_search', { title: 'Type', default: 'web_search' })),
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
  },
  { additionalProperties: false, title: 'VoiceAgentWebSearchTool' },
)

export const VoiceAgentDocumentLibraryToolSchema = t.Object(
  {
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    type: t.Optional(t.Literal('document_library', { title: 'Type', default: 'document_library' })),
    library_ids: t.Array(t.String(), {
      minItems: 1,
      title: 'Library Ids',
      description: 'Ids of the library in which to search.',
    }),
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
  },
  { additionalProperties: false, title: 'VoiceAgentDocumentLibraryTool' },
)

export const VoiceAgentCustomConnectorSchema = t.Object(
  {
    type: t.Optional(t.Literal('connector', { title: 'Type', default: 'connector' })),
    connector_id: t.String({ title: 'Connector Id' }),
    authorization: t.Optional(
      t.Union([t.Union([OAuth2TokenAuthSchema, APIKeyAuthSchema]), t.Null()], {
        title: 'Authorization',
        description:
          'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
        deprecated: true,
      }),
    ),
    tool_configuration: t.Optional(t.Union([ToolConfigurationSchema, t.Null()])),
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
  },
  { additionalProperties: false, title: 'VoiceAgentCustomConnector' },
)

export const FunctionRequestSchema = t.Object(
  {
    name: t.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$', title: 'Name' }),
    description: t.Optional(t.String({ maxLength: 1024, title: 'Description', default: '' })),
    strict: t.Optional(t.Boolean({ title: 'Strict', default: false })),
    parameters: t.Object({}, { title: 'Parameters' }),
  },
  { additionalProperties: false, title: 'FunctionRequest' },
)

export const VoiceAgentFunctionToolRequestSchema = t.Object(
  {
    type: t.Optional(t.Literal('function', { title: 'Type', default: 'function' })),
    function: FunctionRequestSchema,
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
    timeout_ms: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 4294967295 }), t.Null()], { title: 'Timeout Ms' }),
    ),
  },
  { additionalProperties: false, title: 'VoiceAgentFunctionToolRequest' },
)

export const PhoneDestinationSchema = t.Object(
  {
    type: t.Optional(t.Literal('phone', { title: 'Type', default: 'phone' })),
    number: t.String({ pattern: '^\\+[1-9]\\d{1,14}$', title: 'Number' }),
  },
  { title: 'PhoneDestination' },
)

export const SipDestinationSchema = t.Object(
  {
    type: t.Optional(t.Literal('sip', { title: 'Type', default: 'sip' })),
    uri: t.String({ pattern: '^sips?:[^\\s@]+@[^\\s@]+$', title: 'Uri' }),
  },
  { title: 'SipDestination' },
)

export const TransferTargetSchema = t.Object(
  {
    id: t.String({ pattern: '^[a-z0-9][a-z0-9_-]{0,31}$', title: 'Id' }),
    condition: t.String({ minLength: 1, maxLength: 200, title: 'Condition' }),
    destination: t.Union([PhoneDestinationSchema, SipDestinationSchema], { title: 'Destination' }),
  },
  {
    title: 'TransferTarget',
    description:
      'One allowed hand-off, chosen by the model through `id` alone.\n\nThe address never reaches the model: it only sees `id` and `condition`, so it\ncannot dial a near-miss of a real number.',
  },
)

export const TransferCallToolSchema = t.Object(
  {
    type: t.Optional(t.Literal('transfer_call', { title: 'Type', default: 'transfer_call' })),
    destinations: t.Array(TransferTargetSchema, {
      minItems: 1,
      maxItems: 10,
      title: 'Destinations',
    }),
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
  },
  { additionalProperties: false, title: 'TransferCallTool' },
)

export const HangUpToolSchema = t.Object(
  {
    type: t.Optional(t.Literal('hang_up', { title: 'Type', default: 'hang_up' })),
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
  },
  { additionalProperties: false, title: 'HangUpTool' },
)

export const AudioAgentConfigurationRequestSchema = t.Object(
  {
    llm: t.Optional(AudioLLMConfigSchema),
    tts: t.Optional(AudioTTSConfigSchema),
    stt: t.Optional(AudioSTTConfigSchema),
    turn: t.Optional(AudioTurnConfigSchema),
    instructions: t.Optional(
      t.Union([t.String({ maxLength: 32000 }), t.Null()], { title: 'Instructions' }),
    ),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              VoiceAgentWebSearchToolSchema,
              VoiceAgentDocumentLibraryToolSchema,
              VoiceAgentCustomConnectorSchema,
              VoiceAgentFunctionToolRequestSchema,
              TransferCallToolSchema,
              HangUpToolSchema,
            ]),
            { maxItems: 32 },
          ),
          t.Null(),
        ],
        { title: 'Tools' },
      ),
    ),
    welcome_message: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Welcome Message' }),
    ),
  },
  { title: 'AudioAgentConfigurationRequest' },
)

export const VoiceAgentFunctionToolSchema = t.Object(
  {
    type: t.Optional(t.Literal('function', { title: 'Type', default: 'function' })),
    function: FunctionSchema,
    filler: t.Optional(
      t.Union([t.Union([StaticToolFillerSchema, GeneratedToolFillerSchema]), t.Null()], {
        title: 'Filler',
      }),
    ),
    timeout_ms: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 4294967295 }), t.Null()], { title: 'Timeout Ms' }),
    ),
  },
  { additionalProperties: false, title: 'VoiceAgentFunctionTool' },
)

export const AudioAgentConfigurationResponseConfigSchema = t.Object(
  {
    llm: AudioLLMConfigSchema,
    tts: AudioTTSConfigSchema,
    stt: AudioSTTConfigSchema,
    turn: AudioTurnConfigSchema,
    instructions: t.Optional(t.Union([t.String(), t.Null()], { title: 'Instructions' })),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              VoiceAgentWebSearchToolSchema,
              VoiceAgentDocumentLibraryToolSchema,
              VoiceAgentCustomConnectorSchema,
              VoiceAgentFunctionToolSchema,
              TransferCallToolSchema,
              HangUpToolSchema,
            ]),
          ),
          t.Null(),
        ],
        { title: 'Tools' },
      ),
    ),
    welcome_message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Welcome Message' })),
  },
  { title: 'AudioAgentConfigurationResponseConfig' },
)

export const AudioAgentCreateRequestSchema = t.Object(
  {
    name: t.String({ maxLength: 255, title: 'Name' }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Description' }),
    ),
    configuration: AudioAgentConfigurationRequestSchema,
  },
  { title: 'AudioAgentCreateRequest' },
)

export const AudioAgentResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    owner_id: t.String({ title: 'Owner Id' }),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    version: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Version' }),
    ),
    configuration: t.Optional(t.Union([AudioAgentConfigurationResponseConfigSchema, t.Null()])),
  },
  { title: 'AudioAgentResponse' },
)

export const AudioAgentListPageSchema = t.Object(
  {
    data: t.Array(AudioAgentResponseSchema, { title: 'Data' }),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description: 'Cursor for the next page, null on the last page',
      }),
    ),
  },
  { title: 'AudioAgentListPage' },
)

export const AudioAgentSessionSummarySchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    agent_id: t.String({ format: 'uuid', title: 'Agent Id' }),
    started_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Started At',
        description: 'When the first participant joined, null if nobody ever did.',
      }),
    ),
    duration: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Duration',
        description:
          'Seconds from the first participant joining to the session ending, null if nobody joined or it is still running.',
      }),
    ),
    phone_number_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Phone Number Id',
        description: 'Set when the session came in over telephony.',
      }),
    ),
    bridge_metadata: t.Optional(t.Union([AmazonConnectContactSchema, t.Null()])),
  },
  {
    title: 'AudioAgentSessionSummary',
    description: 'A session of a saved agent, without its transcript.',
  },
)

export const AudioAgentSessionListPageSchema = t.Object(
  {
    data: t.Array(AudioAgentSessionSummarySchema, { title: 'Data' }),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description: 'Cursor for the next page, null on the last page',
      }),
    ),
  },
  { title: 'AudioAgentSessionListPage' },
)

export const AudioAgentUpdateRequestSchema = t.Object(
  {
    name: t.String({ maxLength: 255, title: 'Name' }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Description' }),
    ),
    configuration: AudioAgentConfigurationRequestSchema,
  },
  { title: 'AudioAgentUpdateRequest' },
)

export const AudioToolCallSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    arguments: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Arguments',
        description: 'JSON text, or null when unavailable or withheld.',
      }),
    ),
  },
  { title: 'AudioToolCall' },
)

export const AudioLatencyBreakdownAssistantSchema = t.Object(
  {
    llm_ttft_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Llm Ttft Ms' })),
    llm_duration_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Llm Duration Ms' })),
    tts_ttfb_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Tts Ttfb Ms' })),
    tts_duration_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Tts Duration Ms' })),
    e2e_latency_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'E2E Latency Ms' })),
  },
  { title: 'AudioLatencyBreakdownAssistant' },
)

export const AudioAssistantTranscriptTurnSchema = t.Object(
  {
    content: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Content',
        description:
          'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
      }),
    ),
    timestamp: t.Date({ title: 'Timestamp' }),
    duration_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Ms' })),
    role: t.Literal('assistant', { title: 'Role' }),
    is_interruption: t.Optional(t.Boolean({ title: 'Is Interruption', default: false })),
    tool_calls: t.Optional(
      t.Array(AudioToolCallSchema, {
        title: 'Tool Calls',
        description:
          'Tools the model requested in this step. Each result follows as a `tool` turn with the same id.',
      }),
    ),
    latency: AudioLatencyBreakdownAssistantSchema,
  },
  { title: 'AudioAssistantTranscriptTurn' },
)

export const AudioLatencyBreakdownUserSchema = t.Object(
  {
    transcription_delay_ms: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'Transcription Delay Ms' }),
    ),
    end_of_turn_delay_ms: t.Optional(
      t.Union([t.Number(), t.Null()], { title: 'End Of Turn Delay Ms' }),
    ),
  },
  { title: 'AudioLatencyBreakdownUser' },
)

export const AudioSessionCreateRequestSchema = t.Object(
  {
    llm: t.Optional(AudioLLMConfigSchema),
    tts: t.Optional(AudioTTSConfigSchema),
    stt: t.Optional(AudioSTTConfigSchema),
    turn: t.Optional(AudioTurnConfigSchema),
    instructions: t.Optional(
      t.Union([t.String({ maxLength: 32000 }), t.Null()], { title: 'Instructions' }),
    ),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              VoiceAgentWebSearchToolSchema,
              VoiceAgentDocumentLibraryToolSchema,
              VoiceAgentCustomConnectorSchema,
              VoiceAgentFunctionToolRequestSchema,
              TransferCallToolSchema,
              HangUpToolSchema,
            ]),
            { maxItems: 32 },
          ),
          t.Null(),
        ],
        { title: 'Tools' },
      ),
    ),
    welcome_message: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Welcome Message' }),
    ),
    agent_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Agent Id' })),
    agent_version: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Agent Version' }),
    ),
    worker_name: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z0-9_-]{0,64}$' }), t.Null()], {
        title: 'Worker Name',
        description:
          "Custom worker to dispatch to: omit it for the managed worker, send an empty string for the workspace's default custom worker, or the name a worker registered with. Custom workers must be enabled for the workspace.",
      }),
    ),
  },
  { title: 'AudioSessionCreateRequest' },
)

export const AudioSessionCreateResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    participant_token: t.String({ title: 'Participant Token' }),
    server_url: t.String({ title: 'Server Url' }),
    created_at: t.Date({ title: 'Created At' }),
    expires_at: t.Date({ title: 'Expires At' }),
    function_tools: t.Optional(
      t.Array(VoiceAgentFunctionToolSchema, {
        title: 'Function Tools',
        description:
          'Effective function declarations after saved-agent and session overrides are merged. Connected SDKs can compare them with their local handlers.',
      }),
    ),
  },
  { title: 'AudioSessionCreateResponse' },
)

export const AudioSessionPhoneNumberSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    identifier: t.String({
      title: 'Identifier',
      description: 'What the caller dialed to reach this number.',
    }),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
  },
  {
    title: 'AudioSessionPhoneNumber',
    description: 'The line the call came in on, as it stands now.',
  },
)

export const AudioSessionPhoneCallSchema = t.Object(
  {
    phone_number_id: t.String({ format: 'uuid', title: 'Phone Number Id' }),
    phone_number: t.Optional(
      t.Union([AudioSessionPhoneNumberSchema, t.Null()], {
        description:
          'The number as it stands now, or null once it has been released or when you cannot read it.',
      }),
    ),
  },
  {
    title: 'AudioSessionPhoneCall',
    description:
      'The phone line a session is attached to.\n\nPresent only when the caller reached the agent over telephony, `null` for a\nsession started from a browser or the API.',
  },
)

export const AudioUserTranscriptTurnSchema = t.Object(
  {
    content: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Content',
        description:
          'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
      }),
    ),
    timestamp: t.Date({ title: 'Timestamp' }),
    duration_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Ms' })),
    role: t.Literal('user', { title: 'Role' }),
    latency: AudioLatencyBreakdownUserSchema,
  },
  { title: 'AudioUserTranscriptTurn' },
)

export const AudioToolTranscriptTurnStatusSchema = t.UnionEnum(['success', 'error', 'unknown'], {
  default: undefined,
})

export const AudioToolTranscriptTurnSchema = t.Object(
  {
    role: t.Literal('tool', { title: 'Role' }),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    name: t.String({ title: 'Name' }),
    result: t.Optional(t.Unknown()),
    status: AudioToolTranscriptTurnStatusSchema,
    timestamp: t.Date({ title: 'Timestamp', description: 'When the tool started executing.' }),
    duration_ms: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Ms' })),
  },
  { title: 'AudioToolTranscriptTurn' },
)

export const AudioSessionResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    status: t.UnionEnum(['active', 'ended'], { title: 'Status', default: undefined }),
    num_participants: t.Integer({ maximum: 9007199254740991, title: 'Num Participants' }),
    created_at: t.Date({ title: 'Created At' }),
    phone_call: t.Optional(t.Union([AudioSessionPhoneCallSchema, t.Null()])),
    bridge_metadata: t.Optional(t.Union([AmazonConnectContactSchema, t.Null()])),
    transcripts: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              AudioUserTranscriptTurnSchema,
              AudioAssistantTranscriptTurnSchema,
              AudioToolTranscriptTurnSchema,
            ]),
          ),
          t.Null(),
        ],
        {
          title: 'Transcripts',
          description:
            'The turns of the conversation, or null while no transcript has been recorded for this session yet.',
        },
      ),
    ),
  },
  { title: 'AudioSessionResponse' },
)

export const AudioSessionTurnUpdateSchema = t.Object(
  {
    allow_interruptions: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Allow Interruptions' }),
    ),
  },
  { additionalProperties: false, title: 'AudioSessionTurnUpdate' },
)

export const AudioSessionUpdateRequestSchema = t.Object(
  {
    instructions: t.Optional(
      t.Union([t.String({ maxLength: 32000 }), t.Null()], { title: 'Instructions' }),
    ),
    tools: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              VoiceAgentWebSearchToolSchema,
              VoiceAgentDocumentLibraryToolSchema,
              VoiceAgentCustomConnectorSchema,
              VoiceAgentFunctionToolRequestSchema,
              TransferCallToolSchema,
              HangUpToolSchema,
            ]),
            { maxItems: 32 },
          ),
          t.Null(),
        ],
        { title: 'Tools' },
      ),
    ),
    turn: t.Optional(t.Union([AudioSessionTurnUpdateSchema, t.Null()])),
  },
  { additionalProperties: false, title: 'AudioSessionUpdateRequest' },
)

export const AudioSessionUpdateResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    status: t.UnionEnum(['active', 'ended'], { title: 'Status', default: undefined }),
    num_participants: t.Integer({ maximum: 9007199254740991, title: 'Num Participants' }),
    created_at: t.Date({ title: 'Created At' }),
    phone_call: t.Optional(t.Union([AudioSessionPhoneCallSchema, t.Null()])),
    bridge_metadata: t.Optional(t.Union([AmazonConnectContactSchema, t.Null()])),
  },
  {
    title: 'AudioSessionUpdateResponse',
    description:
      'The session the update was sent to. The agent applies the update at its\nnext turn boundary and reports the outcome through the `session_updated`\nand `session_update_failed` webhooks.',
  },
)

export const VoiceGenderSchema = t.UnionEnum(['female', 'male', 'neutral'], {
  title: 'VoiceGender',
  default: undefined,
})

export const VoiceCreateRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 128, title: 'Name' }),
    languages: t.Optional(t.Array(t.String(), { maxItems: 16, title: 'Languages', default: [] })),
    gender: t.Optional(t.Union([VoiceGenderSchema, t.Null()])),
    age: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 120 }), t.Null()], { title: 'Age' })),
    tags: t.Optional(
      t.Union([t.Array(t.String({ minLength: 1, maxLength: 32 }), { maxItems: 16 }), t.Null()], {
        title: 'Tags',
      }),
    ),
    color: t.Optional(t.Union([t.String(), t.Null()], { title: 'Color' })),
    description: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Description' }),
    ),
    retention_notice: t.Optional(
      t.Integer({ minimum: 1, maximum: 365, title: 'Retention Notice', default: 30 }),
    ),
    sample_audio: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Sample Audio',
        description: 'Base64-encoded audio file',
      }),
    ),
    sample_filename: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 500 }), t.Null()], {
        title: 'Sample Filename',
        description: 'Original filename for extension detection',
      }),
    ),
  },
  {
    title: 'VoiceCreateRequest',
    description: 'Request model for creating a new voice with base64 audio.',
  },
)

export const VoiceKindSchema = t.UnionEnum(['ivc', 'pvc'], {
  title: 'VoiceKind',
  default: undefined,
})

export const VoiceResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    slug: t.Optional(t.Union([t.String(), t.Null()], { title: 'Slug' })),
    languages: t.Optional(t.Array(t.String(), { title: 'Languages', default: [] })),
    gender: t.Optional(t.Union([t.String(), t.Null()], { title: 'Gender' })),
    age: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Age' }),
    ),
    tags: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Tags' })),
    color: t.Optional(t.Union([t.String(), t.Null()], { title: 'Color' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    retention_notice: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Retention Notice', default: 30 }),
    ),
    id: t.String({ format: 'uuid', title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    user_id: t.Union([t.String(), t.Null()], { title: 'User Id' }),
    trimmed_seconds: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Trimmed Seconds' })),
    kind: t.Optional(VoiceKindSchema),
    type: t.Readonly(
      t.UnionEnum(['preset', 'custom'], { title: 'Type', readOnly: true, default: undefined }),
    ),
  },
  { title: 'VoiceResponse', description: 'Schema for voice response' },
)

export const VoiceListPageSchema = t.Object(
  {
    data: t.Array(VoiceResponseSchema, { title: 'Data' }),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description: 'Cursor for the next page, null on the last page',
      }),
    ),
  },
  { title: 'VoiceListPage' },
)

export const VoiceListResponseSchema = t.Object(
  {
    items: t.Array(VoiceResponseSchema, { title: 'Items' }),
    total: t.Integer({ maximum: 9007199254740991, title: 'Total' }),
    page: t.Integer({ maximum: 9007199254740991, title: 'Page' }),
    page_size: t.Integer({ maximum: 9007199254740991, title: 'Page Size' }),
    total_pages: t.Integer({ maximum: 9007199254740991, title: 'Total Pages' }),
  },
  { title: 'VoiceListResponse', description: 'Schema for voice list response' },
)

export const VoiceUpdateRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128 }), t.Null()], { title: 'Name' }),
    ),
    languages: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 16 }), t.Null()], { title: 'Languages' }),
    ),
    gender: t.Optional(t.Union([VoiceGenderSchema, t.Null()])),
    age: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 120 }), t.Null()], { title: 'Age' })),
    tags: t.Optional(
      t.Union([t.Array(t.String({ minLength: 1, maxLength: 32 }), { maxItems: 16 }), t.Null()], {
        title: 'Tags',
      }),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Description' }),
    ),
    retention_notice: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 365 }), t.Null()], { title: 'Retention Notice' }),
    ),
  },
  {
    title: 'VoiceUpdateRequest',
    description: 'Request model for partially updating voice metadata.',
  },
)

export const VoiceAgentErrorEventSchema = t.Object(
  {
    type: t.Optional(t.Literal('error', { title: 'Type', default: 'error' })),
    source: t.UnionEnum(
      [
        'stt',
        'llm',
        'tts',
        'realtime_model',
        'interruption_detection',
        'agent',
        'worker',
        'transport',
        'audio_interface',
        'rest',
      ],
      { title: 'Source', default: undefined },
    ),
    code: t.String({ title: 'Code' }),
    message: t.String({ title: 'Message' }),
    fatal: t.Boolean({ title: 'Fatal' }),
    payload: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Payload', default: null })),
  },
  {
    title: 'VoiceAgentErrorEvent',
    description: 'Shared error envelope for worker and SDK failures.',
  },
)

export const VoiceAgentStateChangedEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('agent.state.changed', { title: 'Type', default: 'agent.state.changed' }),
    ),
    old_state: t.UnionEnum(['initializing', 'idle', 'listening', 'thinking', 'speaking'], {
      title: 'Old State',
      default: undefined,
    }),
    state: t.UnionEnum(['initializing', 'idle', 'listening', 'thinking', 'speaking'], {
      title: 'State',
      default: undefined,
    }),
    ts: t.Number({ title: 'Ts' }),
  },
  { title: 'VoiceAgentStateChangedEvent' },
)

export const VoiceAgentToolCallEndedEventSchema = t.Object(
  {
    type: t.Optional(t.Literal('tool_call.ended', { title: 'Type', default: 'tool_call.ended' })),
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    phase: t.Optional(t.Literal('ended', { title: 'Phase', default: 'ended' })),
    ts: t.Number({ title: 'Ts' }),
    arguments: t.String({ title: 'Arguments' }),
    status: t.UnionEnum(['done', 'error', 'cancelled'], { title: 'Status', default: undefined }),
    result: t.Optional(t.Union([t.String(), t.Null()], { title: 'Result', default: null })),
  },
  {
    title: 'VoiceAgentToolCallEndedEvent',
    description:
      '`result` is the exact text the model received: the tool output, the\nerror message when `status` is "error", or null when "cancelled".',
  },
)

export const VoiceAgentToolCallStartedEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('tool_call.started', { title: 'Type', default: 'tool_call.started' }),
    ),
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    phase: t.Optional(t.Literal('started', { title: 'Phase', default: 'started' })),
    ts: t.Number({ title: 'Ts' }),
  },
  { title: 'VoiceAgentToolCallStartedEvent' },
)

export const VoiceAgentTranscriptEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('transcription.segment', { title: 'Type', default: 'transcription.segment' }),
    ),
    id: t.String({ title: 'Id' }),
    role: t.UnionEnum(['user', 'assistant'], { title: 'Role', default: undefined }),
    content: t.String({ title: 'Content' }),
    final: t.Boolean({ title: 'Final' }),
    ts: t.Number({ title: 'Ts' }),
    start_time: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Start Time', default: null })),
    end_time: t.Optional(t.Union([t.Number(), t.Null()], { title: 'End Time', default: null })),
    language: t.Optional(t.Union([t.String(), t.Null()], { title: 'Language', default: null })),
  },
  {
    title: 'VoiceAgentTranscriptEvent',
    description: 'Cumulative segment text. Updates with the same id replace earlier text.',
  },
)

export const VoiceAgentEventSchema = t.Union([
  VoiceAgentToolCallStartedEventSchema,
  VoiceAgentToolCallEndedEventSchema,
  VoiceAgentErrorEventSchema,
  VoiceAgentTranscriptEventSchema,
  VoiceAgentStateChangedEventSchema,
])

export const EncodedPayloadOptionsSchema = t.UnionEnum(
  ['offloaded', 'encrypted', 'encrypted-partial', 'compressed'],
  { title: 'EncodedPayloadOptions', default: undefined },
)

export const JSONPayloadResponseSchema = t.Object(
  {
    type: t.Literal('json', {
      title: 'Type',
      description: 'Discriminator indicating this is a raw JSON payload.',
      default: 'json',
    }),
    value: t.Unknown(),
    encoding_options: t.Optional(
      t.Union([t.Array(EncodedPayloadOptionsSchema), t.Null()], {
        title: 'Encoding Options',
        description: 'Encoding options applied to the payload.',
      }),
    ),
  },
  {
    title: 'JSONPayload',
    description:
      'A payload containing arbitrary JSON data.\n\nUsed for complete state snapshots or final results.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  },
)

export const ActivityTaskCompletedAttributesResponseSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: t.String({
      title: 'Activity Name',
      description: 'The registered name of the activity being executed.',
    }),
    result: JSONPayloadResponseSchema,
  },
  {
    title: 'ActivityTaskCompletedAttributes',
    description: 'Attributes for activity task completed events.',
  },
)

export const ActivityTaskCompletedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('ACTIVITY_TASK_COMPLETED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'ACTIVITY_TASK_COMPLETED',
    }),
    attributes: ActivityTaskCompletedAttributesResponseSchema,
  },
  {
    title: 'ActivityTaskCompleted',
    description:
      'Emitted when an activity task completes successfully.\n\nContains timing information about the successful execution.',
  },
)

export const FailureSchema = t.Object(
  {
    message: t.String({
      title: 'Message',
      description: 'A human-readable description of the failure.',
    }),
  },
  {
    title: 'Failure',
    description: 'Represents an error or exception that occurred during execution.',
  },
)

export const ActivityTaskFailedAttributesSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: t.String({
      title: 'Activity Name',
      description: 'The registered name of the activity being executed.',
    }),
    attempt: t.Integer({
      maximum: 9007199254740991,
      title: 'Attempt',
      description: 'The final attempt number that failed (1-indexed).',
    }),
    failure: FailureSchema,
  },
  {
    title: 'ActivityTaskFailedAttributes',
    description: 'Attributes for activity task failed events (final failure after all retries).',
  },
)

export const ActivityTaskFailedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('ACTIVITY_TASK_FAILED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'ACTIVITY_TASK_FAILED',
    }),
    attributes: ActivityTaskFailedAttributesSchema,
  },
  {
    title: 'ActivityTaskFailed',
    description:
      'Emitted when an activity task fails after exhausting all retry attempts.\n\nThis is a terminal event indicating the activity could not complete successfully.',
  },
)

export const ActivityTaskRetryingAttributesSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: t.String({
      title: 'Activity Name',
      description: 'The registered name of the activity being executed.',
    }),
    attempt: t.Integer({
      maximum: 9007199254740991,
      title: 'Attempt',
      description: 'The attempt number that failed (1-indexed).',
    }),
    failure: FailureSchema,
  },
  {
    title: 'ActivityTaskRetryingAttributes',
    description: 'Attributes for activity task retrying events.',
  },
)

export const ActivityTaskRetryingResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('ACTIVITY_TASK_RETRYING', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'ACTIVITY_TASK_RETRYING',
    }),
    attributes: ActivityTaskRetryingAttributesSchema,
  },
  {
    title: 'ActivityTaskRetrying',
    description:
      'Emitted when an activity task fails and will be retried.\n\nContains information about the failed attempt and the error that occurred.',
  },
)

export const ActivityTaskStartedAttributesResponseSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the activity task within the workflow.',
    }),
    activity_name: t.String({
      title: 'Activity Name',
      description: 'The registered name of the activity being executed.',
    }),
    input: JSONPayloadResponseSchema,
  },
  {
    title: 'ActivityTaskStartedAttributes',
    description: 'Attributes for activity task started events.',
  },
)

export const ActivityTaskStartedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('ACTIVITY_TASK_STARTED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'ACTIVITY_TASK_STARTED',
    }),
    attributes: ActivityTaskStartedAttributesResponseSchema,
  },
  {
    title: 'ActivityTaskStarted',
    description:
      'Emitted when an activity task begins execution.\n\nThis is the first event for an activity, emitted on the first attempt only.\nSubsequent retry attempts emit ACTIVITY_TASK_RETRYING instead.',
  },
)

export const BatchExecutionBodySchema = t.Object(
  {
    execution_ids: t.Array(t.String(), {
      minItems: 1,
      maxItems: 100,
      title: 'Execution Ids',
      description: 'List of execution IDs to process',
    }),
  },
  { title: 'BatchExecutionBody' },
)

export const BatchExecutionResultSchema = t.Object(
  {
    status: t.String({ title: 'Status', description: 'Status of the operation (success/failure)' }),
    error: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Error',
        description: 'Error message if operation failed',
      }),
    ),
  },
  { title: 'BatchExecutionResult' },
)

export const BatchExecutionResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Record(t.String(), BatchExecutionResultSchema, {
        title: 'Results',
        description: 'Mapping of execution_id to result with status and optional error message',
      }),
    ),
  },
  { title: 'BatchExecutionResponse' },
)

export const CreateDeploymentArchiveRequestSchema = t.Object(
  {
    size: t.Integer({
      maximum: 268435456,
      exclusiveMinimum: 0,
      title: 'Size',
      description:
        'Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size.',
    }),
  },
  {
    title: 'CreateDeploymentArchiveRequest',
    description: 'The size of the gzipped tar a managed deployment will build from.',
  },
)

export const DeploymentSecretBindingSchema = t.Object(
  {
    env_var_name: t.String({
      title: 'Env Var Name',
      description:
        "Environment variable the worker process reads; the secret's name lives in 'reference'.",
    }),
    reference: t.String({
      title: 'Reference',
      description:
        "Secret reference as 'secret:workspace:&lt;NAME&gt;'. Resolved at boot by the runtime-init container; the value never reaches the control plane.",
    }),
  },
  {
    title: 'DeploymentSecretBinding',
    description:
      'Binds one env var to one platform secret; the value is resolved at boot, never stored.',
  },
)

export const DeploymentMistralCloudBackendSpecSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['mistral_cloud', 'koyeb'], { title: 'Type', default: 'mistral_cloud' }),
    ),
    build_directory: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Build Directory',
        description: 'Docker build context, as a path in the repo. Defaults to the repo root.',
      }),
    ),
    dockerfile_path: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dockerfile Path',
        description:
          "Path to the Dockerfile, relative to 'build_directory'. Defaults to 'Dockerfile'.",
      }),
    ),
    secrets: t.Optional(
      t.Union([t.Array(DeploymentSecretBindingSchema), t.Null()], {
        title: 'Secrets',
        description:
          "Secrets to bind to the worker, as 'secret:workspace:&lt;NAME&gt;' references. Each is available during build and run: as a Dockerfile build arg (declare a matching 'ARG') and as an env var. On update, the field carries the complete set: send the full list to rebind, an empty list to unbind all, omit it to leave the bindings unchanged.",
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DeploymentMistralCloudBackendSpec',
    description: 'Worker configuration for the Mistral Cloud backend.',
  },
)

export const DeploymentWorkerSpecInputSchema = t.Object(
  {
    github_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Github Url',
        description:
          "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
      }),
    ),
    repository_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Repository Url',
        description:
          "Repository to build the worker from, set instead of 'archive_id': a GitHub repository (`https://github.com/&lt;owner&gt;/&lt;repo&gt;`) or a repository on the Mistral git server (`https://api.globalaegis.net/v1/git/&lt;workspace&gt;/&lt;repo&gt;.git`). On the git server you must be able to read the repository; the worker builds from an archive of 'revision' and 'build_directory'.",
      }),
    ),
    revision: t.Optional(t.Union([t.String(), t.Null()], { title: 'Revision', default: 'main' })),
    archive_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Archive Id',
        description:
          "Mistral Cloud archive to build the worker from instead of a repository. The archive is the whole build context: 'dockerfile_path' is relative to its root, and 'build_directory' must be unset.",
      }),
    ),
    backend_spec: t.Optional(
      t.Union([DeploymentMistralCloudBackendSpecSchema, t.Null()], {
        description: 'Backend-specific configuration for the Mistral Cloud backend.',
      }),
    ),
    requested_roles: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Requested Roles',
        description:
          "Workspace roles, by name, that the deployment's service account holds beyond `workflow_executor`. Granted only if the deploying user holds them.",
      }),
    ),
  },
  { title: 'DeploymentWorkerSpecInput' },
)

export const DeploymentResourceConfigSchema = t.Object(
  {
    replicas: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Replicas' }),
    ),
  },
  { title: 'DeploymentResourceConfig' },
)

export const CreateDeploymentRequestSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    spec: DeploymentWorkerSpecInputSchema,
    resources: t.Optional(t.Union([DeploymentResourceConfigSchema, t.Null()])),
    hardened: t.Optional(t.Boolean({ title: 'Hardened', default: false })),
  },
  { title: 'CreateDeploymentRequest' },
)

export const CustomTaskCanceledAttributesSchema = t.Object(
  {
    custom_task_id: t.String({
      title: 'Custom Task Id',
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: t.String({
      title: 'Custom Task Type',
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    reason: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Reason',
        description: 'Optional reason provided for the cancellation.',
      }),
    ),
  },
  {
    title: 'CustomTaskCanceledAttributes',
    description: 'Attributes for custom task canceled events.',
  },
)

export const CustomTaskCanceledResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('CUSTOM_TASK_CANCELED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'CUSTOM_TASK_CANCELED',
    }),
    attributes: CustomTaskCanceledAttributesSchema,
  },
  {
    title: 'CustomTaskCanceled',
    description:
      'Emitted when a custom task is canceled.\n\nIndicates the task was explicitly stopped before completion.',
  },
)

export const CustomTaskCompletedAttributesResponseSchema = t.Object(
  {
    custom_task_id: t.String({
      title: 'Custom Task Id',
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: t.String({
      title: 'Custom Task Type',
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    payload: JSONPayloadResponseSchema,
  },
  {
    title: 'CustomTaskCompletedAttributes',
    description: 'Attributes for custom task completed events.',
  },
)

export const CustomTaskCompletedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('CUSTOM_TASK_COMPLETED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'CUSTOM_TASK_COMPLETED',
    }),
    attributes: CustomTaskCompletedAttributesResponseSchema,
  },
  {
    title: 'CustomTaskCompleted',
    description:
      'Emitted when a custom task completes successfully.\n\nContains the final result of the task execution.',
  },
)

export const CustomTaskFailedAttributesSchema = t.Object(
  {
    custom_task_id: t.String({
      title: 'Custom Task Id',
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: t.String({
      title: 'Custom Task Type',
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    failure: FailureSchema,
  },
  { title: 'CustomTaskFailedAttributes', description: 'Attributes for custom task failed events.' },
)

export const CustomTaskFailedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('CUSTOM_TASK_FAILED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'CUSTOM_TASK_FAILED',
    }),
    attributes: CustomTaskFailedAttributesSchema,
  },
  {
    title: 'CustomTaskFailed',
    description:
      'Emitted when a custom task fails.\n\nContains details about the failure for debugging and error handling.',
  },
)

export const EncryptedPatchValueSchema = t.Object(
  { type: t.Literal('__encrypted__', { title: 'Type' }), value: t.String({ title: 'Value' }) },
  {
    title: 'EncryptedPatchValue',
    description:
      'Wrapper for encrypted patch values in selective json_patch encryption.\n\nWhen partial encryption mode is enabled and a patch targets an EncryptedStrField,\nthe patch value is encrypted and wrapped in this structure.\n\nThe type field acts as a discriminator to distinguish this from user data.',
  },
)

export const JSONPatchAppendSchema = t.Object(
  {
    path: t.String({
      title: 'Path',
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: t.Union([t.String(), EncryptedPatchValueSchema], {
      title: 'Value',
      description:
        'The value to use for the operation. A string to append to the existing value, or an EncryptedPatchValue wrapper when encryption is applied.',
    }),
    op: t.Literal('append', {
      title: 'Op',
      description:
        "'append' is an extension for efficient string concatenation in streaming scenarios.",
    }),
  },
  { title: 'JSONPatchAppend' },
)

export const JSONPatchAddSchema = t.Object(
  {
    path: t.String({
      title: 'Path',
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: t.Unknown(),
    op: t.Literal('add', { title: 'Op', description: 'Add operation ' }),
  },
  { title: 'JSONPatchAdd' },
)

export const JSONPatchReplaceSchema = t.Object(
  {
    path: t.String({
      title: 'Path',
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: t.Unknown(),
    op: t.Literal('replace', { title: 'Op', description: 'Replace operation' }),
  },
  { title: 'JSONPatchReplace' },
)

export const JSONPatchRemoveSchema = t.Object(
  {
    path: t.String({
      title: 'Path',
      description:
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    }),
    value: t.Unknown(),
    op: t.Literal('remove', { title: 'Op', description: 'Remove operation' }),
  },
  { title: 'JSONPatchRemove' },
)

export const JSONPatchSchema = t.Union([
  JSONPatchAppendSchema,
  JSONPatchAddSchema,
  JSONPatchReplaceSchema,
  JSONPatchRemoveSchema,
])

export const JSONPatchPayloadValueResponseSchema = t.Union([t.Array(JSONPatchSchema), t.String()])

export const JSONPatchPayloadResponseSchema = t.Object(
  {
    type: t.Literal('json_patch', {
      title: 'Type',
      description: 'Discriminator indicating this is a JSON Patch payload.',
      default: 'json_patch',
    }),
    value: JSONPatchPayloadValueResponseSchema,
    encoding_options: t.Optional(
      t.Union([t.Array(EncodedPayloadOptionsSchema), t.Null()], {
        title: 'Encoding Options',
        description: 'Encoding options applied to the payload.',
      }),
    ),
  },
  {
    title: 'JSONPatchPayload',
    description:
      'A payload containing a list of JSON Patch operations.\n\nUsed for streaming incremental updates to workflow state.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  },
)

export const CustomTaskInProgressAttributesResponseSchema = t.Object(
  {
    custom_task_id: t.String({
      title: 'Custom Task Id',
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: t.String({
      title: 'Custom Task Type',
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    payload: t.Union([JSONPayloadResponseSchema, JSONPatchPayloadResponseSchema], {
      title: 'Payload',
      description: 'The current state or incremental update for the task.',
    }),
  },
  {
    title: 'CustomTaskInProgressAttributes',
    description: 'Attributes for custom task in-progress events with streaming updates.',
  },
)

export const CustomTaskInProgressResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('CUSTOM_TASK_IN_PROGRESS', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'CUSTOM_TASK_IN_PROGRESS',
    }),
    attributes: CustomTaskInProgressAttributesResponseSchema,
  },
  {
    title: 'CustomTaskInProgress',
    description:
      'Emitted during custom task execution to report progress.\n\nThis event supports streaming updates via JSON or JSON Patch payloads,\nenabling real-time progress tracking for long-running tasks.',
  },
)

export const CustomTaskStartedAttributesResponseSchema = t.Object(
  {
    custom_task_id: t.String({
      title: 'Custom Task Id',
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: t.String({
      title: 'Custom Task Type',
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    payload: t.Optional(JSONPayloadResponseSchema),
  },
  {
    title: 'CustomTaskStartedAttributes',
    description: 'Attributes for custom task started events.',
  },
)

export const CustomTaskStartedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('CUSTOM_TASK_STARTED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'CUSTOM_TASK_STARTED',
    }),
    attributes: CustomTaskStartedAttributesResponseSchema,
  },
  {
    title: 'CustomTaskStarted',
    description:
      'Emitted when a custom task begins execution.\n\nCustom tasks represent user-defined units of work within a workflow,\nsuch as LLM calls, API requests, or data processing steps.',
  },
)

export const CustomTaskTimedOutAttributesSchema = t.Object(
  {
    custom_task_id: t.String({
      title: 'Custom Task Id',
      description: 'Unique identifier for the custom task within the workflow.',
    }),
    custom_task_type: t.String({
      title: 'Custom Task Type',
      description: "The type/category of the custom task (e.g., 'llm_call', 'api_request').",
    }),
    timeout_type: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Timeout Type',
        description: 'The type of timeout that occurred.',
      }),
    ),
  },
  {
    title: 'CustomTaskTimedOutAttributes',
    description: 'Attributes for custom task timed out events.',
  },
)

export const CustomTaskTimedOutResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('CUSTOM_TASK_TIMED_OUT', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'CUSTOM_TASK_TIMED_OUT',
    }),
    attributes: CustomTaskTimedOutAttributesSchema,
  },
  {
    title: 'CustomTaskTimedOut',
    description:
      'Emitted when a custom task exceeds its timeout.\n\nIndicates the task did not complete within its configured time limit.',
  },
)

export const DeploymentArchiveResponseSchema = t.Object(
  {
    archive_id: t.String({
      format: 'uuid',
      title: 'Archive Id',
      description: 'Mistral Cloud archive the worker builds from',
    }),
    download_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Download Url',
        description:
          'A signed URL to download the archive, which expires within 24 hours. Null once Mistral Cloud has deleted the archive.',
      }),
    ),
  },
  {
    title: 'DeploymentArchiveResponse',
    description: 'The archive a managed deployment builds from, with a signed URL to download it.',
  },
)

export const DeploymentArchiveUploadResponseSchema = t.Object(
  {
    archive_id: t.String({
      format: 'uuid',
      title: 'Archive Id',
      description: "Pass it as the spec's `archive_id` once the upload has finished.",
    }),
    upload_url: t.String({
      title: 'Upload Url',
      description: 'A signed URL to PUT the tarball to. It grants write access, so keep it secret.',
    }),
    upload_headers: t.Record(t.String(), t.String(), {
      title: 'Upload Headers',
      description: 'Headers the PUT must send for the signed URL to accept it.',
    }),
  },
  {
    title: 'DeploymentArchiveUploadResponse',
    description:
      'An empty archive, and where to upload the tarball a managed deployment then builds from.',
  },
)

export const DeploymentBuildStateSchema = t.Object(
  {
    phase: t.Optional(t.Union([t.String(), t.Null()], { title: 'Phase' })),
    commit_sha: t.Optional(t.Union([t.String(), t.Null()], { title: 'Commit Sha' })),
    image: t.Optional(t.Union([t.String(), t.Null()], { title: 'Image' })),
    message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Message' })),
    started_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Started At' })),
    finished_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Finished At' })),
  },
  { title: 'DeploymentBuildState' },
)

export const LocationTypeSchema = t.UnionEnum(['local', 'k8s', 'managed'], {
  title: 'LocationType',
  default: undefined,
})

export const DeploymentLocationSchema = t.Object(
  {
    location_type: LocationTypeSchema,
    k8s_cluster: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'K8S Cluster',
        description: 'K8s cluster name, if applicable',
      }),
    ),
    k8s_namespace: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'K8S Namespace',
        description: 'K8s namespace, if applicable',
      }),
    ),
  },
  { title: 'DeploymentLocation' },
)

export const DeploymentK8sBackendSpecSchema = t.Object(
  {
    type: t.Optional(t.Literal('kubernetes', { title: 'Type', default: 'kubernetes' })),
    entrypoint: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Entrypoint',
        description:
          "Either a 'module:function' reference (e.g. 'worker:main') or a '.py' script path relative to 'working_dir'.",
      }),
    ),
    working_dir: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Working Dir',
        description:
          "Path in the repo holding the worker's pyproject.toml, for monorepo layouts. Leave empty for single-package repos.",
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DeploymentK8sBackendSpec',
    description: 'Worker configuration for the Kubernetes backend.',
  },
)

export const GitCommitAuthorSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    username: t.Optional(t.Union([t.String(), t.Null()], { title: 'Username' })),
    html_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Html Url' })),
  },
  { title: 'GitCommitAuthor' },
)

export const GitCommitMetadataSchema = t.Object(
  {
    sha: t.String({ title: 'Sha' }),
    message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Message' })),
    author: t.Optional(t.Union([GitCommitAuthorSchema, t.Null()])),
    html_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Html Url' })),
  },
  { title: 'GitCommitMetadata' },
)

export const DeploymentWorkerSpecResponseSchema = t.Object(
  {
    github_url: t.String({
      title: 'Github Url',
      description:
        'GitHub repository the worker builds from. Empty for a worker built from an archive.',
    }),
    type: t.Optional(t.String({ title: 'Type', default: 'workflows_worker' })),
    repository_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Repository Url',
        description: 'Repository the worker builds from, on GitHub or the git server, if any.',
      }),
    ),
    revision: t.Optional(t.Union([t.String(), t.Null()], { title: 'Revision' })),
    archive_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Archive Id',
        description: 'Archive the worker builds from, if any.',
      }),
    ),
    backend_spec: t.Union(
      [DeploymentMistralCloudBackendSpecSchema, DeploymentK8sBackendSpecSchema],
      {
        title: 'Backend Spec',
        description:
          "Backend-specific configuration. 'mistral_cloud' is Mistral Cloud; 'kubernetes' is a deployment that already runs on Kubernetes.",
      },
    ),
    restarted_at: t.Optional(t.Union([t.String(), t.Null()], { title: 'Restarted At' })),
    commit: t.Optional(t.Union([GitCommitMetadataSchema, t.Null()])),
    requested_roles: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Requested Roles' }),
    ),
  },
  { title: 'DeploymentWorkerSpecResponse' },
)

export const DeploymentObservedStateSchema = t.Object(
  {
    phase: t.Optional(t.Union([t.String(), t.Null()], { title: 'Phase' })),
    available_replicas: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Available Replicas', default: 0 }),
    ),
    ready_replicas: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Ready Replicas', default: 0 }),
    ),
    endpoint: t.Optional(t.Union([t.String(), t.Null()], { title: 'Endpoint' })),
    message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Message' })),
    last_seen: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Last Seen' })),
    deployed_revision: t.Optional(t.Union([t.String(), t.Null()], { title: 'Deployed Revision' })),
    generation: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Generation' }),
    ),
    last_phase_changed_at: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Last Phase Changed At' }),
    ),
    build_state: t.Optional(t.Union([DeploymentBuildStateSchema, t.Null()])),
  },
  { title: 'DeploymentObservedState' },
)

export const ManagedDeploymentResponseSchema = t.Object(
  {
    service_id: t.String({ title: 'Service Id' }),
    name: t.String({ title: 'Name' }),
    spec: DeploymentWorkerSpecResponseSchema,
    resources: DeploymentResourceConfigSchema,
    status: DeploymentObservedStateSchema,
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    stopped: t.Optional(t.Boolean({ title: 'Stopped', default: false })),
    rollout_status: t.Optional(t.Union([t.String(), t.Null()], { title: 'Rollout Status' })),
    created_by: t.Optional(t.Union([t.String(), t.Null()], { title: 'Created By' })),
    updated_by: t.Optional(t.Union([t.String(), t.Null()], { title: 'Updated By' })),
    deployed_by: t.Optional(t.Union([t.String(), t.Null()], { title: 'Deployed By' })),
    deployed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Deployed At' })),
    is_hardened: t.Optional(t.Boolean({ title: 'Is Hardened', default: false })),
    runtime_credential_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Runtime Credential Id' }),
    ),
    runtime_principal_type: t.Optional(t.Union([PrincipalTypeSchema, t.Null()])),
  },
  { title: 'ManagedDeploymentResponse' },
)

export const DeploymentWorkerResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Worker name' }),
    created_at: t.Date({ title: 'Created At', description: 'When the worker first registered' }),
    last_heartbeat: t.Date({
      title: 'Last Heartbeat',
      description: 'When the worker last registered',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'Deprecated alias of last_heartbeat',
      deprecated: true,
    }),
    is_active: t.Boolean({
      title: 'Is Active',
      description: "Whether this worker's liveness key is currently alive",
    }),
    location: t.Optional(
      t.Union([DeploymentLocationSchema, t.Null()], {
        description: 'Where the worker is running; null if the worker did not report a location',
      }),
    ),
  },
  { title: 'DeploymentWorkerResponse' },
)

export const DeploymentDetailResponseSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      title: 'Id',
      description: 'Unique identifier of the deployment',
    }),
    name: t.String({ title: 'Name', description: 'Deployment name' }),
    is_active: t.Boolean({
      title: 'Is Active',
      description: 'Whether at least one worker is currently live',
    }),
    is_hardened: t.Optional(
      t.Boolean({
        title: 'Is Hardened',
        description: 'Whether the deployment only accepts registrations from authorized principals',
        default: false,
      }),
    ),
    created_at: t.Date({
      title: 'Created At',
      description: 'When the deployment was first registered',
    }),
    last_heartbeat: t.Date({
      title: 'Last Heartbeat',
      description: 'When the deployment last saw a worker registration',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'Deprecated alias of last_heartbeat',
      deprecated: true,
    }),
    owner: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner',
        description: 'User id that owns the deployment, or null when it is administrator-managed',
      }),
    ),
    location: t.Optional(
      t.Union([DeploymentLocationSchema, t.Null()], {
        description: 'Where the deployment is running',
        deprecated: true,
      }),
    ),
    worker_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Worker Count',
        description: 'Number of workers registered to the deployment',
        default: 0,
      }),
    ),
    active_worker_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Active Worker Count',
        description: 'Number of workers currently live within the liveness cutoff',
        default: 0,
      }),
    ),
    locations: t.Optional(
      t.Array(LocationTypeSchema, {
        title: 'Locations',
        description: "Distinct location types reported by the deployment's workers",
      }),
    ),
    managed: t.Optional(
      t.Union([ManagedDeploymentResponseSchema, t.Null()], {
        description:
          'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
      }),
    ),
    workers: t.Array(DeploymentWorkerResponseSchema, {
      title: 'Workers',
      description: 'Workers registered for the deployment',
    }),
  },
  { title: 'DeploymentDetailResponse' },
)

export const DeploymentResponseSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      title: 'Id',
      description: 'Unique identifier of the deployment',
    }),
    name: t.String({ title: 'Name', description: 'Deployment name' }),
    is_active: t.Boolean({
      title: 'Is Active',
      description: 'Whether at least one worker is currently live',
    }),
    is_hardened: t.Optional(
      t.Boolean({
        title: 'Is Hardened',
        description: 'Whether the deployment only accepts registrations from authorized principals',
        default: false,
      }),
    ),
    created_at: t.Date({
      title: 'Created At',
      description: 'When the deployment was first registered',
    }),
    last_heartbeat: t.Date({
      title: 'Last Heartbeat',
      description: 'When the deployment last saw a worker registration',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'Deprecated alias of last_heartbeat',
      deprecated: true,
    }),
    owner: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner',
        description: 'User id that owns the deployment, or null when it is administrator-managed',
      }),
    ),
    location: t.Optional(
      t.Union([DeploymentLocationSchema, t.Null()], {
        description: 'Where the deployment is running',
        deprecated: true,
      }),
    ),
    worker_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Worker Count',
        description: 'Number of workers registered to the deployment',
        default: 0,
      }),
    ),
    active_worker_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Active Worker Count',
        description: 'Number of workers currently live within the liveness cutoff',
        default: 0,
      }),
    ),
    locations: t.Optional(
      t.Array(LocationTypeSchema, {
        title: 'Locations',
        description: "Distinct location types reported by the deployment's workers",
      }),
    ),
    managed: t.Optional(
      t.Union([ManagedDeploymentResponseSchema, t.Null()], {
        description:
          'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
      }),
    ),
  },
  { title: 'DeploymentResponse' },
)

export const DeploymentListResponseSchema = t.Object(
  {
    deployments: t.Array(DeploymentResponseSchema, {
      title: 'Deployments',
      description: 'List of deployments',
    }),
    next_cursor: t.Union([t.String(), t.Null()], {
      title: 'Next Cursor',
      description: 'Cursor for the next page of results',
    }),
    workspace_id: t.String({
      format: 'uuid',
      title: 'Workspace Id',
      description: 'Workspace ID the results are scoped to',
    }),
  },
  { title: 'DeploymentListResponse' },
)

export const DeploymentLogRecordSchema = t.Object(
  {
    timestamp: t.Date({ title: 'Timestamp' }),
    trace_id: t.String({ title: 'Trace Id' }),
    span_id: t.String({ title: 'Span Id' }),
    severity_text: t.String({ title: 'Severity Text' }),
    body: t.String({ title: 'Body' }),
    log_attributes: t.Record(t.String(), t.String(), { title: 'Log Attributes' }),
  },
  { title: 'DeploymentLogRecord' },
)

export const DeploymentLogSearchResponseSchema = t.Object(
  {
    results: t.Array(DeploymentLogRecordSchema, { title: 'Results' }),
    next_cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next Cursor' })),
  },
  { title: 'DeploymentLogSearchResponse' },
)

export const DeploymentLogTypeSchema = t.UnionEnum(['build', 'runtime'], {
  title: 'DeploymentLogType',
  description:
    "Which log stream a deployment's logs come from.\n\n`runtime` is what the workers themselves emit. `build` only exists for managed\ndeployments: it is the image build pipeline's output, which no worker reports.",
  default: undefined,
})

export const DeploymentResourceConfigUpdateSchema = t.Object(
  {
    replicas: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Replicas' }),
    ),
  },
  { title: 'DeploymentResourceConfigUpdate' },
)

export const DeploymentWorkerListResponseSchema = t.Object(
  {
    workers: t.Array(DeploymentWorkerResponseSchema, {
      title: 'Workers',
      description: 'Workers registered for the deployment',
    }),
    next_cursor: t.Union([t.String(), t.Null()], {
      title: 'Next Cursor',
      description: 'Cursor for the next page of results',
    }),
  },
  { title: 'DeploymentWorkerListResponse' },
)

export const EventProgressStatusSchema = t.UnionEnum(['RUNNING', 'COMPLETED', 'FAILED'], {
  title: 'EventProgressStatus',
  default: undefined,
})

export const EventSourceSchema = t.UnionEnum(['DATABASE', 'LIVE', 'HYBRID'], {
  title: 'EventSource',
  default: undefined,
})

export const EventTypeSchema = t.UnionEnum(['EVENT', 'EVENT_PROGRESS'], {
  title: 'EventType',
  default: undefined,
})

export const ExecutionLogRecordSchema = t.Object(
  {
    timestamp: t.Date({ title: 'Timestamp' }),
    trace_id: t.String({ title: 'Trace Id' }),
    span_id: t.String({ title: 'Span Id' }),
    severity_text: t.String({ title: 'Severity Text' }),
    body: t.String({ title: 'Body' }),
    log_attributes: t.Record(t.String(), t.String(), { title: 'Log Attributes' }),
  },
  { title: 'ExecutionLogRecord' },
)

export const ExecutionLogSearchResponseSchema = t.Object(
  {
    results: t.Array(ExecutionLogRecordSchema, { title: 'Results' }),
    next_cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next Cursor' })),
  },
  { title: 'ExecutionLogSearchResponse' },
)

export const ExecutionTraceInfoResponseSchema = t.Object(
  {
    otel_trace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Otel Trace Id',
        description: 'The ID of the trace, if available',
      }),
    ),
    has_trace_data: t.Optional(
      t.Boolean({
        title: 'Has Trace Data',
        description: 'Whether trace data is available in the trace backend for this execution',
        default: false,
      }),
    ),
  },
  { title: 'ExecutionTraceInfoResponse' },
)

export const WorkflowExecutionStartedAttributesResponseSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow being executed.',
    }),
    display_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Display Name',
        description: 'The user-friendly display name of the workflow, if available.',
      }),
    ),
    input: JSONPayloadResponseSchema,
    attempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Attempt',
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    title: 'WorkflowExecutionStartedAttributes',
    description: 'Attributes for workflow execution started events.',
  },
)

export const WorkflowExecutionStartedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_EXECUTION_STARTED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_EXECUTION_STARTED',
    }),
    attributes: WorkflowExecutionStartedAttributesResponseSchema,
  },
  {
    title: 'WorkflowExecutionStarted',
    description:
      'Emitted when a workflow execution begins.\n\nThis is the first event in any workflow execution lifecycle.',
  },
)

export const WorkflowExecutionCompletedAttributesResponseSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    result: JSONPayloadResponseSchema,
    attempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Attempt',
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    title: 'WorkflowExecutionCompletedAttributes',
    description: 'Attributes for workflow execution completed events.',
  },
)

export const WorkflowExecutionCompletedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_EXECUTION_COMPLETED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_EXECUTION_COMPLETED',
    }),
    attributes: WorkflowExecutionCompletedAttributesResponseSchema,
  },
  {
    title: 'WorkflowExecutionCompleted',
    description:
      'Emitted when a workflow execution completes successfully.\n\nThis is a terminal event indicating the workflow finished without errors.',
  },
)

export const WorkflowExecutionFailedAttributesSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    failure: FailureSchema,
    attempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Attempt',
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    title: 'WorkflowExecutionFailedAttributes',
    description: 'Attributes for workflow execution failed events.',
  },
)

export const WorkflowExecutionFailedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_EXECUTION_FAILED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_EXECUTION_FAILED',
    }),
    attributes: WorkflowExecutionFailedAttributesSchema,
  },
  {
    title: 'WorkflowExecutionFailed',
    description:
      'Emitted when a workflow execution fails due to an unhandled exception.\n\nThis is a terminal event indicating the workflow ended with an error.',
  },
)

export const WorkflowExecutionCanceledAttributesSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    reason: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Reason',
        description: 'Optional reason provided for the cancellation.',
      }),
    ),
    attempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Attempt',
        description:
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        default: 1,
      }),
    ),
  },
  {
    title: 'WorkflowExecutionCanceledAttributes',
    description: 'Attributes for workflow execution canceled events.',
  },
)

export const WorkflowExecutionCanceledResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_EXECUTION_CANCELED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_EXECUTION_CANCELED',
    }),
    attributes: WorkflowExecutionCanceledAttributesSchema,
  },
  {
    title: 'WorkflowExecutionCanceled',
    description:
      'Emitted when a workflow execution is canceled.\n\nThis is a terminal event indicating the workflow was explicitly canceled.',
  },
)

export const WorkflowExecutionContinuedAsNewAttributesResponseSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    new_execution_run_id: t.String({
      title: 'New Execution Run Id',
      description: 'The run ID of the new workflow execution that continues this workflow.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the continued workflow.',
    }),
    input: JSONPayloadResponseSchema,
  },
  {
    title: 'WorkflowExecutionContinuedAsNewAttributes',
    description: 'Attributes for workflow execution continued-as-new events.',
  },
)

export const WorkflowExecutionContinuedAsNewResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_EXECUTION_CONTINUED_AS_NEW', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
    }),
    attributes: WorkflowExecutionContinuedAsNewAttributesResponseSchema,
  },
  {
    title: 'WorkflowExecutionContinuedAsNew',
    description:
      'Emitted when a workflow continues as a new execution.\n\nThis occurs when a workflow uses continue-as-new to reset its history\nwhile maintaining logical continuity.',
  },
)

export const WorkflowTaskTimedOutAttributesSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    timeout_type: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Timeout Type',
        description:
          "The type of timeout that occurred (e.g., 'START_TO_CLOSE', 'SCHEDULE_TO_START').",
      }),
    ),
  },
  {
    title: 'WorkflowTaskTimedOutAttributes',
    description: 'Attributes for workflow task timed out events.',
  },
)

export const WorkflowTaskTimedOutResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_TASK_TIMED_OUT', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_TASK_TIMED_OUT',
    }),
    attributes: WorkflowTaskTimedOutAttributesSchema,
  },
  {
    title: 'WorkflowTaskTimedOut',
    description:
      'Emitted when a workflow task times out.\n\nThis indicates the workflow task (a unit of workflow execution) exceeded\nits configured timeout.',
  },
)

export const WorkflowTaskFailedAttributesSchema = t.Object(
  {
    task_id: t.String({
      title: 'Task Id',
      description: 'Unique identifier for the task within the workflow execution.',
    }),
    failure: FailureSchema,
  },
  {
    title: 'WorkflowTaskFailedAttributes',
    description: 'Attributes for workflow task failed events.',
  },
)

export const WorkflowTaskFailedResponseSchema = t.Object(
  {
    event_id: t.String({
      title: 'Event Id',
      description: 'Unique identifier for this event instance.',
    }),
    event_timestamp: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Timestamp',
      description: 'Unix timestamp in nanoseconds when the event was created.',
    }),
    root_workflow_exec_id: t.String({
      title: 'Root Workflow Exec Id',
      description: 'Execution ID of the root workflow that initiated this execution chain.',
    }),
    parent_workflow_exec_id: t.Union([t.String(), t.Null()], {
      title: 'Parent Workflow Exec Id',
      description:
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
    }),
    continued_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Continued Run Id',
        description:
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
      }),
    ),
    first_execution_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'First Execution Run Id',
        description:
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
      }),
    ),
    chain_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Chain Run Id',
        description:
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Temporal schedule ID that triggered this execution, if any.',
      }),
    ),
    workflow_exec_id: t.String({
      title: 'Workflow Exec Id',
      description: 'Execution ID of the workflow that emitted this event.',
    }),
    workflow_run_id: t.String({
      title: 'Workflow Run Id',
      description:
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
    }),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'The registered name of the workflow that emitted this event.',
    }),
    event_type: t.Literal('WORKFLOW_TASK_FAILED', {
      title: 'Event Type',
      description: 'Event type discriminator.',
      default: 'WORKFLOW_TASK_FAILED',
    }),
    attributes: WorkflowTaskFailedAttributesSchema,
  },
  {
    title: 'WorkflowTaskFailed',
    description:
      'Emitted when a workflow task fails.\n\nThis indicates an error occurred during workflow task execution,\nwhich may trigger a retry depending on configuration.',
  },
)

export const ListWorkflowEventResponseSchema = t.Object(
  {
    events: t.Array(
      t.Union([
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
      { title: 'Events', description: 'List of workflow events.' },
    ),
    next_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Cursor',
        description: 'Cursor for pagination.',
      }),
    ),
  },
  { title: 'ListWorkflowEventResponse' },
)

export const NetworkEncodedInputSchema = t.Object(
  {
    b64payload: t.String({ title: 'B64Payload', description: 'The encoded payload' }),
    encoding_options: t.Optional(
      t.Array(EncodedPayloadOptionsSchema, {
        title: 'Encoding Options',
        description: 'The encoding of the payload',
        default: [],
      }),
    ),
    empty: t.Optional(
      t.Boolean({ title: 'Empty', description: 'Whether the payload is empty', default: false }),
    ),
  },
  { title: 'NetworkEncodedInput' },
)

export const ScheduleRangeSchema = t.Object(
  {
    start: t.Integer({ maximum: 9007199254740991, title: 'Start' }),
    end: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'End', default: 0 })),
    step: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Step', default: 0 })),
  },
  { title: 'ScheduleRange' },
)

export const ScheduleCalendarSchema = t.Object(
  {
    second: t.Optional(
      t.Array(ScheduleRangeSchema, { title: 'Second', default: [{ start: 0, end: 0, step: 0 }] }),
    ),
    minute: t.Optional(
      t.Array(ScheduleRangeSchema, { title: 'Minute', default: [{ start: 0, end: 0, step: 0 }] }),
    ),
    hour: t.Optional(
      t.Array(ScheduleRangeSchema, { title: 'Hour', default: [{ start: 0, end: 0, step: 0 }] }),
    ),
    day_of_month: t.Optional(
      t.Array(ScheduleRangeSchema, {
        title: 'Day Of Month',
        default: [{ start: 1, end: 31, step: 0 }],
      }),
    ),
    month: t.Optional(
      t.Array(ScheduleRangeSchema, { title: 'Month', default: [{ start: 1, end: 12, step: 0 }] }),
    ),
    year: t.Optional(t.Array(ScheduleRangeSchema, { title: 'Year', default: [] })),
    day_of_week: t.Optional(
      t.Array(ScheduleRangeSchema, {
        title: 'Day Of Week',
        default: [{ start: 0, end: 6, step: 0 }],
      }),
    ),
    comment: t.Optional(t.Union([t.String(), t.Null()], { title: 'Comment' })),
  },
  { title: 'ScheduleCalendar' },
)

export const ScheduleIntervalSchema = t.Object(
  {
    every: t.String({ format: 'duration', title: 'Every' }),
    offset: t.Optional(t.Union([t.String({ format: 'duration' }), t.Null()], { title: 'Offset' })),
  },
  { title: 'ScheduleInterval' },
)

export const ScheduleOverlapPolicySchema = t.UnionEnum([1, 2, 3, 4, 5, 6], {
  title: 'ScheduleOverlapPolicy',
  description:
    'Controls what happens when a workflow would be started by a schedule but\none is already running.',
  default: undefined,
})

export const SchedulePolicySchema = t.Object(
  {
    catchup_window_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Catchup Window Seconds',
        description:
          'After a Temporal server is unavailable, amount of time in seconds in the past to execute missed actions.',
        default: 31536000,
      }),
    ),
    overlap: t.Optional(ScheduleOverlapPolicySchema),
    pause_on_failure: t.Optional(
      t.Boolean({
        title: 'Pause On Failure',
        description: 'Whether to pause the schedule after a workflow failure.',
        default: false,
      }),
    ),
  },
  { title: 'SchedulePolicy' },
)

export const PartialScheduleDefinitionSchema = t.Object(
  {
    input: t.Optional(t.Unknown()),
    calendars: t.Optional(
      t.Array(ScheduleCalendarSchema, {
        title: 'Calendars',
        description: 'Calendar-based specification of times.',
      }),
    ),
    intervals: t.Optional(
      t.Array(ScheduleIntervalSchema, {
        title: 'Intervals',
        description: 'Interval-based specification of times.',
      }),
    ),
    cron_expressions: t.Optional(
      t.Array(t.String(), {
        title: 'Cron Expressions',
        description: 'Cron-based specification of times.',
      }),
    ),
    skip: t.Optional(
      t.Array(ScheduleCalendarSchema, {
        title: 'Skip',
        description: 'Set of calendar times to skip.',
      }),
    ),
    start_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start At',
        description: 'Time after which the first action may be run.',
      }),
    ),
    end_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End At',
        description: 'Time after which no more actions will be run.',
      }),
    ),
    jitter: t.Optional(
      t.Union([t.String({ format: 'duration' }), t.Null()], {
        title: 'Jitter',
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      }),
    ),
    time_zone_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Time Zone Name',
        description: 'IANA time zone name, for example ``US/Central``.',
      }),
    ),
    policy: t.Optional(SchedulePolicySchema),
    max_executions: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Executions',
        description:
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
      }),
    ),
  },
  {
    title: 'PartialScheduleDefinition',
    description:
      'Schedule definition for partial updates.\n\nAll fields are optional (inherited from _ScheduleRequestBase). Only explicitly-set\nfields are applied during an update; unset fields preserve the existing schedule values.',
  },
)

export const QueryDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Name of the query' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the query',
      }),
    ),
    input_schema: t.Object(
      {},
      { title: 'Input Schema', description: "Input JSON schema of the query's model" },
    ),
    output_schema: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Output Schema',
        description: "Output JSON schema of the query's model",
      }),
    ),
  },
  { title: 'QueryDefinition' },
)

export const QueryInvocationBodySchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the query to request' }),
    input: t.Optional(
      t.Union([NetworkEncodedInputSchema, t.Object({}), t.Null()], {
        title: 'Input',
        description: 'Input data for the query, matching its schema',
      }),
    ),
  },
  { title: 'QueryInvocationBody' },
)

export const QueryWorkflowResponseSchema = t.Object(
  { query_name: t.String({ title: 'Query Name' }), result: t.Unknown() },
  { title: 'QueryWorkflowResponse' },
)

export const ResetInvocationBodySchema = t.Object(
  {
    event_id: t.Integer({
      maximum: 9007199254740991,
      title: 'Event Id',
      description: 'The event ID to reset the workflow execution to',
    }),
    reason: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Reason',
        description: 'Reason for resetting the workflow execution',
      }),
    ),
    exclude_signals: t.Optional(
      t.Boolean({
        title: 'Exclude Signals',
        description: 'Whether to exclude signals that happened after the reset point',
        default: false,
      }),
    ),
    exclude_updates: t.Optional(
      t.Boolean({
        title: 'Exclude Updates',
        description: 'Whether to exclude updates that happened after the reset point',
        default: false,
      }),
    ),
  },
  { title: 'ResetInvocationBody' },
)

export const ScalarMetricSchema = t.Object(
  { value: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number()], { title: 'Value' }) },
  { title: 'ScalarMetric', description: 'Scalar metric with a single value.' },
)

export const ScheduleDefinitionSchema = t.Object(
  {
    input: t.Unknown(),
    calendars: t.Optional(
      t.Array(ScheduleCalendarSchema, {
        title: 'Calendars',
        description: 'Calendar-based specification of times.',
      }),
    ),
    intervals: t.Optional(
      t.Array(ScheduleIntervalSchema, {
        title: 'Intervals',
        description: 'Interval-based specification of times.',
      }),
    ),
    cron_expressions: t.Optional(
      t.Array(t.String(), {
        title: 'Cron Expressions',
        description: 'Cron-based specification of times.',
      }),
    ),
    skip: t.Optional(
      t.Array(ScheduleCalendarSchema, {
        title: 'Skip',
        description: 'Set of calendar times to skip.',
      }),
    ),
    start_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start At',
        description: 'Time after which the first action may be run.',
      }),
    ),
    end_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End At',
        description: 'Time after which no more actions will be run.',
      }),
    ),
    jitter: t.Optional(
      t.Union([t.String({ format: 'duration' }), t.Null()], {
        title: 'Jitter',
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      }),
    ),
    time_zone_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Time Zone Name',
        description: 'IANA time zone name, for example ``US/Central``.',
      }),
    ),
    policy: t.Optional(SchedulePolicySchema),
    max_executions: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Executions',
        description:
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description: 'Unique identifier for the schedule.',
      }),
    ),
  },
  {
    title: 'ScheduleDefinition',
    description:
      'Specification of the times scheduled actions may occur.\n\nThe times are the union of :py:attr:`calendars`, :py:attr:`intervals`, and\n:py:attr:`cron_expressions` excluding anything in :py:attr:`skip`.\n\nUsed for input where schedule_id is optional (can be provided or auto-generated).',
  },
)

export const ScheduleFutureExecutionSchema = t.Object(
  {
    scheduled_at: t.Date({
      title: 'Scheduled At',
      description: 'Time the execution is scheduled to run.',
    }),
  },
  { title: 'ScheduleFutureExecution' },
)

export const ScheduleRecentExecutionSchema = t.Object(
  {
    scheduled_at: t.Date({
      title: 'Scheduled At',
      description: 'Time the execution was scheduled to run.',
    }),
    started_at: t.Date({ title: 'Started At', description: 'Actual time the execution started.' }),
    execution_id: t.String({
      title: 'Execution Id',
      description: 'ID of the workflow execution that was started.',
    }),
  },
  { title: 'ScheduleRecentExecution' },
)

export const ScheduleDefinitionOutputSchema = t.Object(
  {
    input: t.Unknown(),
    calendars: t.Optional(
      t.Array(ScheduleCalendarSchema, {
        title: 'Calendars',
        description: 'Calendar-based specification of times.',
      }),
    ),
    intervals: t.Optional(
      t.Array(ScheduleIntervalSchema, {
        title: 'Intervals',
        description: 'Interval-based specification of times.',
      }),
    ),
    cron_expressions: t.Optional(
      t.Array(t.String(), {
        title: 'Cron Expressions',
        description: 'Cron-based specification of times.',
      }),
    ),
    skip: t.Optional(
      t.Array(ScheduleCalendarSchema, {
        title: 'Skip',
        description: 'Set of calendar times to skip.',
      }),
    ),
    start_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start At',
        description: 'Time after which the first action may be run.',
      }),
    ),
    end_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End At',
        description: 'Time after which no more actions will be run.',
      }),
    ),
    jitter: t.Optional(
      t.Union([t.String({ format: 'duration' }), t.Null()], {
        title: 'Jitter',
        description:
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
      }),
    ),
    time_zone_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Time Zone Name',
        description: 'IANA time zone name, for example ``US/Central``.',
      }),
    ),
    policy: t.Optional(SchedulePolicySchema),
    schedule_id: t.String({
      title: 'Schedule Id',
      description: 'Unique identifier for the schedule.',
    }),
    remaining_executions: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Remaining Executions',
        description:
          'Remaining workflow executions before this schedule stops triggering automatically. null means unlimited; 0 means the limit has been reached and the schedule is exhausted.',
      }),
    ),
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'Name of the workflow this schedule triggers.',
    }),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'Name of the deployment this schedule targets.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'ID of the user who created the schedule.',
      }),
    ),
    paused: t.Boolean({
      title: 'Paused',
      description: 'Whether the schedule is currently paused.',
    }),
    note: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Note',
        description: 'Human-readable note associated with the current pause or resume state.',
      }),
    ),
    future_executions: t.Optional(
      t.Array(ScheduleFutureExecutionSchema, {
        title: 'Future Executions',
        description: 'Upcoming scheduled executions (10 next executions, earliest first).',
      }),
    ),
    recent_executions: t.Optional(
      t.Array(ScheduleRecentExecutionSchema, {
        title: 'Recent Executions',
        description: 'Most recent scheduled executions (10 most recent, newest last).',
      }),
    ),
  },
  {
    title: 'ScheduleDefinitionOutput',
    description:
      'Output representation of a schedule with required schedule_id.\n\nUsed when returning schedules from the API where schedule_id is always present.',
  },
)

export const SignalDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Name of the signal' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the signal',
      }),
    ),
    input_schema: t.Object(
      {},
      { title: 'Input Schema', description: "Input JSON schema of the signal's model" },
    ),
  },
  { title: 'SignalDefinition' },
)

export const SignalInvocationBodySchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the signal to send' }),
    input: t.Optional(
      t.Union([NetworkEncodedInputSchema, t.Object({}), t.Null()], {
        title: 'Input',
        description: 'Input data for the signal, matching its schema',
      }),
    ),
    call_context: t.Optional(
      t.Union(
        [
          t.Record(
            t.String(),
            t.Union([
              t.Boolean(),
              t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
              t.String({ pattern: '^[A-Za-z0-9._:@/-]{1,256}$' }),
            ]),
            { maxProperties: 16 },
          ),
          t.Null(),
        ],
        {
          title: 'Call Context',
          description:
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        },
      ),
    ),
  },
  { title: 'SignalInvocationBody' },
)

export const SignalWorkflowResponseSchema = t.Object(
  { message: t.Optional(t.String({ title: 'Message', default: 'Signal accepted' })) },
  { title: 'SignalWorkflowResponse' },
)

export const StreamEventSseErrorDataSchema = t.Object(
  { error: t.String({ title: 'Error' }), reason: t.String({ title: 'Reason' }) },
  { title: 'StreamEventSseErrorData' },
)

export const StreamEventWorkflowContextSchema = t.Object(
  {
    namespace: t.String({ title: 'Namespace' }),
    workflow_name: t.String({ title: 'Workflow Name' }),
    workflow_exec_id: t.String({ title: 'Workflow Exec Id' }),
    parent_workflow_exec_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Parent Workflow Exec Id' }),
    ),
    root_workflow_exec_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Root Workflow Exec Id' }),
    ),
  },
  { title: 'StreamEventWorkflowContext' },
)

export const StreamEventSsePayloadSchema = t.Object(
  {
    stream: t.String({ title: 'Stream' }),
    timestamp: t.Optional(t.Date({ title: 'Timestamp' })),
    data: t.Union(
      [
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
      ],
      { title: 'Data' },
    ),
    workflow_context: StreamEventWorkflowContextSchema,
    metadata: t.Optional(t.Object({}, { title: 'Metadata' })),
    broker_sequence: t.Integer({ maximum: 9007199254740991, title: 'Broker Sequence' }),
  },
  { title: 'StreamEventSsePayload' },
)

export const TempoTraceAttributeStringValueSchema = t.Object(
  {
    stringValue: t.String({
      title: 'Stringvalue',
      description: 'The string value of the attribute',
    }),
  },
  { title: 'TempoTraceAttributeStringValue' },
)

export const TempoTraceAttributeIntValueSchema = t.Object(
  { intValue: t.String({ title: 'Intvalue', description: 'The integer value of the attribute' }) },
  { title: 'TempoTraceAttributeIntValue' },
)

export const TempoTraceAttributeDoubleValueSchema = t.Object(
  {
    doubleValue: t.Number({
      title: 'Doublevalue',
      description: 'The floating point value of the attribute',
    }),
  },
  { title: 'TempoTraceAttributeDoubleValue' },
)

export const TempoTraceAttributeBoolValueSchema = t.Object(
  {
    boolValue: t.Boolean({ title: 'Boolvalue', description: 'The boolean value of the attribute' }),
  },
  { title: 'TempoTraceAttributeBoolValue' },
)

export const TempoTraceAttributeArrayElementSchema = t.Object(
  {
    stringValue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Stringvalue',
        description: 'A string element in the array',
      }),
    ),
    intValue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Intvalue',
        description: 'An integer element in the array',
      }),
    ),
    doubleValue: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Doublevalue',
        description: 'A floating point element in the array',
      }),
    ),
    boolValue: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Boolvalue',
        description: 'A boolean element in the array',
      }),
    ),
  },
  { title: 'TempoTraceAttributeArrayElement' },
)

export const TempoTraceAttributeArrayContainerSchema = t.Object(
  {
    values: t.Optional(
      t.Array(TempoTraceAttributeArrayElementSchema, {
        title: 'Values',
        description: 'The values of the array',
      }),
    ),
  },
  { title: 'TempoTraceAttributeArrayContainer' },
)

export const TempoTraceAttributeArrayValueSchema = t.Object(
  { arrayValue: TempoTraceAttributeArrayContainerSchema },
  { title: 'TempoTraceAttributeArrayValue' },
)

export const TempoTraceAttributeSchema = t.Object(
  {
    key: t.String({ title: 'Key', description: 'The key of the attribute' }),
    value: t.Union(
      [
        TempoTraceAttributeStringValueSchema,
        TempoTraceAttributeIntValueSchema,
        TempoTraceAttributeDoubleValueSchema,
        TempoTraceAttributeBoolValueSchema,
        TempoTraceAttributeArrayValueSchema,
      ],
      { title: 'Value', description: 'The value of the attribute' },
    ),
  },
  { title: 'TempoTraceAttribute' },
)

export const TempoTraceResourceSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(TempoTraceAttributeSchema, {
        title: 'Attributes',
        description: 'The attributes of the resource',
      }),
    ),
  },
  { title: 'TempoTraceResource' },
)

export const TempoTraceScopeSchema = t.Object(
  { name: t.String({ title: 'Name', description: 'The name of the span' }) },
  { title: 'TempoTraceScope' },
)

export const TempoTraceScopeKindSchema = t.UnionEnum(
  ['SPAN_KIND_INTERNAL', 'SPAN_KIND_SERVER', 'SPAN_KIND_CLIENT'],
  { title: 'TempoTraceScopeKind', default: undefined },
)

export const TempoTraceEventSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the event' }),
    timeUnixNano: t.String({
      title: 'Timeunixnano',
      description: 'The time of the event in Unix nano',
    }),
    attributes: t.Optional(
      t.Array(TempoTraceAttributeSchema, {
        title: 'Attributes',
        description: 'The attributes of the event',
      }),
    ),
  },
  { title: 'TempoTraceEvent' },
)

export const TempoTraceSpanSchema = t.Object(
  {
    traceId: t.String({ title: 'Traceid', description: 'The trace ID of the scope' }),
    spanId: t.String({ title: 'Spanid', description: 'The span ID of the scope' }),
    parentSpanId: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parentspanid',
        description: 'The parent span ID of the scope',
      }),
    ),
    name: t.String({ title: 'Name', description: 'The name of the scope' }),
    kind: TempoTraceScopeKindSchema,
    startTimeUnixNano: t.String({
      title: 'Starttimeunixnano',
      description: 'The start time of the scope in Unix nano',
    }),
    endTimeUnixNano: t.String({
      title: 'Endtimeunixnano',
      description: 'The end time of the scope in Unix nano',
    }),
    attributes: t.Optional(
      t.Array(TempoTraceAttributeSchema, {
        title: 'Attributes',
        description: 'The attributes of the scope',
      }),
    ),
    events: t.Optional(
      t.Array(TempoTraceEventSchema, { title: 'Events', description: 'The events of the scope' }),
    ),
  },
  { title: 'TempoTraceSpan' },
)

export const TempoTraceScopeSpanSchema = t.Object(
  {
    scope: TempoTraceScopeSchema,
    spans: t.Optional(
      t.Array(TempoTraceSpanSchema, { title: 'Spans', description: 'The spans of the scope' }),
    ),
  },
  { title: 'TempoTraceScopeSpan' },
)

export const TempoTraceBatchSchema = t.Object(
  {
    resource: TempoTraceResourceSchema,
    scopeSpans: t.Optional(
      t.Array(TempoTraceScopeSpanSchema, {
        title: 'Scopespans',
        description: 'The spans of the scope',
      }),
    ),
  },
  { title: 'TempoTraceBatch' },
)

export const TempoGetTraceResponseSchema = t.Object(
  {
    batches: t.Optional(
      t.Array(TempoTraceBatchSchema, { title: 'Batches', description: 'The batches of the trace' }),
    ),
  },
  {
    title: 'TempoGetTraceResponse',
    description:
      'Trace response in OpenTelemetry format.\n\nThis is the unified trace format used across all trace providers (Tempo, ClickHouse, etc.).\nRegardless of the underlying backend, all trace data is normalized to this Tempo-compatible\nOpenTelemetry format to ensure consistency in the API response structure.',
  },
)

export const TimeSeriesMetricSchema = t.Object(
  {
    value: t.Array(
      t.Tuple([
        t.Integer({ maximum: 9007199254740991 }),
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number()]),
      ]),
      { title: 'Value' },
    ),
  },
  { title: 'TimeSeriesMetric', description: 'Time-series metric with timestamp-value pairs.' },
)

export const UpdateDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Name of the update' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the update',
      }),
    ),
    input_schema: t.Object(
      {},
      { title: 'Input Schema', description: "Input JSON schema of the update's model" },
    ),
    output_schema: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Output Schema',
        description: "Output JSON schema of the update's model",
      }),
    ),
  },
  { title: 'UpdateDefinition' },
)

export const WorkflowsWorkerSpecUpdateSchema = t.Object(
  {
    github_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Github Url',
        description:
          "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
      }),
    ),
    repository_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Repository Url',
        description:
          "Rebuild the worker from this repository, on GitHub or the git server, dropping 'archive_id'.",
      }),
    ),
    revision: t.Optional(t.Union([t.String(), t.Null()], { title: 'Revision' })),
    archive_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Archive Id',
        description:
          "Rebuild the worker from this archive, dropping 'repository_url' and 'revision'. Sending 'repository_url' instead moves it back to a repository.",
      }),
    ),
    backend_spec: t.Optional(
      t.Union([DeploymentMistralCloudBackendSpecSchema, t.Null()], {
        description: 'Backend-specific configuration for the Mistral Cloud backend.',
      }),
    ),
    requested_roles: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Requested Roles',
        description:
          'The complete workspace-role set after the update, beyond `workflow_executor`. Replaces the current roles; omit it to leave them unchanged, send an empty list to drop all extras. Granted only if the deploying user holds them.',
      }),
    ),
  },
  { title: 'WorkflowsWorkerSpecUpdate' },
)

export const UpdateDeploymentRequestSchema = t.Object(
  {
    spec: t.Optional(t.Union([WorkflowsWorkerSpecUpdateSchema, t.Null()])),
    resources: t.Optional(t.Union([DeploymentResourceConfigUpdateSchema, t.Null()])),
  },
  { title: 'UpdateDeploymentRequest' },
)

export const UpdateInvocationBodySchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the update to request' }),
    input: t.Optional(
      t.Union([NetworkEncodedInputSchema, t.Object({}), t.Null()], {
        title: 'Input',
        description: 'Input data for the update, matching its schema',
      }),
    ),
    call_context: t.Optional(
      t.Union(
        [
          t.Record(
            t.String(),
            t.Union([
              t.Boolean(),
              t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
              t.String({ pattern: '^[A-Za-z0-9._:@/-]{1,256}$' }),
            ]),
            { maxProperties: 16 },
          ),
          t.Null(),
        ],
        {
          title: 'Call Context',
          description:
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        },
      ),
    ),
  },
  { title: 'UpdateInvocationBody' },
)

export const UpdateWorkflowResponseSchema = t.Object(
  { update_name: t.String({ title: 'Update Name' }), result: t.Unknown() },
  { title: 'UpdateWorkflowResponse' },
)

export const WorkflowTypeSchema = t.Literal('code', { title: 'WorkflowType' })

export const WorkflowSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id', description: 'Unique identifier of the workflow' }),
    name: t.String({ title: 'Name', description: 'Name of the workflow' }),
    display_name: t.String({ title: 'Display Name', description: 'Display name of the workflow' }),
    type: WorkflowTypeSchema,
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the workflow',
      }),
    ),
    customer_id: t.String({
      format: 'uuid',
      title: 'Customer Id',
      description: 'Customer ID of the workflow',
    }),
    workspace_id: t.String({
      format: 'uuid',
      title: 'Workspace Id',
      description: 'Workspace ID of the workflow',
    }),
    shared_namespace: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Shared Namespace',
        description: "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
      }),
    ),
    available_in_chat_assistant: t.Optional(
      t.Boolean({
        title: 'Available In Chat Assistant',
        description: 'Whether the workflow is available in chat assistant',
        default: false,
      }),
    ),
    is_technical: t.Optional(
      t.Boolean({
        title: 'Is Technical',
        description: 'Whether the workflow is technical (e.g. SDK-managed)',
        default: false,
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        title: 'Archived',
        description: 'Whether the workflow is archived',
        default: false,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { title: 'Tags', description: 'Tags for filtering and discovery' }),
    ),
  },
  { title: 'Workflow' },
)

export const WorkflowArchiveResponseSchema = t.Object(
  { workflow: WorkflowSchema },
  { title: 'WorkflowArchiveResponse' },
)

export const WorkflowMetadataSchema = t.Object(
  {
    shared_namespace: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Shared Namespace',
        description: 'Namespace for shared workflows, None if user-owned',
      }),
    ),
  },
  { title: 'WorkflowMetadata' },
)

export const WorkflowBasicDefinitionSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name', description: 'The name of the workflow' }),
    display_name: t.String({
      title: 'Display Name',
      description: 'The display name of the workflow',
    }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'A description of the workflow',
      }),
    ),
    metadata: t.Optional(WorkflowMetadataSchema),
    archived: t.Boolean({ title: 'Archived', description: 'Whether the workflow is archived' }),
    tags: t.Optional(t.Array(t.String(), { title: 'Tags', description: 'Workflow tags' })),
  },
  { title: 'WorkflowBasicDefinition' },
)

export const WorkflowBulkArchiveRequestSchema = t.Object(
  {
    workflow_ids: t.Array(t.String({ format: 'uuid' }), {
      maxItems: 100,
      title: 'Workflow Ids',
      description: 'List of workflow IDs to archive',
    }),
  },
  { title: 'WorkflowBulkArchiveRequest' },
)

export const WorkflowBulkErrorSchema = t.Object(
  {
    workflow_id: t.String({
      format: 'uuid',
      title: 'Workflow Id',
      description: 'The requested workflow ID',
    }),
    workflow: t.Optional(
      t.Union([WorkflowSchema, t.Null()], { description: 'The workflow, if found' }),
    ),
    message: t.String({
      title: 'Message',
      description: 'Error message describing why the operation failed',
    }),
  },
  { title: 'WorkflowBulkError' },
)

export const WorkflowBulkArchiveResponseSchema = t.Object(
  {
    archived: t.Array(WorkflowSchema, {
      title: 'Archived',
      description: 'Workflows that were successfully archived or were already archived',
    }),
    errored: t.Optional(
      t.Array(WorkflowBulkErrorSchema, {
        title: 'Errored',
        description: 'Workflows that could not be archived and the corresponding error messages',
      }),
    ),
  },
  { title: 'WorkflowBulkArchiveResponse' },
)

export const WorkflowBulkUnarchiveRequestSchema = t.Object(
  {
    workflow_ids: t.Array(t.String({ format: 'uuid' }), {
      maxItems: 100,
      title: 'Workflow Ids',
      description: 'List of workflow IDs to unarchive',
    }),
  },
  { title: 'WorkflowBulkUnarchiveRequest' },
)

export const WorkflowBulkUnarchiveResponseSchema = t.Object(
  {
    unarchived: t.Array(WorkflowSchema, {
      title: 'Unarchived',
      description: 'Workflows that were successfully unarchived or were already unarchived',
    }),
    errored: t.Optional(
      t.Array(WorkflowBulkErrorSchema, {
        title: 'Errored',
        description: 'Workflows that could not be unarchived and the corresponding error messages',
      }),
    ),
  },
  { title: 'WorkflowBulkUnarchiveResponse' },
)

export const WorkflowCodeDefinitionSchema = t.Object(
  {
    input_schema: t.Object(
      {},
      { title: 'Input Schema', description: "Input schema of the workflow's run method" },
    ),
    output_schema: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Output Schema',
        description: "Output schema of the workflow's run method",
      }),
    ),
    signals: t.Optional(
      t.Array(SignalDefinitionSchema, {
        title: 'Signals',
        description: 'Signal handlers defined by the workflow',
      }),
    ),
    queries: t.Optional(
      t.Array(QueryDefinitionSchema, {
        title: 'Queries',
        description: 'Query handlers defined by the workflow',
      }),
    ),
    updates: t.Optional(
      t.Array(UpdateDefinitionSchema, {
        title: 'Updates',
        description: 'Update handlers defined by the workflow',
      }),
    ),
    enforce_determinism: t.Optional(
      t.Boolean({
        title: 'Enforce Determinism',
        description: 'Whether the workflow enforces deterministic execution',
        default: false,
      }),
    ),
    on_behalf_of: t.Optional(
      t.Boolean({
        title: 'On Behalf Of',
        description: "Whether the workflow must run associated to a user's identity",
        default: false,
      }),
    ),
    execution_timeout: t.Optional(
      t.Number({
        title: 'Execution Timeout',
        description: 'Maximum total execution time including retries and continue-as-new',
      }),
    ),
    plugin_metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Plugin Metadata',
        description: 'Plugin-specific metadata (e.g. connector declarations)',
      }),
    ),
  },
  { title: 'WorkflowCodeDefinition' },
)

export const WorkflowEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'WorkflowEventType', default: undefined },
)

export const WorkflowExecutionStatusSchema = t.UnionEnum(
  [
    'RUNNING',
    'COMPLETED',
    'FAILED',
    'CANCELED',
    'TERMINATED',
    'CONTINUED_AS_NEW',
    'TIMED_OUT',
    'RETRYING_AFTER_ERROR',
  ],
  { title: 'WorkflowExecutionStatus', default: undefined },
)

export const WorkflowExecutionWithoutResultResponseSchema = t.Object(
  {
    workflow_name: t.String({ title: 'Workflow Name', description: 'The name of the workflow' }),
    workflow_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Id',
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: t.String({
      title: 'Execution Id',
      description: 'The ID of the workflow execution',
    }),
    parent_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Execution Id',
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: t.String({
      title: 'Root Execution Id',
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id',
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: t.Union([WorkflowExecutionStatusSchema, t.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the workflow execution',
    }),
    end_time: t.Union([t.Date(), t.Null()], {
      title: 'End Time',
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Duration Ms',
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
  },
  { title: 'WorkflowExecutionWithoutResultResponse' },
)

export const WorkflowExecutionListResponseSchema = t.Object(
  {
    executions: t.Array(WorkflowExecutionWithoutResultResponseSchema, {
      title: 'Executions',
      description: 'A list of workflow executions',
    }),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description:
          'Token to use for fetching the next page of results. Null if this is the last page.',
      }),
    ),
  },
  {
    title: 'WorkflowExecutionListResponse',
    description:
      'Deprecated: use WorkflowRunListResponse instead. Will be removed in the next major version.',
  },
)

export const WorkflowExecutionTraceSummaryAttributesValuesSchema = t.Union([
  t.String(),
  t.Integer({ maximum: 9007199254740991 }),
  t.Number(),
  t.Boolean(),
  t.Array(t.Unknown()),
  t.Null(),
])

export const WorkflowExecutionProgressTraceEventSchema = t.Object(
  {
    type: t.Optional(EventTypeSchema),
    name: t.String({ title: 'Name', description: 'Name of the event' }),
    id: t.String({ title: 'Id', description: 'The ID of the event' }),
    timestamp_unix_nano: t.Integer({
      maximum: 9007199254740991,
      title: 'Timestamp Unix Nano',
      description: 'The timestamp of the event in nanoseconds since the Unix epoch',
    }),
    attributes: t.Record(t.String(), WorkflowExecutionTraceSummaryAttributesValuesSchema, {
      title: 'Attributes',
      description: 'The attributes of the event',
    }),
    internal: t.Optional(
      t.Boolean({
        title: 'Internal',
        description: 'Whether the event is internal',
        default: false,
      }),
    ),
    status: t.Optional(EventProgressStatusSchema),
    start_time_unix_ms: t.Integer({
      maximum: 9007199254740991,
      title: 'Start Time Unix Ms',
      description: 'The start time of the event in milliseconds since the Unix epoch',
    }),
    end_time_unix_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'End Time Unix Ms',
        description: 'The end time of the event in milliseconds since the Unix epoch',
      }),
    ),
    error: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Error', description: 'The error message, if any' }),
    ),
  },
  { title: 'WorkflowExecutionProgressTraceEvent' },
)

export const WorkflowExecutionRequestSchema = t.Object(
  {
    execution_id: t.Optional(
      t.Union([t.String({ maxLength: 256 }), t.Null()], {
        title: 'Execution Id',
        description:
          'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
      }),
    ),
    input: t.Optional(
      t.Union([t.Object({}), t.Object({}), t.Null()], {
        title: 'Input',
        description:
          "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
      }),
    ),
    wait_for_result: t.Optional(
      t.Boolean({
        title: 'Wait For Result',
        description: 'If true, wait for the workflow to complete and return the result directly.',
        default: false,
      }),
    ),
    timeout_seconds: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Timeout Seconds',
        description: 'Maximum time to wait for completion when wait_for_result is true.',
      }),
    ),
    custom_tracing_attributes: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Custom Tracing Attributes' }),
    ),
    force_new_trace: t.Optional(
      t.Boolean({
        title: 'Force New Trace',
        description:
          "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
        default: false,
      }),
    ),
    traceparent: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Traceparent',
        description:
          "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
      }),
    ),
    extensions: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Extensions',
        description:
          'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
      }),
    ),
    call_context: t.Optional(
      t.Union(
        [
          t.Record(
            t.String(),
            t.Union([
              t.Boolean(),
              t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
              t.String({ pattern: '^[A-Za-z0-9._:@/-]{1,256}$' }),
            ]),
            { maxProperties: 16 },
          ),
          t.Null(),
        ],
        {
          title: 'Call Context',
          description:
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        },
      ),
    ),
    task_queue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Queue',
        description: 'Deprecated. Use deployment_name instead.',
        deprecated: true,
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'Name of the deployment to route this execution to',
      }),
    ),
  },
  { title: 'WorkflowExecutionRequest' },
)

export const WorkflowExecutionResponseSchema = t.Object(
  {
    workflow_name: t.String({ title: 'Workflow Name', description: 'The name of the workflow' }),
    workflow_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Id',
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: t.String({
      title: 'Execution Id',
      description: 'The ID of the workflow execution',
    }),
    parent_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Execution Id',
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: t.String({
      title: 'Root Execution Id',
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id',
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: t.Union([WorkflowExecutionStatusSchema, t.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the workflow execution',
    }),
    end_time: t.Union([t.Date(), t.Null()], {
      title: 'End Time',
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Duration Ms',
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: t.Union([t.Unknown(), t.Null()], {
      title: 'Result',
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()], {
        title: 'Search Keys',
        description:
          "The execution's search keys (metadata), if requested via include_search_keys.",
      }),
    ),
  },
  { title: 'WorkflowExecutionResponse' },
)

export const WorkflowExecutionSyncResponseSchema = t.Object(
  {
    workflow_name: t.String({
      title: 'Workflow Name',
      description: 'Name of the workflow that was executed',
    }),
    execution_id: t.String({ title: 'Execution Id', description: 'ID of the workflow execution' }),
    result: t.Unknown(),
  },
  {
    title: 'WorkflowExecutionSyncResponse',
    description: 'Response model for synchronous workflow execution',
  },
)

export const WorkflowExecutionTraceEventSchema = t.Object(
  {
    type: t.Optional(EventTypeSchema),
    name: t.String({ title: 'Name', description: 'Name of the event' }),
    id: t.String({ title: 'Id', description: 'The ID of the event' }),
    timestamp_unix_nano: t.Integer({
      maximum: 9007199254740991,
      title: 'Timestamp Unix Nano',
      description: 'The timestamp of the event in nanoseconds since the Unix epoch',
    }),
    attributes: t.Record(t.String(), WorkflowExecutionTraceSummaryAttributesValuesSchema, {
      title: 'Attributes',
      description: 'The attributes of the event',
    }),
    internal: t.Optional(
      t.Boolean({
        title: 'Internal',
        description: 'Whether the event is internal',
        default: false,
      }),
    ),
  },
  { title: 'WorkflowExecutionTraceEvent' },
)

export const WorkflowExecutionTraceEventsResponseSchema = t.Object(
  {
    workflow_name: t.String({ title: 'Workflow Name', description: 'The name of the workflow' }),
    workflow_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Id',
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: t.String({
      title: 'Execution Id',
      description: 'The ID of the workflow execution',
    }),
    parent_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Execution Id',
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: t.String({
      title: 'Root Execution Id',
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id',
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: t.Union([WorkflowExecutionStatusSchema, t.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the workflow execution',
    }),
    end_time: t.Union([t.Date(), t.Null()], {
      title: 'End Time',
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Duration Ms',
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: t.Union([t.Unknown(), t.Null()], {
      title: 'Result',
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()], {
        title: 'Search Keys',
        description:
          "The execution's search keys (metadata), if requested via include_search_keys.",
      }),
    ),
    events: t.Optional(
      t.Array(
        t.Union([WorkflowExecutionTraceEventSchema, WorkflowExecutionProgressTraceEventSchema]),
        { title: 'Events', description: 'The events of the workflow execution' },
      ),
    ),
  },
  { title: 'WorkflowExecutionTraceEventsResponse' },
)

export const WorkflowExecutionTraceOTelResponseSchema = t.Object(
  {
    workflow_name: t.String({ title: 'Workflow Name', description: 'The name of the workflow' }),
    workflow_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Id',
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: t.String({
      title: 'Execution Id',
      description: 'The ID of the workflow execution',
    }),
    parent_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Execution Id',
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: t.String({
      title: 'Root Execution Id',
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id',
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: t.Union([WorkflowExecutionStatusSchema, t.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the workflow execution',
    }),
    end_time: t.Union([t.Date(), t.Null()], {
      title: 'End Time',
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Duration Ms',
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: t.Union([t.Unknown(), t.Null()], {
      title: 'Result',
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()], {
        title: 'Search Keys',
        description:
          "The execution's search keys (metadata), if requested via include_search_keys.",
      }),
    ),
    data_source: t.String({ title: 'Data Source', description: 'The data source of the trace' }),
    otel_trace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Otel Trace Id',
        description: 'The ID of the trace',
      }),
    ),
    otel_trace_data: t.Optional(
      t.Union([TempoGetTraceResponseSchema, t.Null()], {
        description: 'The raw OpenTelemetry trace data',
      }),
    ),
  },
  { title: 'WorkflowExecutionTraceOTelResponse' },
)

export const WorkflowExecutionTraceSummarySpanSchema = t.Recursive((Self) =>
  t.Object(
    {
      span_id: t.String({ title: 'Span Id', description: 'The ID of the span' }),
      name: t.String({ title: 'Name', description: 'The name of the span' }),
      start_time_unix_nano: t.Integer({
        maximum: 9007199254740991,
        title: 'Start Time Unix Nano',
        description: 'The start time of the span in nanoseconds since the Unix epoch',
      }),
      end_time_unix_nano: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'End Time Unix Nano',
        description: 'The end time of the span in nanoseconds since the Unix epoch',
      }),
      attributes: t.Record(t.String(), WorkflowExecutionTraceSummaryAttributesValuesSchema, {
        title: 'Attributes',
        description: 'The attributes of the span',
      }),
      events: t.Array(WorkflowExecutionTraceEventSchema, {
        title: 'Events',
        description: 'The events of the span',
      }),
      children: t.Optional(
        t.Array(Self, { title: 'Children', description: 'The child spans of the span' }),
      ),
    },
    { title: 'WorkflowExecutionTraceSummarySpan' },
  ),
)

export const WorkflowExecutionTraceSummaryResponseSchema = t.Object(
  {
    workflow_name: t.String({ title: 'Workflow Name', description: 'The name of the workflow' }),
    workflow_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Id',
        description: 'The ID of the workflow',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'The name of the deployment that ran this execution',
      }),
    ),
    execution_id: t.String({
      title: 'Execution Id',
      description: 'The ID of the workflow execution',
    }),
    parent_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Execution Id',
        description: 'The parent execution ID of the workflow execution',
      }),
    ),
    root_execution_id: t.String({
      title: 'Root Execution Id',
      description: 'The root execution ID of the workflow execution',
    }),
    run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id',
        description: 'The unique run identifier (database UUID)',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: 'The ID of the user who triggered the execution',
      }),
    ),
    status: t.Union([WorkflowExecutionStatusSchema, t.Null()], {
      description: 'The status of the workflow execution',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the workflow execution',
    }),
    end_time: t.Union([t.Date(), t.Null()], {
      title: 'End Time',
      description: 'The end time of the workflow execution, if available',
    }),
    total_duration_ms: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Duration Ms',
        description: 'The total duration of the trace in milliseconds',
      }),
    ),
    result: t.Union([t.Unknown(), t.Null()], {
      title: 'Result',
      description: 'The result of the workflow execution, if available',
    }),
    search_keys: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()], {
        title: 'Search Keys',
        description:
          "The execution's search keys (metadata), if requested via include_search_keys.",
      }),
    ),
    span_tree: t.Optional(
      t.Union([WorkflowExecutionTraceSummarySpanSchema, t.Null()], {
        description: 'The root span of the trace',
      }),
    ),
  },
  { title: 'WorkflowExecutionTraceSummaryResponse' },
)

export const WorkflowWithWorkerStatusSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id', description: 'Unique identifier of the workflow' }),
    name: t.String({ title: 'Name', description: 'Name of the workflow' }),
    display_name: t.String({ title: 'Display Name', description: 'Display name of the workflow' }),
    type: WorkflowTypeSchema,
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'Description of the workflow',
      }),
    ),
    customer_id: t.String({
      format: 'uuid',
      title: 'Customer Id',
      description: 'Customer ID of the workflow',
    }),
    workspace_id: t.String({
      format: 'uuid',
      title: 'Workspace Id',
      description: 'Workspace ID of the workflow',
    }),
    shared_namespace: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Shared Namespace',
        description: "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
      }),
    ),
    available_in_chat_assistant: t.Optional(
      t.Boolean({
        title: 'Available In Chat Assistant',
        description: 'Whether the workflow is available in chat assistant',
        default: false,
      }),
    ),
    is_technical: t.Optional(
      t.Boolean({
        title: 'Is Technical',
        description: 'Whether the workflow is technical (e.g. SDK-managed)',
        default: false,
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        title: 'Archived',
        description: 'Whether the workflow is archived',
        default: false,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { title: 'Tags', description: 'Tags for filtering and discovery' }),
    ),
    active: t.Boolean({ title: 'Active', description: 'Whether the workflow is active' }),
  },
  { title: 'WorkflowWithWorkerStatus' },
)

export const WorkflowGetResponseSchema = t.Object(
  { workflow: WorkflowWithWorkerStatusSchema },
  { title: 'WorkflowGetResponse' },
)

export const WorkflowListResponseSchema = t.Object(
  {
    workflows: t.Array(WorkflowBasicDefinitionSchema, {
      title: 'Workflows',
      description: 'A list of workflows',
    }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'WorkflowListResponse' },
)

export const WorkflowMetricsSchema = t.Object(
  {
    execution_count: ScalarMetricSchema,
    success_count: ScalarMetricSchema,
    error_count: ScalarMetricSchema,
    average_latency_ms: ScalarMetricSchema,
    latency_over_time: TimeSeriesMetricSchema,
    retry_rate: ScalarMetricSchema,
  },
  {
    title: 'WorkflowMetrics',
    description:
      'Complete metrics for a specific workflow.\n\nThis type combines all metric categories.',
  },
)

export const WorkflowRegistrationSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      title: 'Id',
      description: 'Unique identifier of the workflow registration',
    }),
    deployment_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Deployment Id',
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    task_queue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Queue',
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    definition: WorkflowCodeDefinitionSchema,
    workflow_id: t.String({
      format: 'uuid',
      title: 'Workflow Id',
      description: 'Workflow ID of the workflow',
    }),
    workflow: t.Optional(
      t.Union([WorkflowSchema, t.Null()], { description: 'Workflow of the workflow registration' }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'Name of the deployment this registration belongs to',
      }),
    ),
    compatible_with_chat_assistant: t.Optional(
      t.Boolean({
        title: 'Compatible With Chat Assistant',
        description: 'Whether the workflow is compatible with chat assistant',
        default: false,
      }),
    ),
  },
  { title: 'WorkflowRegistration' },
)

export const WorkflowRegistrationWithWorkerStatusSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      title: 'Id',
      description: 'Unique identifier of the workflow registration',
    }),
    deployment_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Deployment Id',
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    task_queue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Queue',
        description:
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        deprecated: true,
      }),
    ),
    definition: WorkflowCodeDefinitionSchema,
    workflow_id: t.String({
      format: 'uuid',
      title: 'Workflow Id',
      description: 'Workflow ID of the workflow',
    }),
    workflow: t.Optional(
      t.Union([WorkflowSchema, t.Null()], { description: 'Workflow of the workflow registration' }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'Name of the deployment this registration belongs to',
      }),
    ),
    compatible_with_chat_assistant: t.Optional(
      t.Boolean({
        title: 'Compatible With Chat Assistant',
        description: 'Whether the workflow is compatible with chat assistant',
        default: false,
      }),
    ),
    active: t.Boolean({
      title: 'Active',
      description: 'Whether the workflow registration is active',
    }),
  },
  { title: 'WorkflowRegistrationWithWorkerStatus' },
)

export const WorkflowRegistrationGetResponseSchema = t.Object(
  {
    workflow_registration: WorkflowRegistrationWithWorkerStatusSchema,
    workflow_version: t.Readonly(WorkflowRegistrationWithWorkerStatusSchema),
  },
  { title: 'WorkflowRegistrationGetResponse' },
)

export const WorkflowRegistrationListResponseSchema = t.Object(
  {
    workflow_registrations: t.Array(WorkflowRegistrationSchema, {
      title: 'Workflow Registrations',
      description: 'A list of workflow registrations',
    }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
    workflow_versions: t.Readonly(
      t.Array(WorkflowRegistrationSchema, {
        title: 'Workflow Versions',
        description: 'Deprecated: use workflow_registrations',
        readOnly: true,
      }),
    ),
  },
  { title: 'WorkflowRegistrationListResponse' },
)

export const WorkflowScheduleListResponseSchema = t.Object(
  {
    schedules: t.Array(ScheduleDefinitionOutputSchema, {
      title: 'Schedules',
      description: 'A list of workflow schedules',
    }),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description: 'Token for the next page of results',
      }),
    ),
  },
  { title: 'WorkflowScheduleListResponse' },
)

export const WorkflowSchedulePauseRequestSchema = t.Object(
  {
    note: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Note',
        description: 'Optional note recorded in Temporal when pausing or resuming a schedule',
      }),
    ),
  },
  { title: 'WorkflowSchedulePauseRequest' },
)

export const WorkflowScheduleRequestSchema = t.Object(
  {
    schedule: ScheduleDefinitionSchema,
    workflow_registration_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Registration Id',
        description: 'The ID of the workflow registration to schedule',
      }),
    ),
    workflow_version_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Version Id',
        description: 'Deprecated: use workflow_registration_id',
      }),
    ),
    workflow_identifier: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Identifier',
        description: 'The name or ID of the workflow to schedule',
      }),
    ),
    workflow_task_queue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Task Queue',
        description: 'Deprecated. Use deployment_name instead.',
        deprecated: true,
      }),
    ),
    schedule_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Schedule Id',
        description:
          'Allows you to specify a custom schedule ID. If not provided, a random ID will be generated.',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'Name of the deployment to route this schedule to',
      }),
    ),
  },
  { title: 'WorkflowScheduleRequest' },
)

export const WorkflowScheduleResponseSchema = t.Object(
  { schedule_id: t.String({ title: 'Schedule Id', description: 'The ID of the schedule' }) },
  { title: 'WorkflowScheduleResponse' },
)

export const WorkflowScheduleTriggerRequestSchema = t.Object(
  {
    overlap: t.Optional(
      t.Union([ScheduleOverlapPolicySchema, t.Null()], {
        description: 'Optional overlap policy override to use for the immediate trigger.',
      }),
    ),
  },
  { title: 'WorkflowScheduleTriggerRequest' },
)

export const WorkflowScheduleUpdateRequestSchema = t.Object(
  { schedule: PartialScheduleDefinitionSchema },
  { title: 'WorkflowScheduleUpdateRequest' },
)

export const WorkflowTagsAddRequestSchema = t.Object(
  {
    tags: t.Array(t.String(), {
      title: 'Tags',
      description: 'Tags to add to the workflow. Existing tags are kept.',
    }),
  },
  { title: 'WorkflowTagsAddRequest' },
)

export const WorkflowUnarchiveResponseSchema = t.Object(
  { workflow: WorkflowSchema },
  { title: 'WorkflowUnarchiveResponse' },
)

export const WorkflowUpdateRequestSchema = t.Object(
  {
    display_name: t.Optional(
      t.Union([t.String({ maxLength: 128 }), t.Null()], {
        title: 'Display Name',
        description: 'New display name value',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'New description value',
      }),
    ),
    available_in_chat_assistant: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Available In Chat Assistant',
        description: 'Whether to make the workflow available in the chat assistant',
      }),
    ),
    tags: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tags',
        description: 'New tags. Replaces the existing tag list.',
      }),
    ),
  },
  { title: 'WorkflowUpdateRequest' },
)

export const WorkflowUpdateResponseSchema = t.Object(
  { workflow: WorkflowSchema },
  { title: 'WorkflowUpdateResponse' },
)

export const StreamErrorSchema = t.Object(
  { error: t.String({ title: 'Error' }), reason: t.String({ title: 'Reason' }) },
  { title: 'StreamError' },
)

export const AcceptedDocumentResponseSchema = t.Object(
  {
    status: t.Optional(t.Literal('accepted', { title: 'Status', default: 'accepted' })),
    position: t.Integer({ maximum: 9007199254740991, title: 'Position' }),
    document_id: t.String({ title: 'Document Id' }),
    chunk_count: t.Integer({ maximum: 9007199254740991, title: 'Chunk Count' }),
  },
  { title: 'AcceptedDocumentResponse' },
)

export const EqualSchema = t.Object(
  {
    type: t.Optional(t.Literal('equal', { title: 'Type', default: 'equal' })),
    field: t.String({ title: 'Field' }),
    value: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Date(), t.String()], {
      title: 'Value',
    }),
  },
  { title: 'Equal', description: 'Field equals a scalar value.' },
)

export const RangeSchema = t.Object(
  {
    type: t.Optional(t.Literal('range', { title: 'Type', default: 'range' })),
    field: t.String({ title: 'Field' }),
    gt: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Date(), t.Null()], {
        title: 'Gt',
      }),
    ),
    gte: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Date(), t.Null()], {
        title: 'Gte',
      }),
    ),
    lt: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Date(), t.Null()], {
        title: 'Lt',
      }),
    ),
    lte: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Date(), t.Null()], {
        title: 'Lte',
      }),
    ),
  },
  {
    title: 'Range',
    description: 'Check that the given field falls in a range.\n\nRequires at least one operator.',
  },
)

export const InSchema = t.Object(
  {
    type: t.Optional(t.Literal('in', { title: 'Type', default: 'in' })),
    field: t.String({ title: 'Field' }),
    values: t.Array(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Date(), t.String()]),
      { title: 'Values' },
    ),
  },
  { title: 'In', description: 'Field is one of a set of values.' },
)

const NotModule = t.Module({
  Not: t.Object(
    {
      type: t.Optional(t.Literal('not', { title: 'Type', default: 'not' })),
      match: t.Union(
        [t.Ref('And'), t.Ref('Or'), t.Ref('Not'), EqualSchema, RangeSchema, InSchema],
        { title: 'Match' },
      ),
    },
    { title: 'Not', description: 'Negate a filter: rows must not match.' },
  ),
  Or: t.Object(
    {
      type: t.Optional(t.Literal('or', { title: 'Type', default: 'or' })),
      matches: t.Array(
        t.Union([t.Ref('And'), t.Ref('Or'), t.Ref('Not'), EqualSchema, RangeSchema, InSchema]),
        { title: 'Matches' },
      ),
    },
    { title: 'Or', description: 'Disjunction: rows must match at least one sub-filter.' },
  ),
  And: t.Object(
    {
      type: t.Optional(t.Literal('and', { title: 'Type', default: 'and' })),
      matches: t.Array(
        t.Union([t.Ref('And'), t.Ref('Or'), t.Ref('Not'), EqualSchema, RangeSchema, InSchema]),
        { title: 'Matches' },
      ),
    },
    { title: 'And', description: 'Conjunction: rows must match every sub-filter.' },
  ),
})

export const NotSchema = NotModule.Import('Not')

export const OrSchema = NotModule.Import('Or')

export const AndSchema = NotModule.Import('And')

export const BoolArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('bool[]', { title: 'Type', default: 'bool[]' })),
  },
  { additionalProperties: false, title: 'BoolArrayFieldDefinition' },
)

export const BoolFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('bool', { title: 'Type', default: 'bool' })),
  },
  { additionalProperties: false, title: 'BoolFieldDefinition' },
)

export const CreateIngestionPipelineConfigurationRequestSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    pipeline_composition: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Pipeline Composition' }),
    ),
  },
  { title: 'CreateIngestionPipelineConfigurationRequest' },
)

export const TextFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: true })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('text', { title: 'Type', default: 'text' })),
  },
  { additionalProperties: false, title: 'TextFieldDefinition' },
)

export const KeywordFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: true })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('keyword', { title: 'Type', default: 'keyword' })),
  },
  { additionalProperties: false, title: 'KeywordFieldDefinition' },
)

export const IntFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('int', { title: 'Type', default: 'int' })),
  },
  { additionalProperties: false, title: 'IntFieldDefinition' },
)

export const LongFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('long', { title: 'Type', default: 'long' })),
  },
  { additionalProperties: false, title: 'LongFieldDefinition' },
)

export const FloatFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('float', { title: 'Type', default: 'float' })),
  },
  { additionalProperties: false, title: 'FloatFieldDefinition' },
)

export const TimestampFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('timestamp', { title: 'Type', default: 'timestamp' })),
  },
  { additionalProperties: false, title: 'TimestampFieldDefinition' },
)

export const JsonFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('json', { title: 'Type', default: 'json' })),
  },
  { additionalProperties: false, title: 'JsonFieldDefinition' },
)

export const DenseVectorFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: true })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('dense_vector', { title: 'Type', default: 'dense_vector' })),
  },
  { additionalProperties: false, title: 'DenseVectorFieldDefinition' },
)

export const TextArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('text[]', { title: 'Type', default: 'text[]' })),
  },
  { additionalProperties: false, title: 'TextArrayFieldDefinition' },
)

export const KeywordArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('keyword[]', { title: 'Type', default: 'keyword[]' })),
  },
  { additionalProperties: false, title: 'KeywordArrayFieldDefinition' },
)

export const IntArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('int[]', { title: 'Type', default: 'int[]' })),
  },
  { additionalProperties: false, title: 'IntArrayFieldDefinition' },
)

export const LongArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('long[]', { title: 'Type', default: 'long[]' })),
  },
  { additionalProperties: false, title: 'LongArrayFieldDefinition' },
)

export const FloatArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('float[]', { title: 'Type', default: 'float[]' })),
  },
  { additionalProperties: false, title: 'FloatArrayFieldDefinition' },
)

export const TimestampArrayFieldDefinitionSchema = t.Object(
  {
    indexed: t.Optional(t.Boolean({ title: 'Indexed', default: false })),
    required: t.Optional(t.Boolean({ title: 'Required', default: false })),
    system: t.Optional(t.Boolean({ title: 'System', default: false })),
    default: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Default' })),
    type: t.Optional(t.Literal('timestamp[]', { title: 'Type', default: 'timestamp[]' })),
  },
  { additionalProperties: false, title: 'TimestampArrayFieldDefinition' },
)

export const ManagedIndexFieldsSchema = t.Object(
  {
    document_fields: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          TextFieldDefinitionSchema,
          KeywordFieldDefinitionSchema,
          IntFieldDefinitionSchema,
          LongFieldDefinitionSchema,
          FloatFieldDefinitionSchema,
          BoolFieldDefinitionSchema,
          TimestampFieldDefinitionSchema,
          JsonFieldDefinitionSchema,
          DenseVectorFieldDefinitionSchema,
          TextArrayFieldDefinitionSchema,
          KeywordArrayFieldDefinitionSchema,
          IntArrayFieldDefinitionSchema,
          LongArrayFieldDefinitionSchema,
          FloatArrayFieldDefinitionSchema,
          BoolArrayFieldDefinitionSchema,
          TimestampArrayFieldDefinitionSchema,
        ]),
        { title: 'Document Fields', default: {} },
      ),
    ),
    chunk_fields: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          TextFieldDefinitionSchema,
          KeywordFieldDefinitionSchema,
          IntFieldDefinitionSchema,
          LongFieldDefinitionSchema,
          FloatFieldDefinitionSchema,
          BoolFieldDefinitionSchema,
          TimestampFieldDefinitionSchema,
          JsonFieldDefinitionSchema,
          DenseVectorFieldDefinitionSchema,
          TextArrayFieldDefinitionSchema,
          KeywordArrayFieldDefinitionSchema,
          IntArrayFieldDefinitionSchema,
          LongArrayFieldDefinitionSchema,
          FloatArrayFieldDefinitionSchema,
          BoolArrayFieldDefinitionSchema,
          TimestampArrayFieldDefinitionSchema,
        ]),
        { title: 'Chunk Fields', default: {} },
      ),
    ),
  },
  { additionalProperties: false, title: 'ManagedIndexFields' },
)

export const VectorDTypeSchema = t.UnionEnum(['float16', 'float32'], {
  title: 'VectorDType',
  default: undefined,
})

export const DistanceMetricSchema = t.UnionEnum(['cosine', 'inner_product', 'l2'], {
  title: 'DistanceMetric',
  default: undefined,
})

export const MistralEmbeddingModelSchema = t.Object(
  {
    type: t.Optional(t.Literal('mistral', { title: 'Type', default: 'mistral' })),
    name: t.String({ title: 'Name' }),
    dtype: t.Optional(VectorDTypeSchema),
    dimensions: t.Integer({ minimum: 1, maximum: 4096, title: 'Dimensions' }),
    distance_metric: t.Optional(DistanceMetricSchema),
  },
  { title: 'MistralEmbeddingModel' },
)

export const CustomEmbeddingModelSchema = t.Object(
  {
    type: t.Optional(t.Literal('custom', { title: 'Type', default: 'custom' })),
    name: t.String({ title: 'Name' }),
    dtype: t.Optional(VectorDTypeSchema),
    dimensions: t.Integer({ minimum: 1, maximum: 4096, title: 'Dimensions' }),
    distance_metric: t.Optional(DistanceMetricSchema),
  },
  { title: 'CustomEmbeddingModel' },
)

export const ManagedIndexConfigSchema = t.Object(
  {
    embedding: t.Union([MistralEmbeddingModelSchema, CustomEmbeddingModelSchema], {
      title: 'Embedding',
    }),
  },
  { additionalProperties: false, title: 'ManagedIndexConfig' },
)

export const CreateManagedIndexRequestSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    schema: t.Optional(ManagedIndexFieldsSchema),
    config: ManagedIndexConfigSchema,
  },
  { additionalProperties: false, title: 'CreateManagedIndexRequest' },
)

export const DeleteDocumentsRequestSchema = t.Object(
  { document_ids: t.Array(t.String(), { minItems: 1, maxItems: 100, title: 'Document Ids' }) },
  { additionalProperties: false, title: 'DeleteDocumentsRequest' },
)

export const DeleteDocumentsResponseSchema = t.Object(
  {
    deleted_document_ids: t.Array(t.String(), { title: 'Deleted Document Ids' }),
    missing: t.Array(t.String(), { title: 'Missing' }),
  },
  { title: 'DeleteDocumentsResponse' },
)

export const ManagedIndexStatusSchema = t.UnionEnum(
  ['provisioning', 'ready', 'failed', 'deleting'],
  {
    title: 'ManagedIndexStatus',
    description: 'Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.',
    default: undefined,
  },
)

export const DeleteManagedIndexResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    status: ManagedIndexStatusSchema,
  },
  {
    additionalProperties: false,
    title: 'DeleteManagedIndexResponse',
    description: 'Wire representation returned when an index is deleted (id, name, status).',
  },
)

export const DocumentFieldErrorResponseSchema = t.Object(
  {
    location: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    type: t.String({ title: 'Type' }),
    message: t.String({ title: 'Message' }),
  },
  {
    title: 'DocumentFieldErrorResponse',
    description: 'A single field-level validation failure within a rejected document.',
  },
)

export const EmbeddingMismatchResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('embedding_mismatch', { title: 'Type', default: 'embedding_mismatch' }),
    ),
    expected: t.Integer({ maximum: 9007199254740991, title: 'Expected' }),
    received: t.Integer({ maximum: 9007199254740991, title: 'Received' }),
  },
  { title: 'EmbeddingMismatchResponse' },
)

export const SummaryStatusSchema = t.UnionEnum(
  ['handwritten', 'generated', 'generated_confirmed'],
  { title: 'SummaryStatus', default: undefined },
)

export const GetSummaryResponseSummarySchema = t.Object(
  {
    content: t.String({ title: 'Content' }),
    status: SummaryStatusSchema,
    translated: t.Boolean({ title: 'Translated' }),
  },
  { title: 'GetSummaryResponseSummary' },
)

export const GrepModeSchema = t.UnionEnum(['phrase', 'term'], {
  title: 'GrepMode',
  default: undefined,
})

export const GrepRequestSchema = t.Object(
  {
    source_id: t.String({ title: 'Source Id' }),
    pattern: t.String({ title: 'Pattern' }),
    mode: t.Optional(GrepModeSchema),
    top_k: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Top K', default: 5 }),
    ),
    content_type: t.Optional(t.String({ title: 'Content Type', default: 'content' })),
  },
  { additionalProperties: false, title: 'GrepRequest' },
)

export const IncorrectFieldTypeResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('incorrect_field_type', { title: 'Type', default: 'incorrect_field_type' }),
    ),
    name: t.String({ title: 'Name' }),
    expected_type: t.String({ title: 'Expected Type' }),
    received_type: t.String({ title: 'Received Type' }),
  },
  { title: 'IncorrectFieldTypeResponse' },
)

export const IngestDocumentsRequestSchema = t.Object(
  { documents: t.Array(t.Object({}), { minItems: 1, maxItems: 100, title: 'Documents' }) },
  { additionalProperties: false, title: 'IngestDocumentsRequest' },
)

export const RejectedDocumentResponseSchema = t.Object(
  {
    status: t.Optional(t.Literal('rejected', { title: 'Status', default: 'rejected' })),
    position: t.Integer({ maximum: 9007199254740991, title: 'Position' }),
    errors: t.Array(DocumentFieldErrorResponseSchema, { title: 'Errors' }),
  },
  { title: 'RejectedDocumentResponse' },
)

export const IngestDocumentsResponseSchema = t.Object(
  {
    accepted: t.Integer({ maximum: 9007199254740991, title: 'Accepted' }),
    rejected: t.Integer({ maximum: 9007199254740991, title: 'Rejected' }),
    results: t.Array(t.Union([AcceptedDocumentResponseSchema, RejectedDocumentResponseSchema]), {
      title: 'Results',
    }),
  },
  { title: 'IngestDocumentsResponse' },
)

export const IngestionPipelineConfigurationSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    author_id: t.String({ title: 'Author Id' }),
    name: t.String({ title: 'Name' }),
    created_at: t.Date({ title: 'Created At' }),
    modified_at: t.Date({ title: 'Modified At' }),
    last_run_time: t.Union([t.Date(), t.Null()], { title: 'Last Run Time' }),
    last_run_chunks_count: t.Integer({ maximum: 9007199254740991, title: 'Last Run Chunks Count' }),
    total_chunks_count: t.Integer({ maximum: 9007199254740991, title: 'Total Chunks Count' }),
    pipeline_composition: t.Union([t.Record(t.String(), t.String()), t.Null()], {
      title: 'Pipeline Composition',
    }),
  },
  { title: 'IngestionPipelineConfiguration' },
)

export const KeywordRetrieverSchema = t.Object(
  {
    top_k: t.Optional(
      t.Integer({ maximum: 1000, exclusiveMinimum: 0, title: 'Top K', default: 20 }),
    ),
    type: t.Optional(t.Literal('keyword', { title: 'Type', default: 'keyword' })),
    query: t.String({
      title: 'Query',
      description:
        'The query string from which to match keywords: at most 20 whitespace-separated words.',
    }),
    operator: t.Optional(t.UnionEnum(['or', 'and'], { title: 'Operator', default: 'or' })),
    filter: t.Optional(
      t.Union(
        [t.Union([AndSchema, OrSchema, NotSchema, EqualSchema, RangeSchema, InSchema]), t.Null()],
        { title: 'Filter' },
      ),
    ),
    field: t.Optional(t.Union([t.String(), t.Null()], { title: 'Field' })),
  },
  {
    title: 'KeywordRetriever',
    description:
      'Retrieve document chunks with similar keywords to the given query.\n\nUses the default settings for the index on the field.',
  },
)

export const ManagedIndexResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    creator_id: t.String({ title: 'Creator Id' }),
    status: ManagedIndexStatusSchema,
    status_message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Status Message' })),
    schema: ManagedIndexFieldsSchema,
    config: ManagedIndexConfigSchema,
    created_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Created At' })),
    modified_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Modified At' })),
  },
  {
    title: 'ManagedIndexResponse',
    description: 'Wire representation of a managed index (decoupled from the domain model).',
  },
)

export const ListManagedIndexesResponseSchema = t.Object(
  {
    data: t.Array(ManagedIndexResponseSchema, { title: 'Data' }),
    next_page_token: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next Page Token' })),
  },
  { title: 'ListManagedIndexesResponse', description: 'Paginated list of managed indexes.' },
)

export const MaxCandidatesTooSmallResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('max_candidates_too_small', { title: 'Type', default: 'max_candidates_too_small' }),
    ),
    max_candidates: t.Integer({ maximum: 9007199254740991, title: 'Max Candidates' }),
    top_k: t.Integer({ maximum: 9007199254740991, title: 'Top K' }),
  },
  { title: 'MaxCandidatesTooSmallResponse' },
)

export const MissingEmbeddingResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('missing_embedding', { title: 'Type', default: 'missing_embedding' }),
    ),
  },
  { title: 'MissingEmbeddingResponse' },
)

export const MissingFieldResponseSchema = t.Object(
  {
    type: t.Optional(t.Literal('missing_field', { title: 'Type', default: 'missing_field' })),
    name: t.String({ title: 'Name' }),
  },
  { title: 'MissingFieldResponse' },
)

export const NavigationDirectionSchema = t.UnionEnum(['next', 'previous'], {
  title: 'NavigationDirection',
  default: undefined,
})

export const NavigateRequestSchema = t.Object(
  {
    source_id: t.String({ title: 'Source Id' }),
    start_offset: t.Integer({ maximum: 9007199254740991, title: 'Start Offset' }),
    end_offset: t.Integer({ maximum: 9007199254740991, title: 'End Offset' }),
    direction: NavigationDirectionSchema,
    top_k: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Top K', default: 1 }),
    ),
    content_type: t.Optional(t.String({ title: 'Content Type', default: 'content' })),
  },
  { additionalProperties: false, title: 'NavigateRequest' },
)

export const NavigationChunkResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    source_id: t.String({ title: 'Source Id' }),
    locator: t.String({ title: 'Locator' }),
    start_offset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Start Offset',
    }),
    end_offset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'End Offset',
    }),
    chunk_type: t.String({ title: 'Chunk Type' }),
    parent_ref: t.Optional(t.Union([t.String(), t.Null()], { title: 'Parent Ref' })),
    content: t.String({ title: 'Content' }),
    metadata: t.Optional(t.Object({}, { title: 'Metadata' })),
  },
  {
    title: 'NavigationChunkResponse',
    description: 'Wire chunk for navigation: same atom fields as search, no rank fields.',
  },
)

export const NavigationResponseSchema = t.Object(
  { chunks: t.Array(NavigationChunkResponseSchema, { title: 'Chunks' }) },
  {
    title: 'NavigationResponse',
    description: 'Unranked chunk list in reading order (ascending start_offset).',
  },
)

export const NearestNeighbourRetrieverSchema = t.Object(
  {
    top_k: t.Optional(
      t.Integer({ maximum: 1000, exclusiveMinimum: 0, title: 'Top K', default: 20 }),
    ),
    type: t.Optional(
      t.Literal('nearest_neighbour', { title: 'Type', default: 'nearest_neighbour' }),
    ),
    query: t.Optional(t.Union([t.String(), t.Null()], { title: 'Query' })),
    query_embedding: t.Optional(
      t.Union([t.Array(t.Number(), { minItems: 1 }), t.Null()], { title: 'Query Embedding' }),
    ),
    field: t.Optional(t.Union([t.String(), t.Null()], { title: 'Field' })),
    filter: t.Optional(
      t.Union(
        [t.Union([AndSchema, OrSchema, NotSchema, EqualSchema, RangeSchema, InSchema]), t.Null()],
        { title: 'Filter' },
      ),
    ),
    max_candidates: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 1000 }), t.Null()], { title: 'Max Candidates' }),
    ),
  },
  {
    title: 'NearestNeighbourRetriever',
    description: "Retrieve document chunks whose embeddings are closest to the query's.",
  },
)

export const RRFRetrieverSchema = t.Object(
  {
    top_k: t.Optional(
      t.Integer({ maximum: 1000, exclusiveMinimum: 0, title: 'Top K', default: 20 }),
    ),
    type: t.Optional(t.Literal('rrf', { title: 'Type', default: 'rrf' })),
    retrievers: t.Array(t.Union([KeywordRetrieverSchema, NearestNeighbourRetrieverSchema]), {
      minItems: 1,
      maxItems: 4,
      title: 'Retrievers',
    }),
    weights: t.Optional(t.Union([t.Array(t.Number()), t.Null()], { title: 'Weights' })),
    rank_constant: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Rank Constant',
        default: 60,
      }),
    ),
    filter: t.Optional(
      t.Union(
        [t.Union([AndSchema, OrSchema, NotSchema, EqualSchema, RangeSchema, InSchema]), t.Null()],
        { title: 'Filter' },
      ),
    ),
  },
  {
    title: 'RRFRetriever',
    description: 'Fuse child retriever rankings via reciprocal rank fusion.',
  },
)

export const ReadRequestSchema = t.Object(
  {
    source_id: t.String({ title: 'Source Id' }),
    start_offset: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Start Offset' }),
    ),
    end_offset: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'End Offset' }),
    ),
    top_k: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Top K', default: 20 }),
    ),
    content_type: t.Optional(t.String({ title: 'Content Type', default: 'content' })),
  },
  { additionalProperties: false, title: 'ReadRequest' },
)

export const SearchChunkResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    source_id: t.String({ title: 'Source Id' }),
    locator: t.String({ title: 'Locator' }),
    start_offset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Start Offset',
    }),
    end_offset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'End Offset',
    }),
    chunk_type: t.String({ title: 'Chunk Type' }),
    parent_ref: t.Optional(t.Union([t.String(), t.Null()], { title: 'Parent Ref' })),
    content: t.String({ title: 'Content' }),
    metadata: t.Optional(t.Object({}, { title: 'Metadata' })),
  },
  {
    title: 'SearchChunkResponse',
    description: 'Wire chunk: atom fields plus any custom fields (via ``extra``).',
  },
)

export const SearchHitResponseSchema = t.Object(
  {
    chunk: SearchChunkResponseSchema,
    score: t.Number({ title: 'Score' }),
    distance: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Distance' })),
    index_name: t.String({ title: 'Index Name' }),
  },
  { title: 'SearchHitResponse' },
)

export const SearchRequestSchema = t.Object(
  {
    retriever: t.Union(
      [KeywordRetrieverSchema, NearestNeighbourRetrieverSchema, RRFRetrieverSchema],
      { title: 'Retriever' },
    ),
  },
  { title: 'SearchRequest' },
)

export const SearchResponseSchema = t.Object(
  { hits: t.Array(SearchHitResponseSchema, { title: 'Hits' }) },
  { title: 'SearchResponse' },
)

export const TopKTooLargeResponseSchema = t.Object(
  {
    type: t.Optional(t.Literal('top_k_too_large', { title: 'Type', default: 'top_k_too_large' })),
    top_k: t.Integer({ maximum: 9007199254740991, title: 'Top K' }),
    limit: t.Integer({ maximum: 9007199254740991, title: 'Limit' }),
  },
  { title: 'TopKTooLargeResponse' },
)

export const UpdateManagedIndexRequestSchema = t.Object(
  { schema: ManagedIndexFieldsSchema },
  {
    additionalProperties: false,
    title: 'UpdateManagedIndexRequest',
    description:
      'The schema an index should have. Sent whole, not as a patch.\n\nNo ``config``: the embedding configuration is fixed at creation, so there is\nnothing for a caller to send back.',
  },
)

export const UpdateRunInfoSchema = t.Object(
  {
    execution_time: t.Date({ title: 'Execution Time' }),
    chunks_count: t.Integer({ minimum: 0, maximum: 2147483647, title: 'Chunks Count' }),
  },
  { title: 'UpdateRunInfo' },
)

export const UpdateSummaryRequestSummarySchema = t.Object(
  {
    content: t.String({ title: 'Content' }),
    status: t.UnionEnum(['handwritten', 'generated_confirmed'], {
      title: 'Status',
      default: undefined,
    }),
    translated: t.Boolean({ title: 'Translated' }),
  },
  { title: 'UpdateSummaryRequestSummary' },
)

export const TriggerActionTypeSchema = t.UnionEnum(
  ['start_workflow', 'build_app', 'deploy_app', 'start_agent_session'],
  { title: 'TriggerActionType', default: undefined },
)

export const TriggerHandlerSchema = t.UnionEnum(['workflows', 'agents', 'spaces'], {
  title: 'TriggerHandler',
  default: undefined,
})

export const TriggerStatusValueSchema = t.UnionEnum(
  ['SUBMITTED', 'SUBMISSION_FAILED', 'TRIGGERED', 'TRIGGER_FAILED', 'SKIPPED'],
  { title: 'TriggerStatusValue', default: undefined },
)

export const TriggersOwnerTypeSchema = t.UnionEnum(['workspace', 'user'], {
  title: 'TriggersOwnerType',
  default: undefined,
})

export const WebhookProviderSchema = t.UnionEnum(
  [
    'slack',
    'github',
    'notion',
    'lucca',
    'linear',
    'microsoft',
    'ashby',
    'whatsapp',
    'rootly',
    'custom',
  ],
  { title: 'WebhookProvider', default: undefined },
)

export const WebhookSignatureEncodingSchema = t.UnionEnum(['hex', 'base64'], {
  title: 'WebhookSignatureEncoding',
  default: undefined,
})

export const WebhookSignatureHashAlgorithmSchema = t.UnionEnum(['sha256', 'sha1'], {
  title: 'WebhookSignatureHashAlgorithm',
  default: undefined,
})

export const UserIdentityWorkspaceSchema = t.Object(
  { id: t.String({ title: 'Id' }), name: t.String({ title: 'Name' }) },
  { title: 'UserIdentityWorkspace' },
)

export const UserIdentityOrganizationSchema = t.Object(
  { id: t.String({ title: 'Id' }), name: t.String({ title: 'Name' }) },
  { title: 'UserIdentityOrganization' },
)

export const UserIdentityApiKeySchema = t.Object(
  { id: t.String({ title: 'Id' }), name: t.Union([t.String(), t.Null()], { title: 'Name' }) },
  { title: 'UserIdentityApiKey' },
)

export const UserIdentitySchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    email: t.Union([t.String(), t.Null()], { title: 'Email' }),
    first_name: t.Union([t.String(), t.Null()], { title: 'First Name' }),
    last_name: t.Union([t.String(), t.Null()], { title: 'Last Name' }),
    workspace: t.Optional(t.Union([UserIdentityWorkspaceSchema, t.Null()])),
    organization: t.Optional(t.Union([UserIdentityOrganizationSchema, t.Null()])),
    api_key: t.Optional(t.Union([UserIdentityApiKeySchema, t.Null()])),
  },
  { title: 'UserIdentity' },
)

export const UserOrganizationSchema = t.Object(
  {
    id: t.String({
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
      title: 'Id',
      description: "The organization's unique identifier.",
    }),
    name: t.String({
      examples: ['Acme Corp'],
      title: 'Name',
      description: "The organization's display name.",
    }),
  },
  { title: 'UserOrganization' },
)

export const ListOrganizationsResponseSchema = t.Object(
  {
    organizations: t.Array(UserOrganizationSchema, {
      title: 'Organizations',
      description: 'The organizations the authenticated user is a member of.',
    }),
  },
  { title: 'ListOrganizationsResponse' },
)

export const UserWorkspaceSchema = t.Object(
  {
    id: t.String({
      examples: ['7f8e9d0c-1b2a-4c3d-8e9f-0a1b2c3d4e5f'],
      title: 'Id',
      description: "The workspace's unique identifier.",
    }),
    name: t.String({
      examples: ['production'],
      title: 'Name',
      description: "The workspace's display name.",
    }),
    organization_id: t.String({
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
      title: 'Organization Id',
      description: 'The identifier of the organization this workspace belongs to.',
    }),
  },
  { title: 'UserWorkspace' },
)

export const ListWorkspacesResponseSchema = t.Object(
  {
    workspaces: t.Array(UserWorkspaceSchema, {
      title: 'Workspaces',
      description:
        'The workspaces the authenticated user is a member of, each tagged with the organization it belongs to.',
    }),
  },
  { title: 'ListWorkspacesResponse' },
)

export const WhoamiOrganizationSchema = t.Object(
  {
    id: t.String({
      examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
      title: 'Id',
      description: "The organization's unique identifier.",
    }),
    name: t.String({
      examples: ['Acme Corp'],
      title: 'Name',
      description: "The organization's display name.",
    }),
    org_tier: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['E', null],
        title: 'Org Tier',
        description:
          "The organization's billing tier (e.g. 'E' for Enterprise). Null when not set.",
      }),
    ),
    internal: t.Optional(
      t.Boolean({
        examples: [false, true],
        title: 'Internal',
        description: 'Whether this is a Mistral-internal organization.',
        default: false,
      }),
    ),
    kind: t.Optional(
      t.String({
        examples: ['S', 'C'],
        title: 'Kind',
        description:
          "The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding).",
        default: 'S',
      }),
    ),
  },
  {
    title: 'WhoamiOrganization',
    description: 'Organization identity and context for the authenticated caller.',
  },
)

export const WhoamiUserPrincipalSchema = t.Object(
  {
    principal_type: t.Optional(
      t.Literal('user', {
        examples: ['user'],
        title: 'Principal Type',
        description: 'Discriminator identifying a human user principal.',
        default: 'user',
      }),
    ),
    id: t.String({
      examples: ['8f14e45f-ceea-4e0a-9b0e-8f7d3c2a1b4e'],
      title: 'Id',
      description: "The user's unique identifier.",
    }),
    email: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['ada@example.com'],
        title: 'Email',
        description: "The user's email address, when known.",
      }),
    ),
    first_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Ada'],
        title: 'First Name',
        description: "The user's first name, when known.",
      }),
    ),
    last_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Lovelace'],
        title: 'Last Name',
        description: "The user's last name, when known.",
      }),
    ),
  },
  {
    title: 'WhoamiUserPrincipal',
    description:
      'Identity of a human user principal.\n\nCarries user-only fields. The ``principal_type`` discriminator makes this\nvariant mutually exclusive with the service-account variant, so a payload can\nnever carry both a user id and a service-account id.',
  },
)

export const WhoamiServiceAccountPrincipalSchema = t.Object(
  {
    principal_type: t.Optional(
      t.Literal('service_account', {
        examples: ['service_account'],
        title: 'Principal Type',
        description: 'Discriminator identifying a service-account principal.',
        default: 'service_account',
      }),
    ),
    service_account_id: t.String({
      examples: ['3b241101-e2bb-4255-8caf-4136c566a962'],
      title: 'Service Account Id',
      description: "The service account's unique identifier.",
    }),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['ci-deploy-bot'],
        title: 'Name',
        description: "The service account's display name, when known.",
      }),
    ),
  },
  {
    title: 'WhoamiServiceAccountPrincipal',
    description:
      "Identity of a service-account principal.\n\nCarries service-account-only fields. Service accounts have no user profile\n(no email or name of a person); ``name`` is the service account's own display\nname. Resolved independently of the authentication mechanism.",
  },
)

export const WhoamiResponseSchema = t.Object(
  {
    principal: t.Union([WhoamiUserPrincipalSchema, WhoamiServiceAccountPrincipalSchema], {
      title: 'Principal',
      description: 'The authenticated principal: either a user or a service account.',
    }),
    customer_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['3b241101-e2bb-4255-8caf-4136c566a962', null],
        title: 'Customer Id',
        description:
          'The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected.',
      }),
    ),
    organization: t.Optional(
      t.Union([WhoamiOrganizationSchema, t.Null()], {
        description: "The organization the caller's session is scoped to, when set.",
      }),
    ),
    workspace: t.Optional(
      t.Union([UserIdentityWorkspaceSchema, t.Null()], {
        description: "The workspace the caller's session is scoped to, when set.",
      }),
    ),
  },
  {
    title: 'WhoamiResponse',
    description:
      'Principal-agnostic identity of the authenticated caller.\n\nSupersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by\nresolving any principal (user or service account) through a single call. The\n``principal`` field is a discriminated union; the remaining fields are the\nshared session context and apply to either principal kind.',
  },
)

export const AdminUsageQueryFilterSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'usage_type',
        'billing_metric',
        'billing_display_name',
        'billing_group',
        'workspace_id',
        'organization_id',
        'user_id',
        'service_account_id',
        'api_key_id',
        'api_zone',
        'service_tier',
        'call_source',
        'call_type',
        'user_agent',
        'resource_id',
        'resource_version',
      ],
      {
        examples: ['billing_metric'],
        title: 'Field',
        description: 'Usage dimension to filter.',
        default: undefined,
      },
    ),
    operator: t.UnionEnum(['is', 'is_not'], {
      examples: ['is'],
      title: 'Operator',
      description: 'Whether rows must match or must not match the supplied values.',
      default: undefined,
    }),
    values: t.Array(t.Union([t.String(), t.Null()]), {
      minItems: 1,
      examples: [['mistral-large-latest']],
      title: 'Values',
      description: 'Accepted or excluded values. Use null to filter missing dimension values.',
    }),
  },
  { title: 'AdminUsageQueryFilter' },
)

export const UsageQueryAggregatesOUTSchema = t.Object(
  {
    total_value: t.Number({
      examples: [1500],
      title: 'Total Value',
      description: 'Total usage value across all matching rows.',
    }),
    total_count: t.Integer({
      maximum: 9007199254740991,
      examples: [12],
      title: 'Total Count',
      description: 'Total number of matching usage records.',
    }),
    total_api_calls: t.Integer({
      maximum: 9007199254740991,
      examples: [10],
      title: 'Total Api Calls',
      description: 'Total number of distinct API calls.',
    }),
    customer_count: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Customer Count',
      description: 'Number of matching customers.',
    }),
    usage_type_count: t.Integer({
      maximum: 9007199254740991,
      examples: [2],
      title: 'Usage Type Count',
      description: 'Number of matching usage types.',
    }),
  },
  { title: 'UsageQueryAggregatesOUT' },
)

export const UsageTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'UsageType',
    description:
      'The UsageType maps a recorded usage to a billable metric in Lago.\n\nFor example `UsageType.COMPLETION` maps to `api_tokens` in Lago. A new UsageType is billed only once it is added to\n`USAGE_TYPE_TO_LAGO_EVENT_TYPE_MAP` in kazekit.usage, which the job reporting the usage relies on. Types left out of\nit, such as `WORKFLOW_EXECUTIONS`, are recorded but not reported to Lago.',
    default: undefined,
  },
)

export const UsageQueryINSchema = t.Object(
  {
    usage_type: t.Optional(
      t.Union([t.Array(UsageTypeSchema), t.Null()], {
        examples: [['usage', 'ocr']],
        title: 'Usage Type',
        description: 'Usage event types to include.',
      }),
    ),
    billing_metric: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['mistral-large']],
        title: 'Billing Metric',
        description: 'Billing metric identifiers to include.',
      }),
    ),
    billing_display_name: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['mistral-large-latest']],
        title: 'Billing Display Name',
        description: 'Customer-facing billing metric names to include.',
      }),
    ),
    billing_group: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['input', 'output']],
        title: 'Billing Group',
        description: 'Billing metric components to include.',
      }),
    ),
    workspace_ids: t.Optional(
      t.Union([t.Array(t.Union([t.String(), t.Null()])), t.Null()], {
        examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]],
        title: 'Workspace Ids',
        description: 'Workspace IDs to include. Use null to include usage without a workspace.',
      }),
    ),
    organization_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']],
        title: 'Organization Id',
        description: 'Organization IDs to include within the authenticated customer.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']],
        title: 'User Id',
        description: 'User IDs to include.',
      }),
    ),
    service_account_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']],
        title: 'Service Account Id',
        description: 'Service account IDs to include.',
      }),
    ),
    api_key_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']],
        title: 'Api Key Id',
        description: 'API key IDs to include.',
      }),
    ),
    api_zone: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['us', 'eu']],
        title: 'Api Zone',
        description: 'Inference regions to include.',
      }),
    ),
    service_tier: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['standard', 'priority']],
        title: 'Service Tier',
        description: 'Service tiers to include.',
      }),
    ),
    start: t.Date({
      examples: ['2026-08-01T00:00:00Z'],
      title: 'Start',
      description: 'Inclusive start of the usage interval.',
    }),
    end: t.Date({
      examples: ['2026-09-01T00:00:00Z'],
      title: 'End',
      description: 'Exclusive end of the usage interval.',
    }),
    filters: t.Optional(
      t.Union([t.Array(AdminUsageQueryFilterSchema), t.Null()], {
        examples: [
          [{ field: 'billing_display_name', operator: 'is_not', values: ['mistral-small-latest'] }],
        ],
        title: 'Filters',
        description:
          'Additional inclusion or exclusion filters applied alongside the dimension fields.',
      }),
    ),
    group_by: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
          t.Null(),
        ],
        {
          examples: [['usage_type', 'billing_metric', 'billing_group']],
          title: 'Group By',
          description: 'Dimensions used to group the returned usage rows.',
        },
      ),
    ),
    time_bucket: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            ['second', '1min', '5min', '15min', '30min', 'hour', '4hours', 'day', 'week', 'month'],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          examples: ['day'],
          title: 'Time Bucket',
          description: 'Time interval used to bucket grouped rows.',
        },
      ),
    ),
    untracked: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [false],
        title: 'Untracked',
        description:
          'Filter by attribution status. Omit or use null to include both tracked and untracked usage.',
      }),
    ),
    limit: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 50000 }), t.Null()], {
        examples: [1000],
        title: 'Limit',
        description: 'Maximum number of grouped rows to return.',
      }),
    ),
    offset: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 100000 }), t.Null()], {
        examples: [0],
        title: 'Offset',
        description: 'Number of grouped rows to skip.',
      }),
    ),
    include_aggregates: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Include Aggregates',
        description: 'Return aggregates computed over the complete filtered result set.',
        default: false,
      }),
    ),
    include_nb_api_calls: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Include Nb Api Calls',
        description: 'Include the number of distinct API calls in grouped rows and aggregates.',
        default: false,
      }),
    ),
  },
  { title: 'UsageQueryIN' },
)

export const UsageQueryParamsOUTSchema = t.Object(
  {
    usage_type: t.Optional(
      t.Union([t.Array(UsageTypeSchema), t.Null()], {
        examples: [['usage', 'ocr']],
        title: 'Usage Type',
        description: 'Usage event types to include.',
      }),
    ),
    billing_metric: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['mistral-large']],
        title: 'Billing Metric',
        description: 'Billing metric identifiers to include.',
      }),
    ),
    billing_display_name: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['mistral-large-latest']],
        title: 'Billing Display Name',
        description: 'Customer-facing billing metric names to include.',
      }),
    ),
    billing_group: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['input', 'output']],
        title: 'Billing Group',
        description: 'Billing metric components to include.',
      }),
    ),
    workspace_ids: t.Optional(
      t.Union([t.Array(t.Union([t.String(), t.Null()])), t.Null()], {
        examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]],
        title: 'Workspace Ids',
        description: 'Workspace IDs to include. Use null to include usage without a workspace.',
      }),
    ),
    organization_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']],
        title: 'Organization Id',
        description: 'Organization IDs to include within the authenticated customer.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']],
        title: 'User Id',
        description: 'User IDs to include.',
      }),
    ),
    service_account_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']],
        title: 'Service Account Id',
        description: 'Service account IDs to include.',
      }),
    ),
    api_key_id: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']],
        title: 'Api Key Id',
        description: 'API key IDs to include.',
      }),
    ),
    api_zone: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['us', 'eu']],
        title: 'Api Zone',
        description: 'Inference regions to include.',
      }),
    ),
    service_tier: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['standard', 'priority']],
        title: 'Service Tier',
        description: 'Service tiers to include.',
      }),
    ),
    start: t.Date({
      examples: ['2026-08-01T00:00:00Z'],
      title: 'Start',
      description: 'Inclusive start of the queried interval.',
    }),
    end: t.Date({
      examples: ['2026-09-01T00:00:00Z'],
      title: 'End',
      description: 'Exclusive end of the queried interval.',
    }),
    customer_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['69bc23d6-4db3-47ad-9cce-bda1b24509f2'],
        title: 'Customer Id',
        description: 'Customer scope derived from the authenticated Admin API key.',
      }),
    ),
    filters: t.Optional(
      t.Union([t.Array(AdminUsageQueryFilterSchema), t.Null()], {
        examples: [[{ field: 'billing_metric', operator: 'is', values: ['mistral-large'] }]],
        title: 'Filters',
        description: 'Additional inclusion or exclusion filters applied to the query.',
      }),
    ),
    group_by: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
          t.Null(),
        ],
        {
          examples: [['usage_type', 'billing_metric']],
          title: 'Group By',
          description: 'Dimensions used to group the returned usage rows.',
        },
      ),
    ),
    time_bucket: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            ['second', '1min', '5min', '15min', '30min', 'hour', '4hours', 'day', 'week', 'month'],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          examples: ['day'],
          title: 'Time Bucket',
          description: 'Time interval used to bucket grouped rows.',
        },
      ),
    ),
    limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [1000],
        title: 'Limit',
        description: 'Applied row limit.',
      }),
    ),
    offset: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [0],
        title: 'Offset',
        description: 'Applied row offset.',
      }),
    ),
    untracked: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [false],
        title: 'Untracked',
        description: 'Applied attribution filter.',
      }),
    ),
    include_nb_api_calls: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Include Nb Api Calls',
        description: 'Whether distinct API-call counts were requested.',
        default: false,
      }),
    ),
  },
  { title: 'UsageQueryParamsOUT' },
)

export const UsageQueryMetadataOUTSchema = t.Object(
  {
    query_params: UsageQueryParamsOUTSchema,
    has_more: t.Boolean({
      examples: [false],
      title: 'Has More',
      description: 'Whether another page of grouped rows is available.',
    }),
  },
  { title: 'UsageQueryMetadataOUT' },
)

export const UsageQueryRowOUTSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['customer-id'],
        title: 'Customer Id',
        description: 'Customer ID for this row.',
      }),
    ),
    usage_type: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['usage'],
        title: 'Usage Type',
        description: 'Usage event type.',
      }),
    ),
    billing_metric: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['mistral-large'],
        title: 'Billing Metric',
        description: 'Billing metric identifier.',
      }),
    ),
    billing_group: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['input'],
        title: 'Billing Group',
        description: 'Billing metric component.',
      }),
    ),
    workspace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['workspace-id'],
        title: 'Workspace Id',
        description: 'Workspace ID.',
      }),
    ),
    organization_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['organization-id'],
        title: 'Organization Id',
        description: 'Organization ID.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['user-id'],
        title: 'User Id',
        description: 'User ID.',
      }),
    ),
    service_account_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['service-account-id'],
        title: 'Service Account Id',
        description: 'Service account ID.',
      }),
    ),
    api_key_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['api-key-id'],
        title: 'Api Key Id',
        description: 'API key ID.',
      }),
    ),
    api_zone: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['us'],
        title: 'Api Zone',
        description: 'Inference region.',
      }),
    ),
    service_tier: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['standard'],
        title: 'Service Tier',
        description: 'Service tier.',
      }),
    ),
    timestamp: t.Optional(
      t.Union([t.Date(), t.Null()], {
        examples: ['2026-08-01T12:00:00Z'],
        title: 'Timestamp',
        description:
          "Timestamp of an unbucketed usage row, expressed using the request start timestamp's UTC offset.",
      }),
    ),
    time_bucket: t.Optional(
      t.Union([t.Date(), t.Null()], {
        examples: ['2026-08-01T00:00:00Z'],
        title: 'Time Bucket',
        description:
          "Start of the UTC time bucket, expressed using the request start timestamp's UTC offset.",
      }),
    ),
    value: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [1500],
        title: 'Value',
        description: 'Total usage value for this row.',
      }),
    ),
    count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [12],
        title: 'Count',
        description: 'Number of usage records in this row.',
      }),
    ),
    nb_api_calls: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [10],
        title: 'Nb Api Calls',
        description: 'Number of distinct API calls.',
      }),
    ),
    billing_display_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['mistral-large-latest'],
        title: 'Billing Display Name',
        description: 'Customer-facing billing metric name.',
      }),
    ),
    customer_tier: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['enterprise'],
        title: 'Customer Tier',
        description: 'Customer tier.',
      }),
    ),
    untracked: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [false],
        title: 'Untracked',
        description: 'Whether attribution was unavailable.',
      }),
    ),
    call_source: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['api'],
        title: 'Call Source',
        description: 'Product source of the call.',
      }),
    ),
    call_type: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['completion'],
        title: 'Call Type',
        description: 'Type of call within its source.',
      }),
    ),
    user_agent: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['claude_code'],
        title: 'User Agent',
        description: 'Harness identified from the request User-Agent header.',
      }),
    ),
    resource_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['0199a6f5-7c3e-7b1a-9d2e-4f5a6b7c8d9e'],
        title: 'Resource Id',
        description: 'ID of the resource the usage is attributed to, such as a workflow ID.',
      }),
    ),
    resource_version: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['1'],
        title: 'Resource Version',
        description:
          'Version of the resource the usage is attributed to, when the resource is versioned.',
      }),
    ),
  },
  { title: 'UsageQueryRowOUT' },
)

export const UsageQueryOUTSchema = t.Object(
  {
    groups: t.Array(UsageQueryRowOUTSchema, {
      examples: [[]],
      title: 'Groups',
      description: 'Grouped usage rows.',
    }),
    aggregates: t.Optional(
      t.Union([UsageQueryAggregatesOUTSchema, t.Null()], {
        examples: [
          {
            customer_count: 1,
            total_api_calls: 10,
            total_count: 12,
            total_value: 1500,
            usage_type_count: 2,
          },
        ],
        description: 'Aggregates over the complete filtered result set when requested.',
      }),
    ),
    metadata: UsageQueryMetadataOUTSchema,
  },
  { title: 'UsageQueryOUT' },
)

export const ActorTypeSchema = t.UnionEnum(
  ['HUMAN', 'API_KEY', 'ADMIN_API_KEY', 'SERVICE_ACCOUNT', 'OTHER'],
  { title: 'ActorType', default: undefined },
)

export const LimitScopeSchema = t.UnionEnum(['org', 'workspace', 'user_group', 'user', 'api_key'], {
  title: 'LimitScope',
  default: undefined,
})

export const AdminHeldByOutSchema = t.Object(
  {
    amount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      examples: [500],
      title: 'Amount',
      description: '`null` for an exemption.',
    }),
    limit_id: t.String({
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      title: 'Limit Id',
      description: 'The limit that holds the user or key instead.',
    }),
    scope: LimitScopeSchema,
    used: t.Union([t.Number(), t.Null()], {
      examples: [12.5],
      title: 'Used',
      description: 'What it counts for the user or key in its window, in its currency.',
    }),
  },
  { title: 'AdminHeldByOut' },
)

export const AdminApiKeyUsageOutSchema = t.Object(
  {
    api_key_id: t.String({
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      title: 'Api Key Id',
      description: 'The API key.',
    }),
    held_by: t.Union([AdminHeldByOutSchema, t.Null()], {
      examples: [null],
      description:
        'For the default: the limit that holds this user or key instead of it, when one does.',
    }),
    products: t.Array(t.String(), {
      examples: [['api', 'vibe_code']],
      title: 'Products',
      description: 'The products `used` counts.',
    }),
    resets_at: t.Union([t.Date(), t.Null()], {
      examples: [null],
      title: 'Resets At',
      description: 'When this window ends, for windows from first use.',
    }),
    used: t.Number({
      examples: [12.5],
      title: 'Used',
      description: "Spent in the current window, in the limit's currency.",
    }),
  },
  { title: 'AdminApiKeyUsageOut' },
)

export const AdminApiKeysUsageOutSchema = t.Object(
  {
    api_keys: t.Array(AdminApiKeyUsageOutSchema, {
      title: 'Api Keys',
      description: 'This page, largest spend first.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Page',
      description: 'The page returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      examples: [25],
      title: 'Page Size',
      description: 'The most API keys on a page.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Total',
      description: 'How many API keys spent in the window.',
    }),
  },
  { title: 'AdminApiKeysUsageOut' },
)

export const LimitErrorCodeSchema = t.UnionEnum(
  [
    40001, 40002, 40003, 40004, 40005, 40006, 40007, 40008, 40009, 40010, 40011, 40012, 40020,
    40021, 40030, 40031,
  ],
  {
    title: 'LimitErrorCode',
    description:
      "What the Admin API's `error_code` says went wrong, so a script can rely on it when the message changes.\n\nBilling's own range on `/v1/admin`, apart from Dashboard's `ErrorCode`. Never reuse or renumber one.",
    default: undefined,
  },
)

export const AdminLimitErrorOutSchema = t.Object(
  {
    detail: t.String({
      title: 'Detail',
      description: 'What went wrong. The wording may change: rely on `error_code`.',
    }),
    error_code: LimitErrorCodeSchema,
    limit_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Limit Id',
        description: 'On a 409: the limit the subject already has on that product and window.',
      }),
    ),
  },
  { title: 'AdminLimitErrorOut' },
)

export const LimitAnchorSchema = t.UnionEnum(['calendar', 'start', 'first_use'], {
  title: 'LimitAnchor',
  description: "Where a limit's windows are counted from.",
  default: undefined,
})

export const GroupLimitKindSchema = t.UnionEnum(['pool', 'per_member'], {
  title: 'GroupLimitKind',
  default: undefined,
})

export const LimitPeriodSchema = t.UnionEnum(['hour', 'day', 'week', 'month', 'year', 'none'], {
  title: 'LimitPeriod',
  description:
    "The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter\nmonth×3).",
  default: undefined,
})

export const LimitProductSchema = t.UnionEnum(['all', 'api', 'vibe_code'], {
  title: 'LimitProduct',
  default: undefined,
})

export const AdminLimitInSchema = t.Object(
  {
    amount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      examples: [100],
      title: 'Amount',
      description:
        "The limit, a whole amount in the organization's currency. `null` exempts a user from the default and their groups' allowances, an API key from the default, or a group's members (`per_member`) from the default; an exemption is on `all` usage with period `none`.",
    }),
    anchor: t.Optional(
      t.Union([LimitAnchorSchema, t.Null()], {
        examples: ['calendar'],
        description:
          "Where windows start: `calendar` (on the hour, at midnight, on Monday, on the 1st, on January 1, in UTC), `start` (from `anchor_at`), or `first_use` (each subject's first spend after its last window ended). Left out: `calendar`.",
      }),
    ),
    anchor_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        examples: ['2026-12-01T00:00:00Z'],
        title: 'Anchor At',
        description:
          'With anchor `start` only: when the first window starts. Left out: when the limit is saved.',
      }),
    ),
    email_admins: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Email Admins',
        description:
          "Whether the organization's admins (a workspace's admins, for a workspace limit) get an email at 90% and 100% of the limit. Left out: false for a user's limit and a group's allowance for each member, true for the others.",
      }),
    ),
    email_user: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Email User',
        description:
          "Whether the user gets an email at 90% and 100% of the limit. A user's limit and a group's allowance for each member only. Left out: true for those.",
      }),
    ),
    group_kind: t.Optional(
      t.Union([GroupLimitKindSchema, t.Null()], {
        examples: ['per_member'],
        description:
          'User group limits only: `pool` when the members share the limit, `per_member` when each member gets it.',
      }),
    ),
    period: LimitPeriodSchema,
    period_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [1],
        title: 'Period Count',
        description:
          'How many periods a window lasts, for example 6 with `hour` for six hours. Left out: 1. A fixed amount takes none.',
      }),
    ),
    product: t.Optional(LimitProductSchema),
    scope: LimitScopeSchema,
    subject_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        title: 'Subject Id',
        description:
          'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
      }),
    ),
  },
  { title: 'AdminLimitIn' },
)

export const CurrencySchema = t.UnionEnum(['EUR', 'USD'], { title: 'Currency', default: undefined })

export const AdminLimitOutSchema = t.Object(
  {
    amount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      examples: [100],
      title: 'Amount',
      description: 'The limit, in `currency`. `null` for an exemption.',
    }),
    anchor: LimitAnchorSchema,
    anchor_at: t.Union([t.Date(), t.Null()], {
      examples: [null],
      title: 'Anchor At',
      description: 'With anchor `start`: when windows start.',
    }),
    currency: CurrencySchema,
    email_admins: t.Boolean({
      examples: [true],
      title: 'Email Admins',
      description: "Whether the admins get the limit's emails.",
    }),
    email_user: t.Boolean({
      examples: [false],
      title: 'Email User',
      description: "Whether the user gets the limit's emails.",
    }),
    group_kind: t.Union([GroupLimitKindSchema, t.Null()], {
      examples: [null],
      description: 'User group limits only.',
    }),
    id: t.String({
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      title: 'Id',
      description: "The limit's ID.",
    }),
    period: LimitPeriodSchema,
    period_count: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Period Count',
      description: 'How many periods a window lasts.',
    }),
    product: LimitProductSchema,
    resets_at: t.Union([t.Date(), t.Null()], {
      examples: ['2026-12-01T00:00:00Z'],
      title: 'Resets At',
      description:
        "When the current window ends. `null` for a fixed amount, which never resets, and for windows from first use that aren't one subject's.",
    }),
    scope: LimitScopeSchema,
    set_by_actor_metadata: t.Record(t.String(), t.String(), {
      examples: [{ user_uuid: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }],
      title: 'Set By Actor Metadata',
      description: 'Who last saved the limit: their IDs.',
    }),
    set_by_actor_type: ActorTypeSchema,
    starts_at: t.Date({
      examples: ['2026-11-19T10:00:00Z'],
      title: 'Starts At',
      description: 'When the limit was saved: spend from before may not count toward it.',
    }),
    subject_id: t.Union([t.String(), t.Null()], {
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      title: 'Subject Id',
      description:
        'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
    }),
    updated_at: t.Date({
      examples: ['2026-11-19T10:00:00Z'],
      title: 'Updated At',
      description: 'When the limit was last saved.',
    }),
    used: t.Union([t.Number(), t.Null()], {
      examples: [42.17],
      title: 'Used',
      description:
        "Spent in the current window, in `currency`. `null` when each user or key is counted on their own (the defaults, a group's allowance for each member) and for an exemption.",
    }),
  },
  { title: 'AdminLimitOut' },
)

export const AdminLimitUpdateInSchema = t.Object(
  {
    amount: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [200],
        title: 'Amount',
        description:
          "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
      }),
    ),
    email_admins: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Email Admins',
        description: 'Left out: unchanged.',
      }),
    ),
    email_user: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [false],
        title: 'Email User',
        description: 'Left out: unchanged.',
      }),
    ),
  },
  { title: 'AdminLimitUpdateIn' },
)

export const AdminLimitsOutSchema = t.Object(
  {
    limits: t.Array(AdminLimitOutSchema, {
      title: 'Limits',
      description: 'The limits on this page.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Page',
      description: 'The page returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      examples: [25],
      title: 'Page Size',
      description: 'The most limits on a page.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Total',
      description: 'How many limits match the request.',
    }),
  },
  { title: 'AdminLimitsOut' },
)

export const AdminUserUsageOutSchema = t.Object(
  {
    held_by: t.Union([AdminHeldByOutSchema, t.Null()], {
      examples: [null],
      description:
        'For the default: the limit that holds this user or key instead of it, when one does.',
    }),
    products: t.Array(t.String(), {
      examples: [['api', 'vibe_code']],
      title: 'Products',
      description: 'The products `used` counts.',
    }),
    resets_at: t.Union([t.Date(), t.Null()], {
      examples: [null],
      title: 'Resets At',
      description: 'When this window ends, for windows from first use.',
    }),
    used: t.Number({
      examples: [12.5],
      title: 'Used',
      description: "Spent in the current window, in the limit's currency.",
    }),
    user_id: t.String({
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      title: 'User Id',
      description: 'The user.',
    }),
  },
  { title: 'AdminUserUsageOut' },
)

export const AdminUsersUsageOutSchema = t.Object(
  {
    page: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Page',
      description: 'The page returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      examples: [25],
      title: 'Page Size',
      description: 'The most users on a page.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Total',
      description: 'How many users spent in the window.',
    }),
    users: t.Array(AdminUserUsageOutSchema, {
      title: 'Users',
      description: 'This page, largest spend first.',
    }),
  },
  { title: 'AdminUsersUsageOut' },
)

export const AppliedLimitsOutSchema = t.Object(
  {
    limits: t.Array(AdminLimitOutSchema, {
      title: 'Limits',
      description:
        "The limits that hold the user, with the user's own usage: their own limits (or exemption), else their groups' allowances for each member, else the default every user gets, window by window.",
    }),
  },
  { title: 'AppliedLimitsOut' },
)

export const APIPlanSchema = t.UnionEnum(['FREE', 'PAY_AS_YOU_GO'], {
  title: 'APIPlan',
  default: undefined,
})

export const StaticWorkspaceRolesSchema = t.UnionEnum(
  [
    '48436751-ee56-44bd-8a2d-712233977821',
    '578584f1-4319-4c88-9948-38a5184483b6',
    '252a0825-40b9-4b98-be80-7658956f13e9',
    '17aa61c5-1c61-477e-a40a-e52c8ccd74b9',
    'b23cd6e0-91cd-4a8a-9869-b30366bf3966',
    '731eb2be-a74f-4070-b797-35bf7009e553',
  ],
  { title: 'StaticWorkspaceRoles', default: undefined },
)

export const MemberWorkspaceInfoSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Workspace ID.' }),
    name: t.String({
      maxLength: 255,
      examples: ['Product Team'],
      title: 'Name',
      description: 'Workspace name.',
    }),
    is_default: t.Boolean({
      title: 'Is Default',
      description: 'Whether this is the default Workspace for the Organization.',
    }),
    raw_roles: t.Array(StaticWorkspaceRolesSchema, {
      minItems: 1,
      title: 'Raw Roles',
      description: 'Workspace roles assigned to the member.',
    }),
    raw_role: StaticWorkspaceRolesSchema,
  },
  { title: 'MemberWorkspaceInfo' },
)

export const PlanTypeSchema = t.UnionEnum(
  ['API', 'CHAT', 'ON_PREMISE', 'LICENSE', 'MISTRAL_CODE'],
  { title: 'PlanType', default: undefined },
)

export const ChatPlanSchema = t.UnionEnum(['INDIVIDUAL', 'EDU', 'TEAM'], {
  title: 'ChatPlan',
  default: undefined,
})

export const CodePlanSchema = t.Literal('ENTERPRISE', { title: 'CodePlan' })

export const SubscriptionStatusSchema = t.UnionEnum(
  ['NS', 'S', 'IC', 'A', 'CF', 'CG', 'C', 'PC', 'GP'],
  { title: 'SubscriptionStatus', default: undefined },
)

export const MemberSubscriptionOUTSchema = t.Object(
  {
    type: PlanTypeSchema,
    plan: t.Optional(
      t.Union([APIPlanSchema, ChatPlanSchema, CodePlanSchema, t.Null()], {
        title: 'Plan',
        description: 'Plan assigned to the member.',
      }),
    ),
    status: t.Optional(
      t.Union([SubscriptionStatusSchema, t.Null()], {
        description: 'Current status of the member subscription.',
      }),
    ),
    user: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User',
        description: 'User ID associated with the subscription.',
      }),
    ),
    self_service: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Self Service',
        description: 'Whether the subscription was created through self-service.',
      }),
    ),
    member_has_access: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Member Has Access',
        description: 'Whether the member currently has access to the plan.',
      }),
    ),
  },
  { title: 'MemberSubscriptionOUT' },
)

export const StaticOrganizationRolesSchema = t.UnionEnum(
  [
    '0d48f530-095c-43fe-8aea-6673bcacabe6',
    'c955f4e1-9477-43f0-8349-6fbc629fccc9',
    '7bde5959-d676-47d2-b779-35b64323d278',
  ],
  { title: 'StaticOrganizationRoles', default: undefined },
)

export const MemberStatusSchema = t.UnionEnum(['active', 'deactivated', 'blocked'], {
  title: 'MemberStatus',
  default: undefined,
})

export const AdminOrganizationMemberOUTSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Organization member ID.' }),
    oid_id: t.Union([t.String({ format: 'uuid' }), t.Null()], {
      title: 'Oid Id',
      description: 'Identity provider ID for the member.',
    }),
    name: t.Union([t.String(), t.Null()], {
      examples: ['Alice Martin'],
      title: 'Name',
      description: 'Name of the Organization member.',
    }),
    email: t.Union([t.String(), t.Null()], {
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address of the Organization member.',
    }),
    is_sso_outsider: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Sso Outsider',
        description: 'Whether the member is outside the SSO domain.',
      }),
    ),
    workspaces: t.Optional(
      t.Union([t.Array(MemberWorkspaceInfoSchema), t.Null()], {
        title: 'Workspaces',
        description:
          'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
        deprecated: true,
      }),
    ),
    subscriptions: t.Optional(
      t.Array(MemberSubscriptionOUTSchema, {
        title: 'Subscriptions',
        description: 'Subscriptions assigned to the member.',
        default: [],
      }),
    ),
    raw_roles: t.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      title: 'Raw Roles',
      description: 'Organization roles assigned to the member.',
    }),
    raw_role: StaticOrganizationRolesSchema,
    subscription_types: t.Optional(
      t.Union([t.Array(t.UnionEnum(['CHAT', 'MISTRAL_CODE'], { default: undefined })), t.Null()], {
        title: 'Subscription Types',
        description: 'Product seats assigned to the member.',
      }),
    ),
    created_at: t.Date({
      title: 'Created At',
      description: 'Date the member was added to the Organization.',
    }),
    last_login_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        examples: ['2026-11-04T09:12:00Z'],
        title: 'Last Login At',
        description:
          'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
      }),
    ),
    status: t.Optional(MemberStatusSchema),
    workspaces_total: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [3],
        title: 'Workspaces Total',
        description:
          "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
      }),
    ),
  },
  { title: 'AdminOrganizationMemberOUT' },
)

export const OrganizationInviteOUTSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Organization invitation ID.' }),
    raw_roles: t.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      title: 'Raw Roles',
      description: 'Organization roles assigned by the invite.',
    }),
    raw_role: StaticOrganizationRolesSchema,
    email: t.String({
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address invited to the Organization.',
    }),
    expired: t.Boolean({ title: 'Expired', description: 'Whether the invitation has expired.' }),
    created_at: t.Date({
      title: 'Created At',
      description: 'Time when the invitation was created.',
    }),
    workspace_uuids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        title: 'Workspace Uuids',
        description: 'Workspace IDs the invited user will join.',
        default: [],
      }),
    ),
  },
  { title: 'OrganizationInviteOUT' },
)

export const OrganizationAdminUsersOUTSchema = t.Object(
  {
    members: t.Array(AdminOrganizationMemberOUTSchema, {
      title: 'Members',
      description: 'Organization members on this page.',
    }),
    invites: t.Array(OrganizationInviteOUTSchema, {
      title: 'Invites',
      description: 'Pending Organization invitations on this page.',
    }),
    total: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Total',
      description: 'Total number of users and invitations that match the request.',
    }),
    page: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'OrganizationAdminUsersOUT' },
)

export const OrganizationUsersCreateOUTSchema = t.Object(
  {
    invalid_emails: t.Array(t.String(), {
      title: 'Invalid Emails',
      description: 'Email addresses that could not be created.',
    }),
    email_to_user_id: t.Record(t.String(), t.String(), {
      title: 'Email To User Id',
      description: 'Mapping from created user email to user identifier.',
    }),
  },
  { title: 'OrganizationUsersCreateOUT' },
)

export const UserRoleSchema = t.UnionEnum(['A', 'M', 'B'], {
  title: 'UserRole',
  default: undefined,
})

export const OrganizationMemberCreateSchema = t.Object(
  {
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['member', 'billing_manager', 'organization_admin'], {
              default: undefined,
            }),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(UserRoleSchema, { minItems: 1 }),
          t.Array(StaticOrganizationRolesSchema, { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(['member', 'billing_manager', 'organization_admin'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Role Name',
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: t.Optional(
      t.Union([UserRoleSchema, StaticOrganizationRolesSchema, t.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    email: t.String({
      maxLength: 255,
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address of the user to create.',
    }),
    first_name: t.String({
      maxLength: 255,
      examples: ['Alice'],
      title: 'First Name',
      description: 'First name of the user to create.',
    }),
    last_name: t.String({
      maxLength: 255,
      examples: ['Martin'],
      title: 'Last Name',
      description: 'Last name of the user to create.',
    }),
    subscription_types: t.Optional(
      t.Union([t.Array(PlanTypeSchema), t.Null()], {
        title: 'Subscription Types',
        description: 'Product seats to assign to the user.',
      }),
    ),
  },
  { title: 'OrganizationMemberCreate' },
)

export const OrganizationInvitesCreateOUTSchema = t.Object(
  {
    invalid_emails: t.Array(t.String(), {
      title: 'Invalid Emails',
      description: 'Email addresses that could not be invited.',
    }),
    already_members: t.Array(t.String(), {
      title: 'Already Members',
      description: 'Email addresses that already belong to the Organization.',
    }),
    invited_members_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Invited Members Count',
        description: 'Number of invitations successfully created.',
      }),
    ),
  },
  { title: 'OrganizationInvitesCreateOUT' },
)

export const OrganizationInviteINSchema = t.Object(
  {
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['member', 'billing_manager', 'organization_admin'], {
              default: undefined,
            }),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(UserRoleSchema, { minItems: 1 }),
          t.Array(StaticOrganizationRolesSchema, { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(['member', 'billing_manager', 'organization_admin'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Role Name',
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: t.Optional(
      t.Union([UserRoleSchema, StaticOrganizationRolesSchema, t.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    email: t.String({
      examples: ['alice.martin@example.com, bob.smith@example.com'],
      title: 'Email',
      description: 'Email address, comma-separated emails, or newline-separated emails to invite.',
    }),
    subscription_type: t.Optional(
      t.Union([PlanTypeSchema, t.Null()], {
        description: 'Deprecated single product seat to assign.',
      }),
    ),
    subscription_types: t.Optional(
      t.Union([t.Array(PlanTypeSchema), t.Null()], {
        title: 'Subscription Types',
        description: 'Product seats to assign to invited users.',
      }),
    ),
    subscription_seat_automatic_granting: t.Optional(
      t.Boolean({
        title: 'Subscription Seat Automatic Granting',
        description: 'Whether to grant subscription seats automatically.',
        default: false,
      }),
    ),
    email_language: t.Optional(
      t.Union(
        [
          t.UnionEnum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl', 'ko'], {
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Email Language', description: 'Language used for invitation emails.' },
      ),
    ),
    workspace_uuids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], {
        title: 'Workspace Uuids',
        description: 'Workspace IDs the invited users should join.',
      }),
    ),
  },
  { title: 'OrganizationInviteIN' },
)

export const OrganizationUserInviteOUTSchema = t.Object(
  {
    invite_uuid: t.String({
      format: 'uuid',
      title: 'Invite Uuid',
      description: 'Organization invitation ID.',
    }),
    email: t.Union([t.String(), t.Null()], {
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address invited to the Organization.',
    }),
    roles: t.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      title: 'Roles',
      description: 'Organization roles assigned by the invite.',
    }),
    role: StaticOrganizationRolesSchema,
  },
  { title: 'OrganizationUserInviteOUT' },
)

export const DeleteOUTSchema = t.Object(
  {
    message: t.String({
      examples: ['Organization member deleted successfully'],
      title: 'Message',
      description: 'Deletion result message.',
    }),
  },
  { title: 'DeleteOUT' },
)

export const AdminOrganizationMemberUpdateSchema = t.Object(
  {
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['member', 'billing_manager', 'organization_admin'], {
              default: undefined,
            }),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(UserRoleSchema, { minItems: 1 }),
          t.Array(StaticOrganizationRolesSchema, { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(['member', 'billing_manager', 'organization_admin'], { default: undefined }),
          t.Null(),
        ],
        {
          title: 'Role Name',
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: t.Optional(
      t.Union([UserRoleSchema, StaticOrganizationRolesSchema, t.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    subscription_types: t.Optional(
      t.Union([t.Array(t.UnionEnum(['CHAT', 'MISTRAL_CODE'], { default: undefined })), t.Null()], {
        title: 'Subscription Types',
        description: 'Product seats to assign to the member.',
      }),
    ),
  },
  { title: 'AdminOrganizationMemberUpdate' },
)

export const AdminUserOUTSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Organization member ID.' }),
    oid_id: t.Union([t.String({ format: 'uuid' }), t.Null()], {
      title: 'Oid Id',
      description: 'Identity provider ID for the member.',
    }),
    name: t.Union([t.String(), t.Null()], {
      examples: ['Alice Martin'],
      title: 'Name',
      description: 'Name of the Organization member.',
    }),
    email: t.Union([t.String(), t.Null()], {
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address of the Organization member.',
    }),
    is_sso_outsider: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Sso Outsider',
        description: 'Whether the member is outside the SSO domain.',
      }),
    ),
    workspaces: t.Optional(
      t.Union([t.Array(MemberWorkspaceInfoSchema), t.Null()], {
        title: 'Workspaces',
        description:
          'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
        deprecated: true,
      }),
    ),
    subscriptions: t.Optional(
      t.Array(MemberSubscriptionOUTSchema, {
        title: 'Subscriptions',
        description: 'Subscriptions assigned to the member.',
        default: [],
      }),
    ),
    raw_roles: t.Array(StaticOrganizationRolesSchema, {
      minItems: 1,
      title: 'Raw Roles',
      description: 'Organization roles assigned to the member.',
    }),
    raw_role: StaticOrganizationRolesSchema,
    subscription_types: t.Optional(
      t.Union([t.Array(t.UnionEnum(['CHAT', 'MISTRAL_CODE'], { default: undefined })), t.Null()], {
        title: 'Subscription Types',
        description: 'Product seats assigned to the member.',
      }),
    ),
    created_at: t.Date({
      title: 'Created At',
      description: 'Date the member was added to the Organization.',
    }),
    last_login_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        examples: ['2026-11-04T09:12:00Z'],
        title: 'Last Login At',
        description:
          'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
      }),
    ),
    status: t.Optional(MemberStatusSchema),
    workspaces_total: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [3],
        title: 'Workspaces Total',
        description:
          "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
      }),
    ),
    first_name: t.Union([t.String(), t.Null()], {
      examples: ['Alice'],
      title: 'First Name',
      description: 'User first name.',
    }),
    last_name: t.Union([t.String(), t.Null()], {
      examples: ['Martin'],
      title: 'Last Name',
      description: 'User last name.',
    }),
  },
  { title: 'AdminUserOUT' },
)

export const DeactivateUserOUTSchema = t.Object(
  {
    message: t.String({
      examples: ['User deactivated successfully'],
      title: 'Message',
      description: 'Deactivation result message.',
    }),
  },
  { title: 'DeactivateUserOUT' },
)

export const ReactivateUserOUTSchema = t.Object(
  {
    message: t.String({
      examples: ['User reactivated successfully'],
      title: 'Message',
      description: 'Reactivation result message.',
    }),
  },
  { title: 'ReactivateUserOUT' },
)

export const AdminUserWorkspacesOUTSchema = t.Object(
  {
    items: t.Array(MemberWorkspaceInfoSchema, {
      title: 'Items',
      description: 'Workspaces the member belongs to on this page, ordered by name.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      examples: [3],
      title: 'Total',
      description: 'Total number of Workspaces the member belongs to.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      examples: [25],
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'AdminUserWorkspacesOUT' },
)

export const RoleOutSchema = t.Object(
  {
    name: t.String({ examples: ['workspace_admin'], title: 'Name', description: 'Role name.' }),
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Role UUID.' }),
    description: t.String({
      examples: ['Can manage workspace members and settings'],
      title: 'Description',
      description: 'Short description of the role.',
    }),
    is_custom_role: t.Boolean({
      title: 'Is Custom Role',
      description: 'Whether this role is custom-defined.',
    }),
  },
  { title: 'RoleOut' },
)

export const RolesOutSchema = t.Object(
  {
    workspace_roles: t.Array(RoleOutSchema, {
      title: 'Workspace Roles',
      description: 'Workspace roles available to the Organization.',
    }),
    organization_roles: t.Array(RoleOutSchema, {
      title: 'Organization Roles',
      description: 'Organization roles available to the Organization.',
    }),
  },
  { title: 'RolesOut' },
)

export const ApiObjectTypeSchema = t.Literal('list', {
  title: 'ApiObjectType',
  description: 'Type of API object for pagination responses.',
})

export const WorkspaceSpendLimitOUTSchema = t.Object(
  {
    value: t.Union([t.Number(), t.Null()], {
      title: 'Value',
      description: 'Monthly spending limit for the Workspace.',
    }),
    currency: t.Union([t.String(), t.Null()], {
      examples: ['USD'],
      title: 'Currency',
      description: 'Currency used for the Workspace spending limit.',
    }),
    no_monthly_limit: t.Union([t.Boolean(), t.Null()], {
      title: 'No Monthly Limit',
      description: 'Whether the Workspace has no monthly spending limit.',
    }),
  },
  { title: 'WorkspaceSpendLimitOUT' },
)

export const WorkspaceOUTSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Workspace ID.' }),
    name: t.String({
      maxLength: 255,
      examples: ['Product Team'],
      title: 'Name',
      description: 'Workspace name.',
    }),
    description: t.Union([t.String(), t.Null()], {
      examples: ['Workspace for product and design teams'],
      title: 'Description',
      description: 'Workspace description.',
    }),
    icon: t.Union([t.String(), t.Null()], {
      examples: ['★'],
      title: 'Icon',
      description: 'Workspace icon.',
    }),
    members_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Members Count',
        description: 'Number of members in the Workspace.',
      }),
    ),
    groups_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [3],
        title: 'Groups Count',
        description: 'Number of groups assigned to the Workspace.',
      }),
    ),
    spend_limit: t.Optional(
      t.Union([WorkspaceSpendLimitOUTSchema, t.Null()], {
        description: 'Workspace spending limit.',
      }),
    ),
    is_default: t.Boolean({
      title: 'Is Default',
      description: 'Whether this is the default Workspace for the Organization.',
    }),
  },
  { title: 'WorkspaceOUT' },
)

export const WorkspacesOutSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      title: 'Total',
      description: 'Total number of Workspaces that match the request.',
    }),
    items: t.Array(WorkspaceOUTSchema, { title: 'Items', description: 'Workspaces on this page.' }),
    object: t.Optional(ApiObjectTypeSchema),
    page: t.Integer({
      maximum: 9007199254740991,
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'WorkspacesOut' },
)

export const WorkspaceEnrichedOUTSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'Workspace ID.' }),
    name: t.String({
      maxLength: 255,
      examples: ['Product Team'],
      title: 'Name',
      description: 'Workspace name.',
    }),
    description: t.Union([t.String(), t.Null()], {
      examples: ['Workspace for product and design teams'],
      title: 'Description',
      description: 'Workspace description.',
    }),
    icon: t.Union([t.String(), t.Null()], {
      examples: ['★'],
      title: 'Icon',
      description: 'Workspace icon.',
    }),
    members_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Members Count',
        description: 'Number of members in the Workspace.',
      }),
    ),
    groups_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [3],
        title: 'Groups Count',
        description: 'Number of groups assigned to the Workspace.',
      }),
    ),
    spend_limit: t.Optional(
      t.Union([WorkspaceSpendLimitOUTSchema, t.Null()], {
        description: 'Workspace spending limit.',
      }),
    ),
    is_default: t.Boolean({
      title: 'Is Default',
      description: 'Whether this is the default Workspace for the Organization.',
    }),
    raw_roles: t.Array(t.Union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema]), {
      minItems: 1,
      title: 'Raw Roles',
      description: 'Roles granted for the Workspace.',
    }),
    raw_role: t.Union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema], {
      title: 'Raw Role',
      description: "Deprecated single role for the Workspace. Use 'raw_roles' instead.",
      deprecated: true,
    }),
  },
  { title: 'WorkspaceEnrichedOUT' },
)

export const AdminWorkspaceInSchema = t.Object(
  {
    name: t.String({
      maxLength: 255,
      examples: ['Product Team'],
      title: 'Name',
      description: 'Workspace name.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 255,
        examples: ['Workspace for product and design teams'],
        title: 'Description',
        description: 'Workspace description.',
        default: '',
      }),
    ),
    icon: t.Optional(
      t.String({
        maxLength: 2,
        examples: ['★'],
        title: 'Icon',
        description: 'Workspace icon.',
        default: '',
      }),
    ),
    add_all_org_members: t.Optional(
      t.Boolean({
        title: 'Add All Org Members',
        description: 'Whether to add all Organization members to the Workspace.',
        default: false,
      }),
    ),
    admin_user_id: t.String({
      format: 'uuid',
      title: 'Admin User Id',
      description: 'User ID to grant the Workspace Admin role to.',
    }),
  },
  { title: 'AdminWorkspaceIn' },
)

export const UpdateWorkspaceINSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        examples: ['Product Team'],
        title: 'Name',
        description: 'Updated Workspace name.',
      }),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        examples: ['Workspace for product and design teams'],
        title: 'Description',
        description: 'Updated Workspace description.',
      }),
    ),
    icon: t.Optional(
      t.Union([t.String({ maxLength: 2 }), t.Null()], {
        examples: ['★'],
        title: 'Icon',
        description: 'Updated Workspace icon.',
      }),
    ),
  },
  { title: 'UpdateWorkspaceIN' },
)

export const AdminWorkspaceGroupGrantOUTSchema = t.Object(
  {
    group_id: t.String({
      format: 'uuid',
      title: 'Group Id',
      description: 'ID of the group assigned to the Workspace.',
    }),
    group_name: t.String({
      examples: ['Engineering'],
      title: 'Group Name',
      description: 'Name of the group assigned to the Workspace.',
    }),
    roles: t.Array(
      t.UnionEnum(
        [
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ],
        { default: undefined },
      ),
      {
        examples: [['user']],
        title: 'Roles',
        description: 'Names of the Workspace roles the group assignment grants.',
      },
    ),
  },
  { title: 'AdminWorkspaceGroupGrantOUT' },
)

export const AdminWorkspaceMemberOUTSchema = t.Object(
  {
    user_id: t.String({
      format: 'uuid',
      title: 'User Id',
      description: 'User ID of the Workspace member.',
    }),
    name: t.Union([t.String(), t.Null()], {
      examples: ['Alice Martin'],
      title: 'Name',
      description: 'Name of the Workspace member.',
    }),
    email: t.Union([t.String(), t.Null()], {
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address of the Workspace member.',
    }),
    direct_member: t.Boolean({
      examples: [true],
      title: 'Direct Member',
      description:
        'Whether the user is a direct member of the Workspace. Members who only belong to it through a group are managed by changing the group.',
    }),
    roles: t.Array(
      t.UnionEnum(
        [
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ],
        { default: undefined },
      ),
      {
        examples: [['workspace_admin']],
        title: 'Roles',
        description: 'Names of the Workspace roles assigned directly to the member.',
      },
    ),
    group_grants: t.Array(AdminWorkspaceGroupGrantOUTSchema, {
      title: 'Group Grants',
      description:
        'Groups assigned to the Workspace that grant the member roles, with the roles each one grants.',
    }),
    externally_managed: t.Boolean({
      examples: [false],
      title: 'Externally Managed',
      description:
        'Whether the member is managed by an external identity provider, through SSO or SCIM.',
    }),
    status: MemberStatusSchema,
  },
  { title: 'AdminWorkspaceMemberOUT' },
)

export const AdminWorkspaceUsersOUTSchema = t.Object(
  {
    items: t.Array(AdminWorkspaceMemberOUTSchema, {
      title: 'Items',
      description: 'Members of the Workspace on this page, direct or through a group.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      examples: [42],
      title: 'Total',
      description: 'Total number of members of the Workspace.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      examples: [1],
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      examples: [25],
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'AdminWorkspaceUsersOUT' },
)

export const AddOrUpdateUsersToWorkspaceOUTSchema = t.Object(
  {
    added_members_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Added Members Count',
      description: 'Number of users added to the Workspace.',
    }),
    updated_members_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Updated Members Count',
      description: 'Number of Workspace members updated.',
    }),
  },
  { title: 'AddOrUpdateUsersToWorkspaceOUT' },
)

export const WorkspaceRoleSchema = t.UnionEnum(['A', 'M'], {
  title: 'WorkspaceRole',
  default: undefined,
})

export const AdminWorkspaceMemberUpsertSingleINSchema = t.Object(
  {
    add_roles: t.Optional(
      t.Union([t.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), t.Null()], {
        examples: [['48436751-ee56-44bd-8a2d-712233977821']],
        title: 'Add Roles',
        description:
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
      }),
    ),
    add_role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          examples: [['user']],
          title: 'Add Role Names',
          description:
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        },
      ),
    ),
    remove_roles: t.Optional(
      t.Union([t.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), t.Null()], {
        examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
        title: 'Remove Roles',
        description:
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
      }),
    ),
    remove_role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          examples: [['dev']],
          title: 'Remove Role Names',
          description:
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        },
      ),
    ),
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(WorkspaceRoleSchema, { minItems: 1 }),
          t.Array(StaticWorkspaceRolesSchema, { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          title: 'Role Name',
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: t.Optional(
      t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, t.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    user_uuid: t.String({
      format: 'uuid',
      title: 'User Uuid',
      description: 'User ID of the Workspace member.',
    }),
  },
  {
    title: 'AdminWorkspaceMemberUpsertSingleIN',
    description:
      'Workspace member to add or update, either by setting its roles or by adding and removing some.',
  },
)

export const AdminWorkspaceMemberUpsertINSchema = t.Object(
  {
    members: t.Optional(
      t.Union([t.Array(AdminWorkspaceMemberUpsertSingleINSchema), t.Null()], {
        title: 'Members',
        description:
          "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
      }),
    ),
  },
  { title: 'AdminWorkspaceMemberUpsertIN' },
)

export const AddUsersToWorkspaceOUTSchema = t.Object(
  {
    added_members_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Added Members Count',
      description: 'Number of users added to the Workspace.',
    }),
  },
  { title: 'AddUsersToWorkspaceOUT' },
)

export const AdminWorkspaceMemberSingleINSchema = t.Object(
  {
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(WorkspaceRoleSchema, { minItems: 1 }),
          t.Array(StaticWorkspaceRolesSchema, { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          title: 'Role Name',
          description:
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          deprecated: true,
        },
      ),
    ),
    role: t.Optional(
      t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, t.Null()], {
        description:
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        deprecated: true,
      }),
    ),
    user_uuid: t.String({
      format: 'uuid',
      title: 'User Uuid',
      description: 'User ID of the Workspace member.',
    }),
  },
  { title: 'AdminWorkspaceMemberSingleIN' },
)

export const AdminWorkspaceMemberINSchema = t.Object(
  {
    members: t.Optional(
      t.Union([t.Array(AdminWorkspaceMemberSingleINSchema), t.Null()], {
        title: 'Members',
        description: 'Workspace members to add or update.',
      }),
    ),
  },
  { title: 'AdminWorkspaceMemberIN' },
)

export const RemoveWorkspaceMembersOUTSchema = t.Object(
  {
    deleted_members_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Deleted Members Count',
      description: 'Number of Workspace members removed.',
    }),
    not_deleted_members: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], {
        title: 'Not Deleted Members',
        description: 'Users that could not be removed.',
      }),
    ),
  },
  { title: 'RemoveWorkspaceMembersOUT' },
)

export const BaseWorkspaceMemberINSchema = t.Object(
  {
    user_uuid: t.String({
      format: 'uuid',
      title: 'User Uuid',
      description: 'User ID of the Workspace member.',
    }),
  },
  { title: 'BaseWorkspaceMemberIN' },
)

export const RemoveWorkspaceMembersINSchema = t.Object(
  {
    members: t.Array(BaseWorkspaceMemberINSchema, {
      title: 'Members',
      description: 'Workspace members to remove.',
    }),
  },
  { title: 'RemoveWorkspaceMembersIN' },
)

export const TokenLimitsByModelSchema = t.Object(
  {
    tokens_per_minute: t.Integer({
      maximum: 9007199254740991,
      title: 'Tokens Per Minute',
      description: 'Maximum tokens allowed per minute.',
    }),
    tokens_per_month: t.Integer({
      maximum: 9007199254740991,
      title: 'Tokens Per Month',
      description: 'Maximum tokens allowed per month.',
    }),
  },
  { title: 'TokenLimitsByModel' },
)

export const RateLimitsOUTSchema = t.Object(
  {
    requests_per_second: t.Integer({
      maximum: 9007199254740991,
      title: 'Requests Per Second',
      description: 'Maximum API requests allowed per second.',
    }),
    tokens_limits_by_model: t.Record(t.String(), TokenLimitsByModelSchema, {
      title: 'Tokens Limits By Model',
      description: 'Token limits for each model.',
    }),
  },
  { title: 'RateLimitsOUT' },
)

export const UsageLimitsSchema = t.Object(
  {
    no_monthly_limit: t.Optional(
      t.Boolean({
        title: 'No Monthly Limit',
        description: 'Whether no monthly usage limit is configured.',
        default: false,
      }),
    ),
    monthly_limit_reached: t.Boolean({
      title: 'Monthly Limit Reached',
      description: 'Whether the monthly usage limit has been reached.',
    }),
    usage: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Usage',
        description: 'Current usage counted against the limit.',
      }),
    ),
    vibe_usage: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Vibe Usage',
        description: 'Current Vibe usage counted against the limit.',
      }),
    ),
    total_usage: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Total Usage',
        description: 'Total current usage counted against the limit.',
      }),
    ),
    usage_limit: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Usage Limit',
        description: 'Current usage limit.',
      }),
    ),
  },
  { title: 'UsageLimits' },
)

export const LimitsContextSchema = t.Object(
  {
    completion: UsageLimitsSchema,
    last_payment_failure: t.Boolean({
      title: 'Last Payment Failure',
      description: 'Whether the latest payment attempt failed.',
    }),
    last_payment_failure_protection: t.Union([t.Boolean(), t.Null()], {
      title: 'Last Payment Failure Protection',
      description: 'Whether payment failure protection is enabled.',
    }),
    currency: t.String({
      examples: ['USD'],
      title: 'Currency',
      description: 'Currency used for usage and limit amounts.',
    }),
  },
  { title: 'LimitsContext' },
)

export const LimitsOUTSchema = t.Object({ limits: LimitsContextSchema }, { title: 'LimitsOUT' })

export const NewUsageLimitINSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      title: 'Amount',
      description: 'The monthly cap on what the organization is billed beyond its included usage.',
    }),
    no_monthly_limit: t.Optional(
      t.Boolean({
        title: 'No Monthly Limit',
        description: 'Whether to remove the monthly cap.',
        default: false,
      }),
    ),
  },
  { title: 'NewUsageLimitIN' },
)

export const ApiZoneSchema = t.UnionEnum(['global', 'us', 'eu'], {
  title: 'ApiZone',
  default: undefined,
})

export const BasicModelUsageDataJSONSchema = t.Object(
  {
    models: t.Record(t.String(), t.Record(t.String(), t.Array(t.Object({}))), {
      title: 'Models',
      description: 'Usage data grouped by model.',
    }),
  },
  { title: 'BasicModelUsageDataJSON' },
)

export const FineTuningDataJSONSchema = t.Object(
  {
    training: t.Record(t.String(), t.Record(t.String(), t.Array(t.Object({}))), {
      title: 'Training',
      description: 'Fine-tuning training usage.',
    }),
    storage: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      title: 'Storage',
      description: 'Fine-tuning storage usage.',
    }),
  },
  { title: 'FineTuningDataJSON' },
)

export const LagoEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'LagoEventType', default: undefined },
)

export const LibrariesAPIUsageDataJSONSchema = t.Object(
  {
    pages: BasicModelUsageDataJSONSchema,
    tokens: BasicModelUsageDataJSONSchema,
    audio_seconds: BasicModelUsageDataJSONSchema,
  },
  { title: 'LibrariesAPIUsageDataJSON' },
)

export const ServiceTierSchema = t.UnionEnum(['standard', 'priority'], {
  title: 'ServiceTier',
  description: 'The service tier a request is resolved to and routed on.',
  default: undefined,
})

export const PriceDataSchema = t.Object(
  {
    event_type: t.Union([LagoEventTypeSchema, t.Null()], {
      description: 'Billing event type for the price.',
    }),
    billing_metric: t.String({
      title: 'Billing Metric',
      description: 'Billing metric this price applies to.',
    }),
    billing_group: t.String({
      title: 'Billing Group',
      description: 'Billing metric group this price applies to.',
    }),
    api_zone: ApiZoneSchema,
    service_tier: ServiceTierSchema,
    price: t.Union([t.Number(), t.String()], {
      title: 'Price',
      description: 'Unit price for the billing metric.',
    }),
  },
  { title: 'PriceData' },
)

export const VibeCodeUsageDataJSONSchema = t.Object(
  {
    completion: BasicModelUsageDataJSONSchema,
    ocr: BasicModelUsageDataJSONSchema,
    connectors: BasicModelUsageDataJSONSchema,
    audio: BasicModelUsageDataJSONSchema,
    audio_characters: BasicModelUsageDataJSONSchema,
  },
  { title: 'VibeCodeUsageDataJSON' },
)

export const UsageOUTJSONSchema = t.Object(
  {
    completion: BasicModelUsageDataJSONSchema,
    ocr: BasicModelUsageDataJSONSchema,
    connectors: BasicModelUsageDataJSONSchema,
    libraries_api: LibrariesAPIUsageDataJSONSchema,
    fine_tuning: FineTuningDataJSONSchema,
    audio: BasicModelUsageDataJSONSchema,
    audio_characters: BasicModelUsageDataJSONSchema,
    audio_agents: BasicModelUsageDataJSONSchema,
    vibe_usage: t.Number({
      title: 'Vibe Usage',
      description: 'Legacy Vibe usage field. Always 0; use the Vibe usage API instead.',
    }),
    vibe_code: VibeCodeUsageDataJSONSchema,
    chat: BasicModelUsageDataJSONSchema,
    date: t.Date({ title: 'Date', description: 'Reference date for the usage period.' }),
    previous_month: t.Union([t.String(), t.Null()], {
      title: 'Previous Month',
      description: 'Previous month in the usage report.',
    }),
    next_month: t.Union([t.String(), t.Null()], {
      title: 'Next Month',
      description: 'Next month in the usage report.',
    }),
    start_date: t.Date({ title: 'Start Date', description: 'Start of the usage period.' }),
    end_date: t.Date({ title: 'End Date', description: 'End of the usage period.' }),
    currency: t.Union([t.String(), t.Null()], {
      title: 'Currency',
      description: 'Currency used for usage prices.',
    }),
    currency_symbol: t.Union([t.String(), t.Null()], {
      title: 'Currency Symbol',
      description: 'Currency symbol used for usage prices.',
    }),
    prices: t.Union([t.Array(PriceDataSchema), t.Null()], {
      title: 'Prices',
      description: 'Prices used to calculate usage amounts.',
    }),
  },
  { title: 'UsageOUTJSON' },
)

export const TargetTypeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'TargetType', default: undefined },
)

export const AuditLogEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'AuditLogEventType', default: undefined },
)

export const AuditLogOutSchema = t.Object(
  {
    created_at: t.Date({
      title: 'Created At',
      description: 'Time when the audit log entry was created.',
    }),
    actor_type: ActorTypeSchema,
    actor_metadata: t.Record(t.String(), t.String(), {
      title: 'Actor Metadata',
      description: 'Details about who performed the action.',
    }),
    event_type: AuditLogEventTypeSchema,
    event_metadata: t.Record(t.String(), t.String(), {
      title: 'Event Metadata',
      description: 'Details about the recorded action.',
    }),
    target_type: TargetTypeSchema,
    target_metadata: t.Record(t.String(), t.String(), {
      title: 'Target Metadata',
      description: 'Details about the affected resource.',
    }),
    log_id: t.Integer({
      maximum: 9007199254740991,
      title: 'Log Id',
      description: 'Audit log entry ID.',
    }),
    organization_uuid: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Organization Uuid',
        description: 'Organization ID for the audit log entry.',
      }),
    ),
    workspace_uuid: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workspace Uuid',
        description: 'Workspace ID for the audit log entry.',
      }),
    ),
  },
  { title: 'AuditLogOut' },
)

export const AdminUserGroupOutSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid', description: 'User group ID.' }),
    name: t.String({
      maxLength: 255,
      examples: ['Engineering Team'],
      title: 'Name',
      description: 'Name of the user group.',
    }),
    description: t.Union([t.String({ maxLength: 255 }), t.Null()], {
      examples: ['Members of the platform engineering team'],
      title: 'Description',
      description: 'Optional description of the user group.',
    }),
    externally_managed: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Externally Managed',
        description: 'Whether the group is managed by an external system.',
      }),
    ),
    organization_role: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Organization Role',
        description: 'Organization role assigned to the group.',
      }),
    ),
  },
  { title: 'AdminUserGroupOut' },
)

export const AdminUserGroupsOutSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      title: 'Total',
      description: 'Total number of user groups that match the request.',
    }),
    items: t.Array(AdminUserGroupOutSchema, {
      title: 'Items',
      description: 'User groups on this page.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'AdminUserGroupsOut' },
)

export const AdminUserGroupInSchema = t.Object(
  {
    name: t.String({
      maxLength: 255,
      examples: ['Engineering Team'],
      title: 'Name',
      description: 'Name of the user group.',
    }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        examples: ['Members of the platform engineering team'],
        title: 'Description',
        description: 'Optional description of the user group.',
      }),
    ),
  },
  { title: 'AdminUserGroupIn' },
)

export const AdminProvisionGroupToWorkspaceInSchema = t.Object(
  {
    user_group_uuid: t.String({
      format: 'uuid',
      title: 'User Group Uuid',
      description: 'User group ID to provision.',
    }),
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID where the group is provisioned.',
    }),
    workspace_role: t.Optional(
      t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, t.Null()], {
        description:
          "Workspace role value to assign to the group. Mutually exclusive with 'workspace_role_name'.",
      }),
    ),
    workspace_role_name: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          title: 'Workspace Role Name',
          description:
            "Workspace role name to assign to the group. Mutually exclusive with 'workspace_role'.",
        },
      ),
    ),
  },
  { title: 'AdminProvisionGroupToWorkspaceIn' },
)

export const AdminUpdateUserGroupInSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        examples: ['Engineering Team'],
        title: 'Name',
        description: 'Updated name of the user group.',
      }),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        examples: ['Members of the platform engineering team'],
        title: 'Description',
        description:
          'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
      }),
    ),
  },
  { title: 'AdminUpdateUserGroupIn' },
)

export const AdminUserGroupMemberOutSchema = t.Object(
  {
    user_uuid: t.String({
      format: 'uuid',
      title: 'User Uuid',
      description: 'User ID of the group member.',
    }),
    name: t.Union([t.String(), t.Null()], {
      examples: ['Alice Martin'],
      title: 'Name',
      description: 'Name of the group member.',
    }),
    email: t.Union([t.String(), t.Null()], {
      examples: ['alice.martin@example.com'],
      title: 'Email',
      description: 'Email address of the group member.',
    }),
  },
  { title: 'AdminUserGroupMemberOut' },
)

export const AdminUserGroupMembersOutSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      title: 'Total',
      description: 'Total number of group members that match the request.',
    }),
    members: t.Array(AdminUserGroupMemberOutSchema, {
      title: 'Members',
      description: 'Group members on this page.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'AdminUserGroupMembersOut' },
)

export const AdminAssignUsersToGroupInSchema = t.Object(
  {
    user_uuids: t.Array(t.String({ format: 'uuid' }), {
      title: 'User Uuids',
      description: 'User IDs to add to the group.',
    }),
  },
  { title: 'AdminAssignUsersToGroupIn' },
)

export const WorkspaceRoleRefSchema = t.Object(
  { name: t.String({ title: 'Name' }), uuid: t.String({ format: 'uuid', title: 'Uuid' }) },
  { title: 'WorkspaceRoleRef' },
)

export const GroupWorkspaceAssignmentOutSchema = t.Object(
  {
    roles: t.Array(WorkspaceRoleRefSchema, { title: 'Roles' }),
    role_uuid: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Role Uuid',
        description:
          'Deprecated: Workspace assignments now support multiple roles. This field only contains the UUID of the first entry in `roles`; use `roles` instead.',
        deprecated: true,
      }),
    ),
    role_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Role Name',
        description:
          'Deprecated: Workspace assignments now support multiple roles. This field only contains the name of the first entry in `roles`; use `roles` instead.',
        deprecated: true,
      }),
    ),
    workspace_uuid: t.String({ format: 'uuid', title: 'Workspace Uuid' }),
    workspace_name: t.String({
      examples: ['Product Team'],
      title: 'Workspace Name',
      description: 'Name of the Workspace.',
    }),
    created: t.Date({ title: 'Created' }),
  },
  { title: 'GroupWorkspaceAssignmentOut' },
)

export const GroupWorkspaceAssignmentsOutSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      title: 'Total',
      description: 'Total number of Workspace assignments that match the request.',
    }),
    items: t.Array(GroupWorkspaceAssignmentOutSchema, {
      title: 'Items',
      description: 'Workspace assignments on this page.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      title: 'Page',
      description: 'Page number returned.',
    }),
    page_size: t.Integer({
      maximum: 9007199254740991,
      title: 'Page Size',
      description: 'Maximum number of results per page.',
    }),
  },
  { title: 'GroupWorkspaceAssignmentsOut' },
)

export const AdminAssignGroupToWorkspaceInSchema = t.Object(
  {
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema]), { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role: t.Optional(
      t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, t.Null()], {
        description: "Deprecated single role value. Use 'role_names' instead.",
        deprecated: true,
      }),
    ),
    workspace_uuid: t.String({ format: 'uuid', title: 'Workspace Uuid' }),
  },
  { title: 'AdminAssignGroupToWorkspaceIn' },
)

export const AdminUpdateGroupWorkspaceAssignmentInSchema = t.Object(
  {
    add_roles: t.Optional(
      t.Union([t.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), t.Null()], {
        examples: [['48436751-ee56-44bd-8a2d-712233977821']],
        title: 'Add Roles',
        description:
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
      }),
    ),
    add_role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          examples: [['user']],
          title: 'Add Role Names',
          description:
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        },
      ),
    ),
    remove_roles: t.Optional(
      t.Union([t.Array(StaticWorkspaceRolesSchema, { minItems: 1 }), t.Null()], {
        examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
        title: 'Remove Roles',
        description:
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
      }),
    ),
    remove_role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          examples: [['dev']],
          title: 'Remove Role Names',
          description:
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        },
      ),
    ),
    role_names: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ],
              { default: undefined },
            ),
            { minItems: 1 },
          ),
          t.Null(),
        ],
        {
          title: 'Role Names',
          description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
        },
      ),
    ),
    roles: t.Optional(
      t.Union(
        [
          t.Array(t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema]), { minItems: 1 }),
          t.Null(),
        ],
        {
          title: 'Roles',
          description: "Role values to assign. Mutually exclusive with 'role_names'.",
        },
      ),
    ),
    role: t.Optional(
      t.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, t.Null()], {
        description: "Deprecated single role value. Use 'role_names' instead.",
        deprecated: true,
      }),
    ),
  },
  {
    title: 'AdminUpdateGroupWorkspaceAssignmentIn',
    description: "Either set the group's roles on the Workspace, or add and remove some of them.",
  },
)

export const AdminUpdateUserGroupOrganizationRoleInSchema = t.Object(
  {
    organization_role: t.Union(
      [
        t.UnionEnum(['member', 'billing_manager', 'organization_admin'], { default: undefined }),
        UserRoleSchema,
        StaticOrganizationRolesSchema,
      ],
      {
        title: 'Organization Role',
        description:
          'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
      },
    ),
  },
  { title: 'AdminUpdateUserGroupOrganizationRoleIn' },
)

export const ActionAvailableSchema = t.Object(
  { status: t.Optional(t.Literal('available', { title: 'Status', default: 'available' })) },
  { title: 'ActionAvailable', description: 'The viewer may perform the action on the resource.' },
)

export const RotateUnavailableReasonSchema = t.UnionEnum(
  ['unsupported_scope', 'key_expired', 'not_allowed'],
  {
    title: 'RotateUnavailableReason',
    description:
      'Machine-readable reason why an API key cannot be rotated.\n\nThis is the single field shared across services to describe rotation eligibility. An absent\nreason (None) means the key can be rotated; any value means it cannot, and identifies why so\nconsumers (e.g. the dashboard rotate button) can show an appropriate message without hardcoding\nthe rules. Consumers should treat unknown values as "rotation unavailable".\n\nKey-state reasons depend on the key\'s own state (e.g. expiry) and are determined where the key\nlives, e.g. Albe. Permission-based reasons are request-scoped (they depend on who is asking) and can\nonly be determined where the acting user is known, e.g. the dashboard. When both apply, the\nkey-state reason wins.',
    default: undefined,
  },
)

export const ActionUnavailableRotateUnavailableReasonSchema = t.Object(
  {
    status: t.Optional(t.Literal('unavailable', { title: 'Status', default: 'unavailable' })),
    reason: t.Optional(t.Union([RotateUnavailableReasonSchema, t.Null()])),
  },
  { title: 'ActionUnavailable[RotateUnavailableReason]' },
)

export const DeleteUnavailableReasonSchema = t.Literal('not_allowed', {
  title: 'DeleteUnavailableReason',
  description:
    'Machine-readable reason why an API key cannot be deleted.\n\nDeletion eligibility currently turns on a single request-scoped permission: whether the acting\nuser may delete (archive) the key. The reason is therefore determined where the acting user is\nknown (e.g. the dashboard), not from the key\'s scope or state. Consumers should treat unknown\nvalues as "delete unavailable".',
})

export const ActionUnavailableDeleteUnavailableReasonSchema = t.Object(
  {
    status: t.Optional(t.Literal('unavailable', { title: 'Status', default: 'unavailable' })),
    reason: t.Optional(t.Union([DeleteUnavailableReasonSchema, t.Null()])),
  },
  { title: 'ActionUnavailable[DeleteUnavailableReason]' },
)

export const APIKeyActionsSchema = t.Object(
  {
    rotate: t.Optional(
      t.Union(
        [
          t.Union([ActionAvailableSchema, ActionUnavailableRotateUnavailableReasonSchema]),
          t.Null(),
        ],
        { title: 'Rotate' },
      ),
    ),
    delete: t.Optional(
      t.Union(
        [
          t.Union([ActionAvailableSchema, ActionUnavailableDeleteUnavailableReasonSchema]),
          t.Null(),
        ],
        { title: 'Delete' },
      ),
    ),
  },
  {
    title: 'APIKeyActions',
    description:
      'Per-action availability for an API key, keyed by action name.\n\nThis is the generic, reusable shape for surfacing what a viewer may do with a resource on\nget/list endpoints: each action maps to a value that is either available or unavailable with an\noptional reason code. Add fields here as more actions are exposed.\n\nEvery action is opt-in: fields default to ``None`` (the action is absent), and an absent action\nmeans "unavailable, with no specified reason". An action is only available when a producer\nexplicitly sets it to ``ActionAvailable``. This keeps permissions opt-in rather than opt-out, so\nforgetting to populate an action can never accidentally expose it.',
  },
)

export const APIKeyProductSchema = t.UnionEnum(['API', 'Mistral Code', 'Vibe'], {
  title: 'APIKeyProduct',
  default: undefined,
})

export const APIKeyExtendedOUTSchema = t.Object(
  {
    key_id: t.String({ format: 'uuid', title: 'Key Id', description: 'API key ID.' }),
    key: t.Union([t.String(), t.Null()], {
      examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'],
      title: 'Key',
      description: 'Plaintext API key value. Only returned at creation time.',
    }),
    name: t.Union([t.String(), t.Null()], {
      examples: ['Production API Key'],
      title: 'Name',
      description: 'Name of the API key.',
    }),
    hidden_key: t.String({
      examples: ['HQSx...Ug6Y'],
      title: 'Hidden Key',
      description: 'Masked API key value for display.',
    }),
    created_at: t.Union([t.Date(), t.Null()], {
      title: 'Created At',
      description: 'Time when the API key was created.',
    }),
    expiration_date: t.Union([t.Date(), t.Null()], {
      title: 'Expiration Date',
      description: 'Date when the API key expires.',
    }),
    actions: APIKeyActionsSchema,
    workspace_id: t.Union([t.String({ format: 'uuid' }), t.Null()], {
      title: 'Workspace Id',
      description: 'Workspace ID for the API key.',
    }),
    workspace_name: t.Union([t.String(), t.Null()], {
      examples: ['Product Team'],
      title: 'Workspace Name',
      description: 'Name of the Workspace for the API key.',
    }),
    created_by: t.Union([t.String(), t.Null()], {
      examples: ['alice.martin@example.com'],
      title: 'Created By',
      description: 'User or API key that created this API key.',
    }),
    user_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        title: 'User Id',
        description: 'ID of the user who owns the API key. Null for keys not owned by a user.',
      }),
    ),
    service_account_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        examples: ['6d3f9a1c-2b7e-4c8a-9f10-1a2b3c4d5e6f'],
        title: 'Service Account Id',
        description:
          'ID of the service account that owns the API key. Null for keys not owned by a service account.',
      }),
    ),
    product: t.Union([APIKeyProductSchema, t.Null()], {
      description: 'Product the API key belongs to.',
    }),
    last_used: t.Union([t.Date(), t.Null()], {
      title: 'Last Used',
      description: 'Date when the API key was last used.',
    }),
    can_delete: t.Union([t.Boolean(), t.Null()], {
      title: 'Can Delete',
      description: 'Whether you can delete this API key.',
    }),
  },
  { title: 'APIKeyExtendedOUT' },
)

export const APIKeysExtendedOUTSchema = t.Object(
  {
    keys: t.Array(APIKeyExtendedOUTSchema, {
      title: 'Keys',
      description: 'API keys for the Organization.',
    }),
  },
  { title: 'APIKeysExtendedOUT' },
)

export const APIKeyOUTSchema = t.Object(
  {
    key_id: t.String({ format: 'uuid', title: 'Key Id', description: 'API key ID.' }),
    key: t.Union([t.String(), t.Null()], {
      examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'],
      title: 'Key',
      description: 'Plaintext API key value. Only returned at creation time.',
    }),
    name: t.Union([t.String(), t.Null()], {
      examples: ['Production API Key'],
      title: 'Name',
      description: 'Name of the API key.',
    }),
    hidden_key: t.String({
      examples: ['HQSx...Ug6Y'],
      title: 'Hidden Key',
      description: 'Masked API key value for display.',
    }),
    created_at: t.Union([t.Date(), t.Null()], {
      title: 'Created At',
      description: 'Time when the API key was created.',
    }),
    expiration_date: t.Union([t.Date(), t.Null()], {
      title: 'Expiration Date',
      description: 'Date when the API key expires.',
    }),
    actions: APIKeyActionsSchema,
  },
  { title: 'APIKeyOUT' },
)

export const AdminCreateAPIKeyINSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        examples: ['Production API Key'],
        title: 'Name',
        description: 'Optional name for the API key.',
      }),
    ),
    expiration: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Expiration',
        description: 'Date when the API key should expire.',
      }),
    ),
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID for the API key.',
    }),
    user_id: t.String({
      format: 'uuid',
      title: 'User Id',
      description: 'ID of the user the API key is created for.',
    }),
  },
  { title: 'AdminCreateAPIKeyIN' },
)

export const DeleteAPIKeyOUTSchema = t.Object(
  {
    detail: t.String({
      examples: ['API key deleted successfully'],
      title: 'Detail',
      description: 'API key deletion result message.',
    }),
  },
  { title: 'DeleteAPIKeyOUT' },
)

export const AdminScimSyncTriggerOUTSchema = t.Object(
  {
    run_id: t.String({
      format: 'uuid',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
      title: 'Run Id',
      description: 'Unique identifier of the created SCIM synchronization run.',
    }),
  },
  { title: 'AdminScimSyncTriggerOUT' },
)

export const ScimSyncRunStatusSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'SUCCESS', 'SKIPPED', 'FAILED'],
  { title: 'ScimSyncRunStatus', default: undefined },
)

export const AdminScimSyncActiveRunOUTSchema = t.Object(
  {
    run_id: t.String({
      format: 'uuid',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
      title: 'Run Id',
      description: 'Unique identifier of the already active SCIM synchronization run.',
    }),
    status: ScimSyncRunStatusSchema,
  },
  { title: 'AdminScimSyncActiveRunOUT' },
)

export const AdminScimSyncConfigSchema = t.Object(
  {
    delete_missing_groups: t.Optional(
      t.Boolean({
        examples: [false],
        title: 'Delete Missing Groups',
        description: 'Delete Organization groups that are absent from the SCIM provider.',
        default: false,
      }),
    ),
    deprovision_users: t.Optional(
      t.Boolean({
        examples: [false],
        title: 'Deprovision Users',
        description:
          'Remove Organization users that are inactive or absent from the SCIM provider.',
        default: false,
      }),
    ),
    sync_users: t.Boolean({
      examples: [true],
      title: 'Sync Users',
      description: 'Add users found in the SCIM provider to the Organization.',
    }),
    sync_groups: t.Boolean({
      examples: [true],
      title: 'Sync Groups',
      description: 'Synchronize group metadata from the SCIM provider.',
    }),
    sync_memberships: t.Boolean({
      examples: [true],
      title: 'Sync Memberships',
      description: 'Synchronize additions and removals of users in SCIM groups.',
    }),
  },
  { title: 'AdminScimSyncConfig' },
)

export const AdminScimSyncTriggerINSchema = t.Object(
  {
    dry_run: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Dry Run',
        description: 'Preview all synchronization changes without applying them.',
        default: true,
      }),
    ),
    sync_config: t.Optional(
      t.Union([AdminScimSyncConfigSchema, t.Null()], {
        examples: [
          {
            delete_missing_groups: false,
            deprovision_users: false,
            sync_groups: true,
            sync_memberships: true,
            sync_users: true,
          },
        ],
        description:
          'Categories to synchronize. Required when dry_run is false; ignored for dry runs.',
      }),
    ),
  },
  { title: 'AdminScimSyncTriggerIN' },
)

export const ScimSyncUserRefOutSchema = t.Object(
  {
    uuid: t.String({ examples: ['11111111-1111-4111-8111-000000000001'], title: 'Uuid' }),
    userName: t.Optional(t.String({ examples: ['ada@example.com'], title: 'Username' })),
  },
  { title: 'ScimSyncUserRefOut' },
)

export const ScimSyncUserActionOutSchema = t.Object(
  { user: ScimSyncUserRefOutSchema },
  { title: 'ScimSyncUserActionOut' },
)

export const ScimSyncUsersSummaryOutSchema = t.Object(
  {
    provision: t.Array(ScimSyncUserActionOutSchema, { title: 'Provision' }),
    deprovision: t.Array(ScimSyncUserActionOutSchema, { title: 'Deprovision' }),
  },
  { title: 'ScimSyncUsersSummaryOut' },
)

export const ScimSyncGroupRefOutSchema = t.Object(
  {
    uuid: t.String({ examples: ['33333333-3333-4333-8333-000000000001'], title: 'Uuid' }),
    groupName: t.String({ examples: ['Platform Team'], title: 'Groupname' }),
  },
  { title: 'ScimSyncGroupRefOut' },
)

export const ScimSyncGroupActionOutSchema = t.Object(
  { group: ScimSyncGroupRefOutSchema },
  { title: 'ScimSyncGroupActionOut' },
)

export const ScimSyncGroupUpdateActionOutSchema = t.Object(
  {
    group: ScimSyncGroupRefOutSchema,
    previous_groupName: t.String({
      examples: ['Platform Engineering'],
      title: 'Previous Groupname',
    }),
  },
  { title: 'ScimSyncGroupUpdateActionOut' },
)

export const ScimSyncGroupsSummaryOutSchema = t.Object(
  {
    create: t.Array(ScimSyncGroupActionOutSchema, { title: 'Create' }),
    update: t.Array(ScimSyncGroupUpdateActionOutSchema, { title: 'Update' }),
    delete: t.Array(ScimSyncGroupActionOutSchema, { title: 'Delete' }),
  },
  { title: 'ScimSyncGroupsSummaryOut' },
)

export const ScimSyncMembershipActionOutSchema = t.Object(
  {
    group: ScimSyncGroupRefOutSchema,
    users_added: t.Array(ScimSyncUserRefOutSchema, { title: 'Users Added' }),
    users_removed: t.Array(ScimSyncUserRefOutSchema, { title: 'Users Removed' }),
  },
  { title: 'ScimSyncMembershipActionOut' },
)

export const ScimSyncSummaryOutSchema = t.Object(
  {
    users: ScimSyncUsersSummaryOutSchema,
    groups: ScimSyncGroupsSummaryOutSchema,
    memberships: t.Array(ScimSyncMembershipActionOutSchema, { title: 'Memberships' }),
  },
  { title: 'ScimSyncSummaryOut' },
)

export const AdminScimSyncRunOUTSchema = t.Object(
  {
    run_id: t.String({
      format: 'uuid',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
      title: 'Run Id',
      description: 'Unique identifier of the SCIM synchronization run.',
    }),
    status: ScimSyncRunStatusSchema,
    dry_run: t.Boolean({
      examples: [true],
      title: 'Dry Run',
      description: 'Whether the run only previewed changes.',
    }),
    sync_config: t.Union([AdminScimSyncConfigSchema, t.Null()], {
      examples: [
        {
          delete_missing_groups: true,
          deprovision_users: true,
          sync_groups: true,
          sync_memberships: true,
          sync_users: true,
        },
      ],
      description: 'Categories selected for this synchronization run.',
    }),
    created_at: t.Date({
      examples: ['2026-07-28T10:00:00Z'],
      title: 'Created At',
      description: 'Time at which the synchronization run was created.',
    }),
    started_at: t.Union([t.Date(), t.Null()], {
      examples: ['2026-07-28T10:00:01Z'],
      title: 'Started At',
      description: 'Time at which processing started, if it has started.',
    }),
    finished_at: t.Union([t.Date(), t.Null()], {
      examples: ['2026-07-28T10:00:05Z'],
      title: 'Finished At',
      description: 'Time at which processing finished, if it has finished.',
    }),
    summary: t.Union([ScimSyncSummaryOutSchema, t.Null()], {
      description: 'Preview or result summary, available after the synchronization plan is built.',
    }),
    error_message: t.Union([t.String(), t.Null()], {
      title: 'Error Message',
      description: 'Failure detail when the synchronization run could not complete.',
    }),
  },
  { title: 'AdminScimSyncRunOUT' },
)

export const VibeActiveUsersStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    nb_active_users_total: t.Integer({
      maximum: 9007199254740991,
      examples: [148],
      title: 'Nb Active Users Total',
    }),
    nb_active_users_cli: t.Integer({
      maximum: 9007199254740991,
      examples: [96],
      title: 'Nb Active Users Cli',
    }),
    nb_active_users_acp: t.Integer({
      maximum: 9007199254740991,
      examples: [40],
      title: 'Nb Active Users Acp',
    }),
    nb_active_users_programmatic: t.Integer({
      maximum: 9007199254740991,
      examples: [12],
      title: 'Nb Active Users Programmatic',
    }),
  },
  { title: 'VibeActiveUsersStat' },
)

export const VibeConsumedTokensStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    model: t.String({ examples: ['codestral-latest'], title: 'Model' }),
    cached_tokens: t.Integer({
      maximum: 9007199254740991,
      examples: [128000],
      title: 'Cached Tokens',
    }),
    input_tokens: t.Integer({
      maximum: 9007199254740991,
      examples: [512000],
      title: 'Input Tokens',
    }),
    output_tokens: t.Integer({
      maximum: 9007199254740991,
      examples: [98000],
      title: 'Output Tokens',
    }),
  },
  { title: 'VibeConsumedTokensStat' },
)

export const VibeNextEditActiveUsersStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    nb_active_users: t.Integer({
      maximum: 9007199254740991,
      examples: [87],
      title: 'Nb Active Users',
    }),
  },
  { title: 'VibeNextEditActiveUsersStat' },
)

export const VibeNextEditModifiedLOCStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    lines_inserted: t.Integer({
      maximum: 9007199254740991,
      examples: [4200],
      title: 'Lines Inserted',
    }),
    lines_deleted: t.Integer({
      maximum: 9007199254740991,
      examples: [1800],
      title: 'Lines Deleted',
    }),
    lines_unchanged: t.Integer({
      maximum: 9007199254740991,
      examples: [12000],
      title: 'Lines Unchanged',
    }),
    lines_total: t.Integer({ maximum: 9007199254740991, examples: [18000], title: 'Lines Total' }),
  },
  { title: 'VibeNextEditModifiedLOCStat' },
)

export const VibeNextEditSuggestionStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    total_suggestions: t.Integer({
      maximum: 9007199254740991,
      examples: [5400],
      title: 'Total Suggestions',
    }),
    outcome_accepted: t.Integer({
      maximum: 9007199254740991,
      examples: [3100],
      title: 'Outcome Accepted',
    }),
    outcome_rejected: t.Integer({
      maximum: 9007199254740991,
      examples: [1500],
      title: 'Outcome Rejected',
    }),
    outcome_timeout: t.Integer({
      maximum: 9007199254740991,
      examples: [400],
      title: 'Outcome Timeout',
    }),
    outcome_aborted: t.Integer({
      maximum: 9007199254740991,
      examples: [250],
      title: 'Outcome Aborted',
    }),
    outcome_dismissed: t.Integer({
      maximum: 9007199254740991,
      examples: [150],
      title: 'Outcome Dismissed',
    }),
    force_generated_true: t.Integer({
      maximum: 9007199254740991,
      examples: [900],
      title: 'Force Generated True',
    }),
    force_generated_false: t.Integer({
      maximum: 9007199254740991,
      examples: [4500],
      title: 'Force Generated False',
    }),
    surface_widget: t.Integer({
      maximum: 9007199254740991,
      examples: [2000],
      title: 'Surface Widget',
    }),
    surface_ghost_text: t.Integer({
      maximum: 9007199254740991,
      examples: [3400],
      title: 'Surface Ghost Text',
    }),
  },
  { title: 'VibeNextEditSuggestionStat' },
)

export const VibeOrganizationStatsOUTSchema = t.Object(
  {
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    next_edit_suggestions: t.Array(VibeNextEditSuggestionStatSchema, {
      title: 'Next Edit Suggestions',
    }),
    next_edit_active_users: t.Array(VibeNextEditActiveUsersStatSchema, {
      title: 'Next Edit Active Users',
    }),
    next_edit_modified_loc: t.Array(VibeNextEditModifiedLOCStatSchema, {
      title: 'Next Edit Modified Loc',
    }),
  },
  { title: 'VibeOrganizationStatsOUT' },
)

export const VibeSessionDurationStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    total_duration_hours: t.Number({ examples: [214.5], title: 'Total Duration Hours' }),
  },
  { title: 'VibeSessionDurationStat' },
)

export const VibeSessionStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    nb_sessions: t.Integer({ maximum: 9007199254740991, examples: [342], title: 'Nb Sessions' }),
    nb_sessions_cli: t.Integer({
      maximum: 9007199254740991,
      examples: [210],
      title: 'Nb Sessions Cli',
    }),
    nb_sessions_acp: t.Integer({
      maximum: 9007199254740991,
      examples: [98],
      title: 'Nb Sessions Acp',
    }),
    nb_sessions_programmatic: t.Integer({
      maximum: 9007199254740991,
      examples: [34],
      title: 'Nb Sessions Programmatic',
    }),
  },
  { title: 'VibeSessionStat' },
)

export const VibeToolCallsByNameStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    tool_name: t.String({ examples: ['run_command'], title: 'Tool Name' }),
    count: t.Integer({ maximum: 9007199254740991, examples: [342], title: 'Count' }),
  },
  { title: 'VibeToolCallsByNameStat' },
)

export const VibeToolCallsStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    total: t.Integer({ maximum: 9007199254740991, examples: [890], title: 'Total' }),
    status_success: t.Integer({
      maximum: 9007199254740991,
      examples: [780],
      title: 'Status Success',
    }),
    status_failure: t.Integer({
      maximum: 9007199254740991,
      examples: [62],
      title: 'Status Failure',
    }),
    status_skipped: t.Integer({
      maximum: 9007199254740991,
      examples: [48],
      title: 'Status Skipped',
    }),
    approval_ask: t.Integer({ maximum: 9007199254740991, examples: [120], title: 'Approval Ask' }),
    approval_always: t.Integer({
      maximum: 9007199254740991,
      examples: [700],
      title: 'Approval Always',
    }),
    approval_never: t.Integer({
      maximum: 9007199254740991,
      examples: [70],
      title: 'Approval Never',
    }),
  },
  { title: 'VibeToolCallsStat' },
)

export const VibeUserPromptsStatSchema = t.Object(
  {
    day: t.Date({ examples: ['2025-12-17'], title: 'Day' }),
    nb_prompts_total: t.Integer({
      maximum: 9007199254740991,
      examples: [2450],
      title: 'Nb Prompts Total',
    }),
    nb_prompts_cli: t.Integer({
      maximum: 9007199254740991,
      examples: [1500],
      title: 'Nb Prompts Cli',
    }),
    nb_prompts_acp: t.Integer({
      maximum: 9007199254740991,
      examples: [720],
      title: 'Nb Prompts Acp',
    }),
    nb_prompts_programmatic: t.Integer({
      maximum: 9007199254740991,
      examples: [230],
      title: 'Nb Prompts Programmatic',
    }),
  },
  { title: 'VibeUserPromptsStat' },
)

export const VibeWorkByAgentStatSchema = t.Object(
  {
    messages_count: t.Integer({
      maximum: 9007199254740991,
      examples: [1543],
      title: 'Messages Count',
    }),
    files_count: t.Integer({ maximum: 9007199254740991, examples: [87], title: 'Files Count' }),
    images_count: t.Integer({ maximum: 9007199254740991, examples: [42], title: 'Images Count' }),
    spreadsheets_count: t.Integer({
      maximum: 9007199254740991,
      examples: [15],
      title: 'Spreadsheets Count',
    }),
    unique_conversations_count: t.Integer({
      maximum: 9007199254740991,
      examples: [312],
      title: 'Unique Conversations Count',
    }),
    agent_id: t.String({ examples: ['5d1f2a3b-4c5d-6e7f-8a9b-0c1d2e3f4a5b'], title: 'Agent Id' }),
    last_message_at: t.Date({ examples: ['2025-12-17T10:25:07Z'], title: 'Last Message At' }),
    unique_users_count: t.Integer({
      maximum: 9007199254740991,
      examples: [64],
      title: 'Unique Users Count',
    }),
  },
  { title: 'VibeWorkByAgentStat' },
)

export const VibeWorkByAgentStatsOUTSchema = t.Object(
  {
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    data: t.Array(VibeWorkByAgentStatSchema, { title: 'Data' }),
  },
  { title: 'VibeWorkByAgentStatsOUT' },
)

export const VibeWorkByTimeStatSchema = t.Object(
  {
    messages_count: t.Integer({
      maximum: 9007199254740991,
      examples: [1543],
      title: 'Messages Count',
    }),
    files_count: t.Integer({ maximum: 9007199254740991, examples: [87], title: 'Files Count' }),
    images_count: t.Integer({ maximum: 9007199254740991, examples: [42], title: 'Images Count' }),
    spreadsheets_count: t.Integer({
      maximum: 9007199254740991,
      examples: [15],
      title: 'Spreadsheets Count',
    }),
    unique_conversations_count: t.Integer({
      maximum: 9007199254740991,
      examples: [312],
      title: 'Unique Conversations Count',
    }),
    time_bucket: t.Union([t.Date(), t.Null()], {
      examples: ['2025-12-17T00:00:00Z'],
      title: 'Time Bucket',
    }),
    unique_users_count: t.Integer({
      maximum: 9007199254740991,
      examples: [128],
      title: 'Unique Users Count',
    }),
    messages_to_agents_count: t.Integer({
      maximum: 9007199254740991,
      examples: [640],
      title: 'Messages To Agents Count',
    }),
    unique_agents_count: t.Integer({
      maximum: 9007199254740991,
      examples: [12],
      title: 'Unique Agents Count',
    }),
  },
  { title: 'VibeWorkByTimeStat' },
)

export const VibeWorkByTimeStatsOUTSchema = t.Object(
  {
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    data: t.Array(VibeWorkByTimeStatSchema, { title: 'Data' }),
  },
  { title: 'VibeWorkByTimeStatsOUT' },
)

export const VibeWorkByUserStatSchema = t.Object(
  {
    messages_count: t.Integer({
      maximum: 9007199254740991,
      examples: [1543],
      title: 'Messages Count',
    }),
    files_count: t.Integer({ maximum: 9007199254740991, examples: [87], title: 'Files Count' }),
    images_count: t.Integer({ maximum: 9007199254740991, examples: [42], title: 'Images Count' }),
    spreadsheets_count: t.Integer({
      maximum: 9007199254740991,
      examples: [15],
      title: 'Spreadsheets Count',
    }),
    unique_conversations_count: t.Integer({
      maximum: 9007199254740991,
      examples: [312],
      title: 'Unique Conversations Count',
    }),
    user_id: t.String({ examples: ['9c0ab39f-0cd0-46cd-bd30-8bf2d50be5ce'], title: 'User Id' }),
    last_message_at: t.Date({ examples: ['2025-12-17T10:25:07Z'], title: 'Last Message At' }),
    unique_agents_count: t.Integer({
      maximum: 9007199254740991,
      examples: [8],
      title: 'Unique Agents Count',
    }),
    messages_to_agents_count: t.Integer({
      maximum: 9007199254740991,
      examples: [214],
      title: 'Messages To Agents Count',
    }),
  },
  { title: 'VibeWorkByUserStat' },
)

export const VibeWorkByUserStatsOUTSchema = t.Object(
  {
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    data: t.Array(VibeWorkByUserStatSchema, { title: 'Data' }),
  },
  { title: 'VibeWorkByUserStatsOUT' },
)

export const VibeWorkspaceStatsOUTSchema = t.Object(
  {
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    sessions: t.Array(VibeSessionStatSchema, { title: 'Sessions' }),
    user_prompts: t.Array(VibeUserPromptsStatSchema, { title: 'User Prompts' }),
    active_users: t.Array(VibeActiveUsersStatSchema, { title: 'Active Users' }),
    consumed_tokens: t.Array(VibeConsumedTokensStatSchema, { title: 'Consumed Tokens' }),
    tool_calls: t.Array(VibeToolCallsStatSchema, { title: 'Tool Calls' }),
    tool_calls_by_name: t.Array(VibeToolCallsByNameStatSchema, { title: 'Tool Calls By Name' }),
    session_durations: t.Array(VibeSessionDurationStatSchema, { title: 'Session Durations' }),
  },
  { title: 'VibeWorkspaceStatsOUT' },
)

export const ResponseBaseSchema = t.Object(
  {
    id: t.Optional(t.String({ example: 'cmpl-e5cc70bb28c444948073e77776eb30ef' })),
    object: t.Optional(t.String({ example: 'chat.completion' })),
    model: t.Optional(t.String({ example: 'mistral-small-latest' })),
    usage: t.Optional(UsageInfoSchema),
  },
  { title: 'ResponseBase' },
)

export const DeltaMessageSchema = t.Object(
  {
    role: t.Optional(t.Union([t.String(), t.Null()])),
    content: t.Optional(t.Union([t.String(), t.Null(), t.Array(ContentChunkSchema)])),
    tool_calls: t.Optional(t.Union([t.Null(), t.Array(ToolCallSchema)])),
    tool_call_id: t.Optional(t.Union([t.String(), t.Null()])),
    index: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        description:
          'If the completion returns multiple messages, this is to specify which message this delta is for.',
      }),
    ),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
  },
  { title: 'DeltaMessage' },
)

export const ChatCompletionResponseTokenLogprobsSchema = t.Object(
  {
    token: t.String(),
    logprob: t.Number(),
    bytes: t.Array(t.Integer({ maximum: 9007199254740991 })),
    token_id: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'ChatCompletionResponseTokenLogprobs' },
)

export const ChatCompletionResponseTokenLogprobsTopKSchema = t.Object(
  {
    token: t.String(),
    logprob: t.Number(),
    bytes: t.Array(t.Integer({ maximum: 9007199254740991 })),
    token_id: t.Integer({ maximum: 9007199254740991 }),
    top_logprobs: t.Optional(
      t.Union([t.Array(ChatCompletionResponseTokenLogprobsSchema), t.Null()]),
    ),
  },
  { title: 'ChatCompletionResponseTokenLogprobsTopK' },
)

export const ChatCompletionResponseChoiceLogprobsSchema = t.Object(
  { content: t.Array(ChatCompletionResponseTokenLogprobsTopKSchema) },
  { title: 'ChatCompletionResponseChoiceLogprobs' },
)

export const ChatCompletionChoiceSchema = t.Object(
  {
    index: t.Integer({ maximum: 9007199254740991, example: 0 }),
    message: t.Optional(AssistantMessageSchema),
    messages: t.Optional(t.Array(DeltaMessageSchema)),
    finish_reason: t.UnionEnum(['stop', 'length', 'model_length', 'error', 'tool_calls'], {
      example: 'stop',
      default: undefined,
    }),
    logprobs: t.Optional(t.Union([ChatCompletionResponseChoiceLogprobsSchema, t.Null()])),
    prompt_logprobs: t.Optional(t.Union([ChatCompletionResponseChoiceLogprobsSchema, t.Null()])),
  },
  { title: 'ChatCompletionChoice' },
)

export const ChatCompletionResponseBaseSchema = t.Intersect([
  ResponseBaseSchema,
  t.Object(
    { created: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1702256327 })) },
    { title: 'ChatCompletionResponseBase' },
  ),
])

export const ChatCompletionResponseSchema = t.Intersect([
  ChatCompletionResponseBaseSchema,
  t.Object({ choices: t.Array(ChatCompletionChoiceSchema) }, { title: 'ChatCompletionResponse' }),
])

export const FIMCompletionResponseSchema = t.Intersect([
  ChatCompletionResponseSchema,
  t.Object({ model: t.Optional(t.String({ example: 'codestral-latest' })) }),
])

export const EmbeddingResponseDataSchema = t.Object(
  {
    object: t.Optional(t.String({ example: 'embedding' })),
    embedding: t.Optional(t.Array(t.Number(), { example: [0.1, 0.2, 0.3] })),
    index: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  },
  {
    examples: [
      { object: 'embedding', embedding: [0.1, 0.2, 0.3], index: 0 },
      { object: 'embedding', embedding: [0.4, 0.5, 0.6], index: 1 },
    ],
    title: 'EmbeddingResponseData',
  },
)

export const EmbeddingResponseSchema = t.Intersect([
  ResponseBaseSchema,
  t.Object({ data: t.Array(EmbeddingResponseDataSchema) }),
])

export const CompletionResponseStreamChoiceSchema = t.Object(
  {
    index: t.Integer({ maximum: 9007199254740991 }),
    delta: DeltaMessageSchema,
    finish_reason: t.Union([
      t.Union([
        t.Literal('stop'),
        t.Literal('length'),
        t.Literal('error'),
        t.Literal('tool_calls'),
        t.Null(),
      ]),
      t.Null(),
    ]),
    logprobs: t.Optional(t.Union([ChatCompletionResponseChoiceLogprobsSchema, t.Null()])),
    prompt_logprobs: t.Optional(t.Union([ChatCompletionResponseChoiceLogprobsSchema, t.Null()])),
  },
  { title: 'CompletionResponseStreamChoice' },
)

export const CompletionChunkSchema = t.Object(
  {
    id: t.String(),
    object: t.Optional(t.String()),
    created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    model: t.String(),
    usage: t.Optional(UsageInfoSchema),
    choices: t.Array(CompletionResponseStreamChoiceSchema),
  },
  { title: 'CompletionChunk' },
)

export const CompletionEventSchema = t.Object(
  { data: CompletionChunkSchema },
  { title: 'CompletionEvent' },
)

export const SpeechStreamEventTypesSchema = t.UnionEnum(
  ['speech.audio.delta', 'speech.audio.done'],
  { title: 'SpeechStreamEventTypes', default: undefined },
)

export const SummaryChunkSchema = t.Object(
  { content: t.String({ title: 'Content' }) },
  { title: 'SummaryChunk', description: 'Regular content.' },
)

export const SummaryErrorSchema = t.Object(
  { error: t.String({ title: 'Error' }) },
  {
    title: 'SummaryError',
    description: 'If an error is encountered while streaming responses this is returned.',
  },
)

export const SummaryStatus1Schema = t.UnionEnum(
  ['handwritten', 'generated', 'generated_confirmed'],
  { title: 'SummaryStatus', default: undefined },
)

export const SummaryMetadataSchema = t.Object(
  { status: SummaryStatus1Schema, translated: t.Boolean({ title: 'Translated' }) },
  {
    title: 'SummaryMetadata',
    description: 'Summary content. Expected to be the first value returned.',
  },
)

export const DeleteModelResponseSchema = t.Object(
  {
    id: t.String({
      examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      title: 'Id',
      description: 'The ID of the deleted model.',
    }),
    object: t.Optional(
      t.String({
        title: 'Object',
        description: 'The object type that was deleted.',
        default: 'model',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Deleted',
        description: 'The deletion status.',
        default: true,
      }),
    ),
  },
  { title: 'DeleteModelResponse' },
)

export const CreateRealtimeSessionResponseSchema = t.Object(
  {
    object: t.Optional(t.Literal('client.session', { title: 'Object', default: 'client.session' })),
    purpose: ClientSessionPurposeSchema,
    expires_at: t.Date({ title: 'Expires At' }),
    client_secret: ClientSecretSchema,
  },
  { title: 'CreateRealtimeSessionResponse' },
)

export const CreateRealtimeSessionRequestSchema = t.Object(
  {
    purpose: t.Optional(t.Literal('realtime', { title: 'Purpose', default: 'realtime' })),
    model: t.String({ minLength: 1, title: 'Model' }),
    ttl_seconds: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Ttl Seconds',
      }),
    ),
    metadata: t.Optional(
      t.Union([MetadataDictSchema, t.Null()], {
        description:
          'Request metadata applied to the realtime session, as if sent in the `x-metadata` header.',
      }),
    ),
  },
  {
    title: 'CreateRealtimeSessionRequest',
    description: 'Payload used to create realtime client sessions.',
  },
)

export const CreateServiceAccountRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 255, title: 'Name' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 4096 }), t.Null()], { title: 'Description' }),
    ),
    role_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        maxItems: 16,
        title: 'Role Ids',
        description:
          'Workspace role UUIDs to assign. Omitted or empty lists default to member, which grants no role permissions. Workspace-wide sharing may still grant access.',
        default: [],
      }),
    ),
  },
  { title: 'CreateServiceAccountRequest' },
)

export const AssignableServiceAccountRoleSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid', title: 'Uuid' }),
    name: t.String({ title: 'Name' }),
    description: t.String({ title: 'Description' }),
    is_custom_role: t.Boolean({ title: 'Is Custom Role' }),
  },
  {
    title: 'AssignableServiceAccountRole',
    description: 'A workspace role that may be assigned to a service account.',
  },
)

export const ListAssignableServiceAccountRolesResponseSchema = t.Object(
  { items: t.Array(AssignableServiceAccountRoleSchema, { title: 'Items' }) },
  { title: 'ListAssignableServiceAccountRolesResponse' },
)

export const ServiceAccountSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    customer_id: t.String({ format: 'uuid', title: 'Customer Id' }),
    organization_id: t.String({ format: 'uuid', title: 'Organization Id' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    deleted_at: t.Union([t.Date(), t.Null()], { title: 'Deleted At' }),
  },
  { title: 'ServiceAccount' },
)

export const ListServiceAccountsResponseSchema = t.Object(
  { items: t.Array(ServiceAccountSchema, { title: 'Items' }) },
  { title: 'ListServiceAccountsResponse' },
)

export const ServiceAccountRoleSchema = t.Object(
  { role_id: t.String({ format: 'uuid', title: 'Role Id' }) },
  {
    title: 'ServiceAccountRole',
    description: 'A single workspace-role binding held by a service account.',
  },
)

export const ListServiceAccountRolesResponseSchema = t.Object(
  { items: t.Array(ServiceAccountRoleSchema, { title: 'Items' }) },
  { title: 'ListServiceAccountRolesResponse' },
)

export const SetServiceAccountRolesRequestSchema = t.Object(
  {
    role_ids: t.Array(t.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 16,
      examples: [['7e69e493-caf6-4671-af60-84951754d9fc']],
      title: 'Role Ids',
      description:
        'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
    }),
  },
  {
    title: 'SetServiceAccountRolesRequest',
    description: 'Request body for replacing the workspace roles assigned to a service account.',
  },
)

export const UpdateServiceAccountRequestSchema = t.Object(
  {
    description: t.Optional(
      t.Union([t.String({ maxLength: 4096 }), t.Null()], { title: 'Description' }),
    ),
  },
  { title: 'UpdateServiceAccountRequest' },
)

export const CreateAgentRequestSchema = t.Object(
  {
    instructions: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Instructions',
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: t.Optional(
      t.Array(
        t.Union([
          FunctionToolSchema,
          WebSearchToolSchema,
          WebSearchPremiumToolSchema,
          CodeInterpreterToolSchema,
          ImageGenerationToolSchema,
          DocumentLibraryToolSchema,
          CustomConnectorSchema,
        ]),
        {
          title: 'Tools',
          description: 'List of tools which are available to the model during the conversation.',
        },
      ),
    ),
    completion_args: t.Optional(CompletionArgsSchema),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    model: t.String({ title: 'Model' }),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    handoffs: t.Optional(
      t.Union([t.Array(t.String(), { minItems: 1 }), t.Null()], { title: 'Handoffs' }),
    ),
    metadata: t.Optional(t.Union([MetadataDictSchema, t.Null()])),
    version_message: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Version Message' }),
    ),
  },
  { additionalProperties: false, title: 'CreateAgentRequest' },
)

export const UpdateAgentRequestSchema = t.Object(
  {
    instructions: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Instructions',
        description: 'Instruction prompt the model will follow during the conversation.',
      }),
    ),
    tools: t.Optional(
      t.Array(
        t.Union([
          FunctionToolSchema,
          WebSearchToolSchema,
          WebSearchPremiumToolSchema,
          CodeInterpreterToolSchema,
          ImageGenerationToolSchema,
          DocumentLibraryToolSchema,
          CustomConnectorSchema,
        ]),
        {
          title: 'Tools',
          description: 'List of tools which are available to the model during the conversation.',
        },
      ),
    ),
    completion_args: t.Optional(CompletionArgsSchema),
    guardrails: t.Optional(
      t.Union([t.Array(GuardrailConfigSchema), t.Null()], { title: 'Guardrails' }),
    ),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    handoffs: t.Optional(
      t.Union([t.Array(t.String(), { minItems: 1 }), t.Null()], { title: 'Handoffs' }),
    ),
    deployment_chat: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Deployment Chat' })),
    metadata: t.Optional(t.Union([MetadataDictSchema, t.Null()])),
    version_message: t.Optional(
      t.Union([t.String({ maxLength: 500 }), t.Null()], { title: 'Version Message' }),
    ),
  },
  { additionalProperties: false, title: 'UpdateAgentRequest' },
)

export const CreateFileResponseSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
      title: 'Id',
      description: 'The unique identifier of the file.',
    }),
    object: t.String({
      examples: ['file'],
      title: 'Object',
      description: 'The object type, which is always "file".',
    }),
    bytes: t.Integer({
      maximum: 9007199254740991,
      examples: [13000],
      title: 'Bytes',
      description: 'The size of the file, in bytes.',
    }),
    created_at: t.Integer({
      maximum: 9007199254740991,
      examples: [1716963433],
      title: 'Created At',
      description: 'The UNIX timestamp (in seconds) of the event.',
    }),
    filename: t.String({
      examples: ['files_upload.jsonl'],
      title: 'Filename',
      description: 'The name of the uploaded file.',
    }),
    purpose: FilePurposeSchema,
    sample_type: SampleTypeSchema,
    num_lines: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Num Lines' }),
    ),
    mimetype: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    source: SourceSchema,
    signature: t.Optional(t.Union([t.String(), t.Null()], { title: 'Signature' })),
    expires_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expires At' }),
    ),
    visibility: t.Optional(t.Union([FileVisibilitySchema, t.Null()])),
  },
  { title: 'CreateFileResponse' },
)

export const ListFilesResponseSchema = t.Object(
  {
    data: t.Array(FileSchemaSchema, { title: 'Data' }),
    object: t.String({ title: 'Object' }),
    total: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Total' }),
    ),
  },
  { title: 'ListFilesResponse' },
)

export const GetFileResponseSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
      title: 'Id',
      description: 'The unique identifier of the file.',
    }),
    object: t.String({
      examples: ['file'],
      title: 'Object',
      description: 'The object type, which is always "file".',
    }),
    bytes: t.Integer({
      maximum: 9007199254740991,
      examples: [13000],
      title: 'Bytes',
      description: 'The size of the file, in bytes.',
    }),
    created_at: t.Integer({
      maximum: 9007199254740991,
      examples: [1716963433],
      title: 'Created At',
      description: 'The UNIX timestamp (in seconds) of the event.',
    }),
    filename: t.String({
      examples: ['files_upload.jsonl'],
      title: 'Filename',
      description: 'The name of the uploaded file.',
    }),
    purpose: FilePurposeSchema,
    sample_type: SampleTypeSchema,
    num_lines: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Num Lines' }),
    ),
    mimetype: t.Optional(t.Union([t.String(), t.Null()], { title: 'Mimetype' })),
    source: SourceSchema,
    signature: t.Optional(t.Union([t.String(), t.Null()], { title: 'Signature' })),
    expires_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expires At' }),
    ),
    visibility: t.Optional(t.Union([FileVisibilitySchema, t.Null()])),
    deleted: t.Boolean({ title: 'Deleted' }),
  },
  { title: 'GetFileResponse' },
)

export const DeleteFileResponseSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'],
      title: 'Id',
      description: 'The ID of the deleted file.',
    }),
    object: t.String({
      examples: ['file'],
      title: 'Object',
      description: 'The object type that was deleted',
    }),
    deleted: t.Boolean({ examples: [true], title: 'Deleted', description: 'The deletion status.' }),
  },
  { title: 'DeleteFileResponse' },
)

export const GetSignedUrlResponseSchema = t.Object(
  { url: t.String({ title: 'Url' }) },
  { title: 'GetSignedUrlResponse' },
)

export const FineTunedModelCapabilitiesSchema = t.Object(
  {
    completion_chat: t.Optional(t.Boolean({ title: 'Completion Chat', default: true })),
    completion_fim: t.Optional(t.Boolean({ title: 'Completion Fim', default: false })),
    function_calling: t.Optional(t.Boolean({ title: 'Function Calling', default: false })),
    fine_tuning: t.Optional(t.Boolean({ title: 'Fine Tuning', default: false })),
    classification: t.Optional(t.Boolean({ title: 'Classification', default: false })),
  },
  { title: 'FineTunedModelCapabilities' },
)

export const ClassifierTargetResultSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    labels: t.Array(t.String(), { title: 'Labels' }),
    weight: t.Number({ title: 'Weight' }),
    loss_function: FTClassifierLossFunctionSchema,
  },
  { title: 'ClassifierTargetResult' },
)

export const ClassifierFineTunedModelSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.Literal('model', { title: 'Object', default: 'model' })),
    created: t.Integer({ maximum: 9007199254740991, title: 'Created' }),
    owned_by: t.String({ title: 'Owned By' }),
    workspace_id: t.String({ title: 'Workspace Id' }),
    root: t.String({ title: 'Root' }),
    root_version: t.String({ title: 'Root Version' }),
    archived: t.Boolean({ title: 'Archived' }),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    capabilities: FineTunedModelCapabilitiesSchema,
    max_context_length: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Context Length', default: 32768 }),
    ),
    aliases: t.Optional(t.Array(t.String(), { title: 'Aliases', default: [] })),
    job: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Job' })),
    classifier_targets: t.Array(ClassifierTargetResultSchema, { title: 'Classifier Targets' }),
    model_type: t.Optional(t.Literal('classifier', { title: 'Model Type', default: 'classifier' })),
  },
  { title: 'ClassifierFineTunedModel' },
)

export const CompletionFineTunedModelSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.Literal('model', { title: 'Object', default: 'model' })),
    created: t.Integer({ maximum: 9007199254740991, title: 'Created' }),
    owned_by: t.String({ title: 'Owned By' }),
    workspace_id: t.String({ title: 'Workspace Id' }),
    root: t.String({ title: 'Root' }),
    root_version: t.String({ title: 'Root Version' }),
    archived: t.Boolean({ title: 'Archived' }),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    capabilities: FineTunedModelCapabilitiesSchema,
    max_context_length: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Context Length', default: 32768 }),
    ),
    aliases: t.Optional(t.Array(t.String(), { title: 'Aliases', default: [] })),
    job: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Job' })),
    model_type: t.Optional(t.Literal('completion', { title: 'Model Type', default: 'completion' })),
  },
  { title: 'CompletionFineTunedModel' },
)

export const UpdateModelRequestSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
  },
  { title: 'UpdateModelRequest' },
)

export const ArchiveModelResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.Literal('model', { title: 'Object', default: 'model' })),
    archived: t.Optional(t.Boolean({ title: 'Archived', default: true })),
  },
  { title: 'ArchiveModelResponse' },
)

export const UnarchiveModelResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.Literal('model', { title: 'Object', default: 'model' })),
    archived: t.Optional(t.Boolean({ title: 'Archived', default: false })),
  },
  { title: 'UnarchiveModelResponse' },
)

export const BatchJobSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.Literal('batch', { title: 'Object', default: 'batch' })),
    input_files: t.Array(t.String({ format: 'uuid' }), { title: 'Input Files' }),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    endpoint: t.String({ title: 'Endpoint' }),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id' })),
    output_file: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Output File' }),
    ),
    error_file: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Error File' }),
    ),
    errors: t.Array(BatchErrorSchema, { title: 'Errors' }),
    outputs: t.Optional(t.Union([t.Array(t.Object({})), t.Null()], { title: 'Outputs' })),
    status: BatchJobStatusSchema,
    created_at: t.Integer({ maximum: 9007199254740991, title: 'Created At' }),
    total_requests: t.Integer({ maximum: 9007199254740991, title: 'Total Requests' }),
    completed_requests: t.Integer({ maximum: 9007199254740991, title: 'Completed Requests' }),
    succeeded_requests: t.Integer({ maximum: 9007199254740991, title: 'Succeeded Requests' }),
    failed_requests: t.Integer({ maximum: 9007199254740991, title: 'Failed Requests' }),
    started_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Started At' }),
    ),
    completed_at: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Completed At' }),
    ),
  },
  { title: 'BatchJob' },
)

export const ListBatchJobsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(BatchJobSchema, { title: 'Data', default: [] })),
    object: t.Optional(t.Literal('list', { title: 'Object', default: 'list' })),
    total: t.Integer({ maximum: 9007199254740991, title: 'Total' }),
  },
  { title: 'ListBatchJobsResponse' },
)

export const CreateBatchJobRequestSchema = t.Object(
  {
    input_files: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()], {
        title: 'Input Files',
        description:
          'A list of `.jsonl` files for batch inference.\nEach line must be a JSON object with a `body` field containing the request payload:\n```json\n{"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n{"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}}\n```',
      }),
    ),
    requests: t.Optional(
      t.Union([t.Array(BatchRequestSchema, { maxItems: 10000 }), t.Null()], { title: 'Requests' }),
    ),
    endpoint: ApiEndpointSchema,
    model: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['mistral-small-latest', 'mistral-medium-latest'],
        title: 'Model',
        description: 'The model to be used for batch inference.',
      }),
    ),
    agent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Agent Id',
        description:
          'In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here.',
      }),
    ),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String({ minLength: 1, maxLength: 512 })), t.Null()], {
        title: 'Metadata',
        description: 'The metadata of your choice to be associated with the batch inference job.',
      }),
    ),
    timeout_hours: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 168,
        title: 'Timeout Hours',
        description: 'The timeout in hours for the batch inference job.',
        default: 24,
      }),
    ),
  },
  { title: 'CreateBatchJobRequest' },
)

export const DeleteBatchJobResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(t.Literal('batch', { title: 'Object', default: 'batch' })),
    deleted: t.Optional(t.Boolean({ title: 'Deleted', default: true })),
  },
  { title: 'DeleteBatchJobResponse' },
)

export const DocumentSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    hash: t.Union([t.String(), t.Null()], { title: 'Hash', deprecated: true }),
    mime_type: t.Union([t.String(), t.Null()], { title: 'Mime Type' }),
    extension: t.Union([t.String(), t.Null()], { title: 'Extension' }),
    size: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Size' }),
    name: t.String({ title: 'Name' }),
    summary: t.Optional(t.Union([t.String(), t.Null()], { title: 'Summary' })),
    created_at: t.Date({ title: 'Created At' }),
    last_processed_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Last Processed At' })),
    number_of_pages: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Number Of Pages' }),
    ),
    process_status: ProcessStatusSchema,
    uploaded_by_id: t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Uploaded By Id' }),
    uploaded_by_type: t.String(),
    tokens_processing_main_content: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Tokens Processing Main Content',
        deprecated: true,
      }),
    ),
    tokens_processing_summary: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Tokens Processing Summary',
        deprecated: true,
      }),
    ),
    url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Url' })),
    attributes: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Attributes' })),
    expires_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Expires At',
        description: 'If set, the document will be automatically deleted after this date.',
      }),
    ),
    processing_status: t.Readonly(
      t.String({ title: 'Processing Status', readOnly: true, deprecated: true }),
    ),
    tokens_processing_total: t.Readonly(
      t.Integer({ maximum: 9007199254740991, title: 'Tokens Processing Total', readOnly: true }),
    ),
  },
  { title: 'Document' },
)

export const UpdateDocumentRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'Name' })),
    attributes: t.Optional(
      t.Union(
        [
          t.Record(
            t.String(),
            t.Union([
              t.Boolean(),
              t.String(),
              t.Integer({ maximum: 9007199254740991 }),
              t.Number(),
              t.Date(),
              t.Array(t.String()),
              t.Array(t.Integer({ maximum: 9007199254740991 })),
              t.Array(t.Number()),
              t.Array(t.Boolean()),
            ]),
          ),
          t.Null(),
        ],
        { title: 'Attributes' },
      ),
    ),
    expires_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Expires At',
        description: 'If set, the document will be automatically deleted after this date.',
      }),
    ),
  },
  { title: 'UpdateDocumentRequest' },
)

export const CreateLibraryRequestSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    chunk_size: t.Optional(
      t.Union([t.Integer({ minimum: 256, maximum: 32768 }), t.Null()], {
        title: 'Chunk Size',
        description:
          'The size of the chunks (in characters) to split document text into. Must be between 256 and 32768.',
        deprecated: true,
      }),
    ),
    owner_type: t.Optional(
      t.Union([t.UnionEnum(['User', 'Workspace'], { default: undefined }), t.Null()], {
        description:
          "Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries.",
      }),
    ),
  },
  { title: 'CreateLibraryRequest' },
)

export const UpdateLibraryRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
  },
  { title: 'UpdateLibraryRequest' },
)

export const LibrarySchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    name: t.String({ title: 'Name' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    owner_id: t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Owner Id' }),
    owner_type: t.String(),
    total_size: t.Integer({ maximum: 9007199254740991, title: 'Total Size' }),
    nb_documents: t.Integer({ maximum: 9007199254740991, title: 'Nb Documents' }),
    chunk_size: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Chunk Size',
      deprecated: true,
    }),
    emoji: t.Optional(t.Union([t.String(), t.Null()], { title: 'Emoji', deprecated: true })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    generated_description: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Generated Description', deprecated: true }),
    ),
    explicit_user_members_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Explicit User Members Count',
        deprecated: true,
      }),
    ),
    explicit_workspace_members_count: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Explicit Workspace Members Count',
        deprecated: true,
      }),
    ),
    org_sharing_role: t.Optional(t.Union([t.String(), t.Null()], { deprecated: true })),
    generated_name: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Generated Name', deprecated: true }),
    ),
  },
  { title: 'Library' },
)

export const ListDocumentsResponseSchema = t.Object(
  { pagination: PaginationInfoSchema, data: t.Array(DocumentSchema, { title: 'Data' }) },
  { title: 'ListDocumentsResponse' },
)

export const ListLibrariesResponseSchema = t.Object(
  {
    pagination: t.Optional(
      t.Union([PaginationInfoSchema, t.Null()], {
        description:
          'Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired.',
        deprecated: true,
      }),
    ),
    data: t.Array(LibrarySchema, { title: 'Data' }),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description:
          'Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter.',
      }),
    ),
  },
  { title: 'ListLibrariesResponse' },
)

export const SharingSchema = t.Object(
  {
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    user_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'User Id', deprecated: true }),
    ),
    org_id: t.String({ format: 'uuid', title: 'Org Id', deprecated: true }),
    role: t.String(),
    share_with_type: t.String(),
    share_with_uuid: t.Union([t.String({ format: 'uuid' }), t.Null()], {
      title: 'Share With Uuid',
    }),
  },
  { title: 'Sharing' },
)

export const ListSharingResponseSchema = t.Object(
  { data: t.Array(SharingSchema, { title: 'Data' }) },
  { title: 'ListSharingResponse' },
)

export const ProcessingStatusSchema = t.Object(
  {
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
    process_status: ProcessStatusSchema,
    processing_status: t.Readonly(
      t.String({ title: 'Processing Status', readOnly: true, deprecated: true }),
    ),
  },
  { title: 'ProcessingStatus' },
)

export const SharingRequestSchema = t.Object(
  {
    org_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Org Id', deprecated: true }),
    ),
    level: ShareEnumSchema,
    share_with_uuid: t.String({
      format: 'uuid',
      description: 'The id of the user or workspace to share with',
    }),
    share_with_type: EntityTypeSchema,
  },
  { title: 'SharingRequest' },
)

export const AggregationRequestSchema = t.Object(
  {
    metric: MetricDefinitionSchema,
    dimensions: t.Optional(t.Array(t.String(), { title: 'Dimensions', default: [] })),
    time_dimension: t.Optional(t.Union([TimeDimensionSchema, t.Null()])),
    search_expression: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search Expression' })),
    order_by: t.Optional(t.Union([t.Array(OrderByClauseSchema), t.Null()], { title: 'Order By' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, title: 'Limit', default: 1000 })),
  },
  { title: 'AggregationRequest' },
)

export const ExportDatasetResponseSchema = t.Object(
  { file_url: t.String({ title: 'File Url' }) },
  { title: 'ExportDatasetResponse' },
)

export const PaginatedResultDatasetImportTaskSchema = t.Object(
  {
    results: t.Optional(t.Array(DatasetImportTaskSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultDatasetImportTask' },
)

export const ListDatasetImportTasksResponseSchema = t.Object(
  { tasks: PaginatedResultDatasetImportTaskSchema },
  { title: 'ListDatasetImportTasksResponse' },
)

export const PaginatedResultDatasetPreviewSchema = t.Object(
  {
    results: t.Optional(t.Array(DatasetPreviewSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultDatasetPreview' },
)

export const ListDatasetsResponseSchema = t.Object(
  { datasets: PaginatedResultDatasetPreviewSchema },
  { title: 'ListDatasetsResponse' },
)

export const CreateDatasetRecordsResponseSchema = t.Object(
  {
    records: t.Array(DatasetRecordSchema, {
      title: 'Records',
      description: 'The created records, in the request order.',
    }),
  },
  { title: 'CreateDatasetRecordsResponse' },
)

export const PaginatedResultDatasetRecordSchema = t.Object(
  {
    results: t.Optional(t.Array(DatasetRecordSchema, { title: 'Results' })),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })),
    previous: t.Optional(t.Union([t.String(), t.Null()], { title: 'Previous' })),
  },
  { title: 'PaginatedResultDatasetRecord' },
)

export const ListDatasetRecordsResponseSchema = t.Object(
  { records: PaginatedResultDatasetRecordSchema },
  { title: 'ListDatasetRecordsResponse' },
)

export const DeleteDatasetRecordsRequestSchema = t.Object(
  {
    dataset_record_ids: t.Array(t.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 500,
      title: 'Dataset Record Ids',
    }),
  },
  { title: 'DeleteDatasetRecordsRequest' },
)

export const LogsRequestSchema = t.Object(
  {
    search_expression: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search Expression' })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { title: 'Order', default: 'desc' })),
  },
  { title: 'LogsRequest' },
)

export const PipelineResultsRequestSchema = t.Object(
  {
    pipeline_config_slugs: t.Array(t.String(), {
      minItems: 1,
      maxItems: 100,
      title: 'Pipeline Config Slugs',
    }),
    search_expression: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search Expression' })),
  },
  { title: 'PipelineResultsRequest' },
)

export const SpanEvaluationsRequestSchema = t.Object(
  {
    search_expression: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search Expression' })),
  },
  { title: 'SpanEvaluationsRequest' },
)

export const SpansRequestSchema = t.Object(
  {
    search_expression: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search Expression' })),
  },
  { title: 'SpansRequest' },
)

export const TracesRequestSchema = t.Object(
  {
    search_expression: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search Expression',
        description:
          "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
      }),
    ),
  },
  { title: 'TracesRequest' },
)

export const UpdateDatasetRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 5, maxLength: 50 }), t.Null()], { title: 'Name' }),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 2000 }), t.Null()], { title: 'Description' }),
    ),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Metadata' }),
    ),
  },
  { title: 'UpdateDatasetRequest' },
)

export const ImportDatasetFromDatasetRequestSchema = t.Object(
  {
    dataset_record_ids: t.Array(t.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 10000,
      title: 'Dataset Record Ids',
    }),
  },
  { title: 'ImportDatasetFromDatasetRequest' },
)

export const ImportDatasetFromFileRequestSchema = t.Object(
  { file_id: t.String({ title: 'File Id' }) },
  { title: 'ImportDatasetFromFileRequest' },
)

export const ImportDatasetFromSpansRequestSchema = t.Object(
  {
    span_references: t.Array(TelemetrySpanReferenceSchema, {
      minItems: 1,
      maxItems: 500,
      title: 'Span References',
      description:
        'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
    }),
    mapping_contract: SpanDatasetMappingContractSchema,
  },
  { title: 'ImportDatasetFromSpansRequest' },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    name: t.String({ minLength: 5, maxLength: 50, title: 'Name' }),
    description: t.String({ maxLength: 2000, title: 'Description' }),
    metadata: t.Optional(t.Record(t.String(), JsonValueSchema, { title: 'Metadata', default: {} })),
  },
  { title: 'CreateDatasetRequest' },
)

export const CreateDatasetRecordRequestSchema = t.Object(
  {
    payload: DatasetRecordPayloadSchema,
    properties: t.Optional(t.Object({}, { title: 'Properties' })),
    source: t.Optional(
      t.UnionEnum(['DIRECT_INPUT', 'TELEMETRY_SPAN'], {
        title: 'Source',
        description:
          'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
        default: 'DIRECT_INPUT',
      }),
    ),
  },
  { title: 'CreateDatasetRecordRequest' },
)

export const CreateDatasetRecordsItemSchema = t.Object(
  {
    payload: DatasetRecordPayloadSchema,
    properties: t.Optional(t.Object({}, { title: 'Properties' })),
    source: t.Optional(
      t.UnionEnum(['DIRECT_INPUT', 'TELEMETRY_SPAN'], {
        title: 'Source',
        description:
          'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
        default: 'DIRECT_INPUT',
      }),
    ),
    id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Id',
        description:
          'Optional client-generated record ID, to retry safely: a record with this ID that already exists in the dataset is returned as is instead of being created again.',
      }),
    ),
  },
  { title: 'CreateDatasetRecordsItem' },
)

export const CreateDatasetRecordsRequestSchema = t.Object(
  {
    records: t.Array(CreateDatasetRecordsItemSchema, {
      minItems: 1,
      maxItems: 100,
      title: 'Records',
      description: 'Records to add. They are created together: if one is invalid, none is created.',
    }),
  },
  { title: 'CreateDatasetRecordsRequest' },
)

export const UpdateDatasetRecordPayloadRequestSchema = t.Object(
  { payload: DatasetRecordPayloadSchema },
  { title: 'UpdateDatasetRecordPayloadRequest' },
)

export const UpdateDatasetRecordPropertiesRequestSchema = t.Object(
  { properties: t.Object({}, { title: 'Properties' }) },
  { title: 'UpdateDatasetRecordPropertiesRequest' },
)

export const ScorerVersionSchema = t.Object(
  {
    version: t.Integer({ maximum: 9007199254740991, title: 'Version' }),
    config: LlmJudgeConfigSchema,
    variables: t.Array(t.String(), { title: 'Variables' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    creator_type: t.Optional(PrincipalTypeSchema),
    created_at: t.Date({ title: 'Created At' }),
  },
  { title: 'ScorerVersion' },
)

export const ScorerSchema = t.Object(
  {
    slug: t.String({ title: 'Slug' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    kind: ScorerKindSchema,
    latest_version: ScorerVersionSchema,
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { title: 'Scorer' },
)

export const CreateConnectorRequestSchema = t.Object(
  {
    headers: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Headers',
        description: 'Optional scoped credentials to be sent with connector requests.',
      }),
    ),
    global_headers: t.Optional(
      t.Record(t.String(), GlobalHeaderValueSchema, {
        title: 'Global Headers',
        description:
          'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
        default: {},
      }),
    ),
    oauth2_server_metadata: t.Optional(
      t.Union([ExtendedOAuthServerMetadataSchema, t.Null()], {
        description:
          'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
      }),
    ),
    oauth2_server_metadata_url: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
        title: 'Oauth2 Server Metadata Url',
        description:
          'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
      }),
    ),
    name: t.String({
      title: 'Name',
      description:
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    }),
    title: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        title: 'Title',
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    description: t.String({
      title: 'Description',
      description: 'The description of the connector.',
    }),
    icon_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Icon Url',
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      title: 'Server',
      description: 'The URL of the connector server.',
    }),
    visibility: t.Optional(PublicResourceVisibilitySchema),
    auth_methods: t.Optional(
      t.Union(
        [
          t.Array(t.Union([OAuth2AuthMethodSchema, BearerAuthMethodSchema, NoneAuthMethodSchema])),
          t.Null(),
        ],
        {
          title: 'Auth Methods',
          description: 'Authentication methods supported by the connector.',
        },
      ),
    ),
    system_prompt: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'System Prompt',
        description: 'Optional system prompt for the connector.',
      }),
    ),
    protocol: t.Optional(
      t.Literal('mcp', {
        title: 'Protocol',
        description: "Protocol of the connector. Use 'mcp' for MCP connectors.",
        default: 'mcp',
      }),
    ),
  },
  { title: 'CreateConnectorRequest' },
)

export const CreateHTTPConnectorRequestSchema = t.Object(
  {
    headers: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Headers',
        description: 'Optional scoped credentials to be sent with connector requests.',
      }),
    ),
    global_headers: t.Optional(
      t.Record(t.String(), GlobalHeaderValueSchema, {
        title: 'Global Headers',
        description:
          'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
        default: {},
      }),
    ),
    oauth2_server_metadata: t.Optional(
      t.Union([ExtendedOAuthServerMetadataSchema, t.Null()], {
        description:
          'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
      }),
    ),
    oauth2_server_metadata_url: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
        title: 'Oauth2 Server Metadata Url',
        description:
          'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
      }),
    ),
    name: t.String({
      title: 'Name',
      description:
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    }),
    title: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        title: 'Title',
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    description: t.String({
      title: 'Description',
      description: 'The description of the connector.',
    }),
    icon_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Icon Url',
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      title: 'Server',
      description: 'The URL of the connector server.',
    }),
    visibility: t.Optional(PublicResourceVisibilitySchema),
    auth_methods: t.Optional(
      t.Union(
        [
          t.Array(t.Union([OAuth2AuthMethodSchema, BearerAuthMethodSchema, NoneAuthMethodSchema])),
          t.Null(),
        ],
        {
          title: 'Auth Methods',
          description: 'Authentication methods supported by the connector.',
        },
      ),
    ),
    system_prompt: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'System Prompt',
        description: 'Optional system prompt for the connector.',
      }),
    ),
    protocol: t.Literal('http', { title: 'Protocol' }),
  },
  { title: 'CreateHTTPConnectorRequest' },
)

export const UpdateHTTPConnectorRequestSchema = t.Object(
  {
    title: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], {
        title: 'Title',
        description: 'Optional human-readable title for the connector.',
      }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Name', description: 'The name of the connector.' }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'The description of the connector.',
      }),
    ),
    icon_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Icon Url',
        description: 'The optional url of the icon you want to associate to the connector.',
      }),
    ),
    server: t.Optional(
      t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
        title: 'Server',
        description:
          'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
      }),
    ),
    auth_methods: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              t.Union([OAuth2AuthMethodSchema, BearerAuthMethodSchema, NoneAuthMethodSchema]),
              AuthenticationMethodCreateOrUpdateRequestSchema,
            ]),
          ),
          t.Null(),
        ],
        {
          title: 'Auth Methods',
          description: 'Authentication methods supported by the connector.',
        },
      ),
    ),
    protocol: t.Literal('http', { title: 'Protocol' }),
  },
  { additionalProperties: false, title: 'UpdateHTTPConnectorRequest' },
)

export const ConnectorToolResultMetadataSchema = t.Object(
  {
    isError: t.Optional(t.Boolean({ title: 'Iserror', default: false })),
    structuredContent: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Structuredcontent' })),
    _meta: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Meta' })),
  },
  {
    title: 'ConnectorToolResultMetadata',
    description: 'MCP-specific result metadata (isError, structuredContent, _meta).',
  },
)

export const ConnectorToolCallMetadataSchema = t.Object(
  { mcp_meta: t.Optional(t.Union([ConnectorToolResultMetadataSchema, t.Null()])) },
  {
    title: 'ConnectorToolCallMetadata',
    description:
      "Metadata wrapper for MCP tool call responses.\n\nNests MCP-specific fields under `mcp_meta` to avoid collisions with other\nmetadata keys (e.g. `tool_call_result`) in Harmattan's streaming deltas.",
  },
)

export const ConnectorCallToolRequestSchema = t.Object(
  { arguments: t.Optional(t.Object({}, { title: 'Arguments' })) },
  { title: 'ConnectorCallToolRequest', description: 'Request body for calling an MCP tool.' },
)

export const ConnectorToolCallResponseSchema = t.Object(
  {
    content: t.Array(
      t.Union([
        TextContentSchema,
        ImageContentSchema,
        AudioContentSchema,
        ResourceLinkSchema,
        EmbeddedResourceSchema,
      ]),
      { title: 'Content' },
    ),
    metadata: t.Optional(t.Union([ConnectorToolCallMetadataSchema, t.Null()])),
  },
  {
    title: 'ConnectorToolCallResponse',
    description:
      'Response from calling an MCP tool.\n\nWe override mcp_types.CallToolResult because:\n- Models only support `content`, not `structuredContent` at top level\n- Downstream consumers (le-chat, etc.) need structuredContent/isError/_meta via metadata\n\nSYNC: Keep in sync with Harmattan (orchestrator) for harmonized tool result processing.',
  },
)

export const CreateTriggerActionSchema = t.Object(
  {
    primitive_id: t.String({
      title: 'Primitive Id',
      description: 'ID of the target primitive (workflow, agent, or app)',
    }),
    type: TriggerActionTypeSchema,
  },
  { title: 'CreateTriggerAction' },
)

export const TriggerActionSchema = t.Object(
  { primitive_id: t.String({ title: 'Primitive Id' }), type: TriggerActionTypeSchema },
  { title: 'TriggerAction' },
)

export const CreateTriggerSchema = t.Object(
  {
    event_source_id: t.String({
      format: 'uuid',
      title: 'Event Source Id',
      description: 'ID of the event source that fires this trigger',
    }),
    handler: TriggerHandlerSchema,
    action: CreateTriggerActionSchema,
    filters: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filters',
        description:
          "jmespath expression to filter events, e.g. event_type == 'push' && repository.name == 'dashboard'",
      }),
    ),
    owner_type: TriggersOwnerTypeSchema,
    title: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Title',
      description: 'Human-readable title of the trigger',
    }),
  },
  { title: 'CreateTrigger' },
)

export const CreateWebhookSchema = t.Object(
  {
    provider: WebhookProviderSchema,
    owner_type: t.Optional(TriggersOwnerTypeSchema),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Name',
      description: 'Human-readable name for this webhook',
    }),
    description: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Description',
        description: 'What this webhook is used for',
      }),
    ),
    secret: t.Optional(
      t.Union([t.String({ minLength: 15, maxLength: 1024 }), t.Null()], {
        title: 'Secret',
        description: 'Signing secret provided by the third-party provider',
      }),
    ),
    encryption_key: t.Optional(
      t.Union([t.String({ minLength: 15, maxLength: 16384 }), t.Null()], {
        title: 'Encryption Key',
        description: 'Encryption key used to decrypt webhook payloads',
      }),
    ),
    url_verification_token: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 1024 }), t.Null()], {
        title: 'Url Verification Token',
        description:
          'Token the provider echoes back when verifying the URL. Required for WhatsApp (paste the same value in the Verify token field of the Meta App Dashboard), forbidden for other providers',
      }),
    ),
    expires_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Expires At' })),
    signature_hash_algorithm: t.Optional(t.Union([WebhookSignatureHashAlgorithmSchema, t.Null()])),
    signature_header_name: t.Optional(
      t.Union([t.String({ maxLength: 256 }), t.Null()], { title: 'Signature Header Name' }),
    ),
    validity_period_second: t.Optional(
      t.Union([t.Integer({ maximum: 604800, exclusiveMinimum: 0 }), t.Null()], {
        title: 'Validity Period Second',
        description:
          'Maximum allowed drift in seconds between the signed timestamp and reception time, eg 300',
      }),
    ),
    signature_extractor_regex: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Signature Extractor Regex',
        description: 'Regex to extract signature, eg sha256=(.*)',
      }),
    ),
    timestamp_extractor_regex: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Timestamp Extractor Regex',
        description:
          'Regex to extract the timestamp from the rendered timestamp_pattern (the signature header by default), used as {timestamp}, eg t=([^,]+). Defaults to the whole value when timestamp_pattern is set',
      }),
    ),
    timestamp_pattern: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Timestamp Pattern',
        description:
          'Pattern for the timestamp used as {timestamp}, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {headers.X-Slack-Request-Timestamp} or {body.webhookTimestamp}. Defaults to the signature header when timestamp_extractor_regex is set',
      }),
    ),
    signature_payload_pattern: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Signature Payload Pattern',
        description: 'Pattern for signature payload, eg {body} or {timestamp}.{body}',
      }),
    ),
    signature_encoding: t.Optional(t.Union([WebhookSignatureEncodingSchema, t.Null()])),
    success_status_code: t.Optional(
      t.Union([t.Integer({ minimum: 200, maximum: 299 }), t.Null()], {
        title: 'Success Status Code',
        description: 'HTTP status code returned for accepted deliveries, eg 200',
      }),
    ),
    event_type_pattern: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Event Type Pattern',
        description:
          'Pattern for the event type, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.type} or {headers.X-GitHub-Event}',
      }),
    ),
    event_id_pattern: t.Optional(
      t.Union([t.String({ maxLength: 1024 }), t.Null()], {
        title: 'Event Id Pattern',
        description:
          'Pattern for a unique event identifier used to deduplicate deliveries, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.id} or {body.event_id}.{headers.X-Delivery-Id}. Defaults to a hash of the request body',
      }),
    ),
  },
  { title: 'CreateWebhook' },
)

export const TriggerEventSchema = t.Object(
  {
    event_id: t.String({ format: 'uuid', title: 'Event Id' }),
    trigger_id: t.String({ format: 'uuid', title: 'Trigger Id' }),
    source_id: t.String({ format: 'uuid', title: 'Source Id' }),
    status: TriggerStatusValueSchema,
    received_at: t.Date({ title: 'Received At' }),
    submitted_at: t.Union([t.Date(), t.Null()], { title: 'Submitted At' }),
    triggered_at: t.Union([t.Date(), t.Null()], { title: 'Triggered At' }),
    detail: t.Union([t.String(), t.Null()], { title: 'Detail' }),
    url: t.Union([t.String(), t.Null()], { title: 'Url' }),
  },
  { title: 'TriggerEvent' },
)

export const TriggerEventListSchema = t.Object(
  { data: t.Array(TriggerEventSchema, { title: 'Data' }) },
  { title: 'TriggerEventList' },
)

export const WebhookSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    organization_id: t.String({ format: 'uuid', title: 'Organization Id' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    owner_type: TriggersOwnerTypeSchema,
    provider: WebhookProviderSchema,
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    url: t.String({ title: 'Url' }),
    http_method: t.String({ title: 'Http Method' }),
    url_verified: t.Union([t.Boolean(), t.Null()], { title: 'Url Verified' }),
    url_verification_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Url Verification Token',
        description:
          'Token the provider echoes back when verifying the URL (WhatsApp: the Verify token)',
      }),
    ),
    signature_hash_algorithm: t.Union([WebhookSignatureHashAlgorithmSchema, t.Null()]),
    signature_header_name: t.Union([t.String(), t.Null()], { title: 'Signature Header Name' }),
    validity_period_second: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Validity Period Second',
    }),
    signature_extractor_regex: t.Union([t.String(), t.Null()], {
      title: 'Signature Extractor Regex',
    }),
    timestamp_extractor_regex: t.Union([t.String(), t.Null()], {
      title: 'Timestamp Extractor Regex',
    }),
    signature_payload_pattern: t.Union([t.String(), t.Null()], {
      title: 'Signature Payload Pattern',
    }),
    signature_encoding: t.Union([WebhookSignatureEncodingSchema, t.Null()]),
    success_status_code: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Success Status Code',
    }),
    event_type_path: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Event Type Path', deprecated: true }),
    ),
    event_type_pattern: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Event Type Pattern' }),
    ),
    event_id_pattern: t.Optional(t.Union([t.String(), t.Null()], { title: 'Event Id Pattern' })),
    timestamp_pattern: t.Optional(t.Union([t.String(), t.Null()], { title: 'Timestamp Pattern' })),
    expires_at: t.Union([t.Date(), t.Null()], { title: 'Expires At' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { title: 'Webhook' },
)

export const TriggerSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    creator_id: t.String({ format: 'uuid', title: 'Creator Id' }),
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
    organization_id: t.String({ format: 'uuid', title: 'Organization Id' }),
    customer_id: t.String({ format: 'uuid', title: 'Customer Id' }),
    owner_type: TriggersOwnerTypeSchema,
    event_source: WebhookSchema,
    handler: TriggerHandlerSchema,
    action: TriggerActionSchema,
    filters: t.Union([t.String(), t.Null()], { title: 'Filters' }),
    title: t.String({ title: 'Title' }),
  },
  { title: 'Trigger' },
)

export const WebhookSigningSecretSchema = t.Object(
  { signing_secret: t.String({ title: 'Signing Secret' }) },
  {
    title: 'WebhookSigningSecret',
    description: 'Signing secret for a Notion webhook, returned to complete URL verification',
  },
)

export const BudgetDetailSchema = t.Object(
  {
    usage_percentage: t.Number({
      examples: [42.5],
      title: 'Usage Percentage',
      description: 'Percentage of the budget consumed for the requested billing period (0-100).',
    }),
    initial_budget: t.Number({
      examples: [300],
      title: 'Initial Budget',
      description:
        'Initial budget allocated for the billing period, expressed in the budget currency.',
    }),
    currency: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['EUR'],
        title: 'Currency',
        description:
          'ISO 4217 currency code of the budget (e.g. EUR, USD). The applicable budget is lazily materialized for the requested period, so this is only null when no budget could be derived.',
      }),
    ),
    reset_at: t.Date({
      examples: ['2026-08-01T00:00:00Z'],
      title: 'Reset At',
      description:
        'Timestamp at which the requested billing period resets (start of the next period).',
    }),
    payg_enabled: t.Optional(
      t.Boolean({
        examples: [false],
        title: 'Payg Enabled',
        description:
          'Whether pay-as-you-go overage is enabled for this budget type. Only meaningful for the Vibe budget.',
        default: false,
      }),
    ),
  },
  { title: 'BudgetDetail' },
)

export const GetBudgetResponseSchema = t.Object(
  { vibe_budget: BudgetDetailSchema, api_budget: BudgetDetailSchema },
  { title: 'GetBudgetResponse' },
)

export const GetSubscriptionResponseSchema = t.Object(
  {
    plan_name: t.String({
      examples: ['INDIVIDUAL', 'FREE'],
      title: 'Plan Name',
      description:
        'Unified plan name. One of: FREE, INDIVIDUAL, EDU, TEAM. Reflects the active Mistral licence (chat subscription) or FREE when no subscription exists.',
    }),
    payg_enabled: t.Boolean({
      examples: [false],
      title: 'Payg Enabled',
      description: 'Whether pay-as-you-go is active (an API subscription is active).',
    }),
    vibe_payg_enabled: t.Boolean({
      examples: [false],
      title: 'Vibe Payg Enabled',
      description: 'Whether pay-as-you-go is enabled for Vibe Code specifically.',
    }),
    enterprise: t.Boolean({
      examples: [false],
      title: 'Enterprise',
      description: 'Whether the organization is on the Enterprise tier (org_tier == ENTERPRISE).',
    }),
  },
  { title: 'GetSubscriptionResponse' },
)
