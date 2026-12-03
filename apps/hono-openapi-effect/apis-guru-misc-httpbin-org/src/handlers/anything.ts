import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const anythingHandler = new Hono()
  .get(
    '/anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/:anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/:anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anything/:anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/:anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/anything/:anything',
    describeRoute({
      responses: { '200': { description: 'Anything passed in request' } },
      summary: 'Returns anything passed in request data.',
      tags: ['Anything'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
