import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    describeRoute({
      description: 'Lounge information',
      operationId: 'OffersLoungesByLocationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lounges',
      tags: ['Offers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cabinClass: Schema.optionalKey(Schema.String),
          tierCode: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    describeRoute({
      description: 'Cabin layout and seat characteristics.',
      operationId: 'OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Seat Maps',
      tags: ['Offers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flightNumber: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          date: Schema.String,
          cabinClass: Schema.String,
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
