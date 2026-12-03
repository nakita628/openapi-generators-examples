import { Elysia, t } from 'elysia'
import {
  AdminUsageReportSchema,
  AdminUsageReportDataSchema,
  ApiKeySchema,
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  CustomTagBreakdownSchema,
  CustomTagUsageItemSchema,
  CustomTagUsageReportSchema,
  CustomTagUsageReportDataSchema,
  DocumentKeySchema,
  DocumentTranslationErrorSchema,
  ErrorResponseSchema,
  FormalitySchema,
  GlossaryIdSchema,
  GlossarySourceLanguageSchema,
  GlossaryTargetLanguageSchema,
  InfrastructureErrorResponseSchema,
  KeyAndDayUsageItemSchema,
  KeyUsageItemSchema,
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
  UsageBreakdownSchema,
  UsageResponseSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AdminUsageReport: AdminUsageReportSchema,
    AdminUsageReportData: AdminUsageReportDataSchema,
    ApiKey: ApiKeySchema,
    ApiKeyId: ApiKeyIdSchema,
    ApiKeyLabel: ApiKeyLabelSchema,
    ApiKeyUsageCharacters: ApiKeyUsageCharactersSchema,
    ApiKeyUsageSpeechToSpeechMilliseconds: ApiKeyUsageSpeechToSpeechMillisecondsSchema,
    ApiKeyUsageSpeechToTextMilliseconds: ApiKeyUsageSpeechToTextMillisecondsSchema,
    Context: ContextSchema,
    CreateGlossaryParameters: CreateGlossaryParametersSchema,
    CustomTagBreakdown: CustomTagBreakdownSchema,
    CustomTagUsageItem: CustomTagUsageItemSchema,
    CustomTagUsageReport: CustomTagUsageReportSchema,
    CustomTagUsageReportData: CustomTagUsageReportDataSchema,
    DocumentKey: DocumentKeySchema,
    DocumentTranslationError: DocumentTranslationErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    Formality: FormalitySchema,
    GlossaryId: GlossaryIdSchema,
    GlossarySourceLanguage: GlossarySourceLanguageSchema,
    GlossaryTargetLanguage: GlossaryTargetLanguageSchema,
    InfrastructureErrorResponse: InfrastructureErrorResponseSchema,
    KeyAndDayUsageItem: KeyAndDayUsageItemSchema,
    KeyUsageItem: KeyUsageItemSchema,
    ModelType: ModelTypeSchema,
    MonolingualGlossary: MonolingualGlossarySchema,
    OutlineDetectionOption: OutlineDetectionOptionSchema,
    PreserveFormattingOption: PreserveFormattingOptionSchema,
    ShowBilledCharacters: ShowBilledCharactersSchema,
    SourceLanguage: SourceLanguageSchema,
    SplitSentencesOption: SplitSentencesOptionSchema,
    TagHandlingOption: TagHandlingOptionSchema,
    TagHandlingVersionOption: TagHandlingVersionOptionSchema,
    TargetLanguage: TargetLanguageSchema,
    TargetLanguageWrite: TargetLanguageWriteSchema,
    TranslationMemoryId: TranslationMemoryIdSchema,
    TranslationMemoryThreshold: TranslationMemoryThresholdSchema,
    UsageBreakdown: UsageBreakdownSchema,
    UsageResponse: UsageResponseSchema,
    WritingStyle: WritingStyleSchema,
    WritingTone: WritingToneSchema,
  })
  .get('/v2/admin/analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.adminGetAnalyticsQuery,
    response: {
      200: 'AdminUsageReport',
      400: V2Model.adminGetAnalyticsResponse400,
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminGetAnalyticsResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Get usage statistics as an admin',
      description:
        'Retrieve usage statistics for the organization within a specified date range.\nOptionally group the results by API key or by API key and day.',
      operationId: 'adminGetAnalytics',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/admin/analytics/custom-tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.adminGetCustomTagAnalyticsQuery,
    response: {
      200: 'CustomTagUsageReport',
      400: V2Model.adminGetCustomTagAnalyticsResponse400,
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminGetCustomTagAnalyticsResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Get custom tag usage statistics as an admin',
      description:
        'Retrieve usage statistics broken down by custom tags within a specified date range.\nOptionally aggregate results by day or over the entire period.\nResults are paginated; use the `page` parameter with the `next_page` value from\na previous response to retrieve subsequent pages.',
      operationId: 'adminGetCustomTagAnalytics',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/admin/developer-keys', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.adminGetDeveloperKeysResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminGetDeveloperKeysResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Get all developer keys as an admin',
      description:
        'List every developer key in your organization, including labels, creation and\ndeactivation timestamps, and any configured usage limits. Requires an Admin API key.',
      operationId: 'adminGetDeveloperKeys',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/admin/developer-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.adminCreateDeveloperKeyBody,
    response: {
      200: 'ApiKey',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminCreateDeveloperKeyResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Create a developer key as an admin',
      description:
        'Create a developer key in your organization with the given label and return its\nmetadata, including the `key_id`. Requires an Admin API key.',
      operationId: 'adminCreateDeveloperKey',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v2/admin/developer-keys/deactivate', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.adminDeactivateDeveloperKeyBody,
    response: {
      200: 'ApiKey',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminDeactivateDeveloperKeyResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Deactivate a developer key as an admin',
      description:
        'Deactivate a developer key so it can no longer authenticate API requests.\nDeactivation is permanent: create a new key to restore access. Requires an Admin API key.',
      operationId: 'adminDeactivateDeveloperKey',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v2/admin/developer-keys/label', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.adminRenameDeveloperKeyBody,
    response: {
      200: 'ApiKey',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminRenameDeveloperKeyResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Rename a developer key as an admin',
      description:
        "Change the label of a developer key. Labels are for your own bookkeeping and do not\naffect the key's permissions. Requires an Admin API key.",
      operationId: 'adminRenameDeveloperKey',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v2/admin/developer-keys/limits', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.adminSetDeveloperKeyUsageLimitsBody,
    response: {
      200: 'ApiKey',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: V2Model.adminSetDeveloperKeyUsageLimitsResponse500,
    },
    detail: {
      tags: ['AdminApi'],
      summary: 'Set developer key usage limits as an admin',
      description:
        'Set per-key usage limits for characters, speech-to-text milliseconds, and\nspeech-to-speech milliseconds. Requests made with the key fail with HTTP 456\nonce a limit is reached. Requires an Admin API key.',
      operationId: 'adminSetDeveloperKeyUsageLimits',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/translate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.translateTextHeaders,
    body: V2Model.translateTextBody,
    response: {
      200: V2Model.translateTextResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      414: V2Model.translateTextResponse414,
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.translateTextResponse500,
      504: V2Model.translateTextResponse504,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['TranslateText'],
      summary: 'Request Translation',
      description:
        'Translate one or more text strings into a target language. Send multiple strings in a\nsingle request, within the request size limit, and specify formatting, tag handling,\nand customization options such as glossaries, style rules, and translation memories.',
      operationId: 'translateText',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/document', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.translateDocumentBody,
    response: {
      200: V2Model.translateDocumentResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.translateDocumentResponse500,
      504: V2Model.translateDocumentResponse504,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['TranslateDocuments'],
      summary: 'Upload and Translate a Document',
      description:
        'Upload a document for translation and receive a `document_id` and `document_key`. Use\nthem to poll the document status and download the translated file. Translation is\nasynchronous: the upload response confirms the request, not a finished translation.',
      operationId: 'translateDocument',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/document/:document_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDocumentStatusParams,
    body: 'DocumentKey',
    response: {
      200: V2Model.getDocumentStatusResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.getDocumentStatusResponse500,
      504: V2Model.getDocumentStatusResponse504,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['TranslateDocuments'],
      summary: 'Check Document Status',
      description:
        'Retrieve the translation status of an uploaded document. Poll this endpoint until the\nstatus is `done`, then download the result. The response includes an estimated\nremaining time while the document is still translating.',
      operationId: 'getDocumentStatus',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/document/:document_id/result', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.downloadDocumentParams,
    body: 'DocumentKey',
    response: {
      200: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'DocumentTranslationError',
      413: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.downloadDocumentResponse500,
      503: 'DocumentTranslationError',
      504: V2Model.downloadDocumentResponse504,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['TranslateDocuments'],
      summary: 'Download Translated Document',
      description:
        'Download a translated document. The document must have a status of `done`. Each\ndocument can be downloaded only once: after a successful download DeepL deletes the\nfile and invalidates the `document_id`.',
      operationId: 'downloadDocument',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/glossary-language-pairs', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.listGlossaryLanguagesResponse200,
      400: V2Model.listGlossaryLanguagesResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.listGlossaryLanguagesResponse500,
      503: V2Model.listGlossaryLanguagesResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageGlossaries'],
      summary: 'List Language Pairs Supported by Glossaries',
      description:
        '**Deprecated.** Use `GET /v3/languages?resource=glossary` instead, which returns per-language\navailability including source and target roles.\n\nRetrieve the list of language pairs supported by the glossary feature.',
      operationId: 'listGlossaryLanguages',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/glossaries', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.listGlossariesResponse200,
      400: V2Model.listGlossariesResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.listGlossariesResponse500,
      503: V2Model.listGlossariesResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageGlossaries'],
      summary: 'List all Glossaries',
      description: 'List all glossaries and their meta-information, but not the glossary entries.',
      operationId: 'listGlossaries',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/glossaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGlossaryParameters',
    response: {
      201: 'MonolingualGlossary',
      400: V2Model.createGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.createGlossaryResponse500,
      503: V2Model.createGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageGlossaries'],
      summary: 'Create a Glossary',
      description:
        '**For new integrations we recommend `POST /v3/glossaries`**, which supports multiple\nlanguage pairs in a single glossary.\n\nCreate a glossary for one source and target language pair and return its `glossary_id`.',
      operationId: 'createGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/glossaries/:glossary_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getGlossaryParams,
    response: {
      200: 'MonolingualGlossary',
      400: V2Model.getGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.getGlossaryResponse500,
      503: V2Model.getGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageGlossaries'],
      summary: 'Retrieve Glossary Details',
      description:
        'Retrieve meta information for a single glossary, omitting the glossary entries.',
      operationId: 'getGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v2/glossaries/:glossary_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteGlossaryParams,
    response: {
      204: t.Void(),
      400: V2Model.deleteGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.deleteGlossaryResponse500,
      503: V2Model.deleteGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageGlossaries'],
      summary: 'Delete a Glossary',
      description: 'Deletes the specified glossary.',
      operationId: 'deleteGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/glossaries/:glossary_id/entries', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getGlossaryEntriesParams,
    headers: V2Model.getGlossaryEntriesHeaders,
    response: {
      200: t.Void(),
      400: V2Model.getGlossaryEntriesResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.getGlossaryEntriesResponse500,
      503: V2Model.getGlossaryEntriesResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageGlossaries'],
      summary: 'Retrieve Glossary Entries',
      description:
        'List the entries of a single glossary in the format specified by the `Accept` header.',
      operationId: 'getGlossaryEntries',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/write/rephrase', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.rephraseTextBody,
    response: {
      200: V2Model.rephraseTextResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.rephraseTextResponse500,
      504: V2Model.rephraseTextResponse504,
    },
    detail: {
      tags: ['RephraseText'],
      summary: 'Improve text',
      description:
        'Rewrite one or more texts to improve fluency and readability, optionally targeting a\nspecific writing style or tone. Use the `correct` endpoint instead when you want a\nminimal spelling and grammar pass rather than broader rewriting.',
      operationId: 'rephraseText',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v2/write/correct', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.correctTextBody,
    response: {
      200: V2Model.correctTextResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.correctTextResponse500,
      504: V2Model.correctTextResponse504,
    },
    detail: {
      tags: ['CorrectText'],
      summary: 'Correct text',
      description:
        'Fix spelling and grammar errors in one or more texts. Unlike `/v2/write/rephrase`, this endpoint applies\na minimal-change correction pass and does not rewrite the text for style or tone.',
      operationId: 'correctText',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/usage', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'UsageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.getUsageResponse500,
      504: V2Model.getUsageResponse504,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['MetaInformation'],
      summary: 'Check Usage and Limits',
      description:
        'Retrieve character and minute usage for the current billing period together with the\ncorresponding account limits. Poll this endpoint to track consumption and detect when\nan account is approaching its quota.',
      operationId: 'getUsage',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v2/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getLanguagesV2Query,
    response: {
      200: V2Model.getLanguagesV2Response200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V2Model.getLanguagesV2Response500,
      504: V2Model.getLanguagesV2Response504,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['MetaInformation'],
      summary: 'Retrieve Supported Languages',
      description:
        '**Deprecated.** Use `GET /v3/languages?resource=translate_text` (or the appropriate resource)\ninstead. See the [migration guide](https://developers.deepl.com/docs/languages/migrating-from-v2-languages)\nfor details.',
      operationId: 'getLanguagesV2',
      security: [{ auth_header: [] }],
    },
  })
