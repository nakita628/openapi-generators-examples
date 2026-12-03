import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search',
    sValidator(
      'query',
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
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
        intitle: z.string().exactOptional(),
        nottagged: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/advanced',
    sValidator(
      'query',
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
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
        accepted: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
        answers: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        body: z.string().exactOptional(),
        closed: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
        migrated: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
        notice: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
        nottagged: z.string().exactOptional(),
        q: z.string().exactOptional(),
        title: z.string().exactOptional(),
        url: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        views: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        wiki: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
