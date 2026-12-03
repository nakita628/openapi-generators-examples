import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'query',
      type({
        url: 'string',
        'status_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      type({
        'status_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        url: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      type({
        'status_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        url: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
