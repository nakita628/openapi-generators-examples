import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'circle' | 'polygon' | 'poi'").array(),
        ),
        'bbox?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= -180 & number <= 180')
                .describe('Latitude and longitude of Northwest and Southeast corners.'),
            ).array(),
          ).and(type('unknown[] == 4')),
        ),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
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
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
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
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'polygon'").describe('The geofence type.'),
          }),
        ),
      ).or(
        type({
          'definition?': type({
            'floor?': type({
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The building ID'),
              'level?': type('number >= -999 & number <= 999').describe(
                'The floor of the geofence in integer format',
              ),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The building name'),
            }).describe('The building associated with the geofence'),
            'location?': type({
              'address?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Address'),
              'country?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid', 'x-confirm': "'true'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/geofences/v2/trainingTest',
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofences/v2/:geofenceId',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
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
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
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
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'polygon'").describe('The geofence type.'),
          }),
        ),
      ).or(
        type({
          'definition?': type({
            'floor?': type({
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The building ID'),
              'level?': type('number >= -999 & number <= 999').describe(
                'The floor of the geofence in integer format',
              ),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The building name'),
            }).describe('The building associated with the geofence'),
            'location?': type({
              'address?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Address'),
              'country?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
