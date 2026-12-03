import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

export const anythingHandler = new Hono()
  .get(
    '/anything/array-of-primitives',
    describeRoute({
      summary: 'Array of primitives',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/object',
    describeRoute({
      summary: 'Object (also demonstrates readonly/writeonly)',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
        },
      },
    }),
    validator('json', ObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/markdown',
    describeRoute({
      summary: 'Markdown',
      responses: {
        '200': {
          description: 'Test\n - Bullet one\n - Bullet two\n *italics*',
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
        },
        '400': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/array-of-objects',
    describeRoute({
      summary: 'Array of objects',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(ObjectSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/polymorphism',
    describeRoute({
      summary: 'Polymorphism',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(type('string').or(PetSchema)).or('string')),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/recursive',
    describeRoute({
      summary: 'Recursive $ref lookup',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(NodeSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/returns-as-json-but-is-actually-string',
    describeRoute({
      summary: 'Returns as JSON, but is actually a simple string',
      description:
        "This example is to ensure that we don't hard fail out on attempting to parse a non-JSON string as JSON, and instead fallback to the standard syntax highlighter.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type('string.uuid')),
              examples: { response: { value: '96fab4bb-ff68-43e2-94d8-7046f3173d9c' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
