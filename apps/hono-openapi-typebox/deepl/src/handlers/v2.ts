import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeySchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  DocumentKeySchema,
  FormalitySchema,
  ModelTypeSchema,
  MonolingualGlossarySchema,
  OutlineDetectionOptionSchema,
  OutlineDetectionOptionStrSchema,
  PreserveFormattingOptionSchema,
  PreserveFormattingOptionStrSchema,
  ShowBilledCharactersSchema,
  SplitSentencesOptionSchema,
  SourceLanguageSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryThresholdSchema,
  TagHandlingOptionSchema,
  TagHandlingVersionOptionSchema,
  TargetLanguageSchema,
  TargetLanguageWriteSchema,
  UsageResponseSchema,
  WritingStyleSchema,
  WritingToneSchema,
  AdminUsageReportSchema,
  CustomTagUsageReportSchema,
  BadRequestResponse,
  BadRequestGlossariesResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  ForbiddenScopedResponse,
  ForbiddenGlossariesResponse,
  NotFoundResponse,
  NotFound404DocTransDownloadResponse,
  PayloadTooLargeResponse,
  URITooLongResponse,
  UnsupportedMediaTypeGlossariesResponse,
  TooManyRequestsResponse,
  QuotaExceededResponse,
  QuotaExceededGlossariesResponse,
  UnsupportedMediaTypeResponse,
  InternalServerErrorResponse,
  ServiceUnavailableResponse,
  ServiceUnavailable503DocTransDownloadResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono()
  .get(
    '/v2/admin/analytics',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Get usage statistics as an admin',
      operationId: 'adminGetAnalytics',
      description:
        'Retrieve usage statistics for the organization within a specified date range.\nOptionally group the results by API key or by API key and day.',
      responses: {
        '200': {
          description: 'The usage statistics for the specified date range.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminUsageReportSchema)),
              examples: {
                withGrouping: {
                  summary: 'Usage report grouped by key and day',
                  value: {
                    usage_report: {
                      total_usage: {
                        total_characters: 9619,
                        text_translation_characters: 4892,
                        document_translation_characters: 0,
                        text_improvement_characters: 4727,
                        speech_to_text_minutes: 107.46,
                      },
                      group_by: 'key_and_day',
                      start_date: '2025-09-29T00:00:00',
                      end_date: '2025-10-01T00:00:00',
                      key_and_day_usages: [
                        {
                          api_key: 'dc88****3a2c',
                          api_key_label: 'Staging API Key',
                          usage_date: '2025-09-29T00:00:00Z',
                          usage: {
                            total_characters: 315,
                            text_translation_characters: 159,
                            document_translation_characters: 0,
                            text_improvement_characters: 156,
                            speech_to_text_minutes: 11.94,
                          },
                        },
                      ],
                    },
                  },
                },
                withoutGrouping: {
                  summary: 'Usage report without grouping',
                  value: {
                    usage_report: {
                      total_usage: {
                        total_characters: 9619,
                        text_translation_characters: 4892,
                        document_translation_characters: 0,
                        text_improvement_characters: 4727,
                        speech_to_text_minutes: 107.46,
                      },
                      start_date: '2025-09-29T00:00:00',
                      end_date: '2025-10-01T00:00:00',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request. Please check error message and your parameters.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({ description: 'Error message describing the issue.' }),
                    ),
                  }),
                ),
              ),
              examples: {
                dateRangeExceeded: {
                  summary: 'Date range exceeds maximum allowed',
                  value: { message: 'Bad request. Reason: Date range cannot exceed 366 days' },
                },
                invalidGroupBy: {
                  summary: 'Invalid group_by parameter value',
                  value: {
                    message:
                      "Value for 'group_by' not supported. Allowed: '', 'key', 'key_and_day'.",
                  },
                },
              },
            },
          },
        },
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String({ format: 'date' }),
          end_date: Type.String({ format: 'date' }),
          group_by: Type.Optional(Type.Union([Type.Literal('key'), Type.Literal('key_and_day')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/admin/analytics/custom-tags',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Get custom tag usage statistics as an admin',
      operationId: 'adminGetCustomTagAnalytics',
      description:
        'Retrieve usage statistics broken down by custom tags within a specified date range.\nOptionally aggregate results by day or over the entire period.\nResults are paginated; use the `page` parameter with the `next_page` value from\na previous response to retrieve subsequent pages.',
      responses: {
        '200': {
          description: 'The custom tag usage statistics for the specified date range.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomTagUsageReportSchema)),
              examples: {
                aggregateByPeriod: {
                  summary: 'Usage report aggregated over the full period',
                  value: {
                    custom_tag_usage_report: {
                      aggregate_by: 'period',
                      start_date: '2026-05-03T00:00:00',
                      end_date: '2026-05-05T00:00:00',
                      next_page: null,
                      usage: [
                        {
                          custom_tag: 'example-custom-tag',
                          breakdown: {
                            total_characters: 380,
                            text_translation_characters: 380,
                            text_improvement_characters: 0,
                            speech_to_text_minutes: 12.5,
                            speech_to_speech_minutes: 4.2,
                          },
                        },
                        {
                          custom_tag: 'example-custom-tag-2',
                          breakdown: {
                            total_characters: 475,
                            text_translation_characters: 475,
                            text_improvement_characters: 0,
                            speech_to_text_minutes: 0,
                            speech_to_speech_minutes: 0,
                          },
                        },
                      ],
                    },
                  },
                },
                aggregateByDay: {
                  summary: 'Usage report aggregated by day',
                  value: {
                    custom_tag_usage_report: {
                      aggregate_by: 'day',
                      start_date: '2026-05-03T00:00:00',
                      end_date: '2026-05-15T00:00:00',
                      next_page: null,
                      usage: [
                        {
                          custom_tag: 'example-custom-tag',
                          usage_date: '2026-05-04T00:00:00Z',
                          breakdown: {
                            total_characters: 380,
                            text_translation_characters: 380,
                            text_improvement_characters: 0,
                            speech_to_text_minutes: 12.5,
                            speech_to_speech_minutes: 4.2,
                          },
                        },
                        {
                          custom_tag: 'example-custom-tag',
                          usage_date: '2026-05-11T00:00:00Z',
                          breakdown: {
                            total_characters: 595,
                            text_translation_characters: 595,
                            text_improvement_characters: 0,
                            speech_to_text_minutes: 0,
                            speech_to_speech_minutes: 0,
                          },
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request. Please check error message and your parameters.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({ description: 'Error message describing the issue.' }),
                    ),
                  }),
                ),
              ),
              examples: {
                dateRangeExceeded: {
                  summary: 'Date range exceeds maximum allowed',
                  value: { message: 'Bad request. Reason: Date range cannot exceed 366 days' },
                },
                invalidAggregateBy: {
                  summary: 'Invalid aggregate_by parameter value',
                  value: {
                    message:
                      "Value for 'aggregate_by' not supported. Allowed: '', 'period', 'day'.",
                  },
                },
              },
            },
          },
        },
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String({ format: 'date' }),
          end_date: Type.String({ format: 'date' }),
          aggregate_by: Type.Optional(
            Type.Union([Type.Literal('period'), Type.Literal('day')], { default: 'period' }),
          ),
          page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/admin/developer-keys',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Get all developer keys as an admin',
      operationId: 'adminGetDeveloperKeys',
      description:
        'List every developer key in your organization, including labels, creation and\ndeactivation timestamps, and any configured usage limits. Requires an Admin API key.',
      responses: {
        '200': {
          description:
            'The get function returns a JSON representation of all developer API keys in the organization.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ApiKeySchema))) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/admin/developer-keys',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Create a developer key as an admin',
      operationId: 'adminCreateDeveloperKey',
      description:
        'Create a developer key in your organization with the given label and return its\nmetadata, including the `key_id`. Requires an Admin API key.',
      responses: {
        '200': {
          description: 'The create function returns a JSON representation of the created API key.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ label: Type.Optional(ApiKeyLabelSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/deactivate',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Deactivate a developer key as an admin',
      operationId: 'adminDeactivateDeveloperKey',
      description:
        'Deactivate a developer key so it can no longer authenticate API requests.\nDeactivation is permanent: create a new key to restore access. Requires an Admin API key.',
      responses: {
        '200': {
          description:
            'The deactivate function returns a JSON representation of the deactivated API key.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ key_id: ApiKeyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/label',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Rename a developer key as an admin',
      operationId: 'adminRenameDeveloperKey',
      description:
        "Change the label of a developer key. Labels are for your own bookkeeping and do not\naffect the key's permissions. Requires an Admin API key.",
      responses: {
        '200': {
          description:
            'The set label function returns a JSON representation of the renamed API key.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key_id: ApiKeyIdSchema,
          label: Type.String({ description: 'API key label.', examples: ['developer key prod'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/limits',
    describeRoute({
      tags: ['AdminApi'],
      summary: 'Set developer key usage limits as an admin',
      operationId: 'adminSetDeveloperKeyUsageLimits',
      description:
        'Set per-key usage limits for characters, speech-to-text milliseconds, and\nspeech-to-speech milliseconds. Requests made with the key fail with HTTP 456\nonce a limit is reached. Requires an Admin API key.',
      responses: {
        '200': {
          description:
            'The set usage limits function returns a JSON representation of the modified API key.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key_id: ApiKeyIdSchema,
          characters: Type.Optional(ApiKeyUsageCharactersSchema),
          speech_to_text_milliseconds: Type.Optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
          speech_to_speech_milliseconds: Type.Optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/translate',
    describeRoute({
      tags: ['TranslateText'],
      summary: 'Request Translation',
      operationId: 'translateText',
      description:
        'Translate one or more text strings into a target language. Send multiple strings in a\nsingle request, within the request size limit, and specify formatting, tag handling,\nand customization options such as glossaries, style rules, and translation memories.',
      responses: {
        '200': {
          description:
            'The translate function returns a JSON representation of the translations in the order the text parameters have been specified.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    translations: Type.Optional(
                      Type.Array(
                        Type.Object({
                          detected_source_language: Type.Optional(
                            Type.String({
                              description:
                                'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                              examples: ['EN'],
                            }),
                          ),
                          text: Type.Optional(
                            Type.String({
                              description: 'The translated text.',
                              examples: ['Hallo, Welt!'],
                            }),
                          ),
                          billed_characters: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                              examples: [42],
                            }),
                          ),
                          model_type_used: Type.Optional(
                            Type.String({
                              description:
                                'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                              examples: ['quality_optimized'],
                            }),
                          ),
                          tag_handling_version: Type.Optional(
                            Type.Union([Type.Literal('v2'), Type.Literal('v1')], {
                              description:
                                "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                              examples: ['v2'],
                            }),
                          ),
                        }),
                        { minItems: 1 },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '414': URITooLongResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-deepl-reporting-tag': Type.Optional(Type.String({ maxLength: 100 })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Array(Type.String({ examples: ['Hello, World!'] }), {
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          }),
          source_lang: Type.Optional(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          context: Type.Optional(ContextSchema),
          show_billed_characters: Type.Optional(ShowBilledCharactersSchema),
          split_sentences: Type.Optional(SplitSentencesOptionSchema),
          preserve_formatting: Type.Optional(PreserveFormattingOptionSchema),
          formality: Type.Optional(FormalitySchema),
          model_type: Type.Optional(ModelTypeSchema),
          glossary_id: Type.Optional(
            Type.String({
              description:
                'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
              examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Type.Optional(
            Type.Array(Type.String({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }), {
              maxItems: 5,
              description:
                "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
            }),
          ),
          style_id: Type.Optional(
            Type.String({
              description:
                'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
              examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
            }),
          ),
          translation_memory_id: Type.Optional(TranslationMemoryIdSchema),
          translation_memory_threshold: Type.Optional(TranslationMemoryThresholdSchema),
          custom_instructions: Type.Optional(
            Type.Array(Type.String({ examples: ['Use a friendly, diplomatic tone'] }), {
              description:
                'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
            }),
          ),
          style_profile_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
              examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          tag_handling: Type.Optional(TagHandlingOptionSchema),
          tag_handling_version: Type.Optional(TagHandlingVersionOptionSchema),
          outline_detection: Type.Optional(OutlineDetectionOptionSchema),
          enable_beta_languages: Type.Optional(
            Type.Boolean({
              description:
                'This parameter is maintained for backward compatibility and has no effect.',
              deprecated: true,
              default: false,
            }),
          ),
          non_splitting_tags: Type.Optional(
            Type.Array(Type.String({ examples: ['non_splitting_tag'] }), {
              description: 'Comma-separated list of XML tags which never split sentences.',
            }),
          ),
          splitting_tags: Type.Optional(
            Type.Array(Type.String({ examples: ['splitting_tag'] }), {
              description: 'Comma-separated list of XML tags which always cause splits.',
            }),
          ),
          ignore_tags: Type.Optional(
            Type.Array(Type.String({ examples: ['ignore_tag'] }), {
              description:
                'Comma-separated list of XML tags that indicate text not to be translated.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Array(Type.String({ examples: ['Hello, World!'] }), {
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
          }),
          source_lang: Type.Optional(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          context: Type.Optional(ContextSchema),
          show_billed_characters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          split_sentences: Type.Optional(SplitSentencesOptionSchema),
          preserve_formatting: Type.Optional(PreserveFormattingOptionStrSchema),
          formality: Type.Optional(FormalitySchema),
          model_type: Type.Optional(ModelTypeSchema),
          glossary_id: Type.Optional(
            Type.String({
              description:
                'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
              examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Type.Optional(
            Type.Array(Type.String({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }), {
              maxItems: 5,
              description:
                "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
            }),
          ),
          translation_memory_id: Type.Optional(TranslationMemoryIdSchema),
          translation_memory_threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '75' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          style_profile_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
              examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          tag_handling: Type.Optional(TagHandlingOptionSchema),
          outline_detection: Type.Optional(OutlineDetectionOptionStrSchema),
          enable_beta_languages: Type.Optional(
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
          non_splitting_tags: Type.Optional(
            Type.Array(Type.String({ examples: ['non_splitting_tag'] }), {
              description: 'Comma-separated list of XML tags which never split sentences.',
            }),
          ),
          splitting_tags: Type.Optional(
            Type.Array(Type.String({ examples: ['splitting_tag'] }), {
              description: 'Comma-separated list of XML tags which always cause splits.',
            }),
          ),
          ignore_tags: Type.Optional(
            Type.Array(Type.String({ examples: ['ignore_tag'] }), {
              description:
                'Comma-separated list of XML tags that indicate text not to be translated.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document',
    describeRoute({
      tags: ['TranslateDocuments'],
      summary: 'Upload and Translate a Document',
      operationId: 'translateDocument',
      description:
        'Upload a document for translation and receive a `document_id` and `document_key`. Use\nthem to poll the document status and download the translated file. Translation is\nasynchronous: the upload response confirms the request, not a finished translation.',
      responses: {
        '200': {
          description:
            'The document function returns a JSON object containing the ID and encryption key assigned to the uploaded document. Once received by the server, uploaded documents are immediately encrypted using a uniquely generated encryption key. This key is not persistently stored on the server. Therefore, it must be stored by the client and sent back to the server with every subsequent request that refers to this particular document.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    document_id: Type.Optional(
                      Type.String({
                        description:
                          'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
                        examples: ['04DE5AD98A02647D83285A36021911C6'],
                      }),
                    ),
                    document_key: Type.Optional(
                      Type.String({
                        description:
                          'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
                        examples: [
                          '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
                        ],
                      }),
                    ),
                    quality_evaluation_job_id: Type.Optional(
                      Type.String({
                        description:
                          '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
                        examples: ['04DE5AD98A02647D83285A36021911C6'],
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                document_id: '04DE5AD98A02647D83285A36021911C6',
                document_key: '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
              },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Optional(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          file: Type.String({
            description:
              "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
          }),
          filename: Type.Optional(
            Type.String({
              description:
                "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
            }),
          ),
          output_format: Type.Optional(
            Type.String({
              description:
                'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
            }),
          ),
          input_conversion_options: Type.Optional(
            Type.String({
              description:
                'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
              examples: ['version:1,suppress-image-types:all'],
            }),
          ),
          formality: Type.Optional(FormalitySchema),
          glossary_id: Type.Optional(
            Type.String({
              description:
                'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
              examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Type.Optional(
            Type.Array(Type.String({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }), {
              maxItems: 5,
              description:
                "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
            }),
          ),
          style_id: Type.Optional(
            Type.String({
              description:
                'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
              examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
            }),
          ),
          translation_memory_id: Type.Optional(TranslationMemoryIdSchema),
          translation_memory_threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '75' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          custom_instructions: Type.Optional(
            Type.String({
              description:
                'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
              examples: ['["Use a friendly, diplomatic tone"]'],
            }),
          ),
          style_profile_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
              examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          enable_watermark: Type.Optional(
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
          enable_quality_evaluation: Type.Optional(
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
          enable_beta_languages: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id',
    describeRoute({
      tags: ['TranslateDocuments'],
      summary: 'Check Document Status',
      operationId: 'getDocumentStatus',
      description:
        'Retrieve the translation status of an uploaded document. Poll this endpoint until the\nstatus is `done`, then download the result. The response includes an estimated\nremaining time while the document is still translating.',
      responses: {
        '200': {
          description:
            'The document status request returns a JSON object containing the document ID that was used in the request as well as string indicating the current status of the translation process. While the translation is running, the estimated number of seconds remaining until the process is done is also included in the response.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    document_id: Type.String({
                      description:
                        'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
                      examples: ['04DE5AD98A02647D83285A36021911C6'],
                    }),
                    status: Type.Union(
                      [
                        Type.Literal('queued'),
                        Type.Literal('translating'),
                        Type.Literal('done'),
                        Type.Literal('error'),
                      ],
                      {
                        description:
                          'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
                        examples: ['done'],
                      },
                    ),
                    seconds_remaining: Type.Optional(
                      Type.Integer({
                        description:
                          'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
                      }),
                    ),
                    billed_characters: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of characters billed to your account. The characters will only be billed after a successful download request.',
                        examples: [1337],
                      }),
                    ),
                    error_message: Type.Optional(
                      Type.String({
                        description:
                          'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
                        examples: ['Only available if document status is error'],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                translating: {
                  summary: 'Translating',
                  value: {
                    document_id: '04DE5AD98A02647D83285A36021911C6',
                    status: 'translating',
                    seconds_remaining: 20,
                  },
                },
                done: {
                  summary: 'Done',
                  value: {
                    document_id: '04DE5AD98A02647D83285A36021911C6',
                    status: 'done',
                    billed_characters: 1337,
                  },
                },
                queued: {
                  summary: 'Queued',
                  value: { document_id: '04DE5AD98A02647D83285A36021911C6', status: 'queued' },
                },
                error: {
                  summary: 'Error',
                  value: {
                    document_id: '04DE5AD98A02647D83285A36021911C6',
                    status: 'error',
                    message: 'Source and target language are equal.',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ document_id: Type.String() }))),
    validator('json', toStandardSchemaV1(DocumentKeySchema)),
    validator('form', toStandardSchemaV1(DocumentKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id/result',
    describeRoute({
      tags: ['TranslateDocuments'],
      summary: 'Download Translated Document',
      operationId: 'downloadDocument',
      description:
        'Download a translated document. The document must have a status of `done`. Each\ndocument can be downloaded only once: after a successful download DeepL deletes the\nfile and invalidates the `document_id`.',
      responses: {
        '200': {
          description:
            'The document is provided as a download. There is no other data included in the response besides the document data. The content type used in the response corresponds to the document type.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(Type.String())),
              examples: { OK: { summary: 'OK', description: 'binary document data' } },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFound404DocTransDownloadResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailable503DocTransDownloadResponse,
        '504': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ document_id: Type.String() }))),
    validator('json', toStandardSchemaV1(DocumentKeySchema)),
    validator('form', toStandardSchemaV1(DocumentKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossary-language-pairs',
    describeRoute({
      deprecated: true,
      tags: ['ManageGlossaries'],
      summary: 'List Language Pairs Supported by Glossaries',
      description:
        '**Deprecated.** Use `GET /v3/languages?resource=glossary` instead, which returns per-language\navailability including source and target roles.\n\nRetrieve the list of language pairs supported by the glossary feature.',
      operationId: 'listGlossaryLanguages',
      responses: {
        '200': {
          description:
            'A JSON object containing the language pairs in its `supported_languages` property.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    supported_languages: Type.Optional(
                      Type.Array(
                        Type.Object({
                          source_lang: Type.String({
                            description:
                              'The language in which the source texts in the glossary are specified.',
                            examples: ['en'],
                          }),
                          target_lang: Type.String({
                            description:
                              'The language in which the target texts in the glossary are specified.',
                            examples: ['de'],
                          }),
                        }),
                        { description: 'The list of supported languages' },
                      ),
                    ),
                  }),
                ),
              ),
              example: {
                supported_languages: [
                  { source_lang: 'de', target_lang: 'en' },
                  { source_lang: 'en', target_lang: 'de' },
                ],
              },
            },
          },
        },
        '400': BadRequestGlossariesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenGlossariesResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeGlossariesResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededGlossariesResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries',
    describeRoute({
      tags: ['ManageGlossaries'],
      summary: 'List all Glossaries',
      operationId: 'listGlossaries',
      description: 'List all glossaries and their meta-information, but not the glossary entries.',
      responses: {
        '200': {
          description: 'JSON object containing a the glossaries.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ glossaries: Type.Optional(Type.Array(MonolingualGlossarySchema)) }),
                ),
              ),
              example: {
                glossaries: [
                  {
                    glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                    name: 'My Glossary',
                    ready: true,
                    source_lang: 'EN',
                    target_lang: 'DE',
                    creation_time: '2021-08-03T14:16:18.329Z',
                    entry_count: 1,
                  },
                ],
              },
            },
          },
        },
        '400': BadRequestGlossariesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenGlossariesResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeGlossariesResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/glossaries',
    describeRoute({
      tags: ['ManageGlossaries'],
      summary: 'Create a Glossary',
      operationId: 'createGlossary',
      description:
        '**For new integrations we recommend `POST /v3/glossaries`**, which supports multiple\nlanguage pairs in a single glossary.\n\nCreate a glossary for one source and target language pair and return its `glossary_id`.',
      responses: {
        '201': {
          description:
            'The function for creating a glossary returns a JSON object containing the ID of the newly created glossary and a boolean flag that indicates if the created glossary can already be used in translate requests.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MonolingualGlossarySchema)) },
          },
        },
        '400': BadRequestGlossariesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenGlossariesResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeGlossariesResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateGlossaryParametersSchema)),
    validator('form', toStandardSchemaV1(CreateGlossaryParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id',
    describeRoute({
      tags: ['ManageGlossaries'],
      summary: 'Retrieve Glossary Details',
      description:
        'Retrieve meta information for a single glossary, omitting the glossary entries.',
      operationId: 'getGlossary',
      responses: {
        '200': {
          description: 'JSON object containing the glossary meta-information.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MonolingualGlossarySchema)),
              example: {
                glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                name: 'My Glossary',
                ready: true,
                source_lang: 'EN',
                target_lang: 'DE',
                creation_time: '2021-08-03T14:16:18.329Z',
                entry_count: 1,
              },
            },
          },
        },
        '400': BadRequestGlossariesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenGlossariesResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeGlossariesResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/glossaries/:glossary_id',
    describeRoute({
      tags: ['ManageGlossaries'],
      summary: 'Delete a Glossary',
      description: 'Deletes the specified glossary.',
      operationId: 'deleteGlossary',
      responses: {
        '204': { description: 'Returns no content upon success.' },
        '400': BadRequestGlossariesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenGlossariesResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeGlossariesResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id/entries',
    describeRoute({
      tags: ['ManageGlossaries'],
      summary: 'Retrieve Glossary Entries',
      operationId: 'getGlossaryEntries',
      description:
        'List the entries of a single glossary in the format specified by the `Accept` header.',
      responses: {
        '200': {
          description: 'The entries in the requested format.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: { 'text/tab-separated-values': { example: 'Hello!\tGuten Tag!' } },
        },
        '400': BadRequestGlossariesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenGlossariesResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeGlossariesResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'text/tab-separated-values' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/rephrase',
    describeRoute({
      tags: ['RephraseText'],
      summary: 'Improve text',
      operationId: 'rephraseText',
      description:
        'Rewrite one or more texts to improve fluency and readability, optionally targeting a\nspecific writing style or tone. Use the `correct` endpoint instead when you want a\nminimal spelling and grammar pass rather than broader rewriting.',
      responses: {
        '200': {
          description: 'Successful text improvement.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    improvements: Type.Optional(
                      Type.Array(
                        Type.Object({
                          detected_source_language: Type.Optional(
                            Type.String({
                              description: 'The language detected in the source text.',
                              examples: ['en'],
                            }),
                          ),
                          target_language: Type.Optional(
                            Type.String({
                              description: 'The target language specified by the request.',
                              examples: ['en-US'],
                            }),
                          ),
                          text: Type.Optional(
                            Type.String({
                              description: 'The improved text.',
                              examples: ['This is a sample sentence to improve.'],
                            }),
                          ),
                        }),
                        { minItems: 1 },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Array(Type.String({ examples: ['this is a example sentence to imprve'] }), {
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
          target_lang: Type.Optional(TargetLanguageWriteSchema),
          writing_style: Type.Optional(WritingStyleSchema),
          tone: Type.Optional(WritingToneSchema),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Array(Type.String({ examples: ['this is a example sentence to imprve'] }), {
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
          target_lang: Type.Optional(TargetLanguageWriteSchema),
          writing_style: Type.Optional(WritingStyleSchema),
          tone: Type.Optional(WritingToneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/correct',
    describeRoute({
      tags: ['CorrectText'],
      summary: 'Correct text',
      description:
        'Fix spelling and grammar errors in one or more texts. Unlike `/v2/write/rephrase`, this endpoint applies\na minimal-change correction pass and does not rewrite the text for style or tone.',
      operationId: 'correctText',
      responses: {
        '200': {
          description: 'Successful text correction.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    improvements: Type.Optional(
                      Type.Array(
                        Type.Object({
                          detected_source_language: Type.Optional(
                            Type.String({
                              description: 'The language detected in the source text.',
                              examples: ['en'],
                            }),
                          ),
                          target_language: Type.Optional(
                            Type.String({
                              description: 'The target language specified by the request.',
                              examples: ['en-US'],
                            }),
                          ),
                          text: Type.Optional(
                            Type.String({
                              description: 'The corrected text.',
                              examples: ['This is a sample sentence to improve.'],
                            }),
                          ),
                        }),
                        { minItems: 1 },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Array(Type.String({ examples: ['this is a example sentence to imprve'] }), {
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
          target_lang: Type.Optional(TargetLanguageWriteSchema),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Array(Type.String({ examples: ['this is a example sentence to imprve'] }), {
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
          target_lang: Type.Optional(TargetLanguageWriteSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/usage',
    describeRoute({
      tags: ['MetaInformation'],
      summary: 'Check Usage and Limits',
      operationId: 'getUsage',
      description:
        'Retrieve character and minute usage for the current billing period together with the\ncorresponding account limits. Poll this endpoint to track consumption and detect when\nan account is approaching its quota.',
      responses: {
        '200': {
          description: "The account's usage and limits.",
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageResponseSchema)),
              examples: {
                free: {
                  summary: 'Response for API users not on the Pro plan',
                  value: { character_count: 180118, character_limit: 1250000 },
                },
                pro: {
                  summary: 'Response for API Pro users',
                  value: {
                    character_count: 5947223,
                    character_limit: 1000000000000,
                    products: [
                      {
                        product_type: 'write',
                        billing_unit: 'characters',
                        api_key_unit_count: 0,
                        account_unit_count: 5643,
                        api_key_character_count: 0,
                        character_count: 5643,
                      },
                      {
                        product_type: 'translate',
                        billing_unit: 'characters',
                        api_key_unit_count: 636,
                        account_unit_count: 5941580,
                        api_key_character_count: 636,
                        character_count: 5941580,
                      },
                      {
                        product_type: 'speechToText',
                        billing_unit: 'minutes',
                        api_key_unit_count: 30,
                        account_unit_count: 30,
                        api_key_character_count: 0,
                        character_count: 0,
                      },
                      {
                        product_type: 'speechToSpeech',
                        billing_unit: 'minutes',
                        api_key_unit_count: 12,
                        account_unit_count: 12,
                        api_key_character_count: 0,
                        character_count: 0,
                      },
                    ],
                    api_key_character_count: 636,
                    api_key_character_limit: 1000000000000,
                    speech_to_text_milliseconds_count: 0,
                    speech_to_text_milliseconds_limit: 0,
                    speech_to_text_minutes_count: 30,
                    speech_to_text_minutes_limit: 600,
                    speech_to_speech_minutes_count: 12,
                    speech_to_speech_minutes_limit: 600,
                    start_time: '2025-05-13T09:18:42Z',
                    end_time: '2025-06-13T09:18:42Z',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/languages',
    describeRoute({
      deprecated: true,
      tags: ['MetaInformation'],
      summary: 'Retrieve Supported Languages',
      description:
        '**Deprecated.** Use `GET /v3/languages?resource=translate_text` (or the appropriate resource)\ninstead. See the [migration guide](https://developers.deepl.com/docs/languages/migrating-from-v2-languages)\nfor details.',
      operationId: 'getLanguagesV2',
      responses: {
        '200': {
          description: 'JSON array where each item represents a supported language.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      language: Type.String({
                        description: 'The language code of the given language.',
                        examples: ['DE'],
                      }),
                      name: Type.String({
                        description: 'Name of the language in English.',
                        examples: ['German'],
                      }),
                      supports_formality: Type.Optional(
                        Type.Boolean({
                          description:
                            'Denotes formality support in case of a target language listing.',
                          examples: [true],
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              example: [
                { language: 'AR', name: 'Arabic' },
                { language: 'BG', name: 'Bulgarian' },
                { language: 'CS', name: 'Czech' },
                { language: 'DA', name: 'Danish' },
                { language: 'DE', name: 'German' },
                { language: 'EL', name: 'Greek' },
                { language: 'EN', name: 'English' },
                { language: 'ES', name: 'Spanish' },
                { language: 'ET', name: 'Estonian' },
                { language: 'FI', name: 'Finnish' },
                { language: 'FR', name: 'French' },
                { language: 'HE', name: 'Hebrew' },
                { language: 'HU', name: 'Hungarian' },
                { language: 'ID', name: 'Indonesian' },
                { language: 'IT', name: 'Italian' },
                { language: 'JA', name: 'Japanese' },
                { language: 'KO', name: 'Korean' },
                { language: 'LT', name: 'Lithuanian' },
                { language: 'LV', name: 'Latvian' },
                { language: 'NB', name: 'Norwegian' },
                { language: 'NL', name: 'Dutch' },
                { language: 'PL', name: 'Polish' },
                { language: 'PT', name: 'Portuguese' },
                { language: 'RO', name: 'Romanian' },
                { language: 'RU', name: 'Russian' },
                { language: 'SK', name: 'Slovak' },
                { language: 'SL', name: 'Slovenian' },
                { language: 'SV', name: 'Swedish' },
                { language: 'TH', name: 'Thai' },
                { language: 'TR', name: 'Turkish' },
                { language: 'UK', name: 'Ukrainian' },
                { language: 'VI', name: 'Vietnamese' },
                { language: 'ZH', name: 'Chinese' },
              ],
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '504': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('source'), Type.Literal('target')], { default: 'source' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
