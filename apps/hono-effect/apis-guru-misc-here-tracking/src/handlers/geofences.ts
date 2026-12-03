import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          floor: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({
                    description: 'ID of the venue, which is associated with the geofence',
                  }),
                ),
              }),
              Schema.Literal('null').annotate({
                description:
                  'Null option can be used to query for geofences without a floor property',
              }),
            ]),
          ),
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['circle', 'polygon', 'poi']))),
            ),
          ),
          bbox: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180))
                    .annotate({
                      description: 'Latitude and longitude of Northwest and Southeast corners.',
                    }),
                ).check(Schema.isBetweenLength(4, 4)),
              ),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            definition: Schema.Struct({
              center: Schema.Struct({
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              }).annotate({ description: 'The coordinates of the center point of the circle.' }),
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The radius of the circle in meters.',
              }),
            }).annotate({ description: 'An object that defines the area of a circular geofence' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('circle').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.Struct({
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              points: Schema.Array(
                Schema.Struct({
                  lat: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-90),
                    Schema.isLessThanOrEqualTo(90),
                  ).annotate({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-180),
                    Schema.isLessThanOrEqualTo(180),
                  ).annotate({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                }),
              )
                .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                .annotate({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            }).annotate({
              description: 'An object that defines the area of a polygonal geofence.',
            }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('polygon').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.optionalKey(
              Schema.Struct({
                floor: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ description: 'The building ID' }),
                    level: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor of the geofence in integer format' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'The building name' }),
                  }).annotate({ description: 'The building associated with the geofence' }),
                ),
                location: Schema.optionalKey(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Address' }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Country' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Struct({
                        lat: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-90),
                          Schema.isLessThanOrEqualTo(90),
                        ).annotate({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                        lng: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-180),
                          Schema.isLessThanOrEqualTo(180),
                        ).annotate({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                      }).annotate({ description: 'Coordinates for visualization purposes' }),
                    ),
                    room: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ description: 'The room ID' }),
                    ),
                  }).annotate({ description: 'Details of the geofence location' }),
                ),
              }).annotate({ description: 'An object that defines the area of a POI geofence.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'x-confirm': Schema.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/geofences/v2/trainingTest',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              after: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
              }),
              before: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
              }),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['after', 'before', 'id'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              wlan: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    band: Schema.optionalKey(
                      Schema.Literals([2.4, 3.65, 5]).annotate({
                        description:
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                      }),
                    ),
                    mac: Schema.String.check(
                      Schema.isPattern(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      ),
                    ).annotate({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                    powrx: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-128),
                      Schema.isLessThanOrEqualTo(0),
                    ).annotate({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                    timestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['band', 'mac', 'powrx', 'timestamp'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'WLAN measurement' }),
              )
                .check(Schema.isMinLength(2), Schema.isMaxLength(128))
                .annotate({ description: 'WLAN access points' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['wlan'].includes(key))),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/geofences/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofences/v2/:geofenceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            definition: Schema.Struct({
              center: Schema.Struct({
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              }).annotate({ description: 'The coordinates of the center point of the circle.' }),
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The radius of the circle in meters.',
              }),
            }).annotate({ description: 'An object that defines the area of a circular geofence' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('circle').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.Struct({
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              points: Schema.Array(
                Schema.Struct({
                  lat: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-90),
                    Schema.isLessThanOrEqualTo(90),
                  ).annotate({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-180),
                    Schema.isLessThanOrEqualTo(180),
                  ).annotate({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                }),
              )
                .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                .annotate({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            }).annotate({
              description: 'An object that defines the area of a polygonal geofence.',
            }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('polygon').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.optionalKey(
              Schema.Struct({
                floor: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ description: 'The building ID' }),
                    level: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor of the geofence in integer format' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'The building name' }),
                  }).annotate({ description: 'The building associated with the geofence' }),
                ),
                location: Schema.optionalKey(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Address' }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Country' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Struct({
                        lat: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-90),
                          Schema.isLessThanOrEqualTo(90),
                        ).annotate({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                        lng: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-180),
                          Schema.isLessThanOrEqualTo(180),
                        ).annotate({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                      }).annotate({ description: 'Coordinates for visualization purposes' }),
                    ),
                    room: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ description: 'The room ID' }),
                    ),
                  }).annotate({ description: 'Details of the geofence location' }),
                ),
              }).annotate({ description: 'An object that defines the area of a POI geofence.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              after: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
              }),
              before: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
              }),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['after', 'before', 'id'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              wlan: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    band: Schema.optionalKey(
                      Schema.Literals([2.4, 3.65, 5]).annotate({
                        description:
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                      }),
                    ),
                    mac: Schema.String.check(
                      Schema.isPattern(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      ),
                    ).annotate({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                    powrx: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-128),
                      Schema.isLessThanOrEqualTo(0),
                    ).annotate({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                    timestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['band', 'mac', 'powrx', 'timestamp'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'WLAN measurement' }),
              )
                .check(Schema.isMinLength(2), Schema.isMaxLength(128))
                .annotate({ description: 'WLAN access points' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['wlan'].includes(key))),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
