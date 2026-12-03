import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ThreadPoolInfoSchema } from '../components'

export const utilityHandler = new Hono()
  .get(
    '/utility/v1/health/heartbeat',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Success',
        },
      },
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/utility/v1/health/threadinfo',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThreadPoolInfoSchema) } },
          description: 'Success',
        },
      },
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
