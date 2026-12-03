import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ConfiguredRulesSchema,
  CreateMultilingualGlossaryParametersSchema,
  StyleProfileIdSchema,
  StyleRuleLanguageSchema,
  StyleRuleNameSchema,
  GlossaryEntriesSchema,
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
    sValidator('json', Schema.toStandardSchemaV1(CreateMultilingualGlossaryParametersSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name to be associated with the glossary.',
            jsonSchemaExamples: ['My Glossary'],
          }),
          dictionaries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
                  target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
                  entries: Schema.optionalKey(GlossaryEntriesSchema),
                  entries_format: Schema.Literals(['tsv', 'csv'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('tsv')))
                    .annotate({
                      description:
                        'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
                      jsonSchemaExamples: ['tsv'],
                    }),
                  entry_count: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .annotate({ description: 'The number of entries in the glossary.' })
                      .annotate({ readOnly: true }),
                  ),
                }).annotate({
                  description:
                    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                }),
              ),
            ),
          ).annotate({ description: 'Dictionaries to populate the glossary with.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchMultilingualGlossaryParametersSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(GlossaryIdSchema),
          dictionaries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
                  target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
                  entries: Schema.optionalKey(GlossaryEntriesSchema),
                  entries_format: Schema.Literals(['tsv', 'csv'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('tsv')))
                    .annotate({
                      description:
                        'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
                      jsonSchemaExamples: ['tsv'],
                    }),
                  entry_count: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .annotate({ description: 'The number of entries in the glossary.' })
                      .annotate({ readOnly: true }),
                  ),
                }).annotate({
                  description:
                    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                }),
              ),
            ),
          ).annotate({
            description:
              'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: GlossarySourceLanguageSchema,
          target_lang: MultilingualGlossaryTargetLanguageSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MultilingualGlossaryEntriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: GlossarySourceLanguageSchema,
          target_lang: MultilingualGlossaryTargetLanguageSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/spoken-terms', (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/spoken-terms',
    sValidator('json', Schema.toStandardSchemaV1(CreateSpokenTermsParametersSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description: 'Name for the Spoken Terms collection.',
            jsonSchemaExamples: ['Technical Terms'],
          }),
          term_lists: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(SpokenTermsListInputSchema)),
          ).annotate({ description: 'Array of term lists, one per language.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSpokenTermsParametersSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'New name for the Spoken Terms collection.',
              jsonSchemaExamples: ['Updated Technical Terms'],
            }),
          ),
          term_lists: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SpokenTermsListInputSchema)),
            ).annotate({ description: 'Term lists to merge with existing lists.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutSpokenTermsListParametersSchema)),
    sValidator('form', Schema.toStandardSchemaV1(PutSpokenTermsListParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/languages/resources', (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/languages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'translate_text',
            'translate_document',
            'glossary',
            'voice',
            'write',
            'style_rules',
            'translation_memory',
          ]),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['beta', 'external']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/import',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_file: Schema.Struct({
            file_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
              jsonSchemaExamples: ['legal.tmx'],
            }),
            content_type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 127, {
                expected: 'a string of at most 127 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('application/xml')))
              .annotate({
                description:
                  'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
                jsonSchemaExamples: ['application/xml'],
              }),
            content_length: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
                jsonSchemaExamples: [1024],
              }),
          }),
          parameters: Schema.optionalKey(
            Schema.Struct({
              display_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                  jsonSchemaExamples: ['Legal'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/jobs/:job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          page_cursor: Schema.optionalKey(Schema.String),
          filter_text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
            ),
          ),
          filter_case_sensitive: Schema.String.check(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/translation_memories/:translation_memory_id/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_profiles',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
            jsonSchemaExamples: ['Legal, German'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
              jsonSchemaExamples: ['Contract wording for the German market.'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
              jsonSchemaExamples: ['Legal'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
              jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
            }),
          ),
          style_rule_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
              jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
            }),
          ),
          translation_memory_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
              jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
            }),
          ),
          glossary_priority_order_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
              jsonSchemaExamples: ['Legal, German (2026)'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
              jsonSchemaExamples: ['Contract wording for the German market, 2026 revision.'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
              jsonSchemaExamples: ['Legal'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
              jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
            }),
          ),
          style_rule_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
              jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
            }),
          ),
          translation_memory_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
              jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
            }),
          ),
          glossary_priority_order_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
              jsonSchemaExamples: [true],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          detailed: Schema.String.check(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: StyleRuleNameSchema,
          language: StyleRuleLanguageSchema,
          configured_rules: Schema.optionalKey(ConfiguredRulesSchema),
          custom_instructions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.String.annotate({ description: 'Label for the custom instruction' }),
                prompt: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 300, {
                    expected: 'a string of at most 300 characters',
                  }),
                ).annotate({ description: 'Instruction text' }),
                source_language: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Optional source language code' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(200))
              .annotate({ description: 'Array of custom instruction objects' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_rules/:style_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(StyleRuleNameSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConfiguredRulesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Label for the custom instruction' }),
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: 'Instruction text' }),
          source_language: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional source language code' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Updated label for the custom instruction' }),
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: 'Updated instruction text' }),
          source_language: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional source language code' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/voice/realtime',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/voice/realtime',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-deepl-reporting-tag': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_format: Schema.optionalKey(VoiceMessageFormatSchema),
          source_media_content_type: VoiceSourceMediaContentTypeSchema,
          source_language: Schema.optionalKey(VoiceSourceLanguageSchema),
          source_language_mode: Schema.optionalKey(VoiceSourceLanguageModeSchema),
          target_languages: Schema.optionalKey(VoiceTargetLanguagesSchema),
          target_media_languages: Schema.optionalKey(VoiceTargetMediaLanguagesSchema),
          target_media_content_type: Schema.optionalKey(VoiceTargetMediaContentTypeSchema),
          target_media_voice: Schema.optionalKey(VoiceTargetMediaVoiceSchema),
          spoken_terms_id: Schema.optionalKey(SpokenTermsIdSchema),
          glossary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
              jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
              }),
            ).annotate({
              description:
                "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
            }),
          ),
          formality: Schema.optionalKey(VoiceFormalitySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
