import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    sValidator(
      'query',
      z.object({
        'age-group': z.string().exactOptional(),
        author: z.string().exactOptional(),
        contributor: z.string().exactOptional(),
        isbn: z.string().exactOptional(),
        price: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/names.:format',
    sValidator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
    sValidator('query', z.object({ 'api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/overview.:format',
    sValidator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
    sValidator(
      'query',
      z.object({
        published_date: z.string().exactOptional(),
        'api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:date/:list.json',
    sValidator('param', z.object({ date: z.string(), list: z.string() })),
    sValidator(
      'query',
      z.object({
        isbn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'list-name': z.string().exactOptional(),
        'published-date': z.iso.datetime({ offset: true }).exactOptional(),
        'bestsellers-date': z.string().exactOptional(),
        'weeks-on-list': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rank: z.string().exactOptional(),
        'rank-last-week': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().multipleOf(20),
          )
          .exactOptional(),
        'sort-order': z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
