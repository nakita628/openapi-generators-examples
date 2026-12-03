import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const addressesHandler = new Hono()
  .post(
    '/addresses/places_autocomplete',
    describeRoute({
      description:
        'For searching places just send the following attributes :\n\n- **longitude** (optional, float) : The location longitude for the seach\n\n- **latitude** (optional, float) : The location latitude for the seach\n\n- **search** (required, string) : The search text (most than 3 char)',
      operationId: 'Get autocomplete places',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get autocomplete places',
      tags: ['Adresses'],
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
  .post(
    '/addresses/places_details',
    describeRoute({
      description: '',
      operationId: 'Get autocomplete places details',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    city: 'Lille',
                    country: 'France',
                    formatted_address: 'Lille, France',
                    lat: 50.637528,
                    lng: 3.070923,
                    name: 'Gare Lille Flandres',
                    postal_code: '59800',
                    reference:
                      'CnRtAAAAnFiSmz9OFYi4ee_IeN8WgX0kjB50NtCCTTxJdTQzz9F33kC5eit_Z2DIW-MyrbwN9_cJ7lkBznVZ6o_Da52wCTzmKvbHvImkYTD24su-vjUfszNnJRWnV2M0ckZEdJ5vpG1S02m6jgzJ_FmOnImI2BIQh6x7kos53RZHQujnMlRkABoU28Ivbhnf72dh3L6yfqeB-oaIHYs',
                    region: null,
                    street: null,
                    street_number: null,
                    vicinity: 'Lille',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get autocomplete places details',
      tags: ['Adresses'],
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
