import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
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
          type: Schema.optionalKey(
            Schema.Literals(['create', 'delete']).annotate({
              description: 'Type of bulk job (either `create` or `delete`)',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'pending',
                'ongoing',
                'completed',
                'failed',
                'cancelled',
                'acknowledged',
              ]).annotate({ description: 'Status of the bulk upload.' }),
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
                    Schema.Literals([
                      'pending',
                      'ongoing',
                      'completed',
                      'failed',
                      'cancelled',
                      'acknowledged',
                    ]).annotate({ description: 'Status of the bulk upload.' }),
                  ),
                ),
              ),
            ]),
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
    '/bulkjobs/v4/deviceUploads',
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
          fileName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The name of the upload file.' }),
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
          Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  areaBased: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  }),
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  geofences: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Geofence IDs to be associated with the device' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'An ID of a rule or a sensor rule',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Arbitrary tag to be assigned to the device',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'areaBased',
                      'distanceM',
                      'geofences',
                      'name',
                      'rules',
                      'sampleMs',
                      'sendMs',
                      'tags',
                      'type',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  areaBased: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  }),
                  deviceId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Device ID of a provisioned device' }),
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  geofences: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Geofence IDs to be associated with the device' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'An ID of a rule or a sensor rule',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Arbitrary tag to be assigned to the device',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'areaBased',
                      'deviceId',
                      'distanceM',
                      'geofences',
                      'name',
                      'rules',
                      'sampleMs',
                      'sendMs',
                      'tags',
                      'type',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  areaBased: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  }),
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  externalId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                  geofences: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Geofence IDs to be associated with the device' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'An ID of a rule or a sensor rule',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Arbitrary tag to be assigned to the device',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'areaBased',
                      'distanceM',
                      'externalId',
                      'geofences',
                      'name',
                      'rules',
                      'sampleMs',
                      'sendMs',
                      'tags',
                      'type',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  areaBased: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  }),
                  connectorId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Identifier of the connector.' }),
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  externalDeviceId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Identifier of the device on the external cloud.' }),
                  geofences: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Geofence IDs to be associated with the device' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                  rules: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'An ID of a rule or a sensor rule',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({
                        description: 'Rule or sensor rule IDs to be associated with the device',
                      }),
                  ),
                  sampleMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Arbitrary tag to be assigned to the device',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'areaBased',
                      'connectorId',
                      'distanceM',
                      'externalDeviceId',
                      'geofences',
                      'name',
                      'rules',
                      'sampleMs',
                      'sendMs',
                      'tags',
                      'type',
                    ].includes(key),
                  ),
                ),
              ),
            ]),
          ),
          Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  trackingId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking.',
                  }),
                  unclaimOnly: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['trackingId', 'unclaimOnly'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  externalId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                  unclaimOnly: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['externalId', 'unclaimOnly'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  connectorId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Identifier of the connector.' }),
                  externalDeviceId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Identifier of the device on the external cloud.' }),
                  removeFromConnectorOnly: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                  }),
                  unclaimOnly: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'connectorId',
                      'externalDeviceId',
                      'removeFromConnectorOnly',
                      'unclaimOnly',
                    ].includes(key),
                  ),
                ),
              ),
            ]),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
        }),
      ),
    ),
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
        Schema.StructWithRest(
          Schema.Struct({ action: Schema.Literals(['cancel', 'acknowledge']) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['action'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
        }),
      ),
    ),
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
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bulkjobs/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/bulkjobs/v4/version', (c) => { throw new Error('Not implemented') })
