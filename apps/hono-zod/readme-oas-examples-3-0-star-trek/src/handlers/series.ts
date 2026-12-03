import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const seriesHandler = new Hono()
  .get(
    '/series',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        title: z.string().meta({ description: 'Series title' }).exactOptional(),
        abbreviation: z.string().meta({ description: 'Series abbreviation' }).exactOptional(),
        productionStartYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal year the series production started' })
          .exactOptional(),
        productionStartYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal year the series production started' })
          .exactOptional(),
        productionEndYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal year the series production ended' })
          .exactOptional(),
        productionEndYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal year the series production ended' })
          .exactOptional(),
        originalRunStartDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the series originally ran from' })
          .exactOptional(),
        originalRunStartDateTo: z.iso
          .date()
          .meta({ description: 'Maximal date the series originally ran from' })
          .exactOptional(),
        originalRunEndDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the series originally ran to' })
          .exactOptional(),
        originalRunEndDateTo: z.iso
          .date()
          .meta({ description: 'Maximal date the series originally ran to' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
