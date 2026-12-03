import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .get(
    '/user/id_for/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/articles',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/followers',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/following',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/interests',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/lists',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/publications',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/top_articles',
    sValidator(
      'param',
      v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
