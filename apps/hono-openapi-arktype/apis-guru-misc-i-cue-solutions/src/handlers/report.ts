import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PortfolioModelSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    describeRoute({
      description: 'SKU rationalization report',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PortfolioModelSchema).array()) },
            'text/json': { schema: resolver(type(PortfolioModelSchema).array()) },
            'text/plain': { schema: resolver(type(PortfolioModelSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'SKU rationalization report',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'param',
      type({
        planningLevelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/performance/:planningLevelId',
    describeRoute({
      description: 'Month over month performance per planning level',
      responses: { '200': { description: 'Success' } },
      summary: 'Month over month performance per planning level',
      tags: ['Reporting and Monitoring'],
    }),
    validator('param', type({ planningLevelId: 'string' })),
    validator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/organization',
    describeRoute({
      description: 'Get list of plannign levels by organization',
      responses: { '200': { description: 'Success' } },
      summary: 'Get list of plannign levels by organization',
      tags: ['Reporting and Monitoring'],
    }),
    validator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/user',
    describeRoute({
      description: 'Get list of plannign levels by user',
      responses: { '200': { description: 'Success' } },
      summary: 'Get list of plannign levels by user',
      tags: ['Reporting and Monitoring'],
    }),
    validator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/user',
    describeRoute({
      description: 'Get usage statistics per user',
      responses: { '200': { description: 'Success' } },
      summary: 'Get usage statistics per user',
      tags: ['Reporting and Monitoring'],
    }),
    validator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
