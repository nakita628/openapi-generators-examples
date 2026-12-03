import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

export const trainerTypesHandler = new Hono()
  .get(
    '/trainer-types',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Get the different trainer-types',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trainer-types/:trainer-type',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema))),
            },
          },
          description: 'Get the cards containing with the specified trainer-type',
        },
        '404': { description: "The trainer-type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'trainer-type': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
