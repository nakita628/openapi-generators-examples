import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Charging Location ID'),
          v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'], readOnly: true }),
        ),
        latitude: v.optional(
          v.pipe(
            v.number(),
            v.description('Latitude in degrees'),
            v.metadata({ examples: [59.911491] }),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.number(),
            v.description('Longitude in degrees'),
            v.metadata({ examples: [10.757933] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('User-supplied name for the Charging Location'),
            v.metadata({ examples: ['Home'] }),
          ),
        ),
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
    validator('param', v.object({ chargingLocationId: v.string() })),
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
    validator('param', v.object({ chargingLocationId: v.string() })),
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
    validator('param', v.object({ chargingLocationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
