import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ForecastSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  OCSMetaSchema,
  SuccessSchema,
} from '../components'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/mode',
    describeRoute({
      operationId: 'weather_status-set-mode',
      summary:
        'Change the weather status mode. There are currently 2 modes: - ask the browser - use the user defined address',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Weather status mode updated',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        mode: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('New mode'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/use-personal',
    describeRoute({
      operationId: 'weather_status-use-personal-address',
      summary: 'Try to use the address set in user personal settings as weather location',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Address updated',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/location',
    describeRoute({
      operationId: 'weather_status-get-location',
      summary: 'Get stored user location',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Location returned',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/location',
    describeRoute({
      operationId: 'weather_status-set-location',
      summary:
        'Set address and resolve it to get coordinates or directly set coordinates and get address with reverse geocoding',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Location updated',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'address?': type('string | null').describe('Any approximative or exact address'),
        'lat?': type('number | null').describe('Latitude in decimal degree format'),
        'lon?': type('number | null').describe('Longitude in decimal degree format'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/forecast',
    describeRoute({
      operationId: 'weather_status-get-forecast',
      summary: 'Get forecast for current location',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Forecast returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type(type(ForecastSchema).array()).or(type({ error: 'string' })),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Forecast not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    describeRoute({
      operationId: 'weather_status-get-favorites',
      summary: 'Get favorites list',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Favorites returned',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    describeRoute({
      operationId: 'weather_status-set-favorites',
      summary: 'Set favorites list',
      tags: ['weather_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Favorites updated',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type({ favorites: type('string[]').describe('Favorite addresses') })),
    (c) => { throw new Error('Not implemented') },
  )
