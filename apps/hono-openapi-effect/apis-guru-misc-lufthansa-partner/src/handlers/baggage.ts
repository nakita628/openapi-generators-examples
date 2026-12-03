import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  describeRoute({
    description:
      'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
    operationId: 'Baggage Trip and Contact',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Baggage Trip and Contact',
    tags: ['Baggage'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ searchID: Schema.String }))),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
