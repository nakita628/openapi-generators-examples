import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deviceAssociationsRouter = t.router({
  getDeviceAssociationsV2Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAssociationsV2Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAssociationsV2TrackingIdGeofences: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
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
})
