import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AdminCreateCorpusRequestSchema,
  AdminDeleteCorpusRequestSchema,
  AdminListCorporaRequestSchema,
  AdminResetCorpusRequestSchema,
  ServingBatchQueryRequestSchema,
  VectaraDeleteDocumentRequestSchema,
  VectaraIndexDocumentRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/create-corpus',
    sValidator(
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
    sValidator('json', AdminCreateCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-corpus',
    sValidator(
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
    sValidator('json', AdminDeleteCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-doc',
    sValidator(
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
    sValidator('json', VectaraDeleteDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/index',
    sValidator(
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
    sValidator('json', VectaraIndexDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/list-corpora',
    sValidator(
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
    sValidator('json', AdminListCorporaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query',
    sValidator(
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
    sValidator('json', ServingBatchQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reset-corpus',
    sValidator(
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
    sValidator('json', AdminResetCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream-query',
    sValidator(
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
    sValidator('json', ServingBatchQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/upload',
    sValidator(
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
    sValidator(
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
