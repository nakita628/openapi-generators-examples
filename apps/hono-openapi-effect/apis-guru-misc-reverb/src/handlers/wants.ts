import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const wantsHandler = new Hono()
  .get(
    '/wants',
    describeRoute({
      description: 'A list of wanted items by the user',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'A list of wanted items by the user',
      tags: ['wants'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wants/:id',
    describeRoute({
      description: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      tags: ['wants'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wants/:id',
    describeRoute({
      description: 'Unmark an item wanted.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unmark an item wanted.',
      tags: ['wants'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
