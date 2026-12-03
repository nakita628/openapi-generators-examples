import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const similarHandler = new Hono().get(
  '/similar',
  sValidator(
    'query',
    v.object({
      tagged: v.optional(v.string()),
      order: v.optional(v.picklist(['desc', 'asc'])),
      max: v.optional(v.string()),
      min: v.optional(v.string()),
      sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'relevance'])),
      fromdate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      todate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pagesize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
      callback: v.optional(v.string()),
      site: v.string(),
      nottagged: v.optional(v.string()),
      title: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
