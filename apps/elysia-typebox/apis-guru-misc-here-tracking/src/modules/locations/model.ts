import { t, type UnwrapSchema } from 'elysia'

export const LocationsModel = {
  getLocationsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    pageToken: t.Optional(t.String()),
    geofenceId: t.Optional(t.String({ format: 'uuid', description: 'Geofence ID' })),
    name: t.Optional(t.String()),
    street: t.Optional(t.String()),
    city: t.Optional(t.String()),
    postalCode: t.Optional(t.String()),
    state: t.Optional(t.String()),
    country: t.Optional(t.String()),
    locationId: t.Optional(t.String()),
    sort: t.Optional(
      t.Union([
        t.String({
          pattern: '^(locationId|name|street|city|postalCode|state|country):(asc|desc)$',
        }),
        t.Array(
          t.String({
            pattern: '^(locationId|name|street|city|postalCode|state|country):(asc|desc)$',
          }),
        ),
      ]),
    ),
    externalLocationId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description: 'External location id in external cloud',
      }),
    ),
  }),
  getLocationsV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getLocationsV4Response200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            address: t.Optional(
              t.Object(
                {
                  city: t.Optional(t.String({ maxLength: 100, description: 'City' })),
                  country: t.Optional(t.String({ maxLength: 100, description: 'Country' })),
                  postalCode: t.Optional(t.String({ maxLength: 10, description: 'Postal code' })),
                  state: t.Optional(t.String({ maxLength: 100, description: 'State' })),
                  street: t.Optional(t.String({ maxLength: 100, description: 'Street address' })),
                },
                { description: 'Location address.' },
              ),
            ),
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the location.' }),
            ),
            externalLocationId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 100,
                description: 'External location id in external cloud',
              }),
            ),
            geofenceId: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
              }),
            ),
            location: t.Optional(
              t.Object(
                {
                  lat: t.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: t.Number({
                    minimum: -180,
                    maximum: 180,
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                },
                { description: 'Location coordinates.' },
              ),
            ),
            locationId: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Location ID',
            }),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the location.' })),
          },
          {
            additionalProperties: false,
            example: {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
              name: 'Rostock Port',
            },
            description: 'Location object body.',
          },
        ),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of locations for query',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getLocationsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLocationsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLocationsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLocationsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postLocationsV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postLocationsV4Body: t.Union([t.Unknown(), t.Unknown()], {
    example: {
      description: 'Rostock Port Hafenbecken C',
      geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
      location: { lat: 54.155147, lng: 12.12204 },
      name: 'Rostock Port',
    },
    description: 'Body for creating a location.',
  }),
  postLocationsV4Response201: t.Object({
    locationId: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Location ID',
    }),
  }),
  postLocationsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLocationsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLocationsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  deleteLocationsV4Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'x-confirm': t.Literal('true'),
  }),
  deleteLocationsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLocationsV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getLocationsV4VersionResponse200: t.Unknown(),
  getLocationsV4ByLocationIdParams: t.Object({
    locationId: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    }),
  }),
  getLocationsV4ByLocationIdResponse200: t.Object(
    {
      address: t.Optional(
        t.Object(
          {
            city: t.Optional(t.String({ maxLength: 100, description: 'City' })),
            country: t.Optional(t.String({ maxLength: 100, description: 'Country' })),
            postalCode: t.Optional(t.String({ maxLength: 10, description: 'Postal code' })),
            state: t.Optional(t.String({ maxLength: 100, description: 'State' })),
            street: t.Optional(t.String({ maxLength: 100, description: 'Street address' })),
          },
          { description: 'Location address.' },
        ),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the location.' }),
      ),
      externalLocationId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 100,
          description: 'External location id in external cloud',
        }),
      ),
      geofenceId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
        }),
      ),
      location: t.Optional(
        t.Object(
          {
            lat: t.Number({
              minimum: -90,
              maximum: 90,
              description:
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            }),
            lng: t.Number({
              minimum: -180,
              maximum: 180,
              description:
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            }),
          },
          { description: 'Location coordinates.' },
        ),
      ),
      locationId: t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Location ID',
      }),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the location.' })),
    },
    {
      additionalProperties: false,
      example: {
        description: 'Rostock Port Hafenbecken C',
        geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
        location: { lat: 54.155147, lng: 12.12204 },
        locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
        name: 'Rostock Port',
      },
      description: 'Location object body.',
    },
  ),
  getLocationsV4ByLocationIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLocationsV4ByLocationIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLocationsV4ByLocationIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLocationsV4ByLocationIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLocationsV4ByLocationIdParams: t.Object({
    locationId: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    }),
  }),
  putLocationsV4ByLocationIdBody: t.Union([t.Unknown(), t.Unknown()], {
    example: {
      description: 'Rostock Port Hafenbecken C',
      geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
      location: { lat: 54.155147, lng: 12.12204 },
      name: 'Rostock Port',
    },
    description: 'Body for creating a location.',
  }),
  putLocationsV4ByLocationIdResponse200: t.Object(
    {
      address: t.Optional(
        t.Object(
          {
            city: t.Optional(t.String({ maxLength: 100, description: 'City' })),
            country: t.Optional(t.String({ maxLength: 100, description: 'Country' })),
            postalCode: t.Optional(t.String({ maxLength: 10, description: 'Postal code' })),
            state: t.Optional(t.String({ maxLength: 100, description: 'State' })),
            street: t.Optional(t.String({ maxLength: 100, description: 'Street address' })),
          },
          { description: 'Location address.' },
        ),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the location.' }),
      ),
      externalLocationId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 100,
          description: 'External location id in external cloud',
        }),
      ),
      geofenceId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
        }),
      ),
      location: t.Optional(
        t.Object(
          {
            lat: t.Number({
              minimum: -90,
              maximum: 90,
              description:
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            }),
            lng: t.Number({
              minimum: -180,
              maximum: 180,
              description:
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            }),
          },
          { description: 'Location coordinates.' },
        ),
      ),
      locationId: t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Location ID',
      }),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the location.' })),
    },
    {
      additionalProperties: false,
      example: {
        description: 'Rostock Port Hafenbecken C',
        geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
        location: { lat: 54.155147, lng: 12.12204 },
        locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
        name: 'Rostock Port',
      },
      description: 'Location object body.',
    },
  ),
  putLocationsV4ByLocationIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLocationsV4ByLocationIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLocationsV4ByLocationIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLocationsV4ByLocationIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4ByLocationIdParams: t.Object({
    locationId: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    }),
  }),
  deleteLocationsV4ByLocationIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4ByLocationIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4ByLocationIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLocationsV4ByLocationIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
} as const

export type LocationsModel = {
  [k in keyof typeof LocationsModel]: UnwrapSchema<(typeof LocationsModel)[k]>
}
