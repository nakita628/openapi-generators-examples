import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
          description: 'Document list',
        },
      },
      summary: 'View your documents',
      tags: ['Document'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          recent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          type_filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('TEXT_DOCUMENTS'),
                Type.Literal('PRESENTATIONS'),
                Type.Literal('SPREADSHEETS'),
                Type.Literal('PDFS'),
                Type.Literal('IMAGES'),
                Type.Literal('SUBTITLES'),
                Type.Literal('DESIGNS'),
                Type.Literal('LOCALIZATION'),
                Type.Literal('WEB'),
                Type.Literal('STYLE_GUIDES'),
                Type.Literal('GLOSSARIES'),
              ],
              { default: 'ALL' },
            ),
          ),
          language_code: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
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
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('id'),
                Type.Literal('updated_at'),
                Type.Literal('created_at'),
                Type.Literal('name'),
              ],
              { default: 'updated_at' },
            ),
          ),
          order_type: Type.Optional(Type.Intersect([ListOrderTypeSchema], { default: 'desc' })),
          'with[]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('editors')])),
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
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentSubjectsSchema))),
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
              schema: resolver(toStandardSchemaV1(ContinuousProjectDocumentSchema)),
            },
          },
          description: 'Document',
        },
      },
      summary: 'View a single document',
      tags: ['Document'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ documentId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProgressSchema)) } },
          description: 'Progress information',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'DocumentNotFound',
        },
      },
      summary: 'View a document translation progress',
      tags: ['Document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(RegeneratePreviewResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          documentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
          description: 'Document list',
        },
      },
      summary: 'Find documents similar to this document.',
      tags: ['Document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'with[]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('editors')])),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          documentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UseAsDraftPayloadSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Operation status',
        },
      },
      summary: 'Use the translation of the given manual document as a regular file.',
      tags: ['Document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UseAsRegularPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
