import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accessTokensHandler = new Hono()
  .get(
    '/access-tokens/:accessTokens',
    sValidator('param', v.object({ accessTokens: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
          callback: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access-tokens/:accessTokens/invalidate',
    sValidator('param', v.object({ accessTokens: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
          callback: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
