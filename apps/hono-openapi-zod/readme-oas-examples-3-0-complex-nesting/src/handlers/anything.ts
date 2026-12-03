import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    describeRoute({
      summary: 'Array of Everything',
      description:
        'This payload is an array containing a complex payload of arrays, objects, and primitives.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(ObjectOfEverythingSchema)) } },
        },
      },
    }),
    validator('json', z.array(ObjectOfEverythingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/top-level-array',
    describeRoute({
      summary: 'Simple Array',
      description: 'This payload is an array containing a simple flat object.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ArrayOfFlatObjectsSchema) } },
        },
      },
    }),
    validator('json', ArrayOfFlatObjectsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/top-level-object/simple',
    describeRoute({
      summary: 'Simple Object',
      description: 'This payload is an object comprised of simple flat objects.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ nestedObject: FlatObjectSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        nestedObject_1: FlatObjectSchema.exactOptional(),
        nestedObject_2: FlatObjectSchema.exactOptional(),
        nestedObject_3: FlatObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
