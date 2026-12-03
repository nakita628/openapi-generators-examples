import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  describeRoute({
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
    operationId: 'Seat Details',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Seat Details',
    tags: ['Reference Data'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        aircraftCode: Schema.String,
        cabinCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('C'))),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
