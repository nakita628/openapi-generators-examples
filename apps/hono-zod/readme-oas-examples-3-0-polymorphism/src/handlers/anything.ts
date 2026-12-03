import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.intersection(
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    sValidator(
      'json',
      z.union([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/any-of-primitive', sValidator('json', z.union([z.string(), z.int()])), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/one-of-object',
    sValidator(
      'json',
      z.xor([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/one-of-primitive', sValidator('json', z.xor([z.string(), z.int()])), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/one-of-object-ref',
    sValidator('json', z.xor([Object1Schema, Object2Schema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    sValidator(
      'json',
      z.strictObject({ config: z.xor([Object1Schema, Object2Schema]).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    sValidator(
      'json',
      z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    sValidator(
      'json',
      z.strictObject({
        config: z
          .xor([
            Object1Schema,
            Object2Schema,
            z.xor([
              z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
              z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
            ]),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
