import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    sValidator(
      'query',
      z.object({
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['creation', 'votes']).exactOptional(),
        fromdate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        todate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:ids',
    sValidator('param', z.object({ ids: z.string() })),
    sValidator(
      'query',
      z.object({
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['creation', 'votes']).exactOptional(),
        fromdate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        todate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/delete',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        preview: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/edit',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        body: z.string().exactOptional(),
        preview: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
