import { Elysia, t } from 'elysia'
import {
  ConfiguredRulesSchema,
  CreateMultilingualGlossaryParametersSchema,
  CreateSpokenTermsParametersSchema,
  CreateTranslationMemoryExportSchema,
  CustomInstructionSchema,
  ErrorResponseSchema,
  GlossaryDictionarySchema,
  GlossaryEntriesSchema,
  GlossaryEntriesFormatSchema,
  GlossaryEntryCountSchema,
  GlossaryIdSchema,
  GlossaryNameSchema,
  GlossarySourceLanguageSchema,
  InfrastructureErrorResponseSchema,
  MultilingualGlossarySchema,
  MultilingualGlossaryEntriesSchema,
  MultilingualGlossaryEntriesInformationSchema,
  MultilingualGlossaryTargetLanguageSchema,
  PatchMultilingualGlossaryParametersSchema,
  PatchSpokenTermsParametersSchema,
  PutSpokenTermsListParametersSchema,
  SpokenTermsSchema,
  SpokenTermsEntriesSchema,
  SpokenTermsIdSchema,
  SpokenTermsListSchema,
  SpokenTermsListInputSchema,
  StyleIdSchema,
  StyleProfileSchema,
  StyleProfileIdSchema,
  StyleRuleLanguageSchema,
  StyleRuleListSchema,
  StyleRuleNameSchema,
  TranslationMemorySchema,
  TranslationMemoryIdSchema,
  TranslationMemoryJobSchema,
  TranslationMemoryJobResultSchema,
  TranslationMemorySegmentSchema,
  TranslationMemorySourceLanguageSchema,
  TranslationMemoryTargetLanguageSchema,
  TranslationMemoryTargetSegmentSchema,
  VoiceFormalitySchema,
  VoiceMessageFormatSchema,
  VoiceSourceLanguageSchema,
  VoiceSourceLanguageModeSchema,
  VoiceSourceMediaContentTypeSchema,
  VoiceStreamingResponseSchema,
  VoiceTargetLanguagesSchema,
  VoiceTargetMediaContentTypeSchema,
  VoiceTargetMediaLanguagesSchema,
  VoiceTargetMediaVoiceSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    ConfiguredRules: ConfiguredRulesSchema,
    CreateMultilingualGlossaryParameters: CreateMultilingualGlossaryParametersSchema,
    CreateSpokenTermsParameters: CreateSpokenTermsParametersSchema,
    CreateTranslationMemoryExport: CreateTranslationMemoryExportSchema,
    CustomInstruction: CustomInstructionSchema,
    ErrorResponse: ErrorResponseSchema,
    GlossaryDictionary: GlossaryDictionarySchema,
    GlossaryEntries: GlossaryEntriesSchema,
    GlossaryEntriesFormat: GlossaryEntriesFormatSchema,
    GlossaryEntryCount: GlossaryEntryCountSchema,
    GlossaryId: GlossaryIdSchema,
    GlossaryName: GlossaryNameSchema,
    GlossarySourceLanguage: GlossarySourceLanguageSchema,
    InfrastructureErrorResponse: InfrastructureErrorResponseSchema,
    MultilingualGlossary: MultilingualGlossarySchema,
    MultilingualGlossaryEntries: MultilingualGlossaryEntriesSchema,
    MultilingualGlossaryEntriesInformation: MultilingualGlossaryEntriesInformationSchema,
    MultilingualGlossaryTargetLanguage: MultilingualGlossaryTargetLanguageSchema,
    PatchMultilingualGlossaryParameters: PatchMultilingualGlossaryParametersSchema,
    PatchSpokenTermsParameters: PatchSpokenTermsParametersSchema,
    PutSpokenTermsListParameters: PutSpokenTermsListParametersSchema,
    SpokenTerms: SpokenTermsSchema,
    SpokenTermsEntries: SpokenTermsEntriesSchema,
    SpokenTermsId: SpokenTermsIdSchema,
    SpokenTermsList: SpokenTermsListSchema,
    SpokenTermsListInput: SpokenTermsListInputSchema,
    StyleId: StyleIdSchema,
    StyleProfile: StyleProfileSchema,
    StyleProfileId: StyleProfileIdSchema,
    StyleRuleLanguage: StyleRuleLanguageSchema,
    StyleRuleList: StyleRuleListSchema,
    StyleRuleName: StyleRuleNameSchema,
    TranslationMemory: TranslationMemorySchema,
    TranslationMemoryId: TranslationMemoryIdSchema,
    TranslationMemoryJob: TranslationMemoryJobSchema,
    TranslationMemoryJobResult: TranslationMemoryJobResultSchema,
    TranslationMemorySegment: TranslationMemorySegmentSchema,
    TranslationMemorySourceLanguage: TranslationMemorySourceLanguageSchema,
    TranslationMemoryTargetLanguage: TranslationMemoryTargetLanguageSchema,
    TranslationMemoryTargetSegment: TranslationMemoryTargetSegmentSchema,
    VoiceFormality: VoiceFormalitySchema,
    VoiceMessageFormat: VoiceMessageFormatSchema,
    VoiceSourceLanguage: VoiceSourceLanguageSchema,
    VoiceSourceLanguageMode: VoiceSourceLanguageModeSchema,
    VoiceSourceMediaContentType: VoiceSourceMediaContentTypeSchema,
    VoiceStreamingResponse: VoiceStreamingResponseSchema,
    VoiceTargetLanguages: VoiceTargetLanguagesSchema,
    VoiceTargetMediaContentType: VoiceTargetMediaContentTypeSchema,
    VoiceTargetMediaLanguages: VoiceTargetMediaLanguagesSchema,
    VoiceTargetMediaVoice: VoiceTargetMediaVoiceSchema,
  })
  .get('/v3/glossaries', () => { throw new Error('Not implemented') }, {
    response: {
      200: V3Model.listMultilingualGlossariesResponse200,
      400: V3Model.listMultilingualGlossariesResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.listMultilingualGlossariesResponse500,
      503: V3Model.listMultilingualGlossariesResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'List all Glossaries',
      description: 'List all glossaries and their meta-information, but not the glossary entries.',
      operationId: 'listMultilingualGlossaries',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/glossaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMultilingualGlossaryParameters',
    response: {
      201: 'MultilingualGlossary',
      400: V3Model.createMultilingualGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.createMultilingualGlossaryResponse500,
      503: V3Model.createMultilingualGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Create a Glossary',
      description:
        'Create a glossary containing one or more dictionaries, each holding entries for a\nsingle source and target language pair. Use the returned `glossary_id` with the\ntranslation endpoints to apply your own preferred translations.',
      operationId: 'createMultilingualGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/glossaries/:glossary_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getMultilingualGlossaryParams,
    response: {
      200: 'MultilingualGlossary',
      400: V3Model.getMultilingualGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.getMultilingualGlossaryResponse500,
      503: V3Model.getMultilingualGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Retrieve Glossary Details',
      description:
        'Retrieve meta information for a single glossary, omitting the glossary entries.',
      operationId: 'getMultilingualGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/glossaries/:glossary_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteMultilingualGlossaryParams,
    response: {
      204: t.Void(),
      400: V3Model.deleteMultilingualGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.deleteMultilingualGlossaryResponse500,
      503: V3Model.deleteMultilingualGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Delete a Glossary',
      description: 'Deletes the specified glossary.',
      operationId: 'deleteMultilingualGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .patch('/v3/glossaries/:glossary_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.patchMultilingualGlossaryParams,
    body: 'PatchMultilingualGlossaryParameters',
    response: {
      200: 'MultilingualGlossary',
      400: V3Model.patchMultilingualGlossaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.patchMultilingualGlossaryResponse500,
      503: V3Model.patchMultilingualGlossaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Edit glossary details',
      description:
        'Edit glossary details, such as name or a dictionary for a source and target language.',
      operationId: 'patchMultilingualGlossary',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/glossaries/:glossary_id/entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getMultilingualGlossaryEntriesParams,
    query: V3Model.getMultilingualGlossaryEntriesQuery,
    response: {
      200: V3Model.getMultilingualGlossaryEntriesResponse200,
      400: V3Model.getMultilingualGlossaryEntriesResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.getMultilingualGlossaryEntriesResponse500,
      503: V3Model.getMultilingualGlossaryEntriesResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Retrieve Glossary Entries',
      description: 'List the entries of a single glossary in tsv format.',
      operationId: 'getMultilingualGlossaryEntries',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v3/glossaries/:glossary_id/dictionaries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.replaceDictionaryParams,
    body: 'MultilingualGlossaryEntries',
    response: {
      200: 'MultilingualGlossaryEntriesInformation',
      400: V3Model.replaceDictionaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.replaceDictionaryResponse500,
      503: V3Model.replaceDictionaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Replaces or creates a dictionary in the glossary with the specified entries.',
      description:
        'Replace all entries in the dictionary for a source and target language pair, or create\nthe dictionary if it does not exist yet. Entries not included in the request are removed.',
      operationId: 'replaceDictionary',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/glossaries/:glossary_id/dictionaries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteDictionaryParams,
    query: V3Model.deleteDictionaryQuery,
    response: {
      204: t.Void(),
      400: V3Model.deleteDictionaryResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.deleteDictionaryResponse500,
      503: V3Model.deleteDictionaryResponse503,
      529: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageMultilingualGlossaries'],
      summary:
        'Deletes the dictionary associated with the given language pair with the given glossary ID.',
      description:
        'Delete the dictionary for a single source and target language pair from a glossary,\nleaving the glossary and its other dictionaries in place.',
      operationId: 'deleteDictionary',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/spoken-terms', () => { throw new Error('Not implemented') }, {
    response: {
      200: V3Model.listSpokenTermsResponse200,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'List all Spoken Terms collections',
      description:
        'List all Spoken Terms collections and their metadata, but not the actual terms.',
      operationId: 'listSpokenTerms',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/spoken-terms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSpokenTermsParameters',
    response: {
      201: 'SpokenTerms',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Create Spoken Terms collection',
      description:
        'Create a new Spoken Terms collection with one or more term lists. Each term list contains terms for a single language. The number of collections per account is limited by your plan.',
      operationId: 'createSpokenTerms',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/spoken-terms/:spoken_terms_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getSpokenTermsParams,
    response: {
      200: 'SpokenTerms',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Retrieve Spoken Terms collection details',
      description:
        'Retrieve metadata for a Spoken Terms collection, including term list information but not the actual terms.',
      operationId: 'getSpokenTerms',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/spoken-terms/:spoken_terms_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteSpokenTermsParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Delete Spoken Terms collection',
      description: 'Delete the entire Spoken Terms collection.',
      operationId: 'deleteSpokenTerms',
      security: [{ auth_header: [] }],
    },
  })
  .patch('/v3/spoken-terms/:spoken_terms_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.patchSpokenTermsParams,
    body: 'PatchSpokenTermsParameters',
    response: {
      200: 'SpokenTerms',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Edit Spoken Terms collection details',
      description:
        'Update the name of a Spoken Terms collection or merge new entries into an existing term list.',
      operationId: 'patchSpokenTerms',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/spoken-terms/:spoken_terms_id/entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getSpokenTermsEntriesParams,
    query: V3Model.getSpokenTermsEntriesQuery,
    response: {
      200: 'SpokenTermsEntries',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Retrieve Spoken Terms entries',
      description:
        'Retrieve the actual terms for a specific language from a Spoken Terms collection.',
      operationId: 'getSpokenTermsEntries',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v3/spoken-terms/:spoken_terms_id/term-lists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.putSpokenTermsListParams,
    body: 'PutSpokenTermsListParameters',
    response: {
      200: 'SpokenTermsList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Replace or create a term list',
      description:
        "Replace an existing term list for a language, or create a new one if it doesn't exist.",
      operationId: 'putSpokenTermsList',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/spoken-terms/:spoken_terms_id/term-lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteSpokenTermsListParams,
    query: V3Model.deleteSpokenTermsListQuery,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['ManageSpokenTerms'],
      summary: 'Delete a term list',
      description: 'Delete a term list for a specific language from the Spoken Terms collection.',
      operationId: 'deleteSpokenTermsList',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/languages/resources', () => { throw new Error('Not implemented') }, {
    response: {
      200: V3Model.getLanguageResourcesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getLanguageResourcesResponse500,
      503: V3Model.getLanguageResourcesResponse503,
    },
    detail: {
      tags: ['MetaInformation'],
      summary: 'Retrieve Language Resources',
      description:
        "Returns all DeepL API resources and the features they support.\n\nFor each feature, the response indicates which languages must support it for the feature to be\navailable — source only (`needs_source_support`), target only (`needs_target_support`), or both.\nThis allows clients to determine feature availability for a language pair by checking the\nappropriate language's `features` object returned by `GET /v3/languages`.",
      operationId: 'getLanguageResources',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.getLanguagesQuery,
    response: {
      200: V3Model.getLanguagesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getLanguagesResponse500,
      503: V3Model.getLanguagesResponse503,
    },
    detail: {
      tags: ['MetaInformation'],
      summary: 'Retrieve Languages',
      description:
        'Returns languages supported by the specified DeepL API resource. Each language indicates whether it can\nbe used as a source language, a target language, or both, along with the features it supports for that\nresource.',
      operationId: 'getLanguages',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/translation_memories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.listTranslationMemoriesQuery,
    response: {
      200: V3Model.listTranslationMemoriesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.listTranslationMemoriesResponse500,
      503: V3Model.listTranslationMemoriesResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'List translation memories',
      description:
        'Retrieve a list of translation memories associated with the authenticated account.',
      operationId: 'listTranslationMemories',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/translation_memories/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: V3Model.createTranslationMemoryImportBody,
    response: {
      202: V3Model.createTranslationMemoryImportResponse202,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.createTranslationMemoryImportResponse500,
      503: V3Model.createTranslationMemoryImportResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'Import a translation memory',
      description:
        "Create a translation memory by importing a TMX file.\n\nThis endpoint does not accept the file itself. It returns a short-lived `upload_url`, and you\nupload the TMX file to that URL with a separate `PUT` request. Processing starts automatically\nonce the upload completes, so there is no third call to confirm it.\n\n1. `POST /v3/translation_memories/import` with the file's name and size. The response returns a\n   `job_id`, an `upload_url`, and the `expires_at` time after which the URL stops working.\n2. `PUT` the TMX file to `upload_url`. Do not send your `Authorization` header on this request,\n   because the URL is already signed.\n3. Poll [Retrieve an import or export job](/api-reference/translation-memory/retrieve-a-translation-memory-job)\n   until the status is `completed`. The new `translation_memory_id` is on the job result.\n\nRequires an API key with the `translation_memories:write` scope.",
      operationId: 'createTranslationMemoryImport',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/translation_memories/jobs/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getTranslationMemoryJobParams,
    response: {
      200: 'TranslationMemoryJob',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getTranslationMemoryJobResponse500,
      503: V3Model.getTranslationMemoryJobResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'Retrieve an import or export job',
      description:
        'Retrieve the status of a translation memory import or export job.\n\nPoll this endpoint after creating a job. The `operation` field tells you which kind of job it is,\nand the single entry in `results` carries the status and, once the job finishes, its output: the\nnew `translation_memory_id` for an import, or a `download_url` for an export.\n\nRequires an API key with the `translation_memories:read` scope.',
      operationId: 'getTranslationMemoryJob',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/translation_memories/:translation_memory_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getTranslationMemoryParams,
    response: {
      200: 'TranslationMemory',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getTranslationMemoryResponse500,
      503: V3Model.getTranslationMemoryResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'Retrieve a translation memory',
      description:
        'Retrieve a single translation memory by its ID, including its languages and segment count.\n\nTo read the stored segments themselves, use\n[List translation memory segments](/api-reference/translation-memory/list-translation-memory-segments).\n\nRequires an API key with the `translation_memories:read` scope.',
      operationId: 'getTranslationMemory',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/translation_memories/:translation_memory_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteTranslationMemoryParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.deleteTranslationMemoryResponse500,
      503: V3Model.deleteTranslationMemoryResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'Delete a translation memory',
      description:
        'Delete a translation memory and all of its segments.\n\nDeletion is permanent and cannot be undone. Export the translation memory first if you need a\ncopy of its contents. Translation requests that pass the deleted `translation_memory_id` fail\nafter this call, so update your integration before deleting.\n\nRequires an API key with the `translation_memories:write` scope.',
      operationId: 'deleteTranslationMemory',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/translation_memories/:translation_memory_id/segments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getTranslationMemorySegmentsParams,
    query: V3Model.getTranslationMemorySegmentsQuery,
    response: {
      200: V3Model.getTranslationMemorySegmentsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getTranslationMemorySegmentsResponse500,
      503: V3Model.getTranslationMemorySegmentsResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'List translation memory segments',
      description:
        'List the segments stored in a translation memory, one page at a time. Each entry is a source\nsegment with its translations in every target language.\n\nThis endpoint uses cursor-based pagination rather than the numbered pages used by\n[List translation memories](/api-reference/translation-memory/list-translation-memories). Omit\n`page_cursor` on your first call, then pass the `next_page_cursor` from each response to get the\nfollowing page. When a response has no `next_page_cursor`, you have reached the last page.\n\nRequires an API key with the `translation_memories:read` scope.',
      operationId: 'getTranslationMemorySegments',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/translation_memories/:translation_memory_id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.createTranslationMemoryExportParams,
    response: {
      200: 'CreateTranslationMemoryExport',
      202: 'CreateTranslationMemoryExport',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.createTranslationMemoryExportResponse500,
      503: V3Model.createTranslationMemoryExportResponse503,
    },
    detail: {
      tags: ['TranslationMemories'],
      summary: 'Export a translation memory',
      description:
        'Export a translation memory as a TMX file.\n\nThe export runs as a background job. Poll\n[Retrieve an import or export job](/api-reference/translation-memory/retrieve-a-translation-memory-job)\nuntil the status is `completed`, then download the file from the `download_url` on the job result.\nThat URL is short-lived, so download the file rather than storing the link.\n\nIf a recent export of the same translation memory is still available, DeepL reuses it and returns\n`200 OK` with that job instead of starting a new one. Handle both `200` and `202` as success. If a\ndifferent export of the same translation memory is still running, the request returns\n`409 Conflict`.\n\nRequires an API key with the `translation_memories:read` scope.',
      operationId: 'createTranslationMemoryExport',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/style_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.listStyleProfilesQuery,
    response: {
      200: V3Model.listStyleProfilesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.listStyleProfilesResponse500,
      503: V3Model.listStyleProfilesResponse503,
    },
    detail: {
      tags: ['ManageStyleProfiles'],
      summary: 'List style profiles',
      description:
        'Retrieve a list of style profiles available to the authenticated account, newest first.\n\nThe list includes style profiles that have been shared with the account.\n\nRequires an API key with the `style_profiles:read` scope.',
      operationId: 'listStyleProfiles',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/style_profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: V3Model.createStyleProfileBody,
    response: {
      201: 'StyleProfile',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.createStyleProfileResponse500,
      503: V3Model.createStyleProfileResponse503,
    },
    detail: {
      tags: ['ManageStyleProfiles'],
      summary: 'Create a style profile',
      description:
        'Create a style profile. Only `name` is required.\n\nIf any of the component IDs cannot be used, the request fails and no style profile is created.\n\nRequires an API key with the `style_profiles:write` scope.',
      operationId: 'createStyleProfile',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/style_profiles/:style_profile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getStyleProfileParams,
    response: {
      200: 'StyleProfile',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getStyleProfileResponse500,
      503: V3Model.getStyleProfileResponse503,
    },
    detail: {
      tags: ['ManageStyleProfiles'],
      summary: 'Retrieve a style profile',
      description:
        'Retrieve a single style profile by its ID, including the components it links and its timestamps.\n\nRequires an API key with the `style_profiles:read` scope.',
      operationId: 'getStyleProfile',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/style_profiles/:style_profile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteStyleProfileParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.deleteStyleProfileResponse500,
      503: V3Model.deleteStyleProfileResponse503,
    },
    detail: {
      tags: ['ManageStyleProfiles'],
      summary: 'Delete a style profile',
      description:
        'Delete a style profile. Only the account that owns a style profile can delete it. A style profile\nthat was shared with your account returns `404 Not Found`.\n\nThe glossaries, style rule lists and translation memories the style profile links are not deleted.\nTranslation requests that pass the deleted `style_profile_id` fail after this call, so update your\nintegration before deleting.\n\nRequires an API key with the `style_profiles:write` scope.',
      operationId: 'deleteStyleProfile',
      security: [{ auth_header: [] }],
    },
  })
  .patch('/v3/style_profiles/:style_profile_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateStyleProfileParams,
    body: V3Model.updateStyleProfileBody,
    response: {
      200: 'StyleProfile',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.updateStyleProfileResponse500,
      503: V3Model.updateStyleProfileResponse503,
    },
    detail: {
      tags: ['ManageStyleProfiles'],
      summary: 'Update a style profile',
      description:
        'Update a style profile you own or that was shared with you for editing. Fields you leave out of the\nrequest body are not changed.\n\nA component list you send replaces the linked list in full. To add a glossary to a style profile\nthat already links two, send all three IDs. To unlink all components in a list, send an empty\nlist.\n\nRequires an API key with the `style_profiles:write` scope.',
      operationId: 'updateStyleProfile',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/style_rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.getStyleRuleListsQuery,
    response: {
      200: V3Model.getStyleRuleListsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getStyleRuleListsResponse500,
      503: V3Model.getStyleRuleListsResponse503,
    },
    detail: {
      tags: [],
      summary: 'Retrieve style rule lists',
      description:
        "List the style rule lists in your account. Results are paginated. Set `detailed` to\ninclude each list's configured rules and custom instructions.",
      operationId: 'getStyleRuleLists',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/style_rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: V3Model.createStyleRuleListBody,
    response: {
      201: 'StyleRuleList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.createStyleRuleListResponse500,
      503: V3Model.createStyleRuleListResponse503,
    },
    detail: {
      tags: [],
      summary: 'Create a style rule list',
      description:
        'Create a style rule list for a single language, optionally with its configured rules\nand custom instructions. The `language` can be a root code such as `de` or a variant\ncode such as `de-CH`. Use the returned `style_id` with the translation endpoints\nto apply the list.',
      operationId: 'createStyleRuleList',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/style_rules/:style_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getStyleRuleListParams,
    response: {
      200: 'StyleRuleList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getStyleRuleListResponse500,
      503: V3Model.getStyleRuleListResponse503,
    },
    detail: {
      tags: [],
      summary: 'Get a style rule list',
      description:
        'Retrieve a single style rule list, including its configured rules and custom instructions.',
      operationId: 'getStyleRuleList',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/style_rules/:style_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteStyleRuleListParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.deleteStyleRuleListResponse500,
      503: V3Model.deleteStyleRuleListResponse503,
    },
    detail: {
      tags: [],
      summary: 'Delete a style rule list',
      description:
        'Delete a style rule list and its custom instructions. Requests that reference the\ndeleted `style_id` fail afterwards.',
      operationId: 'deleteStyleRuleList',
      security: [{ auth_header: [] }],
    },
  })
  .patch('/v3/style_rules/:style_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateStyleRuleListParams,
    body: V3Model.updateStyleRuleListBody,
    response: {
      200: 'StyleRuleList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.updateStyleRuleListResponse500,
      503: V3Model.updateStyleRuleListResponse503,
    },
    detail: {
      tags: [],
      summary: "Update a style rule list's name",
      description:
        'Rename a style rule list. This does not change its configured rules or custom instructions.',
      operationId: 'updateStyleRuleList',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v3/style_rules/:style_id/configured_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateStyleRuleConfiguredRulesParams,
    body: 'ConfiguredRules',
    response: {
      200: 'StyleRuleList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.updateStyleRuleConfiguredRulesResponse500,
      503: V3Model.updateStyleRuleConfiguredRulesResponse503,
    },
    detail: {
      tags: [],
      summary: 'Replace configured rules for a style rule list',
      description:
        'Replace the full set of configured rules on a style rule list. Rules not included in\nthe request are removed, so send the complete set you want to keep.',
      operationId: 'updateStyleRuleConfiguredRules',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/style_rules/:style_id/custom_instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.createCustomInstructionParams,
    body: V3Model.createCustomInstructionBody,
    response: {
      201: 'CustomInstruction',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.createCustomInstructionResponse500,
      503: V3Model.createCustomInstructionResponse503,
    },
    detail: {
      tags: [],
      summary: 'Create a custom instruction',
      description:
        'Add a custom instruction to a style rule list to express a style preference that the\npredefined rules do not cover. Instructions apply to text in the given source language.',
      operationId: 'createCustomInstruction',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/style_rules/:style_id/custom_instructions/:instruction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getCustomInstructionParams,
    response: {
      200: 'CustomInstruction',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.getCustomInstructionResponse500,
      503: V3Model.getCustomInstructionResponse503,
    },
    detail: {
      tags: [],
      summary: 'Get a custom instruction',
      description: 'Retrieve a single custom instruction from a style rule list.',
      operationId: 'getCustomInstruction',
      security: [{ auth_header: [] }],
    },
  })
  .put('/v3/style_rules/:style_id/custom_instructions/:instruction_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateCustomInstructionParams,
    body: V3Model.updateCustomInstructionBody,
    response: {
      200: 'CustomInstruction',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.updateCustomInstructionResponse500,
      503: V3Model.updateCustomInstructionResponse503,
    },
    detail: {
      tags: [],
      summary: 'Replace a custom instruction',
      description:
        'Replace a custom instruction. Send every field you want to keep, because omitted\nfields are overwritten.',
      operationId: 'updateCustomInstruction',
      security: [{ auth_header: [] }],
    },
  })
  .delete('/v3/style_rules/:style_id/custom_instructions/:instruction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteCustomInstructionParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
      500: V3Model.deleteCustomInstructionResponse500,
      503: V3Model.deleteCustomInstructionResponse503,
    },
    detail: {
      tags: [],
      summary: 'Delete a custom instruction',
      description:
        'Delete a custom instruction from a style rule list. The rest of the list is unchanged.',
      operationId: 'deleteCustomInstruction',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v3/voice/realtime', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.requestReconnectionQuery,
    response: {
      200: 'VoiceStreamingResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.requestReconnectionResponse500,
      503: V3Model.requestReconnectionResponse503,
    },
    detail: {
      tags: ['VoiceAPI'],
      summary: 'Request Reconnection',
      description:
        'Exchange a session token for a fresh WebSocket URL and token so a client can rejoin a\nvoice session after the connection drops. Session options are carried over from the\noriginal session.',
      operationId: 'requestReconnection',
      security: [{ auth_header: [] }],
    },
  })
  .post('/v3/voice/realtime', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V3Model.getVoiceStreamingUrlHeaders,
    body: V3Model.getVoiceStreamingUrlBody,
    response: {
      200: 'VoiceStreamingResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      456: 'ErrorResponse',
      500: V3Model.getVoiceStreamingUrlResponse500,
      503: V3Model.getVoiceStreamingUrlResponse503,
    },
    detail: {
      tags: ['VoiceAPI'],
      summary: 'Get Streaming URL',
      description:
        'Create a real-time voice session and return the WebSocket URL and ephemeral token used\nto stream audio. Session options such as languages, message format, and media types are\nfixed at creation time. Invalid options are rejected with HTTP 400 before a session is\ncreated.',
      operationId: 'getVoiceStreamingUrl',
      security: [{ auth_header: [] }],
    },
  })
