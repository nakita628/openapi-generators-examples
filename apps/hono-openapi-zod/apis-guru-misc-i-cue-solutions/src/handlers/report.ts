import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PortfolioModelSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    describeRoute({
      description: 'SKU rationalization report',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PortfolioModelSchema)) },
            'text/json': { schema: resolver(z.array(PortfolioModelSchema)) },
            'text/plain': { schema: resolver(z.array(PortfolioModelSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'SKU rationalization report',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'param',
      z.object({
        planningLevelId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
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
    validator('param', z.object({ planningLevelId: z.string() })),
    validator('header', z.object({ token: z.string().exactOptional() })),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
