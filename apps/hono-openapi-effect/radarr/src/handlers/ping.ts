import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { PingResourceSchema } from '../components'

export const pingHandler = new Hono()
  .get(
    '/ping',
    describeRoute({
      tags: ['Ping'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingResourceSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/ping',
    describeRoute({
      tags: ['Ping'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingResourceSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
