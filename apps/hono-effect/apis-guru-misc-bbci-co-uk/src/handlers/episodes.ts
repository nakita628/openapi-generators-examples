import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          mixin: Schema.optionalKey(
            Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/next',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/postrolls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/prerolls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/recommendations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          per_page: Schema.BigIntFromString.check(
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
