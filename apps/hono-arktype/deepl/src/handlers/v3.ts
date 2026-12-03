import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  SpokenTermsListInputSchema,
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
    sValidator('json', CreateMultilingualGlossaryParametersSchema),
    sValidator(
      'form',
      type({
        name: type('string').describe('Name to be associated with the glossary.'),
        dictionaries: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'source_lang?': GlossarySourceLanguageSchema,
                'target_lang?': MultilingualGlossaryTargetLanguageSchema,
                'entries?': GlossaryEntriesSchema,
                'entries_format?': GlossaryEntriesFormatSchema,
                'entry_count?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              }).describe(
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
              ),
            ).array(),
          )
          .describe('Dictionaries to populate the glossary with.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id',
    sValidator('param', type({ glossary_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    sValidator('param', type({ glossary_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    sValidator('param', type({ glossary_id: 'string' })),
    sValidator('json', PatchMultilingualGlossaryParametersSchema),
    sValidator(
      'form',
      type({
        'name?': GlossaryIdSchema,
        'dictionaries?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'source_lang?': GlossarySourceLanguageSchema,
                'target_lang?': MultilingualGlossaryTargetLanguageSchema,
                'entries?': GlossaryEntriesSchema,
                'entries_format?': GlossaryEntriesFormatSchema,
                'entry_count?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              }).describe(
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
              ),
            ).array(),
          )
          .describe(
            'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    sValidator('param', type({ glossary_id: 'string' })),
    sValidator(
      'query',
      type({
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', type({ glossary_id: 'string' })),
    sValidator('json', MultilingualGlossaryEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', type({ glossary_id: 'string' })),
    sValidator(
      'query',
      type({
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/spoken-terms', (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/spoken-terms',
    sValidator('json', CreateSpokenTermsParametersSchema),
    sValidator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name for the Spoken Terms collection.'),
        term_lists: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(SpokenTermsListInputSchema).array(),
          )
          .describe('Array of term lists, one per language.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', type({ spoken_terms_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', type({ spoken_terms_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', type({ spoken_terms_id: 'string' })),
    sValidator('json', PatchSpokenTermsParametersSchema),
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('New name for the Spoken Terms collection.'),
        'term_lists?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(SpokenTermsListInputSchema).array(),
          )
          .describe('Term lists to merge with existing lists.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    sValidator('param', type({ spoken_terms_id: 'string' })),
    sValidator('query', type({ lang: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator('param', type({ spoken_terms_id: 'string' })),
    sValidator('json', PutSpokenTermsListParametersSchema),
    sValidator('form', PutSpokenTermsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator('param', type({ spoken_terms_id: 'string' })),
    sValidator('query', type({ lang: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/languages/resources', (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/languages',
    sValidator(
      'query',
      type({
        resource:
          "'translate_text' | 'translate_document' | 'glossary' | 'voice' | 'write' | 'style_rules' | 'translation_memory'",
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'beta' | 'external'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/import',
    sValidator(
      'json',
      type({
        source_file: type({
          file_name: type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe(
              'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
            ),
          'content_type?': type('string')
            .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
            .describe(
              'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
            ),
          content_length: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
            ),
        }),
        'parameters?': type({
          'display_name?': type('string').describe(
            'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/jobs/:job_id',
    sValidator('param', type({ job_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    sValidator('param', type({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    sValidator('param', type({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    sValidator('param', type({ translation_memory_id: TranslationMemoryIdSchema })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
        'filter_text?': type('string').narrow(
          (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
        ),
        'filter_case_sensitive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/:translation_memory_id/export',
    sValidator('param', type({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_profiles',
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
        ),
        'description?': type('string').describe(
          'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
        ),
        'industry?': type('string').describe(
          'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
        ),
        'glossary_ids?': type('string.uuid[]').describe(
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
        ),
        'style_rule_ids?': type('string.uuid[]').describe(
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
        ),
        'translation_memory_ids?': type('string.uuid[]').describe(
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
        ),
        'glossary_priority_order_enabled?': type('boolean').describe(
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', type({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', type({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', type({ style_profile_id: StyleProfileIdSchema })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
        ),
        'description?': type('string').describe(
          'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
        ),
        'industry?': type('string').describe(
          'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
        ),
        'glossary_ids?': type('string.uuid[]').describe(
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
        ),
        'style_rule_ids?': type('string.uuid[]').describe(
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
        ),
        'translation_memory_ids?': type('string.uuid[]').describe(
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
        ),
        'glossary_priority_order_enabled?': type('boolean').describe(
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules',
    sValidator(
      'json',
      type({
        name: StyleRuleNameSchema,
        language: StyleRuleLanguageSchema,
        'configured_rules?': ConfiguredRulesSchema,
        'custom_instructions?': type(
          type(
            type({
              label: type('string').describe('Label for the custom instruction'),
              prompt: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
                )
                .describe('Instruction text'),
              'source_language?': type('string').describe('Optional source language code'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 200'))
          .describe('Array of custom instruction objects'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/style_rules/:style_id', sValidator('param', type({ style_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v3/style_rules/:style_id', sValidator('param', type({ style_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v3/style_rules/:style_id',
    sValidator('param', type({ style_id: 'string' })),
    sValidator('json', type({ 'name?': StyleRuleNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    sValidator('param', type({ style_id: 'string' })),
    sValidator('json', ConfiguredRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    sValidator('param', type({ style_id: 'string' })),
    sValidator(
      'json',
      type({
        label: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Label for the custom instruction'),
        prompt: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Instruction text'),
        'source_language?': type('string').describe('Optional source language code'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', type({ style_id: 'string', instruction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', type({ style_id: 'string', instruction_id: 'string' })),
    sValidator(
      'json',
      type({
        label: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Updated label for the custom instruction'),
        prompt: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Updated instruction text'),
        'source_language?': type('string').describe('Optional source language code'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', type({ style_id: 'string', instruction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/voice/realtime', sValidator('query', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/voice/realtime',
    sValidator(
      'header',
      type({
        'x-deepl-reporting-tag?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'message_format?': VoiceMessageFormatSchema,
        source_media_content_type: VoiceSourceMediaContentTypeSchema,
        'source_language?': VoiceSourceLanguageSchema,
        'source_language_mode?': VoiceSourceLanguageModeSchema,
        'target_languages?': VoiceTargetLanguagesSchema,
        'target_media_languages?': VoiceTargetMediaLanguagesSchema,
        'target_media_content_type?': VoiceTargetMediaContentTypeSchema,
        'target_media_voice?': VoiceTargetMediaVoiceSchema,
        'spoken_terms_id?': SpokenTermsIdSchema,
        'glossary_id?': type('string').describe(
          'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
        ),
        'glossary_ids?': type('string[]').describe(
          "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
        ),
        'formality?': VoiceFormalitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
