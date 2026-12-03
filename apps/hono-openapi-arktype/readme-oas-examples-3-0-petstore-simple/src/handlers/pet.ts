import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const petHandler = new Hono()
  .get(
    '/pet/:id',
    describeRoute({
      tags: ['pet'],
      summary: 'Find a pet',
      description: 'This operation will find a pet in the database.',
      responses: { '400': { description: 'Invalid status value' } },
      security: [],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pet/:id',
    describeRoute({
      tags: ['pet'],
      summary: 'Update a pet',
      description: 'This operation will update a pet in the database.',
      responses: { '400': { description: 'Invalid id value' } },
      security: [{ apiKey: [] }],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
