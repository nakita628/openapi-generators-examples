import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const geofencesRouter = t.router({
  getGeofencesV2: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'floor?': type(
          type({
            'id?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('ID of the venue, which is associated with the geofence'),
          }),
        ).or(
          type("'null'").describe(
            'Null option can be used to query for geofences without a floor property',
          ),
        ),
        'type?': type("'circle' | 'polygon' | 'poi'").array(),
        'bbox?': type(
          type(
            type('number >= -180 & number <= 180').describe(
              'Latitude and longitude of Northwest and Southeast corners.',
            ),
          ).array(),
        ).and(type('unknown[] == 4')),
        'fields?': 'string[]',
      }),
    )
    .output(
      type(
        type({
          'count?': type('number.integer >= 0 & number.integer <= 100').describe(
            'The number of items in the response.',
          ),
          'pageToken?': type('string').describe(
            'A token that can be used to retrieve the next page of the response.',
          ),
        }),
      )
        .and(
          type({
            'data?': type(
              type({
                geofence: type(
                  type(
                    type({
                      definition: type({
                        center: type({
                          lat: type('number >= -90 & number <= 90').describe(
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          ),
                          lng: type('number >= -180 & number <= 180').describe(
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          ),
                        }).describe('The coordinates of the center point of the circle.'),
                        'floor?': type({
                          id: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                            )
                            .describe('The building ID'),
                          'level?': type('number >= -999 & number <= 999').describe(
                            'The floor of the geofence in integer format',
                          ),
                          name: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                            )
                            .describe('The building name'),
                        }).describe('The building associated with the geofence'),
                        radius: type('number >= 0').describe('The radius of the circle in meters.'),
                      }).describe('An object that defines the area of a circular geofence'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe(
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                        ),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('A human-readable name of the geofence.'),
                      type: type("'circle'").describe('The geofence type.'),
                    }),
                  ).or(
                    type({
                      definition: type({
                        'floor?': type({
                          id: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                            )
                            .describe('The building ID'),
                          'level?': type('number >= -999 & number <= 999').describe(
                            'The floor of the geofence in integer format',
                          ),
                          name: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                            )
                            .describe('The building name'),
                        }).describe('The building associated with the geofence'),
                        points: type(
                          type(
                            type({
                              lat: type('number >= -90 & number <= 90').describe(
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              ),
                              lng: type('number >= -180 & number <= 180').describe(
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              ),
                            }),
                          ).array(),
                        )
                          .and(type('3 <= unknown[] <= 10'))
                          .describe(
                            'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                          ),
                      }).describe('An object that defines the area of a polygonal geofence.'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe(
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                        ),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('A human-readable name of the geofence.'),
                      type: type("'polygon'").describe('The geofence type.'),
                    }),
                  ),
                ).or(
                  type({
                    'definition?': type({
                      'floor?': type({
                        id: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                          )
                          .describe('The building ID'),
                        'level?': type('number >= -999 & number <= 999').describe(
                          'The floor of the geofence in integer format',
                        ),
                        name: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                          )
                          .describe('The building name'),
                      }).describe('The building associated with the geofence'),
                      'location?': type({
                        'address?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                          )
                          .describe('Address'),
                        'country?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                          )
                          .describe('Country'),
                        'position?': type({
                          lat: type('number >= -90 & number <= 90').describe(
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          ),
                          lng: type('number >= -180 & number <= 180').describe(
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          ),
                        }).describe('Coordinates for visualization purposes'),
                        'room?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                          )
                          .describe('The room ID'),
                      }).describe('Details of the geofence location'),
                    }).describe('An object that defines the area of a POI geofence.'),
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe(
                        'A description of the area that the geofence encloses and the purpose of the geofence.',
                      ),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('A human-readable name of the geofence.'),
                    trainingStatus: type({
                      'metadata?': type({
                        'coordinate?': type({
                          lat: type('number >= -90 & number <= 90').describe(
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          ),
                          lng: type('number >= -180 & number <= 180').describe(
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          ),
                        }).describe('Training data position'),
                        'timestamp?': type(
                          'number.integer >= 2 & number.integer <= 4102448400000',
                        ).describe('Training data timestamp'),
                        'trackingId?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                          ),
                        usedWlanApCount: type('number').describe(
                          'The number of WLAN access point used in training',
                        ),
                      }),
                      trained: type('boolean').describe('True if the POI geofence is trained'),
                    }),
                    type: type("'poi'").describe('The geofence type.'),
                  }),
                ),
                id: type('string.uuid').describe('Geofence ID'),
              }),
            ).array(),
          }),
        )
        .describe(
          'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        body: type(
          type(
            type({
              definition: type({
                center: type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('The coordinates of the center point of the circle.'),
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                radius: type('number >= 0').describe('The radius of the circle in meters.'),
              }).describe('An object that defines the area of a circular geofence'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'circle'").describe('The geofence type.'),
            }),
          ).or(
            type({
              definition: type({
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                points: type(
                  type(
                    type({
                      lat: type('number >= -90 & number <= 90').describe(
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      ),
                      lng: type('number >= -180 & number <= 180').describe(
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      ),
                    }),
                  ).array(),
                )
                  .and(type('3 <= unknown[] <= 10'))
                  .describe(
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                  ),
              }).describe('An object that defines the area of a polygonal geofence.'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'polygon'").describe('The geofence type.'),
            }),
          ),
        ).or(
          type({
            'definition?': type({
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              'location?': type({
                'address?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Address'),
                'country?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Country'),
                'position?': type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('Coordinates for visualization purposes'),
                'room?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The room ID'),
              }).describe('Details of the geofence location'),
            }).describe('An object that defines the area of a POI geofence.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'poi'").describe('The geofence type.'),
          }),
        ),
      }),
    )
    .output(type({ id: type('string.uuid').describe('Geofence ID'), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesV2: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2TrainingTest: t.procedure
    .input(
      type(
        type({
          after: type('number.integer').describe(
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
          ),
          before: type('number.integer').describe(
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
          ),
          id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          '+': 'reject',
        }),
      ).or(
        type({
          wlan: type(
            type(
              type({
                'band?': type('2.4 | 3.65 | 5').describe(
                  'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                ),
                mac: type('string')
                  .and(
                    /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                  )
                  .describe(
                    "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                  ),
                powrx: type('number.integer >= -128 & number.integer <= 0').describe(
                  'Received signal level (dBm) at the terminal (Optional)',
                ),
                'timestamp?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Time of the wlan measurement (UTC) (Optional)'),
                '+': 'reject',
              }).describe('WLAN measurement'),
            ).array(),
          )
            .and(type('2 <= unknown[] <= 128'))
            .describe('WLAN access points'),
          '+': 'reject',
        }),
      ),
    )
    .output(
      type({
        'metadata?': type({
          'coordinate?': type({
            lat: type('number >= -90 & number <= 90').describe(
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            ),
            lng: type('number >= -180 & number <= 180').describe(
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            ),
          }).describe('Training data position'),
          'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
            'Training data timestamp',
          ),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          usedWlanApCount: type('number').describe(
            'The number of WLAN access point used in training',
          ),
        }),
        'reason?': 'string',
        success: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2GeofenceId: t.procedure
    .input(type({ geofenceId: 'string.uuid', 'fields?': 'string[]' }))
    .output(
      type({
        geofence: type(
          type(
            type({
              definition: type({
                center: type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('The coordinates of the center point of the circle.'),
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                radius: type('number >= 0').describe('The radius of the circle in meters.'),
              }).describe('An object that defines the area of a circular geofence'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'circle'").describe('The geofence type.'),
            }),
          ).or(
            type({
              definition: type({
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                points: type(
                  type(
                    type({
                      lat: type('number >= -90 & number <= 90').describe(
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      ),
                      lng: type('number >= -180 & number <= 180').describe(
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      ),
                    }),
                  ).array(),
                )
                  .and(type('3 <= unknown[] <= 10'))
                  .describe(
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                  ),
              }).describe('An object that defines the area of a polygonal geofence.'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'polygon'").describe('The geofence type.'),
            }),
          ),
        ).or(
          type({
            'definition?': type({
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              'location?': type({
                'address?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Address'),
                'country?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Country'),
                'position?': type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('Coordinates for visualization purposes'),
                'room?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The room ID'),
              }).describe('Details of the geofence location'),
            }).describe('An object that defines the area of a POI geofence.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            trainingStatus: type({
              'metadata?': type({
                'coordinate?': type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('Training data position'),
                'timestamp?': type(
                  'number.integer >= 2 & number.integer <= 4102448400000',
                ).describe('Training data timestamp'),
                'trackingId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  ),
                usedWlanApCount: type('number').describe(
                  'The number of WLAN access point used in training',
                ),
              }),
              trained: type('boolean').describe('True if the POI geofence is trained'),
            }),
            type: type("'poi'").describe('The geofence type.'),
          }),
        ),
        id: type('string.uuid').describe('Geofence ID'),
      }).describe('Response body contains a single geofence object'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencesV2GeofenceId: t.procedure
    .input(
      type({
        geofenceId: 'string.uuid',
        body: type(
          type(
            type({
              definition: type({
                center: type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('The coordinates of the center point of the circle.'),
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                radius: type('number >= 0').describe('The radius of the circle in meters.'),
              }).describe('An object that defines the area of a circular geofence'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'circle'").describe('The geofence type.'),
            }),
          ).or(
            type({
              definition: type({
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                points: type(
                  type(
                    type({
                      lat: type('number >= -90 & number <= 90').describe(
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      ),
                      lng: type('number >= -180 & number <= 180').describe(
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      ),
                    }),
                  ).array(),
                )
                  .and(type('3 <= unknown[] <= 10'))
                  .describe(
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                  ),
              }).describe('An object that defines the area of a polygonal geofence.'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'polygon'").describe('The geofence type.'),
            }),
          ),
        ).or(
          type({
            'definition?': type({
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              'location?': type({
                'address?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Address'),
                'country?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Country'),
                'position?': type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('Coordinates for visualization purposes'),
                'room?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The room ID'),
              }).describe('Details of the geofence location'),
            }).describe('An object that defines the area of a POI geofence.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'poi'").describe('The geofence type.'),
          }),
        ),
      }),
    )
    .output(
      type({
        geofence: type(
          type(
            type({
              definition: type({
                center: type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('The coordinates of the center point of the circle.'),
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                radius: type('number >= 0').describe('The radius of the circle in meters.'),
              }).describe('An object that defines the area of a circular geofence'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'circle'").describe('The geofence type.'),
            }),
          ).or(
            type({
              definition: type({
                'floor?': type({
                  id: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    )
                    .describe('The building ID'),
                  'level?': type('number >= -999 & number <= 999').describe(
                    'The floor of the geofence in integer format',
                  ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('The building name'),
                }).describe('The building associated with the geofence'),
                points: type(
                  type(
                    type({
                      lat: type('number >= -90 & number <= 90').describe(
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      ),
                      lng: type('number >= -180 & number <= 180').describe(
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      ),
                    }),
                  ).array(),
                )
                  .and(type('3 <= unknown[] <= 10'))
                  .describe(
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                  ),
              }).describe('An object that defines the area of a polygonal geofence.'),
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'polygon'").describe('The geofence type.'),
            }),
          ),
        ).or(
          type({
            'definition?': type({
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              'location?': type({
                'address?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Address'),
                'country?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Country'),
                'position?': type({
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                }).describe('Coordinates for visualization purposes'),
                'room?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The room ID'),
              }).describe('Details of the geofence location'),
            }).describe('An object that defines the area of a POI geofence.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'poi'").describe('The geofence type.'),
          }),
        ),
        id: type('string.uuid').describe('Geofence ID'),
      }).describe('Response body contains a single geofence object'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesV2GeofenceId: t.procedure
    .input(type({ geofenceId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2GeofenceIdPoiTraining: t.procedure
    .input(
      type({
        geofenceId: 'string.uuid',
        body: type(
          type({
            after: type('number.integer').describe(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            ),
            before: type('number.integer').describe(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            ),
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            '+': 'reject',
          }),
        ).or(
          type({
            wlan: type(
              type(
                type({
                  'band?': type('2.4 | 3.65 | 5').describe(
                    'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                  ),
                  mac: type('string')
                    .and(
                      /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                    )
                    .describe(
                      "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    ),
                  powrx: type('number.integer >= -128 & number.integer <= 0').describe(
                    'Received signal level (dBm) at the terminal (Optional)',
                  ),
                  'timestamp?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Time of the wlan measurement (UTC) (Optional)'),
                  '+': 'reject',
                }).describe('WLAN measurement'),
              ).array(),
            )
              .and(type('2 <= unknown[] <= 128'))
              .describe('WLAN access points'),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(
      type({
        trainingStatus: type({
          'metadata?': type({
            'coordinate?': type({
              lat: type('number >= -90 & number <= 90').describe(
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              ),
              lng: type('number >= -180 & number <= 180').describe(
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              ),
            }).describe('Training data position'),
            'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
              'Training data timestamp',
            ),
            'trackingId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            usedWlanApCount: type('number').describe(
              'The number of WLAN access point used in training',
            ),
          }),
          trained: type('boolean').describe('True if the POI geofence is trained'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
