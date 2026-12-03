import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema))),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ nestedObject: Schema.optionalKey(FlatObjectSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nestedObject_1: Schema.optionalKey(FlatObjectSchema),
          nestedObject_2: Schema.optionalKey(FlatObjectSchema),
          nestedObject_3: Schema.optionalKey(FlatObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
