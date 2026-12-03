import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const developersHandler = new Hono()
  .get(
    '/developers',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/developers/:developerId',
    sValidator('param', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/developers/:developerId',
    sValidator('param', v.object({ developerId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          email: v.string(),
          username: v.string(),
          name: v.string(),
          customData: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/developers/:developerId',
    sValidator('param', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/developers/:developerId',
    sValidator('param', v.object({ developerId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          email: v.string(),
          username: v.string(),
          name: v.string(),
          customData: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
