import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const queryjobsHandler = new Hono()
  .post(
    '/queryjobs',
    sValidator(
      'query',
      z.object({
        language: z.string(),
        'project-id': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())).min(0).max(200),
          )
          .exactOptional(),
        'projects-list': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queryjobs/:queryjob-id',
    sValidator('param', z.object({ 'queryjob-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queryjobs/:queryjob-id/results',
    sValidator('param', z.object({ 'queryjob-id': z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queryjobs/:queryjob-id/results/:project-id',
    sValidator('param', z.object({ 'queryjob-id': z.string(), 'project-id': z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        nofilter: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
