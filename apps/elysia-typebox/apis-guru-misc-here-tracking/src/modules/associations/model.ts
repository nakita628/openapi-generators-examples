import { t, type UnwrapSchema } from 'elysia'

export const AssociationsModel = {
  putAssociationsV3DevicesBatchUpdateQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putAssociationsV3DevicesBatchUpdateHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putAssociationsV3DevicesBatchUpdateBody: t.Object(
    {
      newRules: t.Object(
        {
          geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 15,
            description: 'Array of geofence IDs',
          }),
          ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
            maxItems: 15,
            description: 'Array of rule IDs',
          }),
        },
        { additionalProperties: false, description: 'Rules to be associated to the devices' },
      ),
      oldRules: t.Object(
        {
          geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 15,
            description: 'Array of geofence IDs',
          }),
          ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
            maxItems: 15,
            description: 'Array of rule IDs',
          }),
        },
        { additionalProperties: false, description: 'Rules to be disassociated from the devices' },
      ),
      trackingIds: t.Array(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
        {
          minItems: 1,
          maxItems: 50,
          description: 'Array of tracking IDs (external IDs are also permitted here)',
        },
      ),
    },
    {
      additionalProperties: false,
      description:
        'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
    },
  ),
  putAssociationsV3DevicesBatchUpdateResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3DevicesBatchUpdateResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3DevicesBatchUpdateResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchCreateParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  postAssociationsV3DevicesByTrackingIdBatchCreateQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchCreateHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchCreateBody: t.Object(
    {
      geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 15,
        description: 'Array of geofence IDs',
      }),
      ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 15,
        description: 'Array of rule IDs',
      }),
    },
    {
      additionalProperties: false,
      description:
        'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
    },
  ),
  postAssociationsV3DevicesByTrackingIdBatchCreateResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchCreateResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchCreateResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchDeleteParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  postAssociationsV3DevicesByTrackingIdBatchDeleteQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchDeleteHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchDeleteBody: t.Object(
    {
      geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 15,
        description: 'Array of geofence IDs',
      }),
      ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 15,
        description: 'Array of rule IDs',
      }),
    },
    {
      additionalProperties: false,
      description:
        'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
    },
  ),
  postAssociationsV3DevicesByTrackingIdBatchDeleteResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchDeleteResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postAssociationsV3DevicesByTrackingIdBatchDeleteResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3GeofencesByGeofenceIdParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
  }),
  getAssociationsV3GeofencesByGeofenceIdQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getAssociationsV3GeofencesByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getAssociationsV3GeofencesByGeofenceIdResponse200: t.Intersect(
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
                appId: t.Optional(
                  t.String({
                    minLength: 8,
                    description:
                      'Virtual device application ID, only present when the device is virtual',
                  }),
                ),
                externalId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                ),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              },
              { description: 'Response body contains a single device object.\n' },
            ),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
    },
  ),
  getAssociationsV3GeofencesByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3GeofencesByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3GeofencesByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3GeofencesByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getAssociationsV3RulesByRuleIdParams: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  getAssociationsV3RulesByRuleIdQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getAssociationsV3RulesByRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getAssociationsV3RulesByRuleIdResponse200: t.Intersect(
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
                appId: t.Optional(
                  t.String({
                    minLength: 8,
                    description:
                      'Virtual device application ID, only present when the device is virtual',
                  }),
                ),
                externalId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                ),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              },
              { description: 'Response body contains a single device object.\n' },
            ),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
    },
  ),
  getAssociationsV3RulesByRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3RulesByRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3RulesByRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3RulesByRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3SensorsBySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  getAssociationsV3SensorsBySensorRuleIdQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getAssociationsV3SensorsBySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getAssociationsV3SensorsBySensorRuleIdResponse200: t.Intersect(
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
                appId: t.Optional(
                  t.String({
                    minLength: 8,
                    description:
                      'Virtual device application ID, only present when the device is virtual',
                  }),
                ),
                externalId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                ),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              },
              { description: 'Response body contains a single device object.\n' },
            ),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
    },
  ),
  getAssociationsV3SensorsBySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3SensorsBySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3SensorsBySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3SensorsBySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3VersionResponse200: t.Unknown(),
  getAssociationsV3ByTrackingIdGeofencesParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getAssociationsV3ByTrackingIdGeofencesQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    type: t.Optional(t.Array(t.UnionEnum(['circle', 'polygon', 'poi'], { default: undefined }))),
  }),
  getAssociationsV3ByTrackingIdGeofencesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getAssociationsV3ByTrackingIdGeofencesResponse200: t.Intersect(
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
  getAssociationsV3ByTrackingIdGeofencesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdGeofencesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdGeofencesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdGeofencesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdRulesParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getAssociationsV3ByTrackingIdRulesQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getAssociationsV3ByTrackingIdRulesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getAssociationsV3ByTrackingIdRulesResponse200: t.Intersect(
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
              rule: t.Union([
                t.Object(
                  {
                    description: t.Optional(
                      t.String({ maxLength: 1000, description: 'Rule description' }),
                    ),
                    name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                    threshold: t.Object(
                      {
                        durationS: t.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: 'Duration in seconds',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                      },
                    ),
                    type: t.Literal('detention', { description: 'The rule type' }),
                  },
                  { additionalProperties: false, title: 'Detention' },
                ),
                t.Object(
                  {
                    description: t.Optional(
                      t.String({ maxLength: 1000, description: 'Rule description' }),
                    ),
                    name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                    threshold: t.Object(
                      {
                        durationS: t.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: 'Duration in seconds',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                      },
                    ),
                    type: t.Literal('dwelling', { description: 'The rule type' }),
                  },
                  { additionalProperties: false, title: 'Dwelling' },
                ),
                t.Object(
                  {
                    description: t.Optional(
                      t.String({ maxLength: 1000, description: 'Rule description' }),
                    ),
                    name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                    threshold: t.Object(
                      {
                        durationS: t.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: 'Duration in seconds',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                      },
                    ),
                    type: t.Literal('utilization', { description: 'The rule type' }),
                  },
                  { additionalProperties: false, title: 'Utilization' },
                ),
                t.Object(
                  {
                    description: t.Optional(
                      t.String({ maxLength: 1000, description: 'Rule description' }),
                    ),
                    name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                    type: t.Literal('online', { description: 'The rule type' }),
                  },
                  { additionalProperties: false, title: 'Online' },
                ),
              ]),
              ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
            }),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of rule objects, count indicating the number of returned rules,\nand pageToken if available. If no rules are found, an object with empty data array is returned.\n',
    },
  ),
  getAssociationsV3ByTrackingIdRulesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdRulesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdRulesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdRulesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdParams: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdRulesByRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdParams: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdSensorsParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getAssociationsV3ByTrackingIdSensorsQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getAssociationsV3ByTrackingIdSensorsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getAssociationsV3ByTrackingIdSensorsResponse200: t.Intersect(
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
                description: t.Optional(t.String()),
                id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                name: t.Optional(t.String()),
                range: t.Optional(
                  t.Object({
                    begin: t.Number({ description: 'The lower threshold value.' }),
                    end: t.Number({ description: 'The upper threshold value.' }),
                  }),
                ),
                threshold: t.Optional(
                  t.Object({ value: t.Number({ description: 'Threshold value' }) }),
                ),
                type: t.UnionEnum(
                  [
                    'attach',
                    'battery',
                    'humidity',
                    'pressure',
                    'tamper',
                    'temperature',
                    'acceleration',
                  ],
                  { description: 'The sensor type.', default: undefined },
                ),
              },
              { description: 'Response body contains a single sensor rule object' },
            ),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
    },
  ),
  getAssociationsV3ByTrackingIdSensorsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdSensorsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdSensorsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getAssociationsV3ByTrackingIdSensorsResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse404: t.Object({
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

export type AssociationsModel = {
  [k in keyof typeof AssociationsModel]: UnwrapSchema<(typeof AssociationsModel)[k]>
}
