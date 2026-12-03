import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(AdminCreateCorpusResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminCreateCorpusRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AdminDeleteCorpusResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminDeleteCorpusRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(VectaraDeleteDocumentResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VectaraDeleteDocumentRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(VectaraIndexDocumentResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VectaraIndexDocumentRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AdminListCorporaResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminListCorporaRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ServingBatchQueryResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['QueryService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AdminResetCorpusResponseSchema)),
            },
          },
          description: 'A successful response.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminResetCorpusRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(GooglerpcStatusSchema),
                    result: Schema.optionalKey(ServingResponseSetSchema),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response.(streaming responses)',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GooglerpcStatusSchema)),
            },
          },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['QueryService'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'customer-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServingBatchQueryRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    response: Schema.optionalKey(
                      Schema.Struct({
                        quotaConsumed: Schema.optionalKey(
                          Schema.Struct({
                            numChars: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of characters Vectara indexed from the file uploaded.',
                              }),
                            ),
                            numMetadataChars: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The number of metadata characters Vectara indexed from the file uploaded.',
                              }),
                            ),
                          }),
                        ),
                        status: Schema.optionalKey(Schema.Struct({})),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    httpCode: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Returned HTTP code',
                      }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          c: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          o: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          d: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doc_metadata: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON string of any additional metadata you want attached to the file.',
            }),
          ),
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'The file to be indexed into Vectara.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
