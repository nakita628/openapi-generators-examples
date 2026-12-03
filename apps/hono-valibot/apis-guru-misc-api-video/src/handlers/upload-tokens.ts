import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TokenCreatePayloadSchema } from '../components'

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    sValidator(
      'query',
      v.object({
        sortBy: v.optional(v.picklist(['createdAt', 'ttl'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/upload-tokens', sValidator('json', TokenCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/upload-tokens/:uploadToken',
    sValidator('param', v.object({ uploadToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/upload-tokens/:uploadToken',
    sValidator('param', v.object({ uploadToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
