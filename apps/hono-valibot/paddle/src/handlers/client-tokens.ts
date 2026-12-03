import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ClientTokensStatusQuerySchema,
  ClientTokenCreateSchema,
  ClientTokenUpdateSchema,
} from '../components'

export const clientTokensHandler = new Hono()
  .get(
    '/client-tokens',
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ClientTokensStatusQuerySchema),
          ),
          ['active'],
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/client-tokens', sValidator('json', ClientTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/client-tokens/:client_token_id',
    sValidator('param', v.object({ client_token_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client-tokens/:client_token_id',
    sValidator('param', v.object({ client_token_id: v.string() })),
    sValidator('json', ClientTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
