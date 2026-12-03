import { t, type UnwrapSchema } from 'elysia'

export const GeofencesModel = {
  getGeofencesV2Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    floor: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 100,
                description: 'ID of the venue, which is associated with the geofence',
              }),
            ),
          },
          { title: 'Floor ID' },
        ),
        t.Literal('null', {
          title: 'No `floor` property',
          description: 'Null option can be used to query for geofences without a floor property',
        }),
      ]),
    ),
    type: t.Optional(t.Array(t.UnionEnum(['circle', 'polygon', 'poi'], { default: undefined }))),
    bbox: t.Optional(
      t.Array(
        t.Number({
          minimum: -180,
          maximum: 180,
          description: 'Latitude and longitude of Northwest and Southeast corners.',
        }),
        { minItems: 4, maxItems: 4 },
      ),
    ),
    fields: t.Optional(t.Array(t.String())),
  }),
  getGeofencesV2Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getGeofencesV2Response200: t.Intersect(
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
  getGeofencesV2Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postGeofencesV2Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postGeofencesV2Body: t.Union([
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
                  id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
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
            radius: t.Number({ minimum: 0, description: 'The radius of the circle in meters.' }),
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
          t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
                  id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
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
          t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
                    id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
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
                      t.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                    ),
                    country: t.Optional(
                      t.String({ minLength: 1, maxLength: 255, description: 'Country' }),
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
                      t.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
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
          t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
        ),
        type: t.Literal('poi', { description: 'The geofence type.' }),
      },
      { title: 'POI' },
    ),
  ]),
  postGeofencesV2Response201: t.Object({
    id: t.String({ format: 'uuid', description: 'Geofence ID' }),
    message: t.Optional(t.String()),
  }),
  postGeofencesV2Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  deleteGeofencesV2Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'x-confirm': t.Literal('true'),
  }),
  deleteGeofencesV2Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  postGeofencesV2TrainingTestHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postGeofencesV2TrainingTestBody: t.Union([
    t.Object(
      {
        after: t.Integer({
          maximum: 9007199254740991,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
        }),
        before: t.Integer({
          maximum: 9007199254740991,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
        }),
        id: t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        wlan: t.Array(
          t.Object(
            {
              band: t.Optional(
                t.UnionEnum([2.4, 3.65, 5], {
                  description:
                    'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                  default: undefined,
                }),
              ),
              mac: t.String({
                pattern:
                  '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                description:
                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
              }),
              powrx: t.Integer({
                minimum: -128,
                maximum: 0,
                description: 'Received signal level (dBm) at the terminal (Optional)',
              }),
              timestamp: t.Optional(
                t.Date({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
              ),
            },
            { additionalProperties: false, description: 'WLAN measurement' },
          ),
          { minItems: 2, maxItems: 128, description: 'WLAN access points' },
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  postGeofencesV2TrainingTestResponse200: t.Object({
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
          t.Integer({ minimum: 2, maximum: 4102448400000, description: 'Training data timestamp' }),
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
    reason: t.Optional(t.String()),
    success: t.Boolean(),
  }),
  postGeofencesV2TrainingTestResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2TrainingTestResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2TrainingTestResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2TrainingTestResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2TrainingTestResponse422: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2VersionResponse200: t.Unknown(),
  getGeofencesV2ByGeofenceIdParams: t.Object({ geofenceId: t.String({ format: 'uuid' }) }),
  getGeofencesV2ByGeofenceIdQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getGeofencesV2ByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getGeofencesV2ByGeofenceIdResponse200: t.Object(
    {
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
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
                          t.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                        ),
                        country: t.Optional(
                          t.String({ minLength: 1, maxLength: 255, description: 'Country' }),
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
                          t.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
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
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
    },
    { description: 'Response body contains a single geofence object' },
  ),
  getGeofencesV2ByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2ByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2ByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofencesV2ByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofencesV2ByGeofenceIdParams: t.Object({ geofenceId: t.String({ format: 'uuid' }) }),
  putGeofencesV2ByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putGeofencesV2ByGeofenceIdBody: t.Union([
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
                  id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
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
            radius: t.Number({ minimum: 0, description: 'The radius of the circle in meters.' }),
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
          t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
                  id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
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
          t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
                    id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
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
                      t.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                    ),
                    country: t.Optional(
                      t.String({ minLength: 1, maxLength: 255, description: 'Country' }),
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
                      t.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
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
          t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
        ),
        type: t.Literal('poi', { description: 'The geofence type.' }),
      },
      { title: 'POI' },
    ),
  ]),
  putGeofencesV2ByGeofenceIdResponse200: t.Object(
    {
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
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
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
                          t.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                        ),
                        country: t.Optional(
                          t.String({ minLength: 1, maxLength: 255, description: 'Country' }),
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
                          t.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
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
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
            ),
            type: t.Literal('poi', { description: 'The geofence type.' }),
          },
          { title: 'POI' },
        ),
      ]),
      id: t.String({ format: 'uuid', description: 'Geofence ID' }),
    },
    { description: 'Response body contains a single geofence object' },
  ),
  putGeofencesV2ByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofencesV2ByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofencesV2ByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofencesV2ByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2ByGeofenceIdParams: t.Object({ geofenceId: t.String({ format: 'uuid' }) }),
  deleteGeofencesV2ByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteGeofencesV2ByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2ByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2ByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2ByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofencesV2ByGeofenceIdResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingBody: t.Union([
    t.Object(
      {
        after: t.Integer({
          maximum: 9007199254740991,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
        }),
        before: t.Integer({
          maximum: 9007199254740991,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
        }),
        id: t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        wlan: t.Array(
          t.Object(
            {
              band: t.Optional(
                t.UnionEnum([2.4, 3.65, 5], {
                  description:
                    'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                  default: undefined,
                }),
              ),
              mac: t.String({
                pattern:
                  '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                description:
                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
              }),
              powrx: t.Integer({
                minimum: -128,
                maximum: 0,
                description: 'Received signal level (dBm) at the terminal (Optional)',
              }),
              timestamp: t.Optional(
                t.Date({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
              ),
            },
            { additionalProperties: false, description: 'WLAN measurement' },
          ),
          { minItems: 2, maxItems: 128, description: 'WLAN access points' },
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  postGeofencesV2ByGeofenceIdPoiTrainingResponse200: t.Object({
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
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postGeofencesV2ByGeofenceIdPoiTrainingResponse422: t.Object({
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

export type GeofencesModel = {
  [k in keyof typeof GeofencesModel]: UnwrapSchema<(typeof GeofencesModel)[k]>
}
