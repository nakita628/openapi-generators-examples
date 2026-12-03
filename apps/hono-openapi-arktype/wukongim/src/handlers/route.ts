import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IMAddressResponseSchema, BatchIMAddressResponseSchema } from '../components'

export const routeHandler = new Hono()
  .get(
    '/route',
    describeRoute({
      summary: 'Get User IM Address',
      description: 'Get the IM connection address for users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'IM connection addresses',
          content: { 'application/json': { schema: resolver(IMAddressResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'intranet?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route/batch',
    describeRoute({
      summary: 'Batch Get User IM Addresses',
      description: 'Get IM connection addresses for multiple users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'Batch IM connection addresses',
          content: {
            'application/json': { schema: resolver(type(BatchIMAddressResponseSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'intranet?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
      }),
    ),
    validator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
