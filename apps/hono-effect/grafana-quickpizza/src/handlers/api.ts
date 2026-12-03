import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { RatingSchema, RestrictionsSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/pizza', sValidator('json', Schema.toStandardSchemaV1(RestrictionsSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pizza/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ingredients/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/doughs', (c) => { throw new Error('Not implemented') })
  .get('/api/tools', (c) => { throw new Error('Not implemented') })
  .get('/api/ratings', (c) => { throw new Error('Not implemented') })
  .post('/api/ratings', sValidator('json', Schema.toStandardSchemaV1(RatingSchema)), (c) => { throw new Error('Not implemented') })
  .delete('/api/ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ratings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ratings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RatingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ratings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RatingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          password: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set_cookie: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          csrf: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users/token/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, password: Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(599),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bytes/:n',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/delay/:delay',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/get', (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', (c) => { throw new Error('Not implemented') })
  .post('/api/post', (c) => { throw new Error('Not implemented') })
  .put('/api/put', (c) => { throw new Error('Not implemented') })
  .patch('/api/patch', (c) => { throw new Error('Not implemented') })
  .get('/api/cookies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cookies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cookieName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/headers', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/basic-auth/:username/:password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, password: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/xml',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
