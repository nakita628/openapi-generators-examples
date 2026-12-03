import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const itemsHandler = new Hono()
  .get(
    '/items/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        version: z.string().exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/items/:collection', sValidator('param', z.object({ collection: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/items/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/items/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:collection/:id',
    sValidator(
      'param',
      z.object({
        collection: z.string(),
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Incremental index of the item.', examples: [1] }),
          z
            .string()
            .meta({
              description: 'Unique identifier of the item.',
              examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
            }),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        version: z.string().exactOptional(),
        versionRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:collection/:id',
    sValidator(
      'param',
      z.object({
        collection: z.string(),
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Incremental index of the item.', examples: [1] }),
          z
            .string()
            .meta({
              description: 'Unique identifier of the item.',
              examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
            }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/items/:collection/:id',
    sValidator(
      'param',
      z.object({
        collection: z.string(),
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Incremental index of the item.', examples: [1] }),
          z
            .string()
            .meta({
              description: 'Unique identifier of the item.',
              examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
            }),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
