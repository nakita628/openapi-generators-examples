import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name to be associated with the glossary.',
            examples: ['My Glossary'],
          }),
        dictionaries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  source_lang: GlossarySourceLanguageSchema.exactOptional(),
                  target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
                  entries: GlossaryEntriesSchema.exactOptional(),
                  entries_format: GlossaryEntriesFormatSchema.exactOptional(),
                  entry_count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'The number of entries in the glossary.' })
                    .meta({ readOnly: true })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                }),
            ),
          )
          .meta({ description: 'Dictionaries to populate the glossary with.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id',
    sValidator('param', z.object({ glossary_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    sValidator('param', z.object({ glossary_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    sValidator('param', z.object({ glossary_id: z.string() })),
    sValidator('json', PatchMultilingualGlossaryParametersSchema),
    sValidator(
      'form',
      z.object({
        name: GlossaryIdSchema.exactOptional(),
        dictionaries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  source_lang: GlossarySourceLanguageSchema.exactOptional(),
                  target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
                  entries: GlossaryEntriesSchema.exactOptional(),
                  entries_format: GlossaryEntriesFormatSchema.exactOptional(),
                  entry_count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'The number of entries in the glossary.' })
                    .meta({ readOnly: true })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                }),
            ),
          )
          .meta({
            description:
              'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    sValidator('param', z.object({ glossary_id: z.string() })),
    sValidator(
      'query',
      z.object({
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', z.object({ glossary_id: z.string() })),
    sValidator('json', MultilingualGlossaryEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', z.object({ glossary_id: z.string() })),
    sValidator(
      'query',
      z.object({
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
      z.object({
        name: z
          .string()
          .max(1024)
          .meta({
            description: 'Name for the Spoken Terms collection.',
            examples: ['Technical Terms'],
          }),
        term_lists: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SpokenTermsListInputSchema),
          )
          .meta({ description: 'Array of term lists, one per language.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', z.object({ spoken_terms_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', z.object({ spoken_terms_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', z.object({ spoken_terms_id: z.string() })),
    sValidator('json', PatchSpokenTermsParametersSchema),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .max(1024)
          .meta({
            description: 'New name for the Spoken Terms collection.',
            examples: ['Updated Technical Terms'],
          })
          .exactOptional(),
        term_lists: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SpokenTermsListInputSchema),
          )
          .meta({ description: 'Term lists to merge with existing lists.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    sValidator('param', z.object({ spoken_terms_id: z.string() })),
    sValidator('query', z.object({ lang: z.string().meta({ examples: ['en'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator('param', z.object({ spoken_terms_id: z.string() })),
    sValidator('json', PutSpokenTermsListParametersSchema),
    sValidator('form', PutSpokenTermsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator('param', z.object({ spoken_terms_id: z.string() })),
    sValidator('query', z.object({ lang: z.string().meta({ examples: ['en'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/languages/resources', (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/languages',
    sValidator(
      'query',
      z.object({
        resource: z.enum([
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ]),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['beta', 'external'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/import',
    sValidator(
      'json',
      z.object({
        source_file: z.object({
          file_name: z
            .string()
            .max(100)
            .meta({
              description:
                'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
              examples: ['legal.tmx'],
            }),
          content_type: z
            .string()
            .max(127)
            .default('application/xml')
            .meta({
              description:
                'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
              examples: ['application/xml'],
            })
            .exactOptional(),
          content_length: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({
              description:
                'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
              examples: [1024],
            }),
        }),
        parameters: z
          .object({
            display_name: z
              .string()
              .meta({
                description:
                  'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                examples: ['Legal'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/jobs/:job_id',
    sValidator('param', z.object({ job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    sValidator('param', z.object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    sValidator('param', z.object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    sValidator('param', z.object({ translation_memory_id: TranslationMemoryIdSchema })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        filter_text: z.string().min(2).exactOptional(),
        filter_case_sensitive: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/:translation_memory_id/export',
    sValidator('param', z.object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_profiles',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
            examples: ['Legal, German'],
          }),
        description: z
          .string()
          .meta({
            description:
              'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
            examples: ['Contract wording for the German market.'],
          })
          .exactOptional(),
        industry: z
          .string()
          .meta({
            description:
              'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
            examples: ['Legal'],
          })
          .exactOptional(),
        glossary_ids: z
          .array(z.uuid())
          .meta({
            description:
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
            examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
          })
          .exactOptional(),
        style_rule_ids: z
          .array(z.uuid())
          .meta({
            description:
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
            examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
          })
          .exactOptional(),
        translation_memory_ids: z
          .array(z.uuid())
          .meta({
            description:
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
            examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
          })
          .exactOptional(),
        glossary_priority_order_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', z.object({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', z.object({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', z.object({ style_profile_id: StyleProfileIdSchema })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
            examples: ['Legal, German (2026)'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
            examples: ['Contract wording for the German market, 2026 revision.'],
          })
          .exactOptional(),
        industry: z
          .string()
          .meta({
            description:
              'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
            examples: ['Legal'],
          })
          .exactOptional(),
        glossary_ids: z
          .array(z.uuid())
          .meta({
            description:
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
            examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
          })
          .exactOptional(),
        style_rule_ids: z
          .array(z.uuid())
          .meta({
            description:
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
            examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
          })
          .exactOptional(),
        translation_memory_ids: z
          .array(z.uuid())
          .meta({
            description:
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
            examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
          })
          .exactOptional(),
        glossary_priority_order_enabled: z
          .boolean()
          .meta({
            description:
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .default(10)
          .exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules',
    sValidator(
      'json',
      z.object({
        name: StyleRuleNameSchema,
        language: StyleRuleLanguageSchema,
        configured_rules: ConfiguredRulesSchema.exactOptional(),
        custom_instructions: z
          .array(
            z.object({
              label: z.string().meta({ description: 'Label for the custom instruction' }),
              prompt: z.string().max(300).meta({ description: 'Instruction text' }),
              source_language: z
                .string()
                .meta({ description: 'Optional source language code' })
                .exactOptional(),
            }),
          )
          .max(200)
          .meta({ description: 'Array of custom instruction objects' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id',
    sValidator('param', z.object({ style_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id',
    sValidator('param', z.object({ style_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_rules/:style_id',
    sValidator('param', z.object({ style_id: z.string() })),
    sValidator('json', z.object({ name: StyleRuleNameSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    sValidator('param', z.object({ style_id: z.string() })),
    sValidator('json', ConfiguredRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    sValidator('param', z.object({ style_id: z.string() })),
    sValidator(
      'json',
      z.object({
        label: z.string().max(100).meta({ description: 'Label for the custom instruction' }),
        prompt: z.string().max(300).meta({ description: 'Instruction text' }),
        source_language: z
          .string()
          .meta({ description: 'Optional source language code' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', z.object({ style_id: z.string(), instruction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', z.object({ style_id: z.string(), instruction_id: z.string() })),
    sValidator(
      'json',
      z.object({
        label: z
          .string()
          .max(100)
          .meta({ description: 'Updated label for the custom instruction' }),
        prompt: z.string().max(300).meta({ description: 'Updated instruction text' }),
        source_language: z
          .string()
          .meta({ description: 'Optional source language code' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', z.object({ style_id: z.string(), instruction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/voice/realtime', sValidator('query', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/voice/realtime',
    sValidator(
      'header',
      z.object({ 'x-deepl-reporting-tag': z.string().max(100).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        message_format: VoiceMessageFormatSchema.exactOptional(),
        source_media_content_type: VoiceSourceMediaContentTypeSchema,
        source_language: VoiceSourceLanguageSchema.exactOptional(),
        source_language_mode: VoiceSourceLanguageModeSchema.exactOptional(),
        target_languages: VoiceTargetLanguagesSchema.exactOptional(),
        target_media_languages: VoiceTargetMediaLanguagesSchema.exactOptional(),
        target_media_content_type: VoiceTargetMediaContentTypeSchema.exactOptional(),
        target_media_voice: VoiceTargetMediaVoiceSchema.exactOptional(),
        spoken_terms_id: SpokenTermsIdSchema.exactOptional(),
        glossary_id: z
          .string()
          .meta({
            description:
              'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
            examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
          })
          .exactOptional(),
        glossary_ids: z
          .array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }))
          .meta({
            description:
              "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
          })
          .exactOptional(),
        formality: VoiceFormalitySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
