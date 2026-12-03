import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ContinuousProjectDocumentSchema,
  DocumentListSchema,
  DocumentSubjectsSchema,
  ErrorSchema,
  ListOrderTypeSchema,
  OperationStatusSchema,
  ProgressSchema,
  RegeneratePreviewResponseSchema,
  UseAsDraftPayloadSchema,
  UseAsRegularPayloadSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    describeRoute({
      description:
        'View a list of files and documents that you have translations for. This endpoint lets you view your MotaWord account as a multilingual translated file repository, without needing to go through your projects to interact with files in them.',
      operationId: 'getDocuments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocumentListSchema) } },
          description: 'Document list',
        },
      },
      summary: 'View your documents',
      tags: ['Document'],
    }),
    validator(
      'query',
      type({
        'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'type_filter?':
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        'language_code?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
        'order_type?': ListOrderTypeSchema,
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/subjects',
    describeRoute({
      description: 'Get a list of subjects of projects',
      operationId: 'getAllDocumentSubjects',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DocumentSubjectsSchema).array()) },
          },
          description: 'List of subjects of all projects.',
        },
      },
      summary: 'Get a list of subjects of projects',
      tags: ['Document'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId',
    describeRoute({
      description: 'View a single document from your MotaWord account with its translation info.',
      operationId: 'getDocument',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContinuousProjectDocumentSchema) } },
          description: 'Document',
        },
      },
      summary: 'View a single document',
      tags: ['Document'],
    }),
    validator('param', type({ documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId/progress',
    describeRoute({
      description:
        'View the translation or proofreading progress of a document in your account. You can also track the progress of a document under the project that it was ordered with.',
      operationId: 'getDocumentProgress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProgressSchema) } },
          description: 'Progress information',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'DocumentNotFound',
        },
      },
      summary: 'View a document translation progress',
      tags: ['Document'],
    }),
    validator(
      'param',
      type({
        documentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/regenerate_preview',
    describeRoute({
      description: 'Regenerate preview and return preview URL for given file',
      operationId: 'regeneratePreview',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegeneratePreviewResponseSchema) } },
          description: 'RegeneratePreviewResponse',
        },
      },
      summary: 'Regenerate preview and return preview URL for given file',
      tags: ['Document'],
    }),
    validator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId/similars',
    describeRoute({
      description:
        'Find documents similar to this document. Optionally, include translation information.',
      operationId: 'getSimilarDocuments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocumentListSchema) } },
          description: 'Document list',
        },
      },
      summary: 'Find documents similar to this document.',
      tags: ['Document'],
    }),
    validator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_draft',
    describeRoute({
      description:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      operationId: 'useAsDraft',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Operation status',
        },
      },
      summary:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      tags: ['Document'],
    }),
    validator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UseAsDraftPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_regular',
    describeRoute({
      description: 'Use the translation of the given manual document as a regular file.',
      operationId: 'useAsRegular',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Operation status',
        },
      },
      summary: 'Use the translation of the given manual document as a regular file.',
      tags: ['Document'],
    }),
    validator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UseAsRegularPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
