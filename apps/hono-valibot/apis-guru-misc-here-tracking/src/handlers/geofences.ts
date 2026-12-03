import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        floor: v.optional(
          v.union([
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                  v.description('ID of the venue, which is associated with the geofence'),
                ),
              }),
            ),
            v.pipe(
              v.literal('null'),
              v.description(
                'Null option can be used to query for geofences without a floor property',
              ),
            ),
          ]),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['circle', 'polygon', 'poi'])),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: -180, maximum: 180 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-180),
                  v.maxValue(180),
                ),
                v.description('Latitude and longitude of Northwest and Southeast corners.'),
              ),
            ),
            v.length(4),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.object({
          definition: v.pipe(
            v.object({
              center: v.pipe(
                v.object({
                  lat: v.pipe(
                    v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                    v.description(
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    ),
                  ),
                  lng: v.pipe(
                    v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                    v.description(
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    ),
                  ),
                }),
                v.description('The coordinates of the center point of the circle.'),
              ),
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The building name'),
                    ),
                  }),
                  v.description('The building associated with the geofence'),
                ),
              ),
              radius: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description('The radius of the circle in meters.'),
              ),
            }),
            v.description('An object that defines the area of a circular geofence'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('A human-readable name of the geofence.'),
            ),
          ),
          type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.pipe(
            v.object({
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The building name'),
                    ),
                  }),
                  v.description('The building associated with the geofence'),
                ),
              ),
              points: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      lat: v.pipe(
                        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                        v.description(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                      ),
                      lng: v.pipe(
                        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                        v.description(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      ),
                    }),
                  ),
                  v.minLength(3),
                  v.maxLength(10),
                ),
                v.description(
                  'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                ),
              ),
            }),
            v.description('An object that defines the area of a polygonal geofence.'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('A human-readable name of the geofence.'),
            ),
          ),
          type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  floor: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                        v.description('The building ID'),
                      ),
                      level: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                          v.description('The floor of the geofence in integer format'),
                        ),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                        v.description('The building name'),
                      ),
                    }),
                    v.description('The building associated with the geofence'),
                  ),
                  location: v.pipe(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Address'),
                        ),
                        country: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Country'),
                        ),
                        position: v.pipe(
                          v.object({
                            lat: v.pipe(
                              v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                              v.description(
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              ),
                            ),
                            lng: v.pipe(
                              v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                              v.description(
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              ),
                            ),
                          }),
                          v.description('Coordinates for visualization purposes'),
                        ),
                        room: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                          v.description('The room ID'),
                        ),
                      }),
                    ),
                    v.description('Details of the geofence location'),
                  ),
                }),
              ),
              v.description('An object that defines the area of a POI geofence.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('A human-readable name of the geofence.'),
            ),
          ),
          type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-request-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'x-confirm': v.literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/geofences/v2/trainingTest',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          after: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.strictObject({
          wlan: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    band: v.optional(
                      v.pipe(
                        v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                        v.description(
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                        ),
                      ),
                    ),
                    mac: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        ),
                      ),
                      v.description(
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      ),
                    ),
                    powrx: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                      v.description('Received signal level (dBm) at the terminal (Optional)'),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time of the wlan measurement (UTC) (Optional)'),
                      ),
                    ),
                  }),
                  v.description('WLAN measurement'),
                ),
              ),
              v.minLength(2),
              v.maxLength(128),
            ),
            v.description('WLAN access points'),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofences/v2/:geofenceId',
    sValidator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    sValidator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.object({
          definition: v.pipe(
            v.object({
              center: v.pipe(
                v.object({
                  lat: v.pipe(
                    v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                    v.description(
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    ),
                  ),
                  lng: v.pipe(
                    v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                    v.description(
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    ),
                  ),
                }),
                v.description('The coordinates of the center point of the circle.'),
              ),
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The building name'),
                    ),
                  }),
                  v.description('The building associated with the geofence'),
                ),
              ),
              radius: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description('The radius of the circle in meters.'),
              ),
            }),
            v.description('An object that defines the area of a circular geofence'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('A human-readable name of the geofence.'),
            ),
          ),
          type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.pipe(
            v.object({
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('The building ID'),
                    ),
                    level: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor of the geofence in integer format'),
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The building name'),
                    ),
                  }),
                  v.description('The building associated with the geofence'),
                ),
              ),
              points: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      lat: v.pipe(
                        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                        v.description(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                      ),
                      lng: v.pipe(
                        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                        v.description(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      ),
                    }),
                  ),
                  v.minLength(3),
                  v.maxLength(10),
                ),
                v.description(
                  'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                ),
              ),
            }),
            v.description('An object that defines the area of a polygonal geofence.'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('A human-readable name of the geofence.'),
            ),
          ),
          type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
        }),
        v.object({
          definition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  floor: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                        v.description('The building ID'),
                      ),
                      level: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                          v.description('The floor of the geofence in integer format'),
                        ),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                        v.description('The building name'),
                      ),
                    }),
                    v.description('The building associated with the geofence'),
                  ),
                  location: v.pipe(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Address'),
                        ),
                        country: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                          v.description('Country'),
                        ),
                        position: v.pipe(
                          v.object({
                            lat: v.pipe(
                              v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                              v.description(
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              ),
                            ),
                            lng: v.pipe(
                              v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                              v.description(
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              ),
                            ),
                          }),
                          v.description('Coordinates for visualization purposes'),
                        ),
                        room: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                          v.description('The room ID'),
                        ),
                      }),
                    ),
                    v.description('Details of the geofence location'),
                  ),
                }),
              ),
              v.description('An object that defines the area of a POI geofence.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('A human-readable name of the geofence.'),
            ),
          ),
          type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    sValidator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    sValidator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          after: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.strictObject({
          wlan: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    band: v.optional(
                      v.pipe(
                        v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                        v.description(
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                        ),
                      ),
                    ),
                    mac: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        ),
                      ),
                      v.description(
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      ),
                    ),
                    powrx: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                      v.description('Received signal level (dBm) at the terminal (Optional)'),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time of the wlan measurement (UTC) (Optional)'),
                      ),
                    ),
                  }),
                  v.description('WLAN measurement'),
                ),
              ),
              v.minLength(2),
              v.maxLength(128),
            ),
            v.description('WLAN access points'),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
