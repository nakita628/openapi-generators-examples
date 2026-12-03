import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'Charging Location ID',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
          latitude: Type.Optional(
            Type.Number({ description: 'Latitude in degrees', examples: [59.911491] }),
          ),
          longitude: Type.Optional(
            Type.Number({ description: 'Longitude in degrees', examples: [10.757933] }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'User-supplied name for the Charging Location',
              examples: ['Home'],
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ chargingLocationId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ chargingLocationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ chargingLocationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
