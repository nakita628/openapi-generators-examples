import { t, type UnwrapSchema } from 'elysia'

export const TransitionsModel = {
  getTransitionsV2DevicesByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getTransitionsV2DevicesByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    before: t.Optional(t.Number({ minimum: 1 })),
    after: t.Optional(t.Number({ minimum: 0 })),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getTransitionsV2DevicesByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getTransitionsV2DevicesByTrackingIdResponse200: t.Intersect(
    [
      t.Object({
        count: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 100,
            description: 'The number of items in the response.',
            default: 100,
          }),
        ),
        pageToken: t.Optional(
          t.String({
            description: 'A token that can be used to retrieve the next page of the response.',
          }),
        ),
      }),
      t.Object({
        data: t.Optional(
          t.Array(
            t.Object(
              {
                geofence: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        definition: t.Object(
                          {
                            center: t.Object(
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
                              { description: 'The coordinates of the center point of the circle.' },
                            ),
                            floor: t.Optional(
                              t.Object(
                                {
                                  id: t.String({
                                    minLength: 1,
                                    maxLength: 100,
                                    description: 'The building ID',
                                  }),
                                  level: t.Optional(
                                    t.Number({
                                      minimum: -999,
                                      maximum: 999,
                                      description: 'The floor of the geofence in integer format',
                                    }),
                                  ),
                                  name: t.String({
                                    minLength: 1,
                                    maxLength: 255,
                                    description: 'The building name',
                                  }),
                                },
                                { description: 'The building associated with the geofence' },
                              ),
                            ),
                            radius: t.Number({
                              minimum: 0,
                              description: 'The radius of the circle in meters.',
                            }),
                          },
                          { description: 'An object that defines the area of a circular geofence' },
                        ),
                        description: t.Optional(
                          t.String({
                            maxLength: 1000,
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: t.Optional(
                          t.String({
                            maxLength: 50,
                            description: 'A human-readable name of the geofence.',
                          }),
                        ),
                        type: t.Literal('circle', { description: 'The geofence type.' }),
                      },
                      { title: 'Circle' },
                    ),
                    t.Object(
                      {
                        definition: t.Object(
                          {
                            floor: t.Optional(
                              t.Object(
                                {
                                  id: t.String({
                                    minLength: 1,
                                    maxLength: 100,
                                    description: 'The building ID',
                                  }),
                                  level: t.Optional(
                                    t.Number({
                                      minimum: -999,
                                      maximum: 999,
                                      description: 'The floor of the geofence in integer format',
                                    }),
                                  ),
                                  name: t.String({
                                    minLength: 1,
                                    maxLength: 255,
                                    description: 'The building name',
                                  }),
                                },
                                { description: 'The building associated with the geofence' },
                              ),
                            ),
                            points: t.Array(
                              t.Object({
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
                              }),
                              {
                                minItems: 3,
                                maxItems: 10,
                                description:
                                  'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                              },
                            ),
                          },
                          {
                            description: 'An object that defines the area of a polygonal geofence.',
                          },
                        ),
                        description: t.Optional(
                          t.String({
                            maxLength: 1000,
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: t.Optional(
                          t.String({
                            maxLength: 50,
                            description: 'A human-readable name of the geofence.',
                          }),
                        ),
                        type: t.Literal('polygon', { description: 'The geofence type.' }),
                      },
                      { title: 'Polygon' },
                    ),
                    t.Object(
                      {
                        definition: t.Optional(
                          t.Object(
                            {
                              floor: t.Optional(
                                t.Object(
                                  {
                                    id: t.String({
                                      minLength: 1,
                                      maxLength: 100,
                                      description: 'The building ID',
                                    }),
                                    level: t.Optional(
                                      t.Number({
                                        minimum: -999,
                                        maximum: 999,
                                        description: 'The floor of the geofence in integer format',
                                      }),
                                    ),
                                    name: t.String({
                                      minLength: 1,
                                      maxLength: 255,
                                      description: 'The building name',
                                    }),
                                  },
                                  { description: 'The building associated with the geofence' },
                                ),
                              ),
                              location: t.Optional(
                                t.Object(
                                  {
                                    address: t.Optional(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 255,
                                        description: 'Address',
                                      }),
                                    ),
                                    country: t.Optional(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 255,
                                        description: 'Country',
                                      }),
                                    ),
                                    position: t.Optional(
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
                                        { description: 'Coordinates for visualization purposes' },
                                      ),
                                    ),
                                    room: t.Optional(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 100,
                                        description: 'The room ID',
                                      }),
                                    ),
                                  },
                                  { description: 'Details of the geofence location' },
                                ),
                              ),
                            },
                            { description: 'An object that defines the area of a POI geofence.' },
                          ),
                        ),
                        description: t.Optional(
                          t.String({
                            maxLength: 1000,
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: t.Optional(
                          t.String({
                            maxLength: 50,
                            description: 'A human-readable name of the geofence.',
                          }),
                        ),
                        type: t.Literal('poi', { description: 'The geofence type.' }),
                      },
                      { title: 'POI' },
                    ),
                  ]),
                ),
                geofenceId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                inOut: t.UnionEnum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE'], { default: undefined }),
                notificationStatus: t.UnionEnum(['SENT', 'NOT_SENT'], { default: undefined }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              },
              {
                additionalProperties: false,
                example: {
                  geofence:
                    '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
                  geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                  inOut: 'PING_IN_FENCE',
                  notificationStatus: 'NOT_SENT',
                  timestamp: 1499258057036,
                  trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                },
                description:
                  '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
              },
            ),
          ),
        ),
      }),
    ],
    {
      example: {
        count: 2,
        data: [
          {
            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
            inOut: 'PING_OUTSIDE_FENCE',
            notificationStatus: 'SENT',
            timestamp: 1499258184142,
            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
          },
          {
            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
            inOut: 'PING_IN_FENCE',
            notificationStatus: 'NOT_SENT',
            timestamp: 1499258057035,
            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
          },
        ],
        pageToken: '1234abcd',
      },
      description:
        'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
    },
  ),
  getTransitionsV2DevicesByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTransitionsV2DevicesByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTransitionsV2DevicesByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTransitionsV2DevicesByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTransitionsV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getTransitionsV2VersionResponse200: t.Unknown(),
} as const

export type TransitionsModel = {
  [k in keyof typeof TransitionsModel]: UnwrapSchema<(typeof TransitionsModel)[k]>
}
