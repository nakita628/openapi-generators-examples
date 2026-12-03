import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    describeRoute({
      summary: 'allOf with listed objects',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    describeRoute({ summary: 'anyOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      z.union([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    describeRoute({ summary: 'anyOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', z.union([z.string(), z.int()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    describeRoute({ summary: 'oneOf object', responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      z.xor([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    describeRoute({ summary: 'oneOf primitive', responses: { '200': { description: 'OK' } } }),
    validator('json', z.xor([z.string(), z.int()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    describeRoute({
      summary: 'oneOf object with $ref pointers',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', z.xor([Object1Schema, Object2Schema])),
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
      z.strictObject({ config: z.xor([Object1Schema, Object2Schema]).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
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
