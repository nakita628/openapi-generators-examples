import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    sValidator(
      'query',
      v.partial(
        v.object({
          subscription_group_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['{{subscription_group_id}}'] }),
          ),
          external_id: v.pipe(v.string(), v.metadata({ examples: ['{{external_identifier}}'] })),
          phone: v.pipe(v.string(), v.metadata({ examples: ['+11112223333'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/user/status',
    sValidator(
      'query',
      v.partial(
        v.object({
          external_id: v.pipe(v.string(), v.metadata({ examples: ['{{external_id}}'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          phone: v.pipe(v.string(), v.metadata({ examples: ['+11112223333'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
