import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        floor: Type.Optional(
          Type.Union([
            Type.Object({
              id: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 100,
                  description: 'ID of the venue, which is associated with the geofence',
                }),
              ),
            }),
            Type.Literal('null', {
              description:
                'Null option can be used to query for geofences without a floor property',
            }),
          ]),
        ),
        type: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('circle'), Type.Literal('polygon'), Type.Literal('poi')]),
          ),
        ),
        bbox: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -180,
                  () => 'must be >= -180',
                ),
                (value) => Number(value) <= 180,
                () => 'must be <= 180',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 4, maxItems: 4 },
          ),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          definition: Type.Object(
            {
              center: Type.Object(
                {
                  lat: Type.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Type.Number({
                    minimum: -180,
                    maximum: 180,
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                },
                { description: 'The coordinates of the center point of the circle.' },
              ),
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description: 'The building ID',
                    }),
                    level: Type.Optional(
                      Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor of the geofence in integer format',
                      }),
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 255,
                      description: 'The building name',
                    }),
                  },
                  { description: 'The building associated with the geofence' },
                ),
              ),
              radius: Type.Number({
                minimum: 0,
                description: 'The radius of the circle in meters.',
              }),
            },
            { description: 'An object that defines the area of a circular geofence' },
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('circle', { description: 'The geofence type.' }),
        }),
        Type.Object({
          definition: Type.Object(
            {
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description: 'The building ID',
                    }),
                    level: Type.Optional(
                      Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor of the geofence in integer format',
                      }),
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 255,
                      description: 'The building name',
                    }),
                  },
                  { description: 'The building associated with the geofence' },
                ),
              ),
              points: Type.Array(
                Type.Object({
                  lat: Type.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Type.Number({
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
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('polygon', { description: 'The geofence type.' }),
        }),
        Type.Object({
          definition: Type.Optional(
            Type.Object(
              {
                floor: Type.Optional(
                  Type.Object(
                    {
                      id: Type.String({
                        minLength: 1,
                        maxLength: 100,
                        description: 'The building ID',
                      }),
                      level: Type.Optional(
                        Type.Number({
                          minimum: -999,
                          maximum: 999,
                          description: 'The floor of the geofence in integer format',
                        }),
                      ),
                      name: Type.String({
                        minLength: 1,
                        maxLength: 255,
                        description: 'The building name',
                      }),
                    },
                    { description: 'The building associated with the geofence' },
                  ),
                ),
                location: Type.Optional(
                  Type.Object(
                    {
                      address: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                      ),
                      country: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 255, description: 'Country' }),
                      ),
                      position: Type.Optional(
                        Type.Object(
                          {
                            lat: Type.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Type.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          },
                          { description: 'Coordinates for visualization purposes' },
                        ),
                      ),
                      room: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
                      ),
                    },
                    { description: 'Details of the geofence location' },
                  ),
                ),
              },
              { description: 'An object that defines the area of a POI geofence.' },
            ),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('poi', { description: 'The geofence type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
        'x-confirm': Type.Literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/geofences/v2/trainingTest',
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            after: Type.Integer({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            }),
            before: Type.Integer({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            }),
            id: Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            wlan: Type.Array(
              Type.Object(
                {
                  band: Type.Optional(
                    Type.Union([Type.Literal(2.4), Type.Literal(3.65), Type.Literal(5)], {
                      description:
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    }),
                  ),
                  mac: Type.String({
                    pattern:
                      '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                    description:
                      "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                  }),
                  powrx: Type.Integer({
                    minimum: -128,
                    maximum: 0,
                    description: 'Received signal level (dBm) at the terminal (Optional)',
                  }),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the wlan measurement (UTC) (Optional)',
                    }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofences/v2/:geofenceId',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          definition: Type.Object(
            {
              center: Type.Object(
                {
                  lat: Type.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Type.Number({
                    minimum: -180,
                    maximum: 180,
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                },
                { description: 'The coordinates of the center point of the circle.' },
              ),
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description: 'The building ID',
                    }),
                    level: Type.Optional(
                      Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor of the geofence in integer format',
                      }),
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 255,
                      description: 'The building name',
                    }),
                  },
                  { description: 'The building associated with the geofence' },
                ),
              ),
              radius: Type.Number({
                minimum: 0,
                description: 'The radius of the circle in meters.',
              }),
            },
            { description: 'An object that defines the area of a circular geofence' },
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('circle', { description: 'The geofence type.' }),
        }),
        Type.Object({
          definition: Type.Object(
            {
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description: 'The building ID',
                    }),
                    level: Type.Optional(
                      Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor of the geofence in integer format',
                      }),
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 255,
                      description: 'The building name',
                    }),
                  },
                  { description: 'The building associated with the geofence' },
                ),
              ),
              points: Type.Array(
                Type.Object({
                  lat: Type.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Type.Number({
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
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('polygon', { description: 'The geofence type.' }),
        }),
        Type.Object({
          definition: Type.Optional(
            Type.Object(
              {
                floor: Type.Optional(
                  Type.Object(
                    {
                      id: Type.String({
                        minLength: 1,
                        maxLength: 100,
                        description: 'The building ID',
                      }),
                      level: Type.Optional(
                        Type.Number({
                          minimum: -999,
                          maximum: 999,
                          description: 'The floor of the geofence in integer format',
                        }),
                      ),
                      name: Type.String({
                        minLength: 1,
                        maxLength: 255,
                        description: 'The building name',
                      }),
                    },
                    { description: 'The building associated with the geofence' },
                  ),
                ),
                location: Type.Optional(
                  Type.Object(
                    {
                      address: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                      ),
                      country: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 255, description: 'Country' }),
                      ),
                      position: Type.Optional(
                        Type.Object(
                          {
                            lat: Type.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Type.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          },
                          { description: 'Coordinates for visualization purposes' },
                        ),
                      ),
                      room: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
                      ),
                    },
                    { description: 'Details of the geofence location' },
                  ),
                ),
              },
              { description: 'An object that defines the area of a POI geofence.' },
            ),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('poi', { description: 'The geofence type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            after: Type.Integer({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            }),
            before: Type.Integer({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            }),
            id: Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            wlan: Type.Array(
              Type.Object(
                {
                  band: Type.Optional(
                    Type.Union([Type.Literal(2.4), Type.Literal(3.65), Type.Literal(5)], {
                      description:
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    }),
                  ),
                  mac: Type.String({
                    pattern:
                      '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                    description:
                      "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                  }),
                  powrx: Type.Integer({
                    minimum: -128,
                    maximum: 0,
                    description: 'Received signal level (dBm) at the terminal (Optional)',
                  }),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the wlan measurement (UTC) (Optional)',
                    }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
