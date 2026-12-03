import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfiguredRulesSchema,
  CreateMultilingualGlossaryParametersSchema,
  CustomInstructionSchema,
  StyleProfileSchema,
  StyleProfileIdSchema,
  StyleRuleListSchema,
  StyleRuleLanguageSchema,
  StyleRuleNameSchema,
  GlossaryEntriesSchema,
  GlossaryEntriesFormatSchema,
  GlossaryIdSchema,
  GlossarySourceLanguageSchema,
  MultilingualGlossaryTargetLanguageSchema,
  SpokenTermsIdSchema,
  MultilingualGlossarySchema,
  MultilingualGlossaryEntriesSchema,
  MultilingualGlossaryEntriesInformationSchema,
  PatchMultilingualGlossaryParametersSchema,
  CreateSpokenTermsParametersSchema,
  PatchSpokenTermsParametersSchema,
  PutSpokenTermsListParametersSchema,
  SpokenTermsSchema,
  SpokenTermsListSchema,
  SpokenTermsEntriesSchema,
  TranslationMemorySchema,
  TranslationMemoryIdSchema,
  TranslationMemorySegmentSchema,
  CreateTranslationMemoryExportSchema,
  TranslationMemoryJobSchema,
  VoiceFormalitySchema,
  VoiceMessageFormatSchema,
  VoiceTargetMediaVoiceSchema,
  VoiceSourceMediaContentTypeSchema,
  VoiceSourceLanguageSchema,
  VoiceSourceLanguageModeSchema,
  VoiceTargetLanguagesSchema,
  VoiceTargetMediaLanguagesSchema,
  VoiceTargetMediaContentTypeSchema,
  VoiceStreamingResponseSchema,
  ErrorResponseSchema,
  BadRequestResponse,
  BadRequestGlossariesResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  ForbiddenScopedResponse,
  ForbiddenGlossariesResponse,
  NotFoundResponse,
  PayloadTooLargeResponse,
  UnsupportedMediaTypeGlossariesResponse,
  TooManyRequestsResponse,
  QuotaExceededResponse,
  QuotaExceededGlossariesResponse,
  BadRequestSpokenTermsResponse,
  ForbiddenSpokenTermsResponse,
  QuotaExceededSpokenTermsResponse,
  UnsupportedMediaTypeResponse,
  InternalServerErrorResponse,
  ServiceUnavailableResponse,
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

export const v3Handler = new Hono()
  .get(
    '/v3/glossaries',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'List all Glossaries',
      operationId: 'listMultilingualGlossaries',
      description: 'List all glossaries and their meta-information, but not the glossary entries.',
      responses: {
        '200': {
          description: 'JSON object containing a the glossaries.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    glossaries: Type.Optional(Type.Array(MultilingualGlossarySchema)),
                  }),
                ),
              ),
              example: {
                glossaries: [
                  {
                    glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                    name: 'My Glossary',
                    dictionaries: [
                      { source_lang: 'EN', target_lang: 'DE', entry_count: 1 },
                      { source_lang: 'DE', target_lang: 'EN', entry_count: 2 },
                    ],
                    creation_time: '2021-08-03T14:16:18.329Z',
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
        '456': QuotaExceededGlossariesResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/glossaries',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Create a Glossary',
      operationId: 'createMultilingualGlossary',
      description:
        'Create a glossary containing one or more dictionaries, each holding entries for a\nsingle source and target language pair. Use the returned `glossary_id` with the\ntranslation endpoints to apply your own preferred translations.',
      responses: {
        '201': {
          description:
            'The function for creating a glossary returns a JSON object containing the ID of the newly created glossary and a boolean flag that indicates if the created glossary can already be used in translate requests.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MultilingualGlossarySchema)),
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
    validator('json', toStandardSchemaV1(CreateMultilingualGlossaryParametersSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Name to be associated with the glossary.',
            examples: ['My Glossary'],
          }),
          dictionaries: Type.Array(
            Type.Object(
              {
                source_lang: Type.Optional(GlossarySourceLanguageSchema),
                target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
                entries: Type.Optional(GlossaryEntriesSchema),
                entries_format: Type.Optional(GlossaryEntriesFormatSchema),
                entry_count: Type.Optional(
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
              },
              {
                description:
                  'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
              },
            ),
            { description: 'Dictionaries to populate the glossary with.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Retrieve Glossary Details',
      description:
        'Retrieve meta information for a single glossary, omitting the glossary entries.',
      operationId: 'getMultilingualGlossary',
      responses: {
        '200': {
          description: 'JSON object containing the glossary meta-information.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MultilingualGlossarySchema)),
              example: {
                glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                name: 'My Glossary',
                dictionaries: [
                  { source_lang: 'EN', target_lang: 'DE', entry_count: 1 },
                  { source_lang: 'DE', target_lang: 'EN', entry_count: 2 },
                ],
                creation_time: '2021-08-03T14:16:18.429Z',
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
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Delete a Glossary',
      description: 'Deletes the specified glossary.',
      operationId: 'deleteMultilingualGlossary',
      responses: {
        '204': { description: 'Returns no content upon success.' },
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
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Edit glossary details',
      description:
        'Edit glossary details, such as name or a dictionary for a source and target language.',
      operationId: 'patchMultilingualGlossary',
      responses: {
        '200': {
          description: 'JSON object containing the glossary meta-information.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MultilingualGlossarySchema)),
              example: {
                glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                name: 'My Glossary',
                dictionaries: [
                  {
                    source_lang: 'EN',
                    target_lang: 'DE',
                    creation_time: '2021-08-03T14:16:18.329Z',
                    entry_count: 1,
                  },
                  {
                    source_lang: 'DE',
                    target_lang: 'EN',
                    creation_time: '2021-08-03T14:16:18.429Z',
                    entry_count: 2,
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
        '456': QuotaExceededGlossariesResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '529': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchMultilingualGlossaryParametersSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(GlossaryIdSchema),
          dictionaries: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  source_lang: Type.Optional(GlossarySourceLanguageSchema),
                  target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
                  entries: Type.Optional(GlossaryEntriesSchema),
                  entries_format: Type.Optional(GlossaryEntriesFormatSchema),
                  entry_count: Type.Optional(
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
                },
                {
                  description:
                    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
                },
              ),
              {
                description:
                  'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Retrieve Glossary Entries',
      operationId: 'getMultilingualGlossaryEntries',
      description: 'List the entries of a single glossary in tsv format.',
      responses: {
        '200': {
          description: 'The entries in tsv, wrapped in a JSON object.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dictionaries: Type.Optional(
                      Type.Array(MultilingualGlossaryEntriesSchema, {
                        description:
                          'The dictionaries of the glossary, each with its entries in the requested format.',
                      }),
                    ),
                  }),
                ),
              ),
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
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source_lang: GlossarySourceLanguageSchema,
          target_lang: MultilingualGlossaryTargetLanguageSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Replaces or creates a dictionary in the glossary with the specified entries.',
      operationId: 'replaceDictionary',
      description:
        'Replace all entries in the dictionary for a source and target language pair, or create\nthe dictionary if it does not exist yet. Entries not included in the request are removed.',
      responses: {
        '200': {
          description: 'JSON object containing the dictionary meta-information.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MultilingualGlossaryEntriesInformationSchema)),
              example: { source_lang: 'EN', target_lang: 'DE', entry_count: 1 },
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
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    validator('json', toStandardSchemaV1(MultilingualGlossaryEntriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    describeRoute({
      tags: ['ManageMultilingualGlossaries'],
      summary:
        'Deletes the dictionary associated with the given language pair with the given glossary ID.',
      operationId: 'deleteDictionary',
      description:
        'Delete the dictionary for a single source and target language pair from a glossary,\nleaving the glossary and its other dictionaries in place.',
      responses: {
        '204': { description: 'Returns no content upon success.' },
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
    validator('param', toStandardSchemaV1(Type.Object({ glossary_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source_lang: GlossarySourceLanguageSchema,
          target_lang: MultilingualGlossaryTargetLanguageSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'List all Spoken Terms collections',
      operationId: 'listSpokenTerms',
      description:
        'List all Spoken Terms collections and their metadata, but not the actual terms.',
      responses: {
        '200': {
          description: 'JSON object containing all Spoken Terms collections.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ spoken_terms: Type.Optional(Type.Array(SpokenTermsSchema)) }),
                ),
              ),
              example: {
                spoken_terms: [
                  {
                    spoken_terms_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                    name: 'Technical Terms',
                    term_lists: [{ lang: 'en', entry_count: 3 }],
                    creation_time: '2025-08-03T14:16:18.329Z',
                  },
                ],
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/spoken-terms',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Create Spoken Terms collection',
      operationId: 'createSpokenTerms',
      description:
        'Create a new Spoken Terms collection with one or more term lists. Each term list contains terms for a single language. The number of collections per account is limited by your plan.',
      responses: {
        '201': {
          description: 'Successfully created Spoken Terms collection.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SpokenTermsSchema)) },
          },
        },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededSpokenTermsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateSpokenTermsParametersSchema)),
    validator('form', toStandardSchemaV1(CreateSpokenTermsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Retrieve Spoken Terms collection details',
      description:
        'Retrieve metadata for a Spoken Terms collection, including term list information but not the actual terms.',
      operationId: 'getSpokenTerms',
      responses: {
        '200': {
          description: 'JSON object containing the Spoken Terms metadata.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpokenTermsSchema)),
              example: {
                spoken_terms_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
                name: 'Technical Terms',
                term_lists: [{ lang: 'en', entry_count: 3 }],
                creation_time: '2025-08-03T14:16:18.329Z',
              },
            },
          },
        },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ spoken_terms_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Delete Spoken Terms collection',
      description: 'Delete the entire Spoken Terms collection.',
      operationId: 'deleteSpokenTerms',
      responses: {
        '204': { description: 'Successfully deleted Spoken Terms collection.' },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ spoken_terms_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Edit Spoken Terms collection details',
      description:
        'Update the name of a Spoken Terms collection or merge new entries into an existing term list.',
      operationId: 'patchSpokenTerms',
      responses: {
        '200': {
          description: 'Successfully updated Spoken Terms collection.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SpokenTermsSchema)) },
          },
        },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ spoken_terms_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSpokenTermsParametersSchema)),
    validator('form', toStandardSchemaV1(PatchSpokenTermsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Retrieve Spoken Terms entries',
      description:
        'Retrieve the actual terms for a specific language from a Spoken Terms collection.',
      operationId: 'getSpokenTermsEntries',
      responses: {
        '200': {
          description: 'JSON object containing the term list entries.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpokenTermsEntriesSchema)),
              example: { lang: 'en', entries: 'DeepL\nAPI\nwebhook' },
            },
          },
        },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ spoken_terms_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ lang: Type.String({ examples: ['en'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Replace or create a term list',
      description:
        "Replace an existing term list for a language, or create a new one if it doesn't exist.",
      operationId: 'putSpokenTermsList',
      responses: {
        '200': {
          description: 'Successfully replaced or created term list.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SpokenTermsListSchema)) },
          },
        },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '404': NotFoundResponse,
        '413': PayloadTooLargeResponse,
        '415': UnsupportedMediaTypeResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ spoken_terms_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PutSpokenTermsListParametersSchema)),
    validator('form', toStandardSchemaV1(PutSpokenTermsListParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    describeRoute({
      tags: ['ManageSpokenTerms'],
      summary: 'Delete a term list',
      description: 'Delete a term list for a specific language from the Spoken Terms collection.',
      operationId: 'deleteSpokenTermsList',
      responses: {
        '204': { description: 'Successfully deleted term list.' },
        '400': BadRequestSpokenTermsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenSpokenTermsResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ spoken_terms_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ lang: Type.String({ examples: ['en'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/languages/resources',
    describeRoute({
      tags: ['MetaInformation'],
      summary: 'Retrieve Language Resources',
      operationId: 'getLanguageResources',
      description:
        "Returns all DeepL API resources and the features they support.\n\nFor each feature, the response indicates which languages must support it for the feature to be\navailable — source only (`needs_source_support`), target only (`needs_target_support`), or both.\nThis allows clients to determine feature availability for a language pair by checking the\nappropriate language's `features` object returned by `GET /v3/languages`.",
      responses: {
        '200': {
          description: 'JSON array where each item represents a DeepL API product.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.Union(
                        [
                          Type.Literal('translate_text'),
                          Type.Literal('translate_document'),
                          Type.Literal('glossary'),
                          Type.Literal('voice'),
                          Type.Literal('write'),
                          Type.Literal('style_rules'),
                          Type.Literal('translation_memory'),
                        ],
                        { description: 'The resource identifier.', examples: ['translate_text'] },
                      ),
                      features: Type.Array(
                        Type.Object({
                          name: Type.Union(
                            [
                              Type.Literal('formality'),
                              Type.Literal('style_rules'),
                              Type.Literal('tag_handling'),
                              Type.Literal('glossary'),
                              Type.Literal('writing_style'),
                              Type.Literal('tone'),
                              Type.Literal('auto_detection'),
                              Type.Literal('transcription'),
                              Type.Literal('translated_speech'),
                              Type.Literal('spoken_terms'),
                              Type.Literal('translation_memory'),
                            ],
                            {
                              description:
                                'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
                            },
                          ),
                          needs_source_support: Type.Optional(
                            Type.Boolean({
                              description:
                                'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
                            }),
                          ),
                          needs_target_support: Type.Optional(
                            Type.Boolean({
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
                ),
              ),
              example: [
                {
                  name: 'translate_text',
                  features: [
                    { name: 'formality', needs_target_support: true },
                    { name: 'style_rules', needs_target_support: true },
                    {
                      name: 'tag_handling',
                      needs_source_support: true,
                      needs_target_support: true,
                    },
                    { name: 'glossary', needs_source_support: true, needs_target_support: true },
                    { name: 'auto_detection', needs_source_support: true },
                  ],
                },
                {
                  name: 'voice',
                  features: [
                    { name: 'glossary', needs_source_support: true, needs_target_support: true },
                  ],
                },
                { name: 'style_rules', features: [] },
              ],
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/languages',
    describeRoute({
      tags: ['MetaInformation'],
      summary: 'Retrieve Languages',
      operationId: 'getLanguages',
      description:
        'Returns languages supported by the specified DeepL API resource. Each language indicates whether it can\nbe used as a source language, a target language, or both, along with the features it supports for that\nresource.',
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
                      lang: Type.String({
                        description: 'The language code (BCP 47).',
                        examples: ['de'],
                      }),
                      name: Type.String({
                        description: 'Name of the language in English.',
                        examples: ['German'],
                      }),
                      usable_as_source: Type.Boolean({
                        description:
                          'Whether this language can be used as a source language with the specified resource.',
                      }),
                      usable_as_target: Type.Boolean({
                        description:
                          'Whether this language can be used as a target language with the specified resource.',
                      }),
                      status: Type.Union(
                        [
                          Type.Literal('stable'),
                          Type.Literal('beta'),
                          Type.Literal('early_access'),
                        ],
                        {
                          description: 'Availability status of this language.',
                          examples: ['stable'],
                        },
                      ),
                      features: Type.Record(
                        Type.String(),
                        Type.Object({
                          status: Type.Union(
                            [
                              Type.Literal('stable'),
                              Type.Literal('beta'),
                              Type.Literal('early_access'),
                            ],
                            {
                              description: 'Availability status of this feature for this language.',
                            },
                          ),
                        }),
                        {
                          description:
                            'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
                          examples: [
                            {
                              formality: { status: 'stable' },
                              tag_handling: { status: 'stable' },
                              glossary: { status: 'stable' },
                            },
                          ],
                        },
                      ),
                    }),
                  ),
                ),
              ),
              examples: {
                translateTextLanguages: {
                  summary: 'Languages for text translation',
                  value: [
                    {
                      lang: 'de',
                      name: 'German',
                      usable_as_source: true,
                      usable_as_target: true,
                      status: 'stable',
                      features: {
                        formality: { status: 'stable' },
                        tag_handling: { status: 'stable' },
                        glossary: { status: 'stable' },
                      },
                    },
                    {
                      lang: 'en',
                      name: 'English',
                      usable_as_source: true,
                      usable_as_target: false,
                      status: 'stable',
                      features: {
                        tag_handling: { status: 'stable' },
                        glossary: { status: 'stable' },
                      },
                    },
                    {
                      lang: 'en-US',
                      name: 'English (American)',
                      usable_as_source: false,
                      usable_as_target: true,
                      status: 'stable',
                      features: {
                        tag_handling: { status: 'stable' },
                        glossary: { status: 'stable' },
                      },
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          resource: Type.Union([
            Type.Literal('translate_text'),
            Type.Literal('translate_document'),
            Type.Literal('glossary'),
            Type.Literal('voice'),
            Type.Literal('write'),
            Type.Literal('style_rules'),
            Type.Literal('translation_memory'),
          ]),
          include: Type.Optional(
            Type.Array(Type.Union([Type.Literal('beta'), Type.Literal('external')])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories',
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'List translation memories',
      operationId: 'listTranslationMemories',
      description:
        'Retrieve a list of translation memories associated with the authenticated account.',
      responses: {
        '200': {
          description: 'Returns a list of translation memories.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    translation_memories: Type.Optional(Type.Array(TranslationMemorySchema)),
                    total_count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of translation memories available.',
                        examples: [2],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                Basic: {
                  value: {
                    translation_memories: [
                      {
                        translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
                        name: 'Legal',
                        source_language: 'en',
                        target_languages: ['es', 'de'],
                        segment_count: 3542,
                      },
                      {
                        translation_memory_id: '855d36ab-6112-4ef5-8868-0d69bc4d826a',
                        name: 'Medical terms',
                        source_language: 'de',
                        target_languages: ['fr', 'ja', 'zh'],
                        segment_count: 23,
                      },
                    ],
                    total_count: 2,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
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
  .post(
    '/v3/translation_memories/import',
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'Import a translation memory',
      operationId: 'createTranslationMemoryImport',
      description:
        "Create a translation memory by importing a TMX file.\n\nThis endpoint does not accept the file itself. It returns a short-lived `upload_url`, and you\nupload the TMX file to that URL with a separate `PUT` request. Processing starts automatically\nonce the upload completes, so there is no third call to confirm it.\n\n1. `POST /v3/translation_memories/import` with the file's name and size. The response returns a\n   `job_id`, an `upload_url`, and the `expires_at` time after which the URL stops working.\n2. `PUT` the TMX file to `upload_url`. Do not send your `Authorization` header on this request,\n   because the URL is already signed.\n3. Poll [Retrieve an import or export job](/api-reference/translation-memory/retrieve-a-translation-memory-job)\n   until the status is `completed`. The new `translation_memory_id` is on the job result.\n\nRequires an API key with the `translation_memories:write` scope.",
      responses: {
        '202': {
          description:
            'The import job was created. Upload the file to `upload_url` before `expires_at`.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job_id: Type.String({
                      format: 'uuid',
                      description:
                        "The identifier of the import job. Use it to poll the job's status.",
                      examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
                    }),
                    upload_url: Type.String({
                      format: 'uri',
                      description:
                        'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
                      examples: [
                        'https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
                      ],
                    }),
                    expires_at: Type.String({
                      format: 'date-time',
                      description:
                        'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
                      examples: ['2026-08-06T15:34:25.223Z'],
                    }),
                  }),
                ),
              ),
              examples: {
                Basic: {
                  value: {
                    job_id: '0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
                    upload_url:
                      'https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
                    expires_at: '2026-08-06T15:34:25.223Z',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '456': {
          description:
            'You have reached the maximum number of translation memories for your account. Delete a\ntranslation memory before creating another one.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source_file: Type.Object({
            file_name: Type.String({
              maxLength: 100,
              description:
                'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
              examples: ['legal.tmx'],
            }),
            content_type: Type.Optional(
              Type.String({
                maxLength: 127,
                description:
                  'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
                examples: ['application/xml'],
                default: 'application/xml',
              }),
            ),
            content_length: Type.Integer({
              minimum: 1,
              description:
                'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
              examples: [1024],
            }),
          }),
          parameters: Type.Optional(
            Type.Object({
              display_name: Type.Optional(
                Type.String({
                  description:
                    'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                  examples: ['Legal'],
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
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'Retrieve an import or export job',
      operationId: 'getTranslationMemoryJob',
      description:
        'Retrieve the status of a translation memory import or export job.\n\nPoll this endpoint after creating a job. The `operation` field tells you which kind of job it is,\nand the single entry in `results` carries the status and, once the job finishes, its output: the\nnew `translation_memory_id` for an import, or a `download_url` for an export.\n\nRequires an API key with the `translation_memories:read` scope.',
      responses: {
        '200': {
          description: 'Returns the current state of the job.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TranslationMemoryJobSchema)),
              examples: {
                'Import awaiting upload': {
                  value: {
                    job_id: '0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
                    product: 'translation_memory',
                    operation: 'import',
                    creation_time: '2026-08-06T15:04:25.223Z',
                    updated_time: '2026-08-06T15:04:25.223Z',
                    source_file: { content_type: 'application/xml', content_length: 1024 },
                    parameters: { display_name: 'Legal' },
                    results: [
                      {
                        status: 'awaiting_input',
                        status_metadata: { required_action: 'Waiting for upload' },
                      },
                    ],
                  },
                },
                'Import completed': {
                  value: {
                    job_id: '0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
                    product: 'translation_memory',
                    operation: 'import',
                    creation_time: '2026-08-06T15:04:25.223Z',
                    updated_time: '2026-08-06T15:06:11.418Z',
                    source_file: { content_type: 'application/xml', content_length: 1024 },
                    parameters: { display_name: 'Legal' },
                    results: [
                      {
                        status: 'completed',
                        translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
                        skipped_segment_count: 12,
                      },
                    ],
                  },
                },
                'Export completed': {
                  value: {
                    job_id: '7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
                    product: 'translation_memory',
                    operation: 'export',
                    creation_time: '2026-08-06T15:04:25.223Z',
                    updated_time: '2026-08-06T15:05:02.771Z',
                    parameters: { translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994' },
                    results: [
                      {
                        status: 'completed',
                        download_url:
                          'https://assets.deepl.com/download/7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
                        expires_at: '2026-08-06T16:05:02.771Z',
                      },
                    ],
                  },
                },
                Failed: {
                  value: {
                    job_id: '0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
                    product: 'translation_memory',
                    operation: 'import',
                    creation_time: '2026-08-06T15:04:25.223Z',
                    updated_time: '2026-08-06T15:04:58.102Z',
                    source_file: { content_type: 'application/xml', content_length: 1024 },
                    parameters: { display_name: 'Legal' },
                    results: [
                      {
                        status: 'failed',
                        error: { message: 'The uploaded file is not valid TMX.' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description: 'The job could not be found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'Retrieve a translation memory',
      operationId: 'getTranslationMemory',
      description:
        'Retrieve a single translation memory by its ID, including its languages and segment count.\n\nTo read the stored segments themselves, use\n[List translation memory segments](/api-reference/translation-memory/list-translation-memory-segments).\n\nRequires an API key with the `translation_memories:read` scope.',
      responses: {
        '200': {
          description: 'Returns the translation memory.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TranslationMemorySchema)),
              examples: {
                Basic: {
                  value: {
                    translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
                    name: 'Legal',
                    source_language: 'en',
                    target_languages: ['es', 'de'],
                    segment_count: 3542,
                    creation_time: '2026-04-01T16:34:25.223Z',
                    updated_time: '2026-08-06T09:12:44.108Z',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The translation memory could not be found. This is also returned for a translation memory that\nbelongs to another account.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'Delete a translation memory',
      operationId: 'deleteTranslationMemory',
      description:
        'Delete a translation memory and all of its segments.\n\nDeletion is permanent and cannot be undone. Export the translation memory first if you need a\ncopy of its contents. Translation requests that pass the deleted `translation_memory_id` fail\nafter this call, so update your integration before deleting.\n\nRequires an API key with the `translation_memories:write` scope.',
      responses: {
        '204': {
          description: 'The translation memory was deleted. The response has no body.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The translation memory could not be found. This is also returned for a translation memory that\nbelongs to another account.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'List translation memory segments',
      operationId: 'getTranslationMemorySegments',
      description:
        'List the segments stored in a translation memory, one page at a time. Each entry is a source\nsegment with its translations in every target language.\n\nThis endpoint uses cursor-based pagination rather than the numbered pages used by\n[List translation memories](/api-reference/translation-memory/list-translation-memories). Omit\n`page_cursor` on your first call, then pass the `next_page_cursor` from each response to get the\nfollowing page. When a response has no `next_page_cursor`, you have reached the last page.\n\nRequires an API key with the `translation_memories:read` scope.',
      responses: {
        '200': {
          description: 'Returns a page of segments.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    segments: Type.Array(TranslationMemorySegmentSchema, {
                      description: 'The segments on this page.',
                    }),
                    segment_count: Type.Integer({
                      description:
                        'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
                      examples: [3542],
                    }),
                    next_page_cursor: Type.Optional(
                      Type.String({
                        description:
                          'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
                        examples: ['eyJvZmZzZXQiOjUwfQ'],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                Basic: {
                  value: {
                    segments: [
                      {
                        source_segment_id: '4f1c2d3e-8a9b-4c5d-9e6f-7a8b9c0d1e2f',
                        source_text: 'This agreement is governed by the laws of Germany.',
                        creation_time: '2026-04-01T16:34:25.223Z',
                        updated_time: '2026-04-01T16:34:25.223Z',
                        last_used_time: '2026-08-05T11:02:18.771Z',
                        targets: [
                          {
                            target_segment_id: '9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d',
                            target_language: 'de',
                            target_text:
                              'Dieser Vertrag unterliegt dem Recht der Bundesrepublik Deutschland.',
                            creation_time: '2026-04-01T16:34:25.223Z',
                            updated_time: '2026-04-01T16:34:25.223Z',
                            last_used_time: '2026-08-05T11:02:18.771Z',
                          },
                          {
                            target_segment_id: '2c3d4e5f-6a7b-4c8d-9e0f-1a2b3c4d5e6f',
                            target_language: 'es',
                            target_text: 'Este contrato se rige por las leyes de Alemania.',
                            creation_time: '2026-04-01T16:34:25.223Z',
                            updated_time: '2026-04-01T16:34:25.223Z',
                            last_used_time: '2026-07-22T08:41:05.330Z',
                          },
                        ],
                      },
                    ],
                    segment_count: 3542,
                    next_page_cursor: 'eyJvZmZzZXQiOjUwfQ',
                  },
                },
                'Last page': {
                  value: {
                    segments: [
                      {
                        source_segment_id: '7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d',
                        source_text: 'Termination requires 30 days written notice.',
                        creation_time: '2026-04-01T16:34:25.223Z',
                        updated_time: '2026-04-01T16:34:25.223Z',
                        last_used_time: '2026-08-01T14:20:09.512Z',
                        targets: [
                          {
                            target_segment_id: '0d1e2f3a-4b5c-4d6e-8f7a-8b9c0d1e2f3a',
                            target_language: 'de',
                            target_text:
                              'Die Kündigung erfordert eine schriftliche Frist von 30 Tagen.',
                            creation_time: '2026-04-01T16:34:25.223Z',
                            updated_time: '2026-04-01T16:34:25.223Z',
                            last_used_time: '2026-08-01T14:20:09.512Z',
                          },
                        ],
                      },
                    ],
                    segment_count: 3542,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The translation memory could not be found. This is also returned for a translation memory that\nbelongs to another account.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_cursor: Type.Optional(Type.String()),
          filter_text: Type.Optional(Type.String({ minLength: 2 })),
          filter_case_sensitive: Type.Optional(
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
    '/v3/translation_memories/:translation_memory_id/export',
    describeRoute({
      tags: ['TranslationMemories'],
      summary: 'Export a translation memory',
      operationId: 'createTranslationMemoryExport',
      description:
        'Export a translation memory as a TMX file.\n\nThe export runs as a background job. Poll\n[Retrieve an import or export job](/api-reference/translation-memory/retrieve-a-translation-memory-job)\nuntil the status is `completed`, then download the file from the `download_url` on the job result.\nThat URL is short-lived, so download the file rather than storing the link.\n\nIf a recent export of the same translation memory is still available, DeepL reuses it and returns\n`200 OK` with that job instead of starting a new one. Handle both `200` and `202` as success. If a\ndifferent export of the same translation memory is still running, the request returns\n`409 Conflict`.\n\nRequires an API key with the `translation_memories:read` scope.',
      responses: {
        '200': {
          description:
            'An existing export was reused. Poll the returned `job_id` for the download URL.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTranslationMemoryExportSchema)),
              examples: {
                Basic: {
                  value: {
                    job_id: '7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
                    parameters: { translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994' },
                  },
                },
              },
            },
          },
        },
        '202': {
          description:
            'The export job was created. Poll the returned `job_id` for the download URL.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTranslationMemoryExportSchema)),
              examples: {
                Basic: {
                  value: {
                    job_id: '7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
                    parameters: { translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994' },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The translation memory could not be found. This is also returned for a translation memory that\nbelongs to another account.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '409': {
          description:
            'An export of this translation memory is already in progress. Poll that job instead of starting\nanother export.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ translation_memory_id: TranslationMemoryIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles',
    describeRoute({
      tags: ['ManageStyleProfiles'],
      summary: 'List style profiles',
      operationId: 'listStyleProfiles',
      description:
        'Retrieve a list of style profiles available to the authenticated account, newest first.\n\nThe list includes style profiles that have been shared with the account.\n\nRequires an API key with the `style_profiles:read` scope.',
      responses: {
        '200': {
          description: 'Returns a list of style profiles.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    style_profiles: Type.Optional(Type.Array(StyleProfileSchema)),
                    total_count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of style profiles available to the account.',
                        examples: [2],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                Basic: {
                  value: {
                    style_profiles: [
                      {
                        style_profile_id: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
                        name: 'Legal, German',
                        description: 'Contract wording for the German market.',
                        industry: 'Legal',
                        glossary_ids: ['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81'],
                        style_rule_ids: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
                        translation_memory_ids: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
                        glossary_priority_order_enabled: true,
                        creation_time: '2026-04-01T16:34:25.223Z',
                        updated_time: '2026-08-06T09:12:44.108Z',
                      },
                      {
                        style_profile_id: 'c58e2a71-90b4-4d6f-a2e3-71d5c8b4f902',
                        name: 'Marketing, Japanese',
                        glossary_ids: [],
                        style_rule_ids: [],
                        translation_memory_ids: [],
                        glossary_priority_order_enabled: false,
                        creation_time: '2026-07-14T11:02:09.640Z',
                        updated_time: '2026-07-14T11:02:09.640Z',
                      },
                    ],
                    total_count: 2,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
  .post(
    '/v3/style_profiles',
    describeRoute({
      tags: ['ManageStyleProfiles'],
      summary: 'Create a style profile',
      operationId: 'createStyleProfile',
      description:
        'Create a style profile. Only `name` is required.\n\nIf any of the component IDs cannot be used, the request fails and no style profile is created.\n\nRequires an API key with the `style_profiles:write` scope.',
      responses: {
        '201': {
          description: 'Returns the created style profile.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StyleProfileSchema)),
              examples: {
                Basic: {
                  value: {
                    style_profile_id: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
                    name: 'Legal, German',
                    description: 'Contract wording for the German market.',
                    industry: 'Legal',
                    glossary_ids: ['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81'],
                    style_rule_ids: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
                    translation_memory_ids: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
                    glossary_priority_order_enabled: true,
                    creation_time: '2026-04-01T16:34:25.223Z',
                    updated_time: '2026-04-01T16:34:25.223Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'The request was rejected and no style profile was created. This is returned for a malformed\nrequest body, for a missing or empty `name`, for a value that is longer than the field allows,\nand for a component ID that is not a valid UUID or that names a component your account cannot\naccess. The message names the list that contains the bad ID.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                UnusableComponentId: {
                  summary: 'Unusable component ID',
                  value: {
                    message:
                      "Bad request. Reason: One or more glossary ids do not exist or are not accessible. Check 'glossary_ids'.",
                  },
                },
                EmptyName: {
                  summary: 'Empty name',
                  value: { message: 'Bad request. Reason: The Name field is required.' },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description:
            'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header.\nThis error is also returned when the API key is scoped but does not include the\n`style_profiles:write` scope, and when your plan does not include creating style profiles.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '456': {
          description:
            'You have reached the maximum number of style profiles for your account. Delete a style profile\nbefore creating another one.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: { message: 'Quota exceeded' },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description:
              'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
            examples: ['Legal, German'],
          }),
          description: Type.Optional(
            Type.String({
              description:
                'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
              examples: ['Contract wording for the German market.'],
            }),
          ),
          industry: Type.Optional(
            Type.String({
              description:
                'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
              examples: ['Legal'],
            }),
          ),
          glossary_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
              examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
            }),
          ),
          style_rule_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
              examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
            }),
          ),
          translation_memory_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
              examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
            }),
          ),
          glossary_priority_order_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
              examples: [true],
              default: false,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    describeRoute({
      tags: ['ManageStyleProfiles'],
      summary: 'Retrieve a style profile',
      operationId: 'getStyleProfile',
      description:
        'Retrieve a single style profile by its ID, including the components it links and its timestamps.\n\nRequires an API key with the `style_profiles:read` scope.',
      responses: {
        '200': {
          description: 'Returns the style profile.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StyleProfileSchema)),
              examples: {
                Basic: {
                  value: {
                    style_profile_id: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
                    name: 'Legal, German',
                    description: 'Contract wording for the German market.',
                    industry: 'Legal',
                    glossary_ids: ['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81'],
                    style_rule_ids: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
                    translation_memory_ids: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
                    glossary_priority_order_enabled: true,
                    creation_time: '2026-04-01T16:34:25.223Z',
                    updated_time: '2026-08-06T09:12:44.108Z',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The style profile could not be found. This is also returned for a style profile your account\ncannot access.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_profile_id: StyleProfileIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    describeRoute({
      tags: ['ManageStyleProfiles'],
      summary: 'Delete a style profile',
      operationId: 'deleteStyleProfile',
      description:
        'Delete a style profile. Only the account that owns a style profile can delete it. A style profile\nthat was shared with your account returns `404 Not Found`.\n\nThe glossaries, style rule lists and translation memories the style profile links are not deleted.\nTranslation requests that pass the deleted `style_profile_id` fail after this call, so update your\nintegration before deleting.\n\nRequires an API key with the `style_profiles:write` scope.',
      responses: {
        '204': {
          description: 'The style profile was deleted. The response has no body.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The style profile could not be found. This is also returned for a style profile that was\nshared with your account, because only the owner can delete it.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_profile_id: StyleProfileIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    describeRoute({
      tags: ['ManageStyleProfiles'],
      summary: 'Update a style profile',
      operationId: 'updateStyleProfile',
      description:
        'Update a style profile you own or that was shared with you for editing. Fields you leave out of the\nrequest body are not changed.\n\nA component list you send replaces the linked list in full. To add a glossary to a style profile\nthat already links two, send all three IDs. To unlink all components in a list, send an empty\nlist.\n\nRequires an API key with the `style_profiles:write` scope.',
      responses: {
        '200': {
          description: 'Returns the updated style profile.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StyleProfileSchema)),
              examples: {
                Basic: {
                  value: {
                    style_profile_id: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
                    name: 'Legal, German (2026)',
                    description: 'Contract wording for the German market.',
                    industry: 'Legal',
                    glossary_ids: [
                      '4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81',
                      '7b2f6d84-3c15-4e90-8a72-d5e1490bc637',
                    ],
                    style_rule_ids: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
                    translation_memory_ids: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
                    glossary_priority_order_enabled: true,
                    creation_time: '2026-04-01T16:34:25.223Z',
                    updated_time: '2026-08-20T13:47:51.902Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'The request was rejected and the style profile was not changed. This is returned for a\nmalformed request body, for an empty `name`, for a value that is longer than the field allows,\nand for a component ID that is not a valid UUID or that names a component your account cannot\naccess. The message names the list that contains the bad ID.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                UnusableComponentId: {
                  summary: 'Unusable component ID',
                  value: {
                    message:
                      "Bad request. Reason: One or more translation memory ids do not exist or are not accessible. Check 'translation_memory_ids'.",
                  },
                },
                EmptyName: {
                  summary: 'Empty name',
                  value: {
                    message:
                      "Bad request. Reason: The field Name must be a string or array type with a minimum length of '1'.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': {
          description:
            'The style profile could not be found. This is also returned for a style profile your account\ncan view but not edit.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_profile_id: StyleProfileIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
              examples: ['Legal, German (2026)'],
            }),
          ),
          description: Type.Optional(
            Type.String({
              description:
                'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
              examples: ['Contract wording for the German market, 2026 revision.'],
            }),
          ),
          industry: Type.Optional(
            Type.String({
              description:
                'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
              examples: ['Legal'],
            }),
          ),
          glossary_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
              examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
            }),
          ),
          style_rule_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
              examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
            }),
          ),
          translation_memory_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
              examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
            }),
          ),
          glossary_priority_order_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
              examples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules',
    describeRoute({
      summary: 'Retrieve style rule lists',
      operationId: 'getStyleRuleLists',
      description:
        "List the style rule lists in your account. Results are paginated. Set `detailed` to\ninclude each list's configured rules and custom instructions.",
      responses: {
        '200': {
          description: 'JSON object containing the style rule lists.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ style_rules: Type.Optional(Type.Array(StyleRuleListSchema)) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 25,
                () => 'must be <= 25',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          detailed: Type.Optional(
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
    '/v3/style_rules',
    describeRoute({
      summary: 'Create a style rule list',
      operationId: 'createStyleRuleList',
      description:
        'Create a style rule list for a single language, optionally with its configured rules\nand custom instructions. The `language` can be a root code such as `de` or a variant\ncode such as `de-CH`. Use the returned `style_id` with the translation endpoints\nto apply the list.',
      responses: {
        '201': {
          description: 'Style rule list created successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StyleRuleListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: StyleRuleNameSchema,
          language: StyleRuleLanguageSchema,
          configured_rules: Type.Optional(ConfiguredRulesSchema),
          custom_instructions: Type.Optional(
            Type.Array(
              Type.Object({
                label: Type.String({ description: 'Label for the custom instruction' }),
                prompt: Type.String({ maxLength: 300, description: 'Instruction text' }),
                source_language: Type.Optional(
                  Type.String({ description: 'Optional source language code' }),
                ),
              }),
              { maxItems: 200, description: 'Array of custom instruction objects' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id',
    describeRoute({
      summary: 'Get a style rule list',
      operationId: 'getStyleRuleList',
      description:
        'Retrieve a single style rule list, including its configured rules and custom instructions.',
      responses: {
        '200': {
          description: 'Style rule list details',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StyleRuleListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id',
    describeRoute({
      summary: 'Delete a style rule list',
      operationId: 'deleteStyleRuleList',
      description:
        'Delete a style rule list and its custom instructions. Requests that reference the\ndeleted `style_id` fail afterwards.',
      responses: {
        '204': {
          description: 'Style rule list deleted successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/style_rules/:style_id',
    describeRoute({
      summary: "Update a style rule list's name",
      operationId: 'updateStyleRuleList',
      description:
        'Rename a style rule list. This does not change its configured rules or custom instructions.',
      responses: {
        '200': {
          description: 'Style rule list updated successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StyleRuleListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ name: Type.Optional(StyleRuleNameSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    describeRoute({
      summary: 'Replace configured rules for a style rule list',
      operationId: 'updateStyleRuleConfiguredRules',
      description:
        'Replace the full set of configured rules on a style rule list. Rules not included in\nthe request are removed, so send the complete set you want to keep.',
      responses: {
        '200': {
          description: 'Configured rules updated successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StyleRuleListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConfiguredRulesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    describeRoute({
      summary: 'Create a custom instruction',
      operationId: 'createCustomInstruction',
      description:
        'Add a custom instruction to a style rule list to express a style preference that the\npredefined rules do not cover. Instructions apply to text in the given source language.',
      responses: {
        '201': {
          description: 'Custom instruction created successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomInstructionSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          label: Type.String({ maxLength: 100, description: 'Label for the custom instruction' }),
          prompt: Type.String({ maxLength: 300, description: 'Instruction text' }),
          source_language: Type.Optional(
            Type.String({ description: 'Optional source language code' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    describeRoute({
      summary: 'Get a custom instruction',
      operationId: 'getCustomInstruction',
      description: 'Retrieve a single custom instruction from a style rule list.',
      responses: {
        '200': {
          description: 'Custom instruction details',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomInstructionSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ style_id: Type.String(), instruction_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    describeRoute({
      summary: 'Replace a custom instruction',
      operationId: 'updateCustomInstruction',
      description:
        'Replace a custom instruction. Send every field you want to keep, because omitted\nfields are overwritten.',
      responses: {
        '200': {
          description: 'Custom instruction updated successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomInstructionSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ style_id: Type.String(), instruction_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          label: Type.String({
            maxLength: 100,
            description: 'Updated label for the custom instruction',
          }),
          prompt: Type.String({ maxLength: 300, description: 'Updated instruction text' }),
          source_language: Type.Optional(
            Type.String({ description: 'Optional source language code' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    describeRoute({
      summary: 'Delete a custom instruction',
      operationId: 'deleteCustomInstruction',
      description:
        'Delete a custom instruction from a style rule list. The rest of the list is unchanged.',
      responses: {
        '204': {
          description: 'Custom instruction deleted successfully',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenScopedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ style_id: Type.String(), instruction_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/voice/realtime',
    describeRoute({
      tags: ['VoiceAPI'],
      summary: 'Request Reconnection',
      operationId: 'requestReconnection',
      description:
        'Exchange a session token for a fresh WebSocket URL and token so a client can rejoin a\nvoice session after the connection drops. Session options are carried over from the\noriginal session.',
      responses: {
        '200': {
          description: 'Successfully obtained streaming URL and reconnection token.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VoiceStreamingResponseSchema)),
              example: {
                streaming_url: 'wss://api.deepl.com/v3/voice/realtime/connect',
                token: 'VGhpcyBpcyBhIGZha2UgdG9rZW4K',
                session_id: '4f911080-cfe2-41d4-8269-0e6ec15a0354',
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ auth_header: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/voice/realtime',
    describeRoute({
      tags: ['VoiceAPI'],
      summary: 'Get Streaming URL',
      operationId: 'getVoiceStreamingUrl',
      description:
        'Create a real-time voice session and return the WebSocket URL and ephemeral token used\nto stream audio. Session options such as languages, message format, and media types are\nfixed at creation time. Invalid options are rejected with HTTP 400 before a session is\ncreated.',
      responses: {
        '200': {
          description: 'Successfully obtained streaming URL and token.',
          headers: { 'X-Trace-ID': { $ref: '#/components/headers/X-Trace-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VoiceStreamingResponseSchema)),
              example: {
                streaming_url: 'wss://api.deepl.com/v3/voice/realtime/connect',
                token: 'VGhpcyBpcyBhIGZha2UgdG9rZW4K',
                session_id: '4f911080-cfe2-41d4-8269-0e6ec15a0354',
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '456': QuotaExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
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
          message_format: Type.Optional(VoiceMessageFormatSchema),
          source_media_content_type: VoiceSourceMediaContentTypeSchema,
          source_language: Type.Optional(VoiceSourceLanguageSchema),
          source_language_mode: Type.Optional(VoiceSourceLanguageModeSchema),
          target_languages: Type.Optional(VoiceTargetLanguagesSchema),
          target_media_languages: Type.Optional(VoiceTargetMediaLanguagesSchema),
          target_media_content_type: Type.Optional(VoiceTargetMediaContentTypeSchema),
          target_media_voice: Type.Optional(VoiceTargetMediaVoiceSchema),
          spoken_terms_id: Type.Optional(SpokenTermsIdSchema),
          glossary_id: Type.Optional(
            Type.String({
              description:
                'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
              examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Type.Optional(
            Type.Array(Type.String({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }), {
              description:
                "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
            }),
          ),
          formality: Type.Optional(VoiceFormalitySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
