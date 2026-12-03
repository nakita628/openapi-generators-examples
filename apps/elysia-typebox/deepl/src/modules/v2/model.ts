import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeySchema,
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ContextSchema,
  ErrorResponseSchema,
  FormalitySchema,
  InfrastructureErrorResponseSchema,
  ModelTypeSchema,
  MonolingualGlossarySchema,
  OutlineDetectionOptionSchema,
  PreserveFormattingOptionSchema,
  ShowBilledCharactersSchema,
  SourceLanguageSchema,
  SplitSentencesOptionSchema,
  TagHandlingOptionSchema,
  TagHandlingVersionOptionSchema,
  TargetLanguageSchema,
  TargetLanguageWriteSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryThresholdSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from '../../components/schemas'

export const V2Model = {
  adminGetAnalyticsQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    group_by: t.Optional(t.UnionEnum(['key', 'key_and_day'], { default: undefined })),
  }),
  adminGetAnalyticsResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Error message describing the issue.' })),
  }),
  adminGetAnalyticsResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  adminGetCustomTagAnalyticsQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    aggregate_by: t.Optional(t.UnionEnum(['period', 'day'], { default: 'period' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  adminGetCustomTagAnalyticsResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Error message describing the issue.' })),
  }),
  adminGetCustomTagAnalyticsResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  adminGetDeveloperKeysResponse200: t.Array(ApiKeySchema),
  adminGetDeveloperKeysResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  adminCreateDeveloperKeyBody: t.Object({ label: t.Optional(ApiKeyLabelSchema) }),
  adminCreateDeveloperKeyResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  adminDeactivateDeveloperKeyBody: t.Object({ key_id: ApiKeyIdSchema }),
  adminDeactivateDeveloperKeyResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  adminRenameDeveloperKeyBody: t.Object({
    key_id: ApiKeyIdSchema,
    label: t.String({ example: 'developer key prod', description: 'API key label.' }),
  }),
  adminRenameDeveloperKeyResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  adminSetDeveloperKeyUsageLimitsBody: t.Object({
    key_id: ApiKeyIdSchema,
    characters: t.Optional(ApiKeyUsageCharactersSchema),
    speech_to_text_milliseconds: t.Optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
    speech_to_speech_milliseconds: t.Optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
  }),
  adminSetDeveloperKeyUsageLimitsResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  translateTextHeaders: t.Object({
    'x-deepl-reporting-tag': t.Optional(t.String({ maxLength: 100 })),
  }),
  translateTextBody: t.Object({
    text: t.Array(t.String({ example: 'Hello, World!' }), {
      description:
        'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
    }),
    source_lang: t.Optional(SourceLanguageSchema),
    target_lang: TargetLanguageSchema,
    context: t.Optional(ContextSchema),
    show_billed_characters: t.Optional(ShowBilledCharactersSchema),
    split_sentences: t.Optional(SplitSentencesOptionSchema),
    preserve_formatting: t.Optional(PreserveFormattingOptionSchema),
    formality: t.Optional(FormalitySchema),
    model_type: t.Optional(ModelTypeSchema),
    glossary_id: t.Optional(
      t.String({
        example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        description:
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
      }),
    ),
    glossary_ids: t.Optional(
      t.Array(t.String({ example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7' }), {
        maxItems: 5,
        description:
          "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
      }),
    ),
    style_id: t.Optional(
      t.String({
        example: '7ff9bfd6-cd85-4190-8503-d6215a321519',
        description:
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
      }),
    ),
    translation_memory_id: t.Optional(TranslationMemoryIdSchema),
    translation_memory_threshold: t.Optional(TranslationMemoryThresholdSchema),
    custom_instructions: t.Optional(
      t.Array(t.String({ example: 'Use a friendly, diplomatic tone' }), {
        description:
          'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
      }),
    ),
    style_profile_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
        description:
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
      }),
    ),
    tag_handling: t.Optional(TagHandlingOptionSchema),
    tag_handling_version: t.Optional(TagHandlingVersionOptionSchema),
    outline_detection: t.Optional(OutlineDetectionOptionSchema),
    enable_beta_languages: t.Optional(
      t.Boolean({
        description: 'This parameter is maintained for backward compatibility and has no effect.',
        default: false,
        deprecated: true,
      }),
    ),
    non_splitting_tags: t.Optional(
      t.Array(t.String({ example: 'non_splitting_tag' }), {
        description: 'Comma-separated list of XML tags which never split sentences.',
      }),
    ),
    splitting_tags: t.Optional(
      t.Array(t.String({ example: 'splitting_tag' }), {
        description: 'Comma-separated list of XML tags which always cause splits.',
      }),
    ),
    ignore_tags: t.Optional(
      t.Array(t.String({ example: 'ignore_tag' }), {
        description: 'Comma-separated list of XML tags that indicate text not to be translated.',
      }),
    ),
  }),
  translateTextResponse200: t.Object({
    translations: t.Optional(
      t.Array(
        t.Object({
          detected_source_language: t.Optional(
            t.String({
              example: 'EN',
              description:
                'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
            }),
          ),
          text: t.Optional(
            t.String({ example: 'Hallo, Welt!', description: 'The translated text.' }),
          ),
          billed_characters: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 42,
              description:
                'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
            }),
          ),
          model_type_used: t.Optional(
            t.String({
              example: 'quality_optimized',
              description:
                'Indicates the translation model used. Only present if model_type parameter is included in the request.',
            }),
          ),
          tag_handling_version: t.Optional(
            t.UnionEnum(['v2', 'v1'], {
              example: 'v2',
              description:
                "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
              default: undefined,
            }),
          ),
        }),
        { minItems: 1 },
      ),
    ),
  }),
  translateTextResponse414: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  translateTextResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  translateTextResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  translateDocumentBody: t.Form({
    source_lang: t.Optional(
      t.String({
        example: 'EN',
        description:
          'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
      }),
    ),
    target_lang: t.String({
      example: 'DE',
      description:
        'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
    }),
    file: t.File({
      description:
        "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
    }),
    filename: t.Optional(
      t.String({
        description:
          "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
      }),
    ),
    output_format: t.Optional(
      t.String({
        description:
          'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
      }),
    ),
    input_conversion_options: t.Optional(
      t.String({
        example: 'version:1,suppress-image-types:all',
        description:
          'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
      }),
    ),
    formality: t.Optional(
      t.UnionEnum(['default', 'more', 'less', 'prefer_more', 'prefer_less'], {
        example: 'prefer_more',
        description:
          'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
        default: 'default',
      }),
    ),
    glossary_id: t.Optional(
      t.String({
        example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        description:
          'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
      }),
    ),
    glossary_ids: t.Optional(
      t.ArrayQuery(t.String({ example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7' }), {
        maxItems: 5,
        description:
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
      }),
    ),
    style_id: t.Optional(
      t.String({
        example: '7ff9bfd6-cd85-4190-8503-d6215a321519',
        description:
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
      }),
    ),
    translation_memory_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
        description: 'A unique ID assigned to a translation memory.',
      }),
    ),
    translation_memory_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        example: 75,
        description:
          'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
        default: 75,
      }),
    ),
    custom_instructions: t.Optional(
      t.String({
        example: '["Use a friendly, diplomatic tone"]',
        description:
          'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
      }),
    ),
    style_profile_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
        description:
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
      }),
    ),
    enable_watermark: t.Optional(
      t.BooleanString({
        description:
          'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
        default: false,
      }),
    ),
    enable_quality_evaluation: t.Optional(
      t.BooleanString({
        description:
          '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
        default: false,
      }),
    ),
    enable_beta_languages: t.Optional(
      t.BooleanString({
        description: 'This parameter is maintained for backward compatibility and has no effect.',
        default: false,
        deprecated: true,
      }),
    ),
  }),
  translateDocumentResponse200: t.Object({
    document_id: t.Optional(
      t.String({
        example: '04DE5AD98A02647D83285A36021911C6',
        description:
          'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
      }),
    ),
    document_key: t.Optional(
      t.String({
        example: '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
        description:
          'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
      }),
    ),
    quality_evaluation_job_id: t.Optional(
      t.String({
        example: '04DE5AD98A02647D83285A36021911C6',
        description:
          '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
      }),
    ),
  }),
  translateDocumentResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  translateDocumentResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getDocumentStatusParams: t.Object({ document_id: t.String() }),
  getDocumentStatusResponse200: t.Object({
    document_id: t.String({
      example: '04DE5AD98A02647D83285A36021911C6',
      description:
        'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
    }),
    status: t.UnionEnum(['queued', 'translating', 'done', 'error'], {
      example: 'done',
      description:
        'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
      default: undefined,
    }),
    seconds_remaining: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
      }),
    ),
    billed_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1337,
        description:
          'The number of characters billed to your account. The characters will only be billed after a successful download request.',
      }),
    ),
    error_message: t.Optional(
      t.String({
        example: 'Only available if document status is error',
        description:
          'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
      }),
    ),
  }),
  getDocumentStatusResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getDocumentStatusResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  downloadDocumentParams: t.Object({ document_id: t.String() }),
  downloadDocumentResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  downloadDocumentResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  listGlossaryLanguagesResponse200: t.Object({
    supported_languages: t.Optional(
      t.Array(
        t.Object({
          source_lang: t.String({
            example: 'en',
            description: 'The language in which the source texts in the glossary are specified.',
          }),
          target_lang: t.String({
            example: 'de',
            description: 'The language in which the target texts in the glossary are specified.',
          }),
        }),
        { description: 'The list of supported languages' },
      ),
    ),
  }),
  listGlossaryLanguagesResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  listGlossaryLanguagesResponse500: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  listGlossaryLanguagesResponse503: t.Union([
    ErrorResponseSchema,
    InfrastructureErrorResponseSchema,
  ]),
  listGlossariesResponse200: t.Object({
    glossaries: t.Optional(t.Array(MonolingualGlossarySchema)),
  }),
  listGlossariesResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  listGlossariesResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  listGlossariesResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  createGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  createGlossaryResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  createGlossaryResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getGlossaryParams: t.Object({ glossary_id: t.String() }),
  getGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  getGlossaryResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getGlossaryResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteGlossaryParams: t.Object({ glossary_id: t.String() }),
  deleteGlossaryResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  deleteGlossaryResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  deleteGlossaryResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getGlossaryEntriesParams: t.Object({ glossary_id: t.String() }),
  getGlossaryEntriesHeaders: t.Object({
    accept: t.Optional(t.String({ default: 'text/tab-separated-values' })),
  }),
  getGlossaryEntriesResponse400: t.Object({
    message: t.Optional(t.String({ description: 'Generic description of the error.' })),
    detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
  }),
  getGlossaryEntriesResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getGlossaryEntriesResponse503: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  rephraseTextBody: t.Object({
    text: t.Array(t.String({ example: 'this is a example sentence to imprve' }), {
      description:
        'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
    }),
    target_lang: t.Optional(TargetLanguageWriteSchema),
    writing_style: t.Optional(WritingStyleSchema),
    tone: t.Optional(WritingToneSchema),
  }),
  rephraseTextResponse200: t.Object({
    improvements: t.Optional(
      t.Array(
        t.Object({
          detected_source_language: t.Optional(
            t.String({ example: 'en', description: 'The language detected in the source text.' }),
          ),
          target_language: t.Optional(
            t.String({
              example: 'en-US',
              description: 'The target language specified by the request.',
            }),
          ),
          text: t.Optional(
            t.String({
              example: 'This is a sample sentence to improve.',
              description: 'The improved text.',
            }),
          ),
        }),
        { minItems: 1 },
      ),
    ),
  }),
  rephraseTextResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  rephraseTextResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  correctTextBody: t.Object({
    text: t.Array(t.String({ example: 'this is a example sentence to imprve' }), {
      description:
        'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
    }),
    target_lang: t.Optional(TargetLanguageWriteSchema),
  }),
  correctTextResponse200: t.Object({
    improvements: t.Optional(
      t.Array(
        t.Object({
          detected_source_language: t.Optional(
            t.String({ example: 'en', description: 'The language detected in the source text.' }),
          ),
          target_language: t.Optional(
            t.String({
              example: 'en-US',
              description: 'The target language specified by the request.',
            }),
          ),
          text: t.Optional(
            t.String({
              example: 'This is a sample sentence to improve.',
              description: 'The corrected text.',
            }),
          ),
        }),
        { minItems: 1 },
      ),
    ),
  }),
  correctTextResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  correctTextResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getUsageResponse500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getUsageResponse504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getLanguagesV2Query: t.Object({
    type: t.Optional(t.UnionEnum(['source', 'target'], { default: 'source' })),
  }),
  getLanguagesV2Response200: t.Array(
    t.Object({
      language: t.String({
        example: 'DE',
        description: 'The language code of the given language.',
      }),
      name: t.String({ example: 'German', description: 'Name of the language in English.' }),
      supports_formality: t.Optional(
        t.Boolean({
          example: true,
          description: 'Denotes formality support in case of a target language listing.',
        }),
      ),
    }),
  ),
  getLanguagesV2Response500: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
  getLanguagesV2Response504: t.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
