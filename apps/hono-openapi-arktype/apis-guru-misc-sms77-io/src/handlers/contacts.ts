import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      operationId: 'ContactsGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'text/csv': { schema: resolver(type('string')) },
          },
          description: 'OK (CSV)',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      type({
        action: "'read'",
        'json?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      operationId: 'ContactsPOST',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'text/plain': { schema: resolver(type('string')) },
          },
          description: 'OK',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      type({
        action: "'del' | 'write'",
        'json?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'id?': 'string',
        'nick?': 'string',
        'empfaenger?': 'string',
        'email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
