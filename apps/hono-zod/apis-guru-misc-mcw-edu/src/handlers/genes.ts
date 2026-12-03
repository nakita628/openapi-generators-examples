import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../components'

export const genesHandler = new Hono()
  .get(
    '/genes/affyId/:affyId/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        affyId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/alias/:aliasSymbol/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        aliasSymbol: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/allele/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/genes/annotation', sValidator('json', AnnotatedGeneRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/genes/annotation/:accId', sValidator('param', z.object({ accId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/genes/annotation/:accId/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/keyword/:keyword/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        keyword: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/map/:mapKey',
    sValidator(
      'param',
      z.object({
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/mapped/:chr/:start/:stop/:mapKey',
    sValidator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/genes/orthologs', sValidator('json', OrthologRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/genes/orthologs/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/region/:chr/:start/:stop/:mapKey',
    sValidator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/species/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:chr/:start/:stop/:mapKey',
    sValidator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:symbol/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        symbol: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
