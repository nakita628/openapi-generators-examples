import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  ModelTypeSchema,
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
  WritingStyleSchema,
  WritingToneSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/admin/analytics',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        group_by: Type.Optional(Type.Union([Type.Literal('key'), Type.Literal('key_and_day')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/admin/analytics/custom-tags',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/admin/developer-keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/admin/developer-keys',
    tbValidator('json', Type.Object({ label: Type.Optional(ApiKeyLabelSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/deactivate',
    tbValidator('json', Type.Object({ key_id: ApiKeyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/label',
    tbValidator(
      'json',
      Type.Object({
        key_id: ApiKeyIdSchema,
        label: Type.String({ description: 'API key label.', examples: ['developer key prod'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/limits',
    tbValidator(
      'json',
      Type.Object({
        key_id: ApiKeyIdSchema,
        characters: Type.Optional(ApiKeyUsageCharactersSchema),
        speech_to_text_milliseconds: Type.Optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
        speech_to_speech_milliseconds: Type.Optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/translate',
    tbValidator(
      'header',
      Type.Object({ 'x-deepl-reporting-tag': Type.Optional(Type.String({ maxLength: 100 })) }),
    ),
    tbValidator(
      'json',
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
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', DocumentKeySchema),
    tbValidator('form', DocumentKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id/result',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', DocumentKeySchema),
    tbValidator('form', DocumentKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/glossary-language-pairs', (c) => { throw new Error('Not implemented') })
  .get('/v2/glossaries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/glossaries',
    tbValidator('json', CreateGlossaryParametersSchema),
    tbValidator('form', CreateGlossaryParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/glossaries/:glossary_id',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id/entries',
    tbValidator('param', Type.Object({ glossary_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ accept: Type.Optional(Type.String({ default: 'text/tab-separated-values' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/rephrase',
    tbValidator(
      'json',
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
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/correct',
    tbValidator(
      'json',
      Type.Object({
        text: Type.Array(Type.String({ examples: ['this is a example sentence to imprve'] }), {
          description:
            'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
        }),
        target_lang: Type.Optional(TargetLanguageWriteSchema),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        text: Type.Array(Type.String({ examples: ['this is a example sentence to imprve'] }), {
          description:
            'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
        }),
        target_lang: Type.Optional(TargetLanguageWriteSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/languages',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('source'), Type.Literal('target')], { default: 'source' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
