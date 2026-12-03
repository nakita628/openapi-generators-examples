import { t, type UnwrapSchema } from 'elysia'

export const DeviceAssociationsModel = {
  getDeviceAssociationsV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getDeviceAssociationsV2VersionResponse200: t.Unknown(),
  getDeviceAssociationsV2ByTrackingIdGeofencesParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getDeviceAssociationsV2ByTrackingIdGeofencesQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  getDeviceAssociationsV2ByTrackingIdGeofencesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getDeviceAssociationsV2ByTrackingIdGeofencesResponse200: t.Intersect(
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
            t.Object({
              geofence: t.Union([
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
                      { description: 'An object that defines the area of a polygonal geofence.' },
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
                    trainingStatus: t.Object({
                      metadata: t.Optional(
                        t.Object({
                          coordinate: t.Optional(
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
                              { description: 'Training data position' },
                            ),
                          ),
                          timestamp: t.Optional(
                            t.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description: 'Training data timestamp',
                            }),
                          ),
                          trackingId: t.Optional(
                            t.String({
                              minLength: 1,
                              maxLength: 50,
                              description:
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                            }),
                          ),
                          usedWlanApCount: t.Number({
                            description: 'The number of WLAN access point used in training',
                          }),
                        }),
                      ),
                      trained: t.Boolean({ description: 'True if the POI geofence is trained' }),
                    }),
                    type: t.Literal('poi', { description: 'The geofence type.' }),
                  },
                  { title: 'POI' },
                ),
              ]),
              id: t.String({ format: 'uuid', description: 'Geofence ID' }),
            }),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
    },
  ),
  getDeviceAssociationsV2ByTrackingIdGeofencesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getDeviceAssociationsV2ByTrackingIdGeofencesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getDeviceAssociationsV2ByTrackingIdGeofencesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getDeviceAssociationsV2ByTrackingIdGeofencesResponse404: t.Object({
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

export type DeviceAssociationsModel = {
  [k in keyof typeof DeviceAssociationsModel]: UnwrapSchema<(typeof DeviceAssociationsModel)[k]>
}
