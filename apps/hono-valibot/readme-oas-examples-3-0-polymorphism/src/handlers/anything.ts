import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  DogSchema,
  CatSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

export const anythingHandler = new Hono()
  .post(
    '/anything/all-of-object',
    sValidator(
      'json',
      v.intersect([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    sValidator(
      'json',
      v.union([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    sValidator('json', v.union([v.string(), v.pipe(v.number(), v.integer())])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    sValidator(
      'json',
      v.union([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    sValidator('json', v.union([v.string(), v.pipe(v.number(), v.integer())])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    sValidator('json', v.union([Object1Schema, Object2Schema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    sValidator(
      'json',
      v.partial(v.strictObject({ config: v.union([Object1Schema, Object2Schema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    sValidator(
      'json',
      v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          config: v.union([
            Object1Schema,
            Object2Schema,
            v.union([
              v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
              v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
            ]),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
