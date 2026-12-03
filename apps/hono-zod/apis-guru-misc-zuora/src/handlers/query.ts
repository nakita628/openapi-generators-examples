import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const queryHandler = new Hono()
  .get(
    '/query/jobs',
    sValidator(
      'query',
      z.object({
        queryStatus: z
          .enum(['accepted', 'in_progress', 'completed', 'failed', 'cancelled'])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/jobs',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/jobs/:job-id',
    sValidator('param', z.object({ 'job-id': z.uuid().length(36) })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/query/jobs/:job-id',
    sValidator('param', z.object({ 'job-id': z.uuid().length(64) })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
