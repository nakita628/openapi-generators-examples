import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    sValidator(
      'query',
      v.partial(
        v.object({
          'age-group': v.string(),
          author: v.string(),
          contributor: v.string(),
          isbn: v.string(),
          price: v.string(),
          publisher: v.string(),
          title: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/names.:format',
    sValidator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
    sValidator('query', v.partial(v.object({ 'api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/overview.:format',
    sValidator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
    sValidator('query', v.partial(v.object({ published_date: v.string(), 'api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:date/:list.json',
    sValidator('param', v.object({ date: v.string(), list: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          isbn: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'list-name': v.string(),
          'published-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'bestsellers-date': v.string(),
          'weeks-on-list': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          rank: v.string(),
          'rank-last-week': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', multipleOf: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.multipleOf(20),
          ),
          'sort-order': v.picklist(['ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
