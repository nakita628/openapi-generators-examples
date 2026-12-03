import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RatingSchema, RestrictionsSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/pizza', tbValidator('json', RestrictionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pizza/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ingredients/:type',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('olive_oil'),
          Type.Literal('tomato'),
          Type.Literal('mozzarella'),
          Type.Literal('topping'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/doughs', (c) => { throw new Error('Not implemented') })
  .get('/api/tools', (c) => { throw new Error('Not implemented') })
  .get('/api/ratings', (c) => { throw new Error('Not implemented') })
  .post('/api/ratings', tbValidator('json', RatingSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ratings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ratings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ratings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    tbValidator(
      'json',
      Type.Object({ username: Type.String({ maxLength: 32 }), password: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/login',
    tbValidator(
      'query',
      Type.Object({
        set_cookie: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String(),
        password: Type.String(),
        csrf: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users/token/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/login',
    tbValidator('query', Type.Object({ user: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/csrf-token', (c) => { throw new Error('Not implemented') })
  .get('/api/quotes', (c) => { throw new Error('Not implemented') })
  .get('/api/names', (c) => { throw new Error('Not implemented') })
  .get('/api/adjectives', (c) => { throw new Error('Not implemented') })
  .get('/api/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/status/:status',
    tbValidator(
      'param',
      Type.Object({
        status: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 100,
              () => 'must be >= 100',
            ),
            (value) => Number(value) <= 599,
            () => 'must be <= 599',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bytes/:n',
    tbValidator(
      'param',
      Type.Object({
        n: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/delay/:delay', tbValidator('param', Type.Object({ delay: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/api/get', (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', (c) => { throw new Error('Not implemented') })
  .post('/api/post', (c) => { throw new Error('Not implemented') })
  .put('/api/put', (c) => { throw new Error('Not implemented') })
  .patch('/api/patch', (c) => { throw new Error('Not implemented') })
  .get('/api/cookies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cookies',
    tbValidator('query', Type.Object({ cookieName: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/headers', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/basic-auth/:username/:password',
    tbValidator('param', Type.Object({ username: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/json',
    tbValidator('query', Type.Object({ param: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/xml',
    tbValidator('query', Type.Object({ param: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
