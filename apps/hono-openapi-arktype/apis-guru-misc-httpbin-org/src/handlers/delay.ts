import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const delayHandler = new Hono()
  .get(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      type({
        delay: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      type({
        delay: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      type({
        delay: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      type({
        delay: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      type({
        delay: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      type({
        delay: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
