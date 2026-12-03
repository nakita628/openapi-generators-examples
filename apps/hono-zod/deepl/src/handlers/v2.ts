import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        group_by: z.enum(['key', 'key_and_day']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/admin/analytics/custom-tags',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        aggregate_by: z.enum(['period', 'day']).default('period').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/admin/developer-keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/admin/developer-keys',
    sValidator('json', z.object({ label: ApiKeyLabelSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/deactivate',
    sValidator('json', z.object({ key_id: ApiKeyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/label',
    sValidator(
      'json',
      z.object({
        key_id: ApiKeyIdSchema,
        label: z.string().meta({ description: 'API key label.', examples: ['developer key prod'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/admin/developer-keys/limits',
    sValidator(
      'json',
      z.object({
        key_id: ApiKeyIdSchema,
        characters: ApiKeyUsageCharactersSchema.exactOptional(),
        speech_to_text_milliseconds: ApiKeyUsageSpeechToTextMillisecondsSchema.exactOptional(),
        speech_to_speech_milliseconds: ApiKeyUsageSpeechToSpeechMillisecondsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/translate',
    sValidator(
      'header',
      z.object({ 'x-deepl-reporting-tag': z.string().max(100).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        text: z
          .array(z.string().meta({ examples: ['Hello, World!'] }))
          .meta({
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          }),
        source_lang: SourceLanguageSchema.exactOptional(),
        target_lang: TargetLanguageSchema,
        context: ContextSchema.exactOptional(),
        show_billed_characters: ShowBilledCharactersSchema.exactOptional(),
        split_sentences: SplitSentencesOptionSchema.exactOptional(),
        preserve_formatting: PreserveFormattingOptionSchema.exactOptional(),
        formality: FormalitySchema.exactOptional(),
        model_type: ModelTypeSchema.exactOptional(),
        glossary_id: z
          .string()
          .meta({
            description:
              'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
            examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
          })
          .exactOptional(),
        glossary_ids: z
          .array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }))
          .max(5)
          .meta({
            description:
              "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
          })
          .exactOptional(),
        style_id: z
          .string()
          .meta({
            description:
              'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
            examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
          })
          .exactOptional(),
        translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
        translation_memory_threshold: TranslationMemoryThresholdSchema.exactOptional(),
        custom_instructions: z
          .array(z.string().meta({ examples: ['Use a friendly, diplomatic tone'] }))
          .meta({
            description:
              'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
          })
          .exactOptional(),
        style_profile_id: z
          .uuid()
          .meta({
            description:
              "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
            examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
          })
          .exactOptional(),
        tag_handling: TagHandlingOptionSchema.exactOptional(),
        tag_handling_version: TagHandlingVersionOptionSchema.exactOptional(),
        outline_detection: OutlineDetectionOptionSchema.exactOptional(),
        enable_beta_languages: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This parameter is maintained for backward compatibility and has no effect.',
            deprecated: true,
          })
          .exactOptional(),
        non_splitting_tags: z
          .array(z.string().meta({ examples: ['non_splitting_tag'] }))
          .meta({ description: 'Comma-separated list of XML tags which never split sentences.' })
          .exactOptional(),
        splitting_tags: z
          .array(z.string().meta({ examples: ['splitting_tag'] }))
          .meta({ description: 'Comma-separated list of XML tags which always cause splits.' })
          .exactOptional(),
        ignore_tags: z
          .array(z.string().meta({ examples: ['ignore_tag'] }))
          .meta({
            description:
              'Comma-separated list of XML tags that indicate text not to be translated.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        text: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['Hello, World!'] })),
          )
          .meta({
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
          }),
        source_lang: SourceLanguageSchema.exactOptional(),
        target_lang: TargetLanguageSchema,
        context: ContextSchema.exactOptional(),
        show_billed_characters: z
          .stringbool()
          .meta({
            description:
              'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
          })
          .exactOptional(),
        split_sentences: SplitSentencesOptionSchema.exactOptional(),
        preserve_formatting: PreserveFormattingOptionStrSchema.exactOptional(),
        formality: FormalitySchema.exactOptional(),
        model_type: ModelTypeSchema.exactOptional(),
        glossary_id: z
          .string()
          .meta({
            description:
              'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
            examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
          })
          .exactOptional(),
        glossary_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })).max(5),
          )
          .meta({
            description:
              "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
          })
          .exactOptional(),
        translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
        translation_memory_threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(75)
          .meta({
            description:
              'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
            examples: [75],
          })
          .exactOptional(),
        style_profile_id: z
          .uuid()
          .meta({
            description:
              "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
            examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
          })
          .exactOptional(),
        tag_handling: TagHandlingOptionSchema.exactOptional(),
        outline_detection: OutlineDetectionOptionStrSchema.exactOptional(),
        enable_beta_languages: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This parameter is maintained for backward compatibility and has no effect.',
            deprecated: true,
          })
          .exactOptional(),
        non_splitting_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['non_splitting_tag'] })),
          )
          .meta({ description: 'Comma-separated list of XML tags which never split sentences.' })
          .exactOptional(),
        splitting_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['splitting_tag'] })),
          )
          .meta({ description: 'Comma-separated list of XML tags which always cause splits.' })
          .exactOptional(),
        ignore_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['ignore_tag'] })),
          )
          .meta({
            description:
              'Comma-separated list of XML tags that indicate text not to be translated.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document',
    sValidator(
      'form',
      z.object({
        source_lang: SourceLanguageSchema.exactOptional(),
        target_lang: TargetLanguageSchema,
        file: z
          .file()
          .meta({
            description:
              "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
          }),
        filename: z
          .string()
          .meta({
            description:
              "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
          })
          .exactOptional(),
        output_format: z
          .string()
          .meta({
            description:
              'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
          })
          .exactOptional(),
        input_conversion_options: z
          .string()
          .meta({
            description:
              'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
            examples: ['version:1,suppress-image-types:all'],
          })
          .exactOptional(),
        formality: FormalitySchema.exactOptional(),
        glossary_id: z
          .string()
          .meta({
            description:
              'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
            examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
          })
          .exactOptional(),
        glossary_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })).max(5),
          )
          .meta({
            description:
              "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
          })
          .exactOptional(),
        style_id: z
          .string()
          .meta({
            description:
              'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
            examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
          })
          .exactOptional(),
        translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
        translation_memory_threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(75)
          .meta({
            description:
              'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
            examples: [75],
          })
          .exactOptional(),
        custom_instructions: z
          .string()
          .meta({
            description:
              'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
            examples: ['["Use a friendly, diplomatic tone"]'],
          })
          .exactOptional(),
        style_profile_id: z
          .uuid()
          .meta({
            description:
              "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
            examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
          })
          .exactOptional(),
        enable_watermark: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
          })
          .exactOptional(),
        enable_quality_evaluation: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
          })
          .exactOptional(),
        enable_beta_languages: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This parameter is maintained for backward compatibility and has no effect.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', DocumentKeySchema),
    sValidator('form', DocumentKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/document/:document_id/result',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', DocumentKeySchema),
    sValidator('form', DocumentKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/glossary-language-pairs', (c) => { throw new Error('Not implemented') })
  .get('/v2/glossaries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/glossaries',
    sValidator('json', CreateGlossaryParametersSchema),
    sValidator('form', CreateGlossaryParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id',
    sValidator('param', z.object({ glossary_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/glossaries/:glossary_id',
    sValidator('param', z.object({ glossary_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/glossaries/:glossary_id/entries',
    sValidator('param', z.object({ glossary_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('text/tab-separated-values').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/rephrase',
    sValidator(
      'json',
      z.object({
        text: z
          .array(z.string().meta({ examples: ['this is a example sentence to imprve'] }))
          .meta({
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
        target_lang: TargetLanguageWriteSchema.exactOptional(),
        writing_style: WritingStyleSchema.exactOptional(),
        tone: WritingToneSchema.exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        text: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['this is a example sentence to imprve'] })),
          )
          .meta({
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
        target_lang: TargetLanguageWriteSchema.exactOptional(),
        writing_style: WritingStyleSchema.exactOptional(),
        tone: WritingToneSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/write/correct',
    sValidator(
      'json',
      z.object({
        text: z
          .array(z.string().meta({ examples: ['this is a example sentence to imprve'] }))
          .meta({
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
        target_lang: TargetLanguageWriteSchema.exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        text: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['this is a example sentence to imprve'] })),
          )
          .meta({
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
        target_lang: TargetLanguageWriteSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/languages',
    sValidator(
      'query',
      z.object({ type: z.enum(['source', 'target']).default('source').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
