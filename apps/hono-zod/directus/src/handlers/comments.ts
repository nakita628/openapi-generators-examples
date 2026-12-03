import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsHandler = new Hono()
  .get(
    '/comments',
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
  .post(
    '/comments',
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
    sValidator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({
            description: 'Which collection this collection comment is for.',
            examples: ['projects'],
          }),
        item: z.string().meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
        comment: z.string().meta({ examples: ['A new comment'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/comments', (c) => { throw new Error('Not implemented') })
  .patch(
    '/comments',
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
    sValidator(
      'json',
      z.object({
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'Which collection this collection comment is for.',
                examples: ['projects'],
              }),
            item: z
              .string()
              .meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })
              .exactOptional(),
            comment: z
              .string()
              .meta({ examples: ['A new comment'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
    sValidator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({ description: 'Which collection this comment is for.', examples: ['projects'] }),
        item: z
          .string()
          .meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })
          .exactOptional(),
        comment: z
          .string()
          .meta({ examples: ['An updated comment'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
