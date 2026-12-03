import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PortfolioModelSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    describeRoute({
      description: 'SKU rationalization report',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(PortfolioModelSchema)) },
            'text/json': { schema: resolver(v.array(PortfolioModelSchema)) },
            'text/plain': { schema: resolver(v.array(PortfolioModelSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'SKU rationalization report',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'param',
      v.object({
        planningLevelId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ token: v.string() }))),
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
    validator('param', v.object({ planningLevelId: v.string() })),
    validator('header', v.partial(v.object({ token: v.string() }))),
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
    validator('header', v.partial(v.object({ token: v.string() }))),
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
    validator('header', v.partial(v.object({ token: v.string() }))),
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
    validator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
