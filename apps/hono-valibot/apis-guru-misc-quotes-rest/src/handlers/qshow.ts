import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const qshowHandler = new Hono()
  .get('/qshow', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/qshow',
    sValidator(
      'query',
      v.object({
        title: v.string(),
        description: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/qshow', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/qshow',
    sValidator(
      'query',
      v.object({
        id: v.string(),
        title: v.optional(v.string()),
        description: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qshow/list',
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        public: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qshow/quotes', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/qshow/quotes/add',
    sValidator('query', v.object({ id: v.string(), quoteid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qshow/quotes/remove',
    sValidator('query', v.object({ id: v.string(), quoteid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
