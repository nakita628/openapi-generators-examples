import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    describeRoute({
      summary: 'allOf with listed objects',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    describeRoute({ summary: 'anyOf object', responses: { '200': { description: 'OK' } } }),
    validator(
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
    describeRoute({ summary: 'anyOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', v.union([v.string(), v.pipe(v.number(), v.integer())])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    describeRoute({ summary: 'oneOf object', responses: { '200': { description: 'OK' } } }),
    validator(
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
    describeRoute({ summary: 'oneOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', v.union([v.string(), v.pipe(v.number(), v.integer())])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    describeRoute({
      summary: 'oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', v.union([Object1Schema, Object2Schema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    describeRoute({
      summary: 'nested oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.partial(v.strictObject({ config: v.union([Object1Schema, Object2Schema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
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
