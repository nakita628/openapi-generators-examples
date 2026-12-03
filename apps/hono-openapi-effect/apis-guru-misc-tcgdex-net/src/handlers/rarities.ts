import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

export const raritiesHandler = new Hono()
  .get(
    '/rarities',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'List cards rarities',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rarities/:rarity',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StringEndpointSchema)),
            },
          },
          description: 'Get the cards containing the specified rarity',
        },
        '404': { description: "The Rarity doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rarity: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
