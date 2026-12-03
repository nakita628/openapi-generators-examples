import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        floor: z
          .union([
            z.object({
              id: z
                .string()
                .min(1)
                .max(100)
                .meta({ description: 'ID of the venue, which is associated with the geofence' })
                .exactOptional(),
            }),
            z
              .literal('null')
              .meta({
                description:
                  'Null option can be used to query for geofences without a floor property',
              }),
          ])
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['circle', 'polygon', 'poi'])),
          )
          .exactOptional(),
        bbox: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(-180).max(180),
                  )
                  .meta({
                    description: 'Latitude and longitude of Northwest and Southeast corners.',
                  }),
              )
              .length(4),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          definition: z
            .object({
              center: z
                .object({
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                })
                .meta({ description: 'The coordinates of the center point of the circle.' }),
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              radius: z
                .number()
                .min(0)
                .meta({ description: 'The radius of the circle in meters.' }),
            })
            .meta({ description: 'An object that defines the area of a circular geofence' }),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('circle').meta({ description: 'The geofence type.' }),
        }),
        z.object({
          definition: z
            .object({
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              points: z
                .array(
                  z.object({
                    lat: z
                      .number()
                      .min(-90)
                      .max(90)
                      .meta({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                    lng: z
                      .number()
                      .min(-180)
                      .max(180)
                      .meta({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                  }),
                )
                .min(3)
                .max(10)
                .meta({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            })
            .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('polygon').meta({ description: 'The geofence type.' }),
        }),
        z.object({
          definition: z
            .object({
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              location: z
                .object({
                  address: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({ description: 'Address' })
                    .exactOptional(),
                  country: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({ description: 'Country' })
                    .exactOptional(),
                  position: z
                    .object({
                      lat: z
                        .number()
                        .min(-90)
                        .max(90)
                        .meta({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                      lng: z
                        .number()
                        .min(-180)
                        .max(180)
                        .meta({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                    })
                    .meta({ description: 'Coordinates for visualization purposes' })
                    .exactOptional(),
                  room: z
                    .string()
                    .min(1)
                    .max(100)
                    .meta({ description: 'The room ID' })
                    .exactOptional(),
                })
                .meta({ description: 'Details of the geofence location' })
                .exactOptional(),
            })
            .meta({ description: 'An object that defines the area of a POI geofence.' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('poi').meta({ description: 'The geofence type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/geofences/v2/trainingTest',
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          after: z
            .int()
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            }),
          before: z
            .int()
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            }),
          id: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        }),
        z.strictObject({
          wlan: z
            .array(
              z
                .strictObject({
                  band: z
                    .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                    .meta({
                      description:
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    })
                    .exactOptional(),
                  mac: z
                    .string()
                    .regex(
                      /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                    )
                    .meta({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                  powrx: z
                    .int()
                    .min(-128)
                    .max(0)
                    .meta({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                  timestamp: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
                    .exactOptional(),
                })
                .meta({ description: 'WLAN measurement' }),
            )
            .min(2)
            .max(128)
            .meta({ description: 'WLAN access points' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofences/v2/:geofenceId',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          definition: z
            .object({
              center: z
                .object({
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                })
                .meta({ description: 'The coordinates of the center point of the circle.' }),
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              radius: z
                .number()
                .min(0)
                .meta({ description: 'The radius of the circle in meters.' }),
            })
            .meta({ description: 'An object that defines the area of a circular geofence' }),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('circle').meta({ description: 'The geofence type.' }),
        }),
        z.object({
          definition: z
            .object({
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              points: z
                .array(
                  z.object({
                    lat: z
                      .number()
                      .min(-90)
                      .max(90)
                      .meta({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                    lng: z
                      .number()
                      .min(-180)
                      .max(180)
                      .meta({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                  }),
                )
                .min(3)
                .max(10)
                .meta({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            })
            .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('polygon').meta({ description: 'The geofence type.' }),
        }),
        z.object({
          definition: z
            .object({
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              location: z
                .object({
                  address: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({ description: 'Address' })
                    .exactOptional(),
                  country: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({ description: 'Country' })
                    .exactOptional(),
                  position: z
                    .object({
                      lat: z
                        .number()
                        .min(-90)
                        .max(90)
                        .meta({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                      lng: z
                        .number()
                        .min(-180)
                        .max(180)
                        .meta({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                    })
                    .meta({ description: 'Coordinates for visualization purposes' })
                    .exactOptional(),
                  room: z
                    .string()
                    .min(1)
                    .max(100)
                    .meta({ description: 'The room ID' })
                    .exactOptional(),
                })
                .meta({ description: 'Details of the geofence location' })
                .exactOptional(),
            })
            .meta({ description: 'An object that defines the area of a POI geofence.' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('poi').meta({ description: 'The geofence type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          after: z
            .int()
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            }),
          before: z
            .int()
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            }),
          id: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        }),
        z.strictObject({
          wlan: z
            .array(
              z
                .strictObject({
                  band: z
                    .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                    .meta({
                      description:
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    })
                    .exactOptional(),
                  mac: z
                    .string()
                    .regex(
                      /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                    )
                    .meta({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                  powrx: z
                    .int()
                    .min(-128)
                    .max(0)
                    .meta({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                  timestamp: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
                    .exactOptional(),
                })
                .meta({ description: 'WLAN measurement' }),
            )
            .min(2)
            .max(128)
            .meta({ description: 'WLAN access points' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
