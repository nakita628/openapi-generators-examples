import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RatingSchema, RestrictionsSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/pizza', sValidator('json', RestrictionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pizza/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ingredients/:type',
    sValidator(
      'param',
      z.object({ type: z.enum(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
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
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ratings/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ratings/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator('json', z.object({ username: z.string().max(32), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/login',
    sValidator('query', z.object({ set_cookie: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z.object({ username: z.string(), password: z.string(), csrf: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users/token/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/login',
    sValidator('query', z.object({ user: z.string(), password: z.string() })),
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
      z.object({
        status: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(100).max(599),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bytes/:n',
    sValidator(
      'param',
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/delay/:delay', sValidator('param', z.object({ delay: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/get', (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', (c) => { throw new Error('Not implemented') })
  .post('/api/post', (c) => { throw new Error('Not implemented') })
  .put('/api/put', (c) => { throw new Error('Not implemented') })
  .patch('/api/patch', (c) => { throw new Error('Not implemented') })
  .get('/api/cookies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cookies',
    sValidator('query', z.object({ cookieName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/headers', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/basic-auth/:username/:password',
    sValidator('param', z.object({ username: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/json', sValidator('query', z.object({ param: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get('/api/xml', sValidator('query', z.object({ param: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
