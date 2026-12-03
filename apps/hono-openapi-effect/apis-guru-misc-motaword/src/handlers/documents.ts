import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentListSchema)) },
          },
          description: 'Document list',
        },
      },
      summary: 'View your documents',
      tags: ['Document'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          type_filter: Schema.Literals([
            'ALL',
            'TEXT_DOCUMENTS',
            'PRESENTATIONS',
            'SPREADSHEETS',
            'PDFS',
            'IMAGES',
            'SUBTITLES',
            'DESIGNS',
            'LOCALIZATION',
            'WEB',
            'STYLE_GUIDES',
            'GLOSSARIES',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          language_code: Schema.optionalKey(Schema.String),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          order_by: Schema.Literals(['id', 'updated_at', 'created_at', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
          ),
          order_type: ListOrderTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          'with[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['preview', 'editors']))),
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DocumentSubjectsSchema))),
            },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema)),
            },
          },
          description: 'Document',
        },
      },
      summary: 'View a single document',
      tags: ['Document'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProgressSchema)) },
          },
          description: 'Progress information',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'DocumentNotFound',
        },
      },
      summary: 'View a document translation progress',
      tags: ['Document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegeneratePreviewResponseSchema)),
            },
          },
          description: 'RegeneratePreviewResponse',
        },
      },
      summary: 'Regenerate preview and return preview URL for given file',
      tags: ['Document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentListSchema)) },
          },
          description: 'Document list',
        },
      },
      summary: 'Find documents similar to this document.',
      tags: ['Document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
          'with[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['preview', 'editors']))),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation status',
        },
      },
      summary:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      tags: ['Document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UseAsDraftPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_regular',
    describeRoute({
      description: 'Use the translation of the given manual document as a regular file.',
      operationId: 'useAsRegular',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation status',
        },
      },
      summary: 'Use the translation of the given manual document as a regular file.',
      tags: ['Document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UseAsRegularPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
