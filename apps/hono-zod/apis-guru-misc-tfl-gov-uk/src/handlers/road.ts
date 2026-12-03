import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const roadHandler = new Hono()
  .get('/Road', (c) => { throw new Error('Not implemented') })
  .get('/Road/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/Road/Meta/Severities', (c) => { throw new Error('Not implemented') })
  .get(
    '/Road/all/Disruption/:disruptionIds',
    sValidator(
      'param',
      z.object({
        disruptionIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('query', z.object({ stripContent: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/all/Street/Disruption',
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids',
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids/Disruption',
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        stripContent: z.stringbool().exactOptional(),
        severities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        closures: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids/Status',
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'dateRangeNullable.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRangeNullable.endDate': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
