import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminUsageReportSchema,
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeySchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  CustomTagUsageReportSchema,
  FormalitySchema,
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
  UsageResponseSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AdminAnalytics: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'group_by?': "'key' | 'key_and_day'",
      }),
    )
    .output(AdminUsageReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminAnalyticsCustomTags: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aggregate_by?': "'period' | 'day'",
        'page?': 'number.integer',
      }),
    )
    .output(CustomTagUsageReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminDeveloperKeys: t.procedure.output(type(ApiKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2AdminDeveloperKeys: t.procedure
    .input(type({ 'label?': ApiKeyLabelSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysDeactivate: t.procedure
    .input(type({ key_id: ApiKeyIdSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLabel: t.procedure
    .input(type({ key_id: ApiKeyIdSchema, label: type('string').describe('API key label.') }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLimits: t.procedure
    .input(
      type({
        key_id: ApiKeyIdSchema,
        'characters?': ApiKeyUsageCharactersSchema,
        'speech_to_text_milliseconds?': ApiKeyUsageSpeechToTextMillisecondsSchema,
        'speech_to_speech_milliseconds?': ApiKeyUsageSpeechToSpeechMillisecondsSchema,
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Translate: t.procedure
    .input(
      type({
        text: type('string[]').describe(
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
        ),
        'source_lang?': SourceLanguageSchema,
        target_lang: TargetLanguageSchema,
        'context?': ContextSchema,
        'show_billed_characters?': ShowBilledCharactersSchema,
        'split_sentences?': SplitSentencesOptionSchema,
        'preserve_formatting?': PreserveFormattingOptionSchema,
        'formality?': FormalitySchema,
        'model_type?': ModelTypeSchema,
        'glossary_id?': type('string').describe(
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
        ),
        'glossary_ids?': type('string[]')
          .and(type('unknown[] <= 5'))
          .describe(
            "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
          ),
        'style_id?': type('string').describe(
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
        ),
        'translation_memory_id?': TranslationMemoryIdSchema,
        'translation_memory_threshold?': TranslationMemoryThresholdSchema,
        'custom_instructions?': type('string[]').describe(
          'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
        ),
        'style_profile_id?': type('string.uuid').describe(
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
        ),
        'tag_handling?': TagHandlingOptionSchema,
        'tag_handling_version?': TagHandlingVersionOptionSchema,
        'outline_detection?': OutlineDetectionOptionSchema,
        'enable_beta_languages?': type('boolean').describe(
          'This parameter is maintained for backward compatibility and has no effect.',
        ),
        'non_splitting_tags?': type('string[]').describe(
          'Comma-separated list of XML tags which never split sentences.',
        ),
        'splitting_tags?': type('string[]').describe(
          'Comma-separated list of XML tags which always cause splits.',
        ),
        'ignore_tags?': type('string[]').describe(
          'Comma-separated list of XML tags that indicate text not to be translated.',
        ),
      }),
    )
    .output(
      type({
        'translations?': type(
          type(
            type({
              'detected_source_language?': type('string').describe(
                'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
              ),
              'text?': type('string').describe('The translated text.'),
              'billed_characters?': type('number.integer').describe(
                'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
              ),
              'model_type_used?': type('string').describe(
                'Indicates the translation model used. Only present if model_type parameter is included in the request.',
              ),
              'tag_handling_version?': type("'v2' | 'v1'").describe(
                "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Document: t.procedure
    .output(
      type({
        'document_id?': type('string').describe(
          'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
        ),
        'document_key?': type('string').describe(
          'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
        ),
        'quality_evaluation_job_id?': type('string').describe(
          '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentId: t.procedure
    .input(
      type({
        document_id: 'string',
        document_key: type('string').describe(
          'The document encryption key that was sent to the client when the document was uploaded to the API.',
        ),
      }),
    )
    .output(
      type({
        document_id: type('string').describe(
          'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
        ),
        status: type("'queued' | 'translating' | 'done' | 'error'").describe(
          'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
        ),
        'seconds_remaining?': type('number.integer').describe(
          'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
        ),
        'billed_characters?': type('number.integer').describe(
          'The number of characters billed to your account. The characters will only be billed after a successful download request.',
        ),
        'error_message?': type('string').describe(
          'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentIdResult: t.procedure
    .input(
      type({
        document_id: 'string',
        document_key: type('string').describe(
          'The document encryption key that was sent to the client when the document was uploaded to the API.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossaryLanguagePairs: t.procedure
    .output(
      type({
        'supported_languages?': type(
          type({
            source_lang: type('string').describe(
              'The language in which the source texts in the glossary are specified.',
            ),
            target_lang: type('string').describe(
              'The language in which the target texts in the glossary are specified.',
            ),
          }),
        )
          .array()
          .describe('The list of supported languages'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Glossaries: t.procedure
    .output(type({ 'glossaries?': type(MonolingualGlossarySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Glossaries: t.procedure
    .input(CreateGlossaryParametersSchema)
    .output(MonolingualGlossarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryId: t.procedure
    .input(type({ glossary_id: 'string' }))
    .output(MonolingualGlossarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2GlossariesGlossaryId: t.procedure.input(type({ glossary_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2GlossariesGlossaryIdEntries: t.procedure.input(type({ glossary_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2WriteRephrase: t.procedure
    .input(
      type({
        text: type('string[]').describe(
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
        ),
        'target_lang?': TargetLanguageWriteSchema,
        'writing_style?': WritingStyleSchema,
        'tone?': WritingToneSchema,
      }),
    )
    .output(
      type({
        'improvements?': type(
          type(
            type({
              'detected_source_language?': type('string').describe(
                'The language detected in the source text.',
              ),
              'target_language?': type('string').describe(
                'The target language specified by the request.',
              ),
              'text?': type('string').describe('The improved text.'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteCorrect: t.procedure
    .input(
      type({
        text: type('string[]').describe(
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
        ),
        'target_lang?': TargetLanguageWriteSchema,
      }),
    )
    .output(
      type({
        'improvements?': type(
          type(
            type({
              'detected_source_language?': type('string').describe(
                'The language detected in the source text.',
              ),
              'target_language?': type('string').describe(
                'The target language specified by the request.',
              ),
              'text?': type('string').describe('The corrected text.'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Usage: t.procedure.output(UsageResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Languages: t.procedure
    .input(type({ 'type?': "'source' | 'target'" }))
    .output(
      type(
        type({
          language: type('string').describe('The language code of the given language.'),
          name: type('string').describe('Name of the language in English.'),
          'supports_formality?': type('boolean').describe(
            'Denotes formality support in case of a target language listing.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
