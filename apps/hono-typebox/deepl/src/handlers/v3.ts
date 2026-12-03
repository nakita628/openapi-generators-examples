import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConfiguredRulesSchema,
  CreateMultilingualGlossaryParametersSchema,
  StyleProfileIdSchema,
  StyleRuleLanguageSchema,
  StyleRuleNameSchema,
  GlossaryEntriesSchema,
  GlossaryEntriesFormatSchema,
  GlossaryIdSchema,
  GlossarySourceLanguageSchema,
  MultilingualGlossaryTargetLanguageSchema,
  SpokenTermsIdSchema,
  MultilingualGlossaryEntriesSchema,
  PatchMultilingualGlossaryParametersSchema,
  CreateSpokenTermsParametersSchema,
  PatchSpokenTermsParametersSchema,
  PutSpokenTermsListParametersSchema,
  TranslationMemoryIdSchema,
  VoiceFormalitySchema,
  VoiceMessageFormatSchema,
  VoiceTargetMediaVoiceSchema,
  VoiceSourceMediaContentTypeSchema,
  VoiceSourceLanguageSchema,
  VoiceSourceLanguageModeSchema,
  VoiceTargetLanguagesSchema,
  VoiceTargetMediaLanguagesSchema,
  VoiceTargetMediaContentTypeSchema,
} from '../components'

export const v3Handler = new Hono()
  .get('/v3/glossaries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/glossaries',
    tbValidator('json', CreateMultilingualGlossaryParametersSchema),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          description: 'Name to be associated with the glossary.',
          examples: ['My Glossary'],
        }),
        dictionaries: Type.Array(
          Type.Object(
            {
              source_lang: Type.Optional(GlossarySourceLanguageSchema),
              target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
              entries: Type.Optional(GlossaryEntriesSchema),
              entries_format: Type.Optional(GlossaryEntriesFormatSchema),
              entry_count: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            {
              description:
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            },
          ),
          { description: 'Dictionaries to populate the glossary with.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    tbValidator('json', PatchMultilingualGlossaryParametersSchema),
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(GlossaryIdSchema),
        dictionaries: Type.Optional(
          Type.Array(
            Type.Object(
              {
                source_lang: Type.Optional(GlossarySourceLanguageSchema),
                target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
                entries: Type.Optional(GlossaryEntriesSchema),
                entries_format: Type.Optional(GlossaryEntriesFormatSchema),
                entry_count: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                description:
                  'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
              },
            ),
            {
              description:
                'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    tbValidator('json', MultilingualGlossaryEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/spoken-terms', (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/spoken-terms',
    tbValidator('json', CreateSpokenTermsParametersSchema),
    tbValidator('form', CreateSpokenTermsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    tbValidator('param', Type.Object({ spoken_terms_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    tbValidator('param', Type.Object({ spoken_terms_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    tbValidator('param', Type.Object({ spoken_terms_id: Type.String() })),
    tbValidator('json', PatchSpokenTermsParametersSchema),
    tbValidator('form', PatchSpokenTermsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    tbValidator('param', Type.Object({ spoken_terms_id: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.String({ examples: ['en'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    tbValidator('param', Type.Object({ spoken_terms_id: Type.String() })),
    tbValidator('json', PutSpokenTermsListParametersSchema),
    tbValidator('form', PutSpokenTermsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    tbValidator('param', Type.Object({ spoken_terms_id: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.String({ examples: ['en'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/languages/resources', (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/languages',
    tbValidator(
      'query',
      Type.Object({
        resource: Type.Union([
          Type.Literal('translate_text'),
          Type.Literal('translate_document'),
          Type.Literal('glossary'),
          Type.Literal('voice'),
          Type.Literal('write'),
          Type.Literal('style_rules'),
          Type.Literal('translation_memory'),
        ]),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('beta'), Type.Literal('external')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/import',
    tbValidator(
      'json',
      Type.Object({
        source_file: Type.Object({
          file_name: Type.String({
            maxLength: 100,
            description:
              'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
            examples: ['legal.tmx'],
          }),
          content_type: Type.Optional(
            Type.String({
              maxLength: 127,
              description:
                'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
              examples: ['application/xml'],
              default: 'application/xml',
            }),
          ),
          content_length: Type.Integer({
            minimum: 1,
            description:
              'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
            examples: [1024],
          }),
        }),
        parameters: Type.Optional(
          Type.Object({
            display_name: Type.Optional(
              Type.String({
                description:
                  'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                examples: ['Legal'],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/jobs/:job_id',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    tbValidator('param', Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    tbValidator('param', Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    tbValidator('param', Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_cursor: Type.Optional(Type.String()),
        filter_text: Type.Optional(Type.String({ minLength: 2 })),
        filter_case_sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/:translation_memory_id/export',
    tbValidator('param', Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_profiles',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
          examples: ['Legal, German'],
        }),
        description: Type.Optional(
          Type.String({
            description:
              'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
            examples: ['Contract wording for the German market.'],
          }),
        ),
        industry: Type.Optional(
          Type.String({
            description:
              'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
            examples: ['Legal'],
          }),
        ),
        glossary_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
            examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
          }),
        ),
        style_rule_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
            examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
          }),
        ),
        translation_memory_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
            examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
          }),
        ),
        glossary_priority_order_enabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
            examples: [true],
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    tbValidator('param', Type.Object({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    tbValidator('param', Type.Object({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    tbValidator('param', Type.Object({ style_profile_id: StyleProfileIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
            examples: ['Legal, German (2026)'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
            examples: ['Contract wording for the German market, 2026 revision.'],
          }),
        ),
        industry: Type.Optional(
          Type.String({
            description:
              'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
            examples: ['Legal'],
          }),
        ),
        glossary_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
            examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
          }),
        ),
        style_rule_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
            examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
          }),
        ),
        translation_memory_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
            examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
          }),
        ),
        glossary_priority_order_enabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        detailed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules',
    tbValidator(
      'json',
      Type.Object({
        name: StyleRuleNameSchema,
        language: StyleRuleLanguageSchema,
        configured_rules: Type.Optional(ConfiguredRulesSchema),
        custom_instructions: Type.Optional(
          Type.Array(
            Type.Object({
              label: Type.String({ description: 'Label for the custom instruction' }),
              prompt: Type.String({ maxLength: 300, description: 'Instruction text' }),
              source_language: Type.Optional(
                Type.String({ description: 'Optional source language code' }),
              ),
            }),
            { maxItems: 200, description: 'Array of custom instruction objects' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_rules/:style_id',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    tbValidator('json', Type.Object({ name: Type.Optional(StyleRuleNameSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    tbValidator('json', ConfiguredRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        label: Type.String({ maxLength: 100, description: 'Label for the custom instruction' }),
        prompt: Type.String({ maxLength: 300, description: 'Instruction text' }),
        source_language: Type.Optional(
          Type.String({ description: 'Optional source language code' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    tbValidator('param', Type.Object({ style_id: Type.String(), instruction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    tbValidator('param', Type.Object({ style_id: Type.String(), instruction_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        label: Type.String({
          maxLength: 100,
          description: 'Updated label for the custom instruction',
        }),
        prompt: Type.String({ maxLength: 300, description: 'Updated instruction text' }),
        source_language: Type.Optional(
          Type.String({ description: 'Optional source language code' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    tbValidator('param', Type.Object({ style_id: Type.String(), instruction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/voice/realtime', tbValidator('query', Type.Object({ token: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/voice/realtime',
    tbValidator(
      'header',
      Type.Object({ 'x-deepl-reporting-tag': Type.Optional(Type.String({ maxLength: 100 })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message_format: Type.Optional(VoiceMessageFormatSchema),
        source_media_content_type: VoiceSourceMediaContentTypeSchema,
        source_language: Type.Optional(VoiceSourceLanguageSchema),
        source_language_mode: Type.Optional(VoiceSourceLanguageModeSchema),
        target_languages: Type.Optional(VoiceTargetLanguagesSchema),
        target_media_languages: Type.Optional(VoiceTargetMediaLanguagesSchema),
        target_media_content_type: Type.Optional(VoiceTargetMediaContentTypeSchema),
        target_media_voice: Type.Optional(VoiceTargetMediaVoiceSchema),
        spoken_terms_id: Type.Optional(SpokenTermsIdSchema),
        glossary_id: Type.Optional(
          Type.String({
            description:
              'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
            examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
          }),
        ),
        glossary_ids: Type.Optional(
          Type.Array(Type.String({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }), {
            description:
              "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
          }),
        ),
        formality: Type.Optional(VoiceFormalitySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
