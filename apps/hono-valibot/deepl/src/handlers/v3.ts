import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name to be associated with the glossary.'),
          v.metadata({ examples: ['My Glossary'] }),
        ),
        dictionaries: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    source_lang: GlossarySourceLanguageSchema,
                    target_lang: MultilingualGlossaryTargetLanguageSchema,
                    entries: GlossaryEntriesSchema,
                    entries_format: GlossaryEntriesFormatSchema,
                    entry_count: v.pipe(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('The number of entries in the glossary.'),
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.description(
                  'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                ),
              ),
            ),
          ),
          v.description('Dictionaries to populate the glossary with.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id',
    sValidator('param', v.object({ glossary_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    sValidator('param', v.object({ glossary_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    sValidator('param', v.object({ glossary_id: v.string() })),
    sValidator('json', PatchMultilingualGlossaryParametersSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          name: GlossaryIdSchema,
          dictionaries: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      source_lang: GlossarySourceLanguageSchema,
                      target_lang: MultilingualGlossaryTargetLanguageSchema,
                      entries: GlossaryEntriesSchema,
                      entries_format: GlossaryEntriesFormatSchema,
                      entry_count: v.pipe(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.description('The number of entries in the glossary.'),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                  v.description(
                    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                  ),
                ),
              ),
            ),
            v.description(
              'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    sValidator('param', v.object({ glossary_id: v.string() })),
    sValidator(
      'query',
      v.object({
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', v.object({ glossary_id: v.string() })),
    sValidator('json', MultilingualGlossaryEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', v.object({ glossary_id: v.string() })),
    sValidator(
      'query',
      v.object({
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Name for the Spoken Terms collection.'),
          v.metadata({ examples: ['Technical Terms'] }),
        ),
        term_lists: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SpokenTermsListInputSchema),
          ),
          v.description('Array of term lists, one per language.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', v.object({ spoken_terms_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', v.object({ spoken_terms_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator('param', v.object({ spoken_terms_id: v.string() })),
    sValidator('json', PatchSpokenTermsParametersSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('New name for the Spoken Terms collection.'),
            v.metadata({ examples: ['Updated Technical Terms'] }),
          ),
          term_lists: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(SpokenTermsListInputSchema),
            ),
            v.description('Term lists to merge with existing lists.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    sValidator('param', v.object({ spoken_terms_id: v.string() })),
    sValidator('query', v.object({ lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator('param', v.object({ spoken_terms_id: v.string() })),
    sValidator('json', PutSpokenTermsListParametersSchema),
    sValidator('form', PutSpokenTermsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator('param', v.object({ spoken_terms_id: v.string() })),
    sValidator('query', v.object({ lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/languages/resources', (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/languages',
    sValidator(
      'query',
      v.object({
        resource: v.picklist([
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ]),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['beta', 'external'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/import',
    sValidator(
      'json',
      v.object({
        source_file: v.object({
          file_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
            ),
            v.metadata({ examples: ['legal.tmx'] }),
          ),
          content_type: v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(127)), 'application/xml'),
            v.description(
              'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
            ),
            v.metadata({ examples: ['application/xml'] }),
          ),
          content_length: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
            ),
            v.metadata({ examples: [1024] }),
          ),
        }),
        parameters: v.optional(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.string(),
                v.description(
                  'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                ),
                v.metadata({ examples: ['Legal'] }),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/jobs/:job_id',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    sValidator('param', v.object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    sValidator('param', v.object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    sValidator('param', v.object({ translation_memory_id: TranslationMemoryIdSchema })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_cursor: v.optional(v.string()),
        filter_text: v.optional(v.pipe(v.string(), v.minCodePoints(2))),
        filter_case_sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/:translation_memory_id/export',
    sValidator('param', v.object({ translation_memory_id: TranslationMemoryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_profiles',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
          ),
          v.metadata({ examples: ['Legal, German'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
            ),
            v.metadata({ examples: ['Contract wording for the German market.'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
            ),
            v.metadata({ examples: ['Legal'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
            ),
            v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
          ),
        ),
        style_rule_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
            ),
            v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
          ),
        ),
        translation_memory_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
            ),
            v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
          ),
        ),
        glossary_priority_order_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', v.object({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', v.object({ style_profile_id: StyleProfileIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    sValidator('param', v.object({ style_profile_id: StyleProfileIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
            ),
            v.metadata({ examples: ['Legal, German (2026)'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
            ),
            v.metadata({ examples: ['Contract wording for the German market, 2026 revision.'] }),
          ),
          industry: v.pipe(
            v.string(),
            v.description(
              'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
            ),
            v.metadata({ examples: ['Legal'] }),
          ),
          glossary_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
            ),
            v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
          ),
          style_rule_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
            ),
            v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
          ),
          translation_memory_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
            ),
            v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
          ),
          glossary_priority_order_enabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(25),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        detailed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules',
    sValidator(
      'json',
      v.object({
        name: StyleRuleNameSchema,
        language: StyleRuleLanguageSchema,
        configured_rules: v.optional(ConfiguredRulesSchema),
        custom_instructions: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  label: v.pipe(v.string(), v.description('Label for the custom instruction')),
                  prompt: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(300)),
                    v.description('Instruction text'),
                  ),
                  source_language: v.optional(
                    v.pipe(v.string(), v.description('Optional source language code')),
                  ),
                }),
              ),
              v.maxLength(200),
            ),
            v.description('Array of custom instruction objects'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id',
    sValidator('param', v.object({ style_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id',
    sValidator('param', v.object({ style_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_rules/:style_id',
    sValidator('param', v.object({ style_id: v.string() })),
    sValidator('json', v.partial(v.object({ name: StyleRuleNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    sValidator('param', v.object({ style_id: v.string() })),
    sValidator('json', ConfiguredRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    sValidator('param', v.object({ style_id: v.string() })),
    sValidator(
      'json',
      v.object({
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Label for the custom instruction'),
        ),
        prompt: v.pipe(v.pipe(v.string(), v.maxCodePoints(300)), v.description('Instruction text')),
        source_language: v.optional(
          v.pipe(v.string(), v.description('Optional source language code')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', v.object({ style_id: v.string(), instruction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', v.object({ style_id: v.string(), instruction_id: v.string() })),
    sValidator(
      'json',
      v.object({
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Updated label for the custom instruction'),
        ),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Updated instruction text'),
        ),
        source_language: v.optional(
          v.pipe(v.string(), v.description('Optional source language code')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator('param', v.object({ style_id: v.string(), instruction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/voice/realtime', sValidator('query', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/voice/realtime',
    sValidator(
      'header',
      v.partial(v.object({ 'x-deepl-reporting-tag': v.pipe(v.string(), v.maxCodePoints(100)) })),
    ),
    sValidator(
      'json',
      v.object({
        message_format: v.optional(VoiceMessageFormatSchema),
        source_media_content_type: VoiceSourceMediaContentTypeSchema,
        source_language: v.optional(VoiceSourceLanguageSchema),
        source_language_mode: v.optional(VoiceSourceLanguageModeSchema),
        target_languages: v.optional(VoiceTargetLanguagesSchema),
        target_media_languages: v.optional(VoiceTargetMediaLanguagesSchema),
        target_media_content_type: v.optional(VoiceTargetMediaContentTypeSchema),
        target_media_voice: v.optional(VoiceTargetMediaVoiceSchema),
        spoken_terms_id: v.optional(SpokenTermsIdSchema),
        glossary_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
            ),
            v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
              ),
            ),
            v.description(
              "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
            ),
          ),
        ),
        formality: v.optional(VoiceFormalitySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
