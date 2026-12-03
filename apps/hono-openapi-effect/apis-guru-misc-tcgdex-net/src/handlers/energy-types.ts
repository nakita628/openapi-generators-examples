import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

export const energyTypesHandler = new Hono()
  .get(
    '/energy-types',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'list the different Energy types an Energy card can have',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/energy-types/:energy-type',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema))),
            },
          },
          description: 'Get the Energy cards containing the specified energy-type',
        },
        '404': { description: "The specified energy-type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'energy-type': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
