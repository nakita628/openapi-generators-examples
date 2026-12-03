import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  DocumentKeySchema,
  FormalitySchema,
  GlossarySourceLanguageSchema,
  GlossaryTargetLanguageSchema,
  ModelTypeSchema,
  OutlineDetectionOptionSchema,
  PreserveFormattingOptionSchema,
  ShowBilledCharactersSchema,
  SplitSentencesOptionSchema,
  SourceLanguageSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryThresholdSchema,
  TagHandlingOptionSchema,
  TagHandlingVersionOptionSchema,
  TargetLanguageSchema,
  TargetLanguageWriteSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/admin/analytics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          group_by: Schema.optionalKey(Schema.Literals(['key', 'key_and_day'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/admin/analytics/custom-tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          aggregate_by: Schema.Literals(['period', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('period')),
          ),
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/admin/developer-keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/admin/developer-keys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ label: Schema.optionalKey(ApiKeyLabelSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/deactivate',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ key_id: ApiKeyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/label',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: ApiKeyIdSchema,
          label: Schema.String.annotate({
            description: 'API key label.',
            jsonSchemaExamples: ['developer key prod'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/limits',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: ApiKeyIdSchema,
          characters: Schema.optionalKey(ApiKeyUsageCharactersSchema),
          speech_to_text_milliseconds: Schema.optionalKey(
            ApiKeyUsageSpeechToTextMillisecondsSchema,
          ),
          speech_to_speech_milliseconds: Schema.optionalKey(
            ApiKeyUsageSpeechToSpeechMillisecondsSchema,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/translate',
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
          text: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['Hello, World!'] }),
          ).annotate({
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          }),
          source_lang: Schema.optionalKey(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          context: Schema.optionalKey(ContextSchema),
          show_billed_characters: Schema.optionalKey(ShowBilledCharactersSchema),
          split_sentences: Schema.optionalKey(SplitSentencesOptionSchema),
          preserve_formatting: Schema.optionalKey(PreserveFormattingOptionSchema),
          formality: Schema.optionalKey(FormalitySchema),
          model_type: Schema.optionalKey(ModelTypeSchema),
          glossary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
              jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
              }),
            )
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
              }),
          ),
          style_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
              jsonSchemaExamples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
            }),
          ),
          translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
          translation_memory_threshold: Schema.optionalKey(TranslationMemoryThresholdSchema),
          custom_instructions: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['Use a friendly, diplomatic tone'] }),
            ).annotate({
              description:
                'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
            }),
          ),
          style_profile_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
              jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          tag_handling: Schema.optionalKey(TagHandlingOptionSchema),
          tag_handling_version: Schema.optionalKey(TagHandlingVersionOptionSchema),
          outline_detection: Schema.optionalKey(OutlineDetectionOptionSchema),
          enable_beta_languages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This parameter is maintained for backward compatibility and has no effect.',
            jsonSchemaDeprecated: true,
          }),
          non_splitting_tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['non_splitting_tag'] }),
            ).annotate({
              description: 'Comma-separated list of XML tags which never split sentences.',
            }),
          ),
          splitting_tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['splitting_tag'] }),
            ).annotate({
              description: 'Comma-separated list of XML tags which always cause splits.',
            }),
          ),
          ignore_tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ignore_tag'] })).annotate({
              description:
                'Comma-separated list of XML tags that indicate text not to be translated.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Hello, World!'] })),
            ),
          ).annotate({
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
          }),
          source_lang: Schema.optionalKey(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          context: Schema.optionalKey(ContextSchema),
          show_billed_characters: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
              }),
          ),
          split_sentences: Schema.Literals(['0', '1', 'nonewlines'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('1')))
            .annotate({
              description:
                'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
              jsonSchemaExamples: ['1'],
            }),
          preserve_formatting: Schema.Literals(['0', '1'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('0')))
            .annotate({
              description:
                'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
            }),
          formality: Schema.Literals(['default', 'more', 'less', 'prefer_more', 'prefer_less'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('default')))
            .annotate({
              description:
                'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
              jsonSchemaExamples: ['prefer_more'],
            }),
          model_type: Schema.optionalKey(ModelTypeSchema),
          glossary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
              jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
                  }),
                ).check(Schema.isMaxLength(5)),
              ),
            ).annotate({
              description:
                "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
            }),
          ),
          translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
          translation_memory_threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
            .annotate({
              description:
                'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
              jsonSchemaExamples: [75],
            }),
          style_profile_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
              jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          tag_handling: Schema.optionalKey(TagHandlingOptionSchema),
          outline_detection: Schema.Literals(['0', '1'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('1')))
            .annotate({
              description:
                'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
            }),
          enable_beta_languages: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This parameter is maintained for backward compatibility and has no effect.',
              jsonSchemaDeprecated: true,
            }),
          non_splitting_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['non_splitting_tag'] })),
              ),
            ).annotate({
              description: 'Comma-separated list of XML tags which never split sentences.',
            }),
          ),
          splitting_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['splitting_tag'] })),
              ),
            ).annotate({
              description: 'Comma-separated list of XML tags which always cause splits.',
            }),
          ),
          ignore_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ignore_tag'] })),
              ),
            ).annotate({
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
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.optionalKey(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          file: Schema.instanceOf(File).annotate({
            description:
              "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
          }),
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
            }),
          ),
          output_format: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
            }),
          ),
          input_conversion_options: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
              jsonSchemaExamples: ['version:1,suppress-image-types:all'],
            }),
          ),
          formality: Schema.Literals(['default', 'more', 'less', 'prefer_more', 'prefer_less'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('default')))
            .annotate({
              description:
                'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
              jsonSchemaExamples: ['prefer_more'],
            }),
          glossary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
              jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
                  }),
                ).check(Schema.isMaxLength(5)),
              ),
            ).annotate({
              description:
                "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
            }),
          ),
          style_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
              jsonSchemaExamples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
            }),
          ),
          translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
          translation_memory_threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
            .annotate({
              description:
                'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
              jsonSchemaExamples: [75],
            }),
          custom_instructions: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
              jsonSchemaExamples: ['["Use a friendly, diplomatic tone"]'],
            }),
          ),
          style_profile_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
              jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          enable_watermark: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
            }),
          enable_quality_evaluation: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
            }),
          enable_beta_languages: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This parameter is maintained for backward compatibility and has no effect.',
              jsonSchemaDeprecated: true,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DocumentKeySchema)),
    sValidator('form', Schema.toStandardSchemaV1(DocumentKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id/result',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DocumentKeySchema)),
    sValidator('form', Schema.toStandardSchemaV1(DocumentKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/glossary-language-pairs', (c) => { throw new Error('Not implemented') })
  .get('/v2/glossaries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/glossaries',
    sValidator('json', Schema.toStandardSchemaV1(CreateGlossaryParametersSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name to be associated with the glossary.',
            jsonSchemaExamples: ['My Glossary'],
          }),
          source_lang: GlossarySourceLanguageSchema,
          target_lang: GlossaryTargetLanguageSchema,
          entries: Schema.String.annotate({
            description:
              'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
            jsonSchemaExamples: ['Hello\tGuten Tag'],
          }),
          entries_format: Schema.Literals(['tsv', 'csv'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('tsv')))
            .annotate({
              description:
                'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
              jsonSchemaExamples: ['tsv'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/glossaries/:glossary_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id/entries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('text/tab-separated-values')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/rephrase',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['this is a example sentence to imprve'],
            }),
          ).annotate({
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
          target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
          writing_style: Schema.optionalKey(WritingStyleSchema),
          tone: Schema.optionalKey(WritingToneSchema),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.annotate({
                  jsonSchemaExamples: ['this is a example sentence to imprve'],
                }),
              ),
            ),
          ).annotate({
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
          target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
          writing_style: Schema.optionalKey(WritingStyleSchema),
          tone: Schema.optionalKey(WritingToneSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/correct',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['this is a example sentence to imprve'],
            }),
          ).annotate({
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
          target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.annotate({
                  jsonSchemaExamples: ['this is a example sentence to imprve'],
                }),
              ),
            ),
          ).annotate({
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
          target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/languages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['source', 'target']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('source')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
