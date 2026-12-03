import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

export const illustratorsHandler = new Hono()
  .get(
    '/illustrators',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Get all the Pokémon cards illustrators',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/illustrators/:illustrator',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StringEndpointSchema)),
            },
          },
          description: 'Get the cards containing the specified illustrator',
        },
        '404': { description: "The Illustrator doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ illustrator: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
