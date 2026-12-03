import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/request_token',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
