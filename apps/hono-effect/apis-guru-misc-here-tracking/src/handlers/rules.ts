import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/rules/v4',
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
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  durationS: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: 'Duration in seconds' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['durationS'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                }),
              type: Schema.Literal('utilization').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  durationS: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: 'Duration in seconds' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['durationS'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                }),
              type: Schema.Literal('detention').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  durationS: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: 'Duration in seconds' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['durationS'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                }),
              type: Schema.Literal('dwelling').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              geofenceId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Geofence ID',
              }),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  maxVolume: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'A maximum volume of stock',
                    }),
                  ),
                  minVolume: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'A minimum volume of stock',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['maxVolume', 'minVolume'].includes(key)),
                ),
              ),
              type: Schema.Literal('stock').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'geofenceId', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              type: Schema.Literal('online').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  after: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ).annotate({
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                    }),
                  ),
                  before: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ).annotate({
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['after', 'before'].includes(key)),
                ),
              ),
              type: Schema.Literal('shipmentSchedule').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4',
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
  .get('/rules/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/rules/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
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
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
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
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  durationS: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: 'Duration in seconds' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['durationS'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                }),
              type: Schema.Literal('utilization').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  durationS: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: 'Duration in seconds' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['durationS'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                }),
              type: Schema.Literal('detention').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  durationS: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: 'Duration in seconds' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['durationS'].includes(key)),
                  ),
                )
                .annotate({
                  description:
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                }),
              type: Schema.Literal('dwelling').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              geofenceId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Geofence ID',
              }),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  maxVolume: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'A maximum volume of stock',
                    }),
                  ),
                  minVolume: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'A minimum volume of stock',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['maxVolume', 'minVolume'].includes(key)),
                ),
              ),
              type: Schema.Literal('stock').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'geofenceId', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              type: Schema.Literal('online').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  after: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ).annotate({
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                    }),
                  ),
                  before: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ).annotate({
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['after', 'before'].includes(key)),
                ),
              ),
              type: Schema.Literal('shipmentSchedule').annotate({ description: 'The rule type' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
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
