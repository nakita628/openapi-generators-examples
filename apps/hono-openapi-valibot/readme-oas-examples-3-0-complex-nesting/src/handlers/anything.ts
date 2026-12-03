import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(ObjectOfEverythingSchema)) } },
        },
      },
    }),
    validator('json', v.array(ObjectOfEverythingSchema)),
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
              schema: resolver(v.partial(v.object({ nestedObject: FlatObjectSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.partial(
        v.object({
          nestedObject_1: FlatObjectSchema,
          nestedObject_2: FlatObjectSchema,
          nestedObject_3: FlatObjectSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
