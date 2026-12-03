import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

export const hpHandler = new Hono()
  .get(
    '/hp',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'List all different possibilities number of HP a card can have',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hp/:hp',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StringEndpointSchema)),
            },
          },
          description: 'Get the Pokémon cards containing specified number of HP',
        },
        '404': { description: "The HP count doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
