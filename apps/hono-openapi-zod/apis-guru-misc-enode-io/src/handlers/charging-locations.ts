import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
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
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'Charging Location ID',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
        latitude: z
          .number()
          .meta({ description: 'Latitude in degrees', examples: [59.911491] })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ description: 'Longitude in degrees', examples: [10.757933] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-supplied name for the Charging Location', examples: ['Home'] })
          .exactOptional(),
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
    validator('param', z.object({ chargingLocationId: z.string() })),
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
    validator('param', z.object({ chargingLocationId: z.string() })),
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
    validator('param', z.object({ chargingLocationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
