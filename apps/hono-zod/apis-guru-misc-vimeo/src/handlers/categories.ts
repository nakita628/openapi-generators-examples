import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['last_video_featured_time', 'name']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    sValidator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/channels',
    sValidator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'followers', 'videos']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/groups',
    sValidator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'members', 'videos']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/videos',
    sValidator('param', z.object({ category: z.string().meta({ examples: ['animation'] }) })),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['conditional_featured', 'embeddable']).exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: ['true'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z
          .enum([
            'alphabetical',
            'comments',
            'date',
            'duration',
            'featured',
            'likes',
            'plays',
            'relevant',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/videos/:video_id',
    sValidator(
      'param',
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [273576296] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
