import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/me',
    sValidator(
      'query',
      v.partial(
        v.object({
          civility: v.string(),
          firstname: v.string(),
          lastname: v.string(),
          password: v.string(),
          email: v.pipe(v.string(), v.email()),
          image: v.file(),
          metadata: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
