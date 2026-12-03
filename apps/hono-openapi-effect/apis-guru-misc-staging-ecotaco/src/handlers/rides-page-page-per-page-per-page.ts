import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ridesPagePagePerPagePerPageHandler = new Hono()
  .get(
    '/rides?page=:page&per_page=:per_page',
    describeRoute({
      description: '',
      operationId: 'Get all user rides',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'Current-Page': { schema: { type: 'string' } },
            Link: { schema: { type: 'string' } },
            'Per-Page': { schema: { type: 'string' } },
            'Total-Entries': { schema: { type: 'string' } },
            'Total-Page': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get all user rides',
      tags: ['Rides'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          per_page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.String),
          'accept-language': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rides?page=:page&per_page=:per_page',
    describeRoute({
      description: '',
      operationId: 'Create a ride',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ride: {
                      booking_user_id: 11,
                      comment: null,
                      company_id: null,
                      created_at: '2014-07-02T17:33:55+02:00',
                      distance: null,
                      driver: { first_name: 'Céline', phone: '0629453814' },
                      driver_arrival: null,
                      duration: null,
                      estimated_end: null,
                      estimated_start: '2014-07-02T17:33:35+02:00',
                      eta: 0,
                      flight_number: null,
                      id: 378,
                      nb_passengers: 1,
                      passengers: [],
                      pick_up_or_tacking_out: false,
                      points: [
                        {
                          address: "Rue de l'Harmonie",
                          city: "Villeneuve-d'Ascq",
                          comment: 'Sonner',
                          contacts: [{ email: '', first_name: '', last_name: '', phone: '' }],
                          country: 'France',
                          latitude: 50.60511,
                          longitude: 3.15199,
                          postal_code: 59650,
                          type_point: 'start',
                          user_input: "Rue de l'Harmonie Villeneuve-d'Ascq France",
                        },
                        {
                          address: "101 Rue de l'Echauffour..e",
                          city: 'Mouscron',
                          comment: 'Sonner',
                          country: 'Belgium',
                          latitude: 50.75434,
                          longitude: 3.181706,
                          postal_code: 7700,
                          type_point: 'end',
                          user_input: "101 Rue de l'Echauffour..e",
                        },
                      ],
                      price: null,
                      promotional_code_used: null,
                      real_end: null,
                      real_start: null,
                      refused_label: null,
                      requested_start: '2014-07-02T17:33:35+02:00',
                      reserved_by_phone: false,
                      status: null,
                      total_price: 0,
                      train_number: null,
                      updated_at: '2014-07-02T17:33:55+02:00',
                      vehicle: { color: 'gris', manufacturer: 'Audi', model: 'A4' },
                    },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
      },
      summary: 'Create a ride',
      tags: ['Rides'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.String),
          'accept-language': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
