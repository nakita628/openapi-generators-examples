import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EndpointGetAppsSchema, EndpointGetAppsIDSchema } from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      description: 'Fetch all Daniapps that are currently in production mode.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAppsSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['apps'],
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:ID',
    describeRoute({
      description: 'Fetch an array of Daniapps that are currently in production mode.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAppsIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['apps'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
