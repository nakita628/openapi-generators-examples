import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RatingSchema, RestrictionsSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/pizza', sValidator('json', RestrictionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pizza/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ingredients/:type',
    sValidator(
      'param',
      v.object({ type: v.picklist(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/doughs', (c) => { throw new Error('Not implemented') })
  .get('/api/tools', (c) => { throw new Error('Not implemented') })
  .get('/api/ratings', (c) => { throw new Error('Not implemented') })
  .post('/api/ratings', sValidator('json', RatingSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ratings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ratings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ratings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator(
      'json',
      v.object({ username: v.pipe(v.string(), v.maxCodePoints(32)), password: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/login',
    sValidator(
      'query',
      v.partial(
        v.object({
          set_cookie: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({ username: v.string(), password: v.string(), csrf: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users/token/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/login',
    sValidator('query', v.object({ user: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/csrf-token', (c) => { throw new Error('Not implemented') })
  .get('/api/quotes', (c) => { throw new Error('Not implemented') })
  .get('/api/names', (c) => { throw new Error('Not implemented') })
  .get('/api/adjectives', (c) => { throw new Error('Not implemented') })
  .get('/api/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/status/:status',
    sValidator(
      'param',
      v.object({
        status: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 100, maximum: 599 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(100),
          v.maxValue(599),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bytes/:n',
    sValidator(
      'param',
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/delay/:delay', sValidator('param', v.object({ delay: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/get', (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', (c) => { throw new Error('Not implemented') })
  .post('/api/post', (c) => { throw new Error('Not implemented') })
  .put('/api/put', (c) => { throw new Error('Not implemented') })
  .patch('/api/patch', (c) => { throw new Error('Not implemented') })
  .get('/api/cookies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cookies',
    sValidator('query', v.partial(v.object({ cookieName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/headers', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/basic-auth/:username/:password',
    sValidator('param', v.object({ username: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/json', sValidator('query', v.partial(v.object({ param: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/api/xml', sValidator('query', v.partial(v.object({ param: v.string() }))), (c) => { throw new Error('Not implemented') })
