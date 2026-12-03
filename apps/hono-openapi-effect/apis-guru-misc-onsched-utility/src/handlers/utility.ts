import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ThreadPoolInfoSchema } from '../components'

export const utilityHandler = new Hono()
  .get(
    '/utility/v1/health/heartbeat',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThreadPoolInfoSchema)),
            },
          },
          description: 'Success',
        },
      },
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
