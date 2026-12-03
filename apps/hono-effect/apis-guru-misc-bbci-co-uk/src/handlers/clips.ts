import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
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
