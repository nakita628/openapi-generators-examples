import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', AdminCreateCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-corpus',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', AdminDeleteCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/delete-doc',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', VectaraDeleteDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/index',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', VectaraIndexDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/list-corpora',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', AdminListCorporaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ServingBatchQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reset-corpus',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', AdminResetCorpusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream-query',
    sValidator(
      'header',
      type({
        'customer-id': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ServingBatchQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/upload',
    sValidator(
      'query',
      type({
        c: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        o: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'doc_metadata?': type('string').describe(
          'A JSON string of any additional metadata you want attached to the file.',
        ),
        'file?': type('File').describe('The file to be indexed into Vectara.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
