import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AdminCreateCorpusRequestSchema,
  AdminCreateCorpusResponseSchema,
  AdminDeleteCorpusRequestSchema,
  AdminDeleteCorpusResponseSchema,
  AdminListCorporaRequestSchema,
  AdminListCorporaResponseSchema,
  AdminResetCorpusRequestSchema,
  AdminResetCorpusResponseSchema,
  GooglerpcStatusSchema,
  ServingBatchQueryRequestSchema,
  ServingBatchQueryResponseSchema,
  ServingResponseSetSchema,
  VectaraDeleteDocumentRequestSchema,
  VectaraDeleteDocumentResponseSchema,
  VectaraIndexDocumentRequestSchema,
  VectaraIndexDocumentResponseSchema,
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

export const v1Handler = new Hono()
  .post(
    '/v1/create-corpus',
    describeRoute({
      description: 'Create Corpus',
      operationId: 'CreateCorpus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminCreateCorpusResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(AdminCreateCorpusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-corpus',
    describeRoute({
      description: 'Delete Corpus',
      operationId: 'DeleteCorpus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminDeleteCorpusResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(AdminDeleteCorpusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-doc',
    describeRoute({
      description: 'Delete',
      operationId: 'Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VectaraDeleteDocumentResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(VectaraDeleteDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/index',
    describeRoute({
      description: 'Index',
      operationId: 'Index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VectaraIndexDocumentResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(VectaraIndexDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/list-corpora',
    describeRoute({
      description: 'List Corpora',
      operationId: 'ListCorpora',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminListCorporaResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(AdminListCorporaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query',
    describeRoute({
      description: 'Query',
      operationId: 'Query',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServingBatchQueryResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['QueryService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(ServingBatchQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reset-corpus',
    describeRoute({
      description: 'Reset Corpus',
      operationId: 'ResetCorpus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdminResetCorpusResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(AdminResetCorpusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream-query',
    describeRoute({
      description: 'Stream Query',
      operationId: 'StreamQuery',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(GooglerpcStatusSchema),
                    result: Type.Optional(ServingResponseSetSchema),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response.(streaming responses)',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GooglerpcStatusSchema)) },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['QueryService'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'customer-id': Codec(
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
    validator('json', toStandardSchemaV1(ServingBatchQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/upload',
    describeRoute({
      description: 'File Upload',
      operationId: 'FileUpload',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    response: Type.Optional(
                      Type.Object({
                        quotaConsumed: Type.Optional(
                          Type.Object({
                            numChars: Type.Optional(
                              Type.String({
                                description:
                                  'The number of characters Vectara indexed from the file uploaded.',
                              }),
                            ),
                            numMetadataChars: Type.Optional(
                              Type.String({
                                description:
                                  'The number of metadata characters Vectara indexed from the file uploaded.',
                              }),
                            ),
                          }),
                        ),
                        status: Type.Optional(Type.Object({})),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    httpCode: Type.Optional(Type.Integer({ description: 'Returned HTTP code' })),
                  }),
                ),
              ),
            },
          },
          description:
            'An invalid request was sent.  e.g. one or more parameters was missing, or the corpus does not exist.',
        },
        '401': { description: 'The request was not authenticated' },
        '403': { description: 'The caller is not authorized to add documents to the corpus' },
        '409': {
          description:
            'A document already exists in the corpus with the same document ID, yet the contents of the indexed document are different than the file being uploaded.\nSince the indexer is idempotent, the same document (identified by the document ID) can be uploaded multiple times.\nThe indexer does not support updates yet, so an error is returned when a different document is uploaded for the same document ID\nNote that when a raw file is uploaded, the file name is used as the document ID.',
        },
        '507': {
          description:
            'There is no more indexing quota left for the corpus or customer to index more documents.  Upgrade your account, add a credit card, or contact sales.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          c: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          o: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          d: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          doc_metadata: Type.Optional(
            Type.String({
              description:
                'A JSON string of any additional metadata you want attached to the file.',
            }),
          ),
          file: Type.Optional(Type.String({ description: 'The file to be indexed into Vectara.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
