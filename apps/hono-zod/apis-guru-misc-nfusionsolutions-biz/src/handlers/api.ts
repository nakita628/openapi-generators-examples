import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/Currencies/history',
    sValidator(
      'query',
      z.object({
        pairs: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/history/supported',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/rate',
    sValidator(
      'query',
      z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/rate/supported',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/summary',
    sValidator(
      'query',
      z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/summary/supported',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/history',
    sValidator(
      'query',
      z.object({
        metals: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        historicalfx: z.stringbool().exactOptional(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/summary',
    sValidator(
      'query',
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/supported',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/history',
    sValidator(
      'query',
      z.object({
        metals: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        historicalfx: z.stringbool().exactOptional(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/performance',
    sValidator(
      'query',
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/performance/annual',
    sValidator(
      'query',
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        years: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/ratio/history',
    sValidator(
      'query',
      z.object({
        pairs: z.string(),
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        interval: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/ratio/summary',
    sValidator(
      'query',
      z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/summary',
    sValidator(
      'query',
      z.object({
        metals: z.string(),
        currency: z.string().exactOptional(),
        unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/supported',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/supported/currency',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
