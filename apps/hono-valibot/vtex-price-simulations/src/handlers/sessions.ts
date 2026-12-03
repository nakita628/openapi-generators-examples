import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  sValidator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  sValidator(
    'json',
    v.pipe(
      v.object({
        public: v.pipe(
          v.object({
            customSessionKeys: v.pipe(
              v.optional(
                v.object({
                  value: v.pipe(
                    v.optional(v.string(), ''),
                    v.description('Order Configuration criteria'),
                  ),
                }),
                { value: '{"state":"ES","orderType":"res"}' },
              ),
              v.description('Contains every schema criteria. This is a serialized JSON object'),
            ),
          }),
          v.description('Object to register session criteria'),
        ),
      }),
      v.description(''),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
