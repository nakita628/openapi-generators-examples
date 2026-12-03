import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        'customer-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        c: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        o: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        d: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        doc_metadata: z
          .string()
          .meta({
            description: 'A JSON string of any additional metadata you want attached to the file.',
          })
          .exactOptional(),
        file: z
          .file()
          .meta({ description: 'The file to be indexed into Vectara.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
