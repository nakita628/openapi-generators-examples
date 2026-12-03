import { t, type UnwrapSchema } from 'elysia'
import {
  ConfiguredRulesSchema,
  ErrorResponseSchema,
  InfrastructureErrorResponseSchema,
  MultilingualGlossarySchema,
  MultilingualGlossaryEntriesSchema,
  SpokenTermsSchema,
  SpokenTermsIdSchema,
  StyleProfileSchema,
  StyleRuleLanguageSchema,
  StyleRuleListSchema,
  StyleRuleNameSchema,
  TranslationMemorySchema,
  TranslationMemorySegmentSchema,
  VoiceFormalitySchema,
  VoiceMessageFormatSchema,
  VoiceSourceLanguageSchema,
  VoiceSourceLanguageModeSchema,
  VoiceSourceMediaContentTypeSchema,
  VoiceTargetLanguagesSchema,
  VoiceTargetMediaContentTypeSchema,
  VoiceTargetMediaLanguagesSchema,
  VoiceTargetMediaVoiceSchema,
} from '../../components/schemas'

export const V3Model = {
  listMultilingualGlossariesResponse200: t.Object({
    glossaries: t.Optional(t.Array(MultilingualGlossarySchema)),
  }),
  listMultilingualGlossariesResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  listMultilingualGlossariesResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  listMultilingualGlossariesResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createMultilingualGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  createMultilingualGlossaryResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createMultilingualGlossaryResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getMultilingualGlossaryParams: t.Object({ glossary_id: t.String() }),
  getMultilingualGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  getMultilingualGlossaryResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getMultilingualGlossaryResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  deleteMultilingualGlossaryParams: t.Object({ glossary_id: t.String() }),
  deleteMultilingualGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  deleteMultilingualGlossaryResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  deleteMultilingualGlossaryResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  patchMultilingualGlossaryParams: t.Object({ glossary_id: t.String() }),
  patchMultilingualGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  patchMultilingualGlossaryResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  patchMultilingualGlossaryResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getMultilingualGlossaryEntriesParams: t.Object({ glossary_id: t.String() }),
  getMultilingualGlossaryEntriesQuery: t.Object({
    source_lang: t.UnionEnum(
      [
        'ar',
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'en',
        'es',
        'et',
        'fi',
        'fr',
        'he',
        'hu',
        'id',
        'it',
        'ja',
        'ko',
        'lt',
        'lv',
        'nb',
        'nl',
        'pl',
        'pt',
        'ro',
        'ru',
        'sk',
        'sl',
        'sv',
        'tr',
        'uk',
        'vi',
        'zh',
      ],
      {
        example: 'en',
        description: 'The language in which the source texts in the glossary are specified.',
        default: undefined,
      },
    ),
    target_lang: t.UnionEnum(
      [
        'ar',
        'bg',
        'cs',
        'da',
        'de',
        'de-CH',
        'de-DE',
        'el',
        'en',
        'en-GB',
        'en-US',
        'es',
        'es-419',
        'es-ES',
        'et',
        'fi',
        'fr',
        'fr-CA',
        'fr-FR',
        'he',
        'hu',
        'id',
        'it',
        'ja',
        'ko',
        'lt',
        'lv',
        'nb',
        'nl',
        'pl',
        'pt',
        'pt-BR',
        'pt-PT',
        'ro',
        'ru',
        'sk',
        'sl',
        'sv',
        'tr',
        'uk',
        'vi',
        'zh',
        'zh-Hans',
        'zh-Hant',
      ],
      {
        example: 'de',
        description:
          'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
        default: undefined,
      },
    ),
  }),
  getMultilingualGlossaryEntriesResponse200: t.Object({
    dictionaries: t.Optional(
      t.Array(MultilingualGlossaryEntriesSchema, {
        description:
          'The dictionaries of the glossary, each with its entries in the requested format.',
      }),
    ),
  }),
  getMultilingualGlossaryEntriesResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  getMultilingualGlossaryEntriesResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getMultilingualGlossaryEntriesResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  replaceDictionaryParams: t.Object({ glossary_id: t.String() }),
  replaceDictionaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  replaceDictionaryResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  replaceDictionaryResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteDictionaryParams: t.Object({ glossary_id: t.String() }),
  deleteDictionaryQuery: t.Object({
    source_lang: t.UnionEnum(
      [
        'ar',
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'en',
        'es',
        'et',
        'fi',
        'fr',
        'he',
        'hu',
        'id',
        'it',
        'ja',
        'ko',
        'lt',
        'lv',
        'nb',
        'nl',
        'pl',
        'pt',
        'ro',
        'ru',
        'sk',
        'sl',
        'sv',
        'tr',
        'uk',
        'vi',
        'zh',
      ],
      {
        example: 'en',
        description: 'The language in which the source texts in the glossary are specified.',
        default: undefined,
      },
    ),
    target_lang: t.UnionEnum(
      [
        'ar',
        'bg',
        'cs',
        'da',
        'de',
        'de-CH',
        'de-DE',
        'el',
        'en',
        'en-GB',
        'en-US',
        'es',
        'es-419',
        'es-ES',
        'et',
        'fi',
        'fr',
        'fr-CA',
        'fr-FR',
        'he',
        'hu',
        'id',
        'it',
        'ja',
        'ko',
        'lt',
        'lv',
        'nb',
        'nl',
        'pl',
        'pt',
        'pt-BR',
        'pt-PT',
        'ro',
        'ru',
        'sk',
        'sl',
        'sv',
        'tr',
        'uk',
        'vi',
        'zh',
        'zh-Hans',
        'zh-Hant',
      ],
      {
        example: 'de',
        description:
          'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
        default: undefined,
      },
    ),
  }),
  deleteDictionaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  deleteDictionaryResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteDictionaryResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  listSpokenTermsResponse200: t.Object({ spoken_terms: t.Optional(t.Array(SpokenTermsSchema)) }),
  getSpokenTermsParams: t.Object({ spoken_terms_id: t.String() }),
  deleteSpokenTermsParams: t.Object({ spoken_terms_id: t.String() }),
  patchSpokenTermsParams: t.Object({ spoken_terms_id: t.String() }),
  getSpokenTermsEntriesParams: t.Object({ spoken_terms_id: t.String() }),
  getSpokenTermsEntriesQuery: t.Object({ lang: t.String({ example: 'en' }) }),
  putSpokenTermsListParams: t.Object({ spoken_terms_id: t.String() }),
  deleteSpokenTermsListParams: t.Object({ spoken_terms_id: t.String() }),
  deleteSpokenTermsListQuery: t.Object({ lang: t.String({ example: 'en' }) }),
  getLanguageResourcesResponse200: t.Array(
    t.Object({
      name: t.UnionEnum(
        [
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ],
        { example: 'translate_text', description: 'The resource identifier.', default: undefined },
      ),
      features: t.Array(
        t.Object({
          name: t.UnionEnum(
            [
              'formality',
              'style_rules',
              'tag_handling',
              'glossary',
              'writing_style',
              'tone',
              'auto_detection',
              'transcription',
              'translated_speech',
              'spoken_terms',
              'translation_memory',
            ],
            {
              description:
                'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
              default: undefined,
            },
          ),
          needs_source_support: t.Optional(
            t.Boolean({
              description:
                'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
            }),
          ),
          needs_target_support: t.Optional(
            t.Boolean({
              description:
                'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
            }),
          ),
        }),
        {
          description:
            'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
        },
      ),
    }),
  ),
  getLanguageResourcesResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getLanguageResourcesResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getLanguagesQuery: t.Object({
    resource: t.UnionEnum(
      [
        'translate_text',
        'translate_document',
        'glossary',
        'voice',
        'write',
        'style_rules',
        'translation_memory',
      ],
      { default: undefined },
    ),
    include: t.Optional(t.Array(t.UnionEnum(['beta', 'external'], { default: undefined }))),
  }),
  getLanguagesResponse200: t.Array(
    t.Object({
      lang: t.String({ example: 'de', description: 'The language code (BCP 47).' }),
      name: t.String({ example: 'German', description: 'Name of the language in English.' }),
      usable_as_source: t.Boolean({
        description:
          'Whether this language can be used as a source language with the specified resource.',
      }),
      usable_as_target: t.Boolean({
        description:
          'Whether this language can be used as a target language with the specified resource.',
      }),
      status: t.UnionEnum(['stable', 'beta', 'early_access'], {
        example: 'stable',
        description: 'Availability status of this language.',
        default: undefined,
      }),
      features: t.Record(
        t.String(),
        t.Object({
          status: t.UnionEnum(['stable', 'beta', 'early_access'], {
            description: 'Availability status of this feature for this language.',
            default: undefined,
          }),
        }),
        {
          example: {
            formality: { status: 'stable' },
            tag_handling: { status: 'stable' },
            glossary: { status: 'stable' },
          },
          description:
            'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
        },
      ),
    }),
  ),
  getLanguagesResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getLanguagesResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  listTranslationMemoriesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
  }),
  listTranslationMemoriesResponse200: t.Object({
    translation_memories: t.Optional(t.Array(TranslationMemorySchema)),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of translation memories available.',
      }),
    ),
  }),
  listTranslationMemoriesResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  listTranslationMemoriesResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createTranslationMemoryImportBody: t.Object({
    source_file: t.Object({
      file_name: t.String({
        maxLength: 100,
        example: 'legal.tmx',
        description:
          'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
      }),
      content_type: t.Optional(
        t.String({
          maxLength: 127,
          example: 'application/xml',
          description:
            'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
          default: 'application/xml',
        }),
      ),
      content_length: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1024,
        description:
          'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
      }),
    }),
    parameters: t.Optional(
      t.Object({
        display_name: t.Optional(
          t.String({
            example: 'Legal',
            description:
              'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
          }),
        ),
      }),
    ),
  }),
  createTranslationMemoryImportResponse202: t.Object({
    job_id: t.String({
      format: 'uuid',
      example: '0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
      description: "The identifier of the import job. Use it to poll the job's status.",
    }),
    upload_url: t.String({
      format: 'uri',
      example: 'https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
      description:
        'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
    }),
    expires_at: t.Date({
      example: '2026-08-06T15:34:25.223Z',
      description:
        'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
    }),
  }),
  createTranslationMemoryImportResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createTranslationMemoryImportResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getTranslationMemoryJobParams: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  getTranslationMemoryJobResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getTranslationMemoryJobResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getTranslationMemoryParams: t.Object({
    translation_memory_id: t.String({
      format: 'uuid',
      example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
      description: 'A unique ID assigned to a translation memory.',
    }),
  }),
  getTranslationMemoryResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getTranslationMemoryResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  deleteTranslationMemoryParams: t.Object({
    translation_memory_id: t.String({
      format: 'uuid',
      example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
      description: 'A unique ID assigned to a translation memory.',
    }),
  }),
  deleteTranslationMemoryResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  deleteTranslationMemoryResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getTranslationMemorySegmentsParams: t.Object({
    translation_memory_id: t.String({
      format: 'uuid',
      example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
      description: 'A unique ID assigned to a translation memory.',
    }),
  }),
  getTranslationMemorySegmentsQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_cursor: t.Optional(t.String()),
    filter_text: t.Optional(t.String({ minLength: 2 })),
    filter_case_sensitive: t.Optional(t.Boolean({ default: false })),
  }),
  getTranslationMemorySegmentsResponse200: t.Object({
    segments: t.Array(TranslationMemorySegmentSchema, {
      description: 'The segments on this page.',
    }),
    segment_count: t.Integer({
      maximum: 9007199254740991,
      example: 3542,
      description:
        'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
    }),
    next_page_cursor: t.Optional(
      t.String({
        example: 'eyJvZmZzZXQiOjUwfQ',
        description:
          'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
      }),
    ),
  }),
  getTranslationMemorySegmentsResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getTranslationMemorySegmentsResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createTranslationMemoryExportParams: t.Object({
    translation_memory_id: t.String({
      format: 'uuid',
      example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
      description: 'A unique ID assigned to a translation memory.',
    }),
  }),
  createTranslationMemoryExportResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createTranslationMemoryExportResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  listStyleProfilesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  listStyleProfilesResponse200: t.Object({
    style_profiles: t.Optional(t.Array(StyleProfileSchema)),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of style profiles available to the account.',
      }),
    ),
  }),
  listStyleProfilesResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  listStyleProfilesResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  createStyleProfileBody: t.Object({
    name: t.String({
      example: 'Legal, German',
      description:
        'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
    }),
    description: t.Optional(
      t.String({
        example: 'Contract wording for the German market.',
        description:
          'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
      }),
    ),
    industry: t.Optional(
      t.String({
        example: 'Legal',
        description:
          'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
      }),
    ),
    glossary_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81'],
        description:
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
      }),
    ),
    style_rule_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
        description:
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
      }),
    ),
    translation_memory_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
        description:
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
      }),
    ),
    glossary_priority_order_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
        default: false,
      }),
    ),
  }),
  createStyleProfileResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  createStyleProfileResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getStyleProfileParams: t.Object({
    style_profile_id: t.String({
      format: 'uuid',
      example: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
      description: 'A unique ID assigned to a style profile.',
    }),
  }),
  getStyleProfileResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getStyleProfileResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteStyleProfileParams: t.Object({
    style_profile_id: t.String({
      format: 'uuid',
      example: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
      description: 'A unique ID assigned to a style profile.',
    }),
  }),
  deleteStyleProfileResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteStyleProfileResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  updateStyleProfileParams: t.Object({
    style_profile_id: t.String({
      format: 'uuid',
      example: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
      description: 'A unique ID assigned to a style profile.',
    }),
  }),
  updateStyleProfileBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'Legal, German (2026)',
        description:
          'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Contract wording for the German market, 2026 revision.',
        description:
          'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
      }),
    ),
    industry: t.Optional(
      t.String({
        example: 'Legal',
        description:
          'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
      }),
    ),
    glossary_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81'],
        description:
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
      }),
    ),
    style_rule_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
        description:
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
      }),
    ),
    translation_memory_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
        description:
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
      }),
    ),
    glossary_priority_order_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
      }),
    ),
  }),
  updateStyleProfileResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  updateStyleProfileResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getStyleRuleListsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 25, default: 10 })),
    detailed: t.Optional(t.Boolean({ default: false })),
  }),
  getStyleRuleListsResponse200: t.Object({ style_rules: t.Optional(t.Array(StyleRuleListSchema)) }),
  getStyleRuleListsResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getStyleRuleListsResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  createStyleRuleListBody: t.Object({
    name: StyleRuleNameSchema,
    language: StyleRuleLanguageSchema,
    configured_rules: t.Optional(ConfiguredRulesSchema),
    custom_instructions: t.Optional(
      t.Array(
        t.Object({
          label: t.String({ description: 'Label for the custom instruction' }),
          prompt: t.String({ maxLength: 300, description: 'Instruction text' }),
          source_language: t.Optional(t.String({ description: 'Optional source language code' })),
        }),
        { maxItems: 200, description: 'Array of custom instruction objects' },
      ),
    ),
  }),
  createStyleRuleListResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  createStyleRuleListResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getStyleRuleListParams: t.Object({ style_id: t.String() }),
  getStyleRuleListResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getStyleRuleListResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteStyleRuleListParams: t.Object({ style_id: t.String() }),
  deleteStyleRuleListResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteStyleRuleListResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  updateStyleRuleListParams: t.Object({ style_id: t.String() }),
  updateStyleRuleListBody: t.Object({ name: t.Optional(StyleRuleNameSchema) }),
  updateStyleRuleListResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  updateStyleRuleListResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  updateStyleRuleConfiguredRulesParams: t.Object({ style_id: t.String() }),
  updateStyleRuleConfiguredRulesResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  updateStyleRuleConfiguredRulesResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createCustomInstructionParams: t.Object({ style_id: t.String() }),
  createCustomInstructionBody: t.Object({
    label: t.String({ maxLength: 100, description: 'Label for the custom instruction' }),
    prompt: t.String({ maxLength: 300, description: 'Instruction text' }),
    source_language: t.Optional(t.String({ description: 'Optional source language code' })),
  }),
  createCustomInstructionResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  createCustomInstructionResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getCustomInstructionParams: t.Object({ style_id: t.String(), instruction_id: t.String() }),
  getCustomInstructionResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getCustomInstructionResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  updateCustomInstructionParams: t.Object({ style_id: t.String(), instruction_id: t.String() }),
  updateCustomInstructionBody: t.Object({
    label: t.String({ maxLength: 100, description: 'Updated label for the custom instruction' }),
    prompt: t.String({ maxLength: 300, description: 'Updated instruction text' }),
    source_language: t.Optional(t.String({ description: 'Optional source language code' })),
  }),
  updateCustomInstructionResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  updateCustomInstructionResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  deleteCustomInstructionParams: t.Object({ style_id: t.String(), instruction_id: t.String() }),
  deleteCustomInstructionResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  deleteCustomInstructionResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  requestReconnectionQuery: t.Object({ token: t.String() }),
  requestReconnectionResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  requestReconnectionResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getVoiceStreamingUrlHeaders: t.Object({
    'x-deepl-reporting-tag': t.Optional(t.String({ maxLength: 100 })),
  }),
  getVoiceStreamingUrlBody: t.Object({
    message_format: t.Optional(VoiceMessageFormatSchema),
    source_media_content_type: VoiceSourceMediaContentTypeSchema,
    source_language: t.Optional(VoiceSourceLanguageSchema),
    source_language_mode: t.Optional(VoiceSourceLanguageModeSchema),
    target_languages: t.Optional(VoiceTargetLanguagesSchema),
    target_media_languages: t.Optional(VoiceTargetMediaLanguagesSchema),
    target_media_content_type: t.Optional(VoiceTargetMediaContentTypeSchema),
    target_media_voice: t.Optional(VoiceTargetMediaVoiceSchema),
    spoken_terms_id: t.Optional(SpokenTermsIdSchema),
    glossary_id: t.Optional(
      t.String({
        example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        description:
          'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
      }),
    ),
    glossary_ids: t.Optional(
      t.Array(t.String({ example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7' }), {
        description:
          "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
      }),
    ),
    formality: t.Optional(VoiceFormalitySchema),
  }),
  getVoiceStreamingUrlResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  getVoiceStreamingUrlResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
