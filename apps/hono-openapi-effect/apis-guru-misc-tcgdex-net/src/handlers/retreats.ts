import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

export const retreatsHandler = new Hono()
  .get(
    '/retreats',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'return the different number of retreats count',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retreats/:retreat',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StringEndpointSchema)),
            },
          },
          description: 'Get the cards containing the specified retreat count',
        },
        '404': { description: "The Retreat count doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ retreat: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
