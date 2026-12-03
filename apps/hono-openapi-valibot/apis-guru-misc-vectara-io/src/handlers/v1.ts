import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(AdminCreateCorpusResponseSchema) } },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AdminCreateCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-corpus',
    describeRoute({
      description: 'Delete Corpus',
      operationId: 'DeleteCorpus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminDeleteCorpusResponseSchema) } },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AdminDeleteCorpusRequestSchema),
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
            'application/json': { schema: resolver(VectaraDeleteDocumentResponseSchema) },
          },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', VectaraDeleteDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/index',
    describeRoute({
      description: 'Index',
      operationId: 'Index',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VectaraIndexDocumentResponseSchema) } },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['IndexService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', VectaraIndexDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/list-corpora',
    describeRoute({
      description: 'List Corpora',
      operationId: 'ListCorpora',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminListCorporaResponseSchema) } },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AdminListCorporaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query',
    describeRoute({
      description: 'Query',
      operationId: 'Query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServingBatchQueryResponseSchema) } },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['QueryService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ServingBatchQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reset-corpus',
    describeRoute({
      description: 'Reset Corpus',
      operationId: 'ResetCorpus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminResetCorpusResponseSchema) } },
          description: 'A successful response.',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      tags: ['AdminService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AdminResetCorpusRequestSchema),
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
                v.partial(
                  v.object({ error: GooglerpcStatusSchema, result: ServingResponseSetSchema }),
                ),
              ),
            },
          },
          description: 'A successful response.(streaming responses)',
        },
        default: {
          content: { 'application/json': { schema: resolver(GooglerpcStatusSchema) } },
          description: 'An unexpected error response.',
        },
      },
      security: [{ ApiKeyAuth: [] }, { oAuth: [] }],
      tags: ['QueryService'],
    }),
    validator(
      'header',
      v.object({
        'customer-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ServingBatchQueryRequestSchema),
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
                v.partial(
                  v.object({
                    response: v.partial(
                      v.object({
                        quotaConsumed: v.partial(
                          v.object({
                            numChars: v.pipe(
                              v.string(),
                              v.description(
                                'The number of characters Vectara indexed from the file uploaded.',
                              ),
                            ),
                            numMetadataChars: v.pipe(
                              v.string(),
                              v.description(
                                'The number of metadata characters Vectara indexed from the file uploaded.',
                              ),
                            ),
                          }),
                        ),
                        status: v.object({}),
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
                v.partial(
                  v.object({
                    httpCode: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Returned HTTP code'),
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
      v.object({
        c: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        o: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        d: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          doc_metadata: v.pipe(
            v.string(),
            v.description(
              'A JSON string of any additional metadata you want attached to the file.',
            ),
          ),
          file: v.pipe(v.file(), v.description('The file to be indexed into Vectara.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
