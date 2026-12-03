import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const chargingLocationsHandler = new Hono()
  .get(
    '/charging-locations',
    describeRoute({
      description: 'Returns a list of Charging Locations registered to the User',
      operationId: 'getCharginglocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema).array(),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
      summary: 'List Charging Locations',
      tags: ['Charging Locations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/charging-locations',
    describeRoute({
      operationId: 'postCharginglocations',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1charging-locations/post/requestBody/content/application~1json/schema',
              },
            },
          },
          description: 'Created',
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
      summary: 'Create Charging Location',
      tags: ['Charging Locations'],
    }),
    validator(
      'json',
      type({
        id: type('string.uuid').describe('Charging Location ID'),
        'latitude?': type('number').describe('Latitude in degrees'),
        'longitude?': type('number').describe('Longitude in degrees'),
        'name?': type('string').describe('User-supplied name for the Charging Location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charging-locations/:chargingLocationId',
    describeRoute({
      operationId: 'getCharginglocationsCharginglocationid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1charging-locations/post/requestBody/content/application~1json/schema',
              },
            },
          },
          description: 'Successful',
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
      summary: 'Get Charging Location',
      tags: ['Charging Locations'],
    }),
    validator('param', type({ chargingLocationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/charging-locations/:chargingLocationId',
    describeRoute({
      description: 'Updates a charging location with new configuration',
      operationId: 'putCharginglocationsCharginglocationid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1charging-locations/post/requestBody/content/application~1json/schema',
              },
            },
          },
          description: 'Successful',
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
      summary: 'Update Charging Location',
      tags: ['Charging Locations'],
    }),
    validator('param', type({ chargingLocationId: 'string' })),
    validator('json', Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    describeRoute({
      description: 'Delete a Charging Location',
      operationId: 'deleteCharginglocationsCharginglocationid',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
      summary: 'Delete Charging Location',
      tags: ['Charging Locations'],
    }),
    validator('param', type({ chargingLocationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
